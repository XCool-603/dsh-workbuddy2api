/**
 * scheduler.js - 账号池智能调度引擎、模型级软熔断、Sticky 亲和路由与并发排队
 */

import fs from 'node:fs';
import path from 'node:path';
import { ErrKind } from '../constants.js';
import { runTravelForAccount } from '../upstream/travel.js';
import { claimAllWelfare, claimGift, claimCompensation } from '../upstream/growth.js';
import { performCheckin } from '../upstream/checkin.js';
import { claimGlobalTrial } from '../upstream/trial.js';
import { fetchWithAutoProxy } from '../upstream/proxy-fetch.js';
import { runAllGrowthTasks, runNightCatTask, isCSTNightWindow } from '../upstream/tasks.js';
import { runSchoolActivity } from '../upstream/school.js';
import { getNextMidnightCSTMs } from '../upstream/hint.js';

const STICKY_TTL_MS = 15 * 60 * 1000;
const KEEPALIVE_INTERVAL_MS = 5 * 60 * 1000;
const SCHEDULE_TICK_MS = 60 * 1000;
const TOKEN_REFRESH_WINDOW_MS = 2 * 60 * 60 * 1000;
const WAF_IP_WINDOW_MS = 60 * 1000;
const WAF_IP_THRESHOLD = 2;
const MODEL_BLOCK_BASE_MS = 6 * 3600 * 1000;
const MODEL_BLOCK_MAX_MS = 24 * 3600 * 1000;
const CONSECUTIVE_FAIL_THRESHOLD = 5;
const DEGRADE_COOLDOWN_MS = 300 * 1000;
const MODEL_COST_TTL_MS = 24 * 3600 * 1000;
const MIN_PICK_GAP_MS = 100;
const DEFAULT_COST_EXPLORE_MS = 30 * 60 * 1000;
const DEFAULT_IDLE_WEIGHT_PER_HOUR = 0.5;
const DEFAULT_IDLE_WEIGHT_MAX = 5.0;
const COMP_RECOVERY_COOLDOWN_MS = 30 * 60 * 1000;
const MAX_LEASE_HOLD_MS = 5 * 60 * 1000;

function stripModelRealm(model = '') {
  return String(model).replace(/^(cn|global|solo|trae):/i, '');
}

function getCSTDateHour() {
  const cst = new Date(Date.now() + 8 * 3600 * 1000);
  return {
    date: cst.toISOString().slice(0, 10),
    hour: cst.getUTCHours(),
    slot: `${cst.toISOString().slice(0, 10)}-${cst.getUTCHours()}`
  };
}

export class WafIPGate {
  constructor(windowMs = WAF_IP_WINDOW_MS, threshold = WAF_IP_THRESHOLD) {
    this.windowMs = windowMs;
    this.threshold = threshold;
    this.hits = new Map(); // uid -> ts
    this.until = 0;
  }

  active(now = Date.now()) {
    return now < this.until;
  }

  noteWaf(uid, now = Date.now()) {
    if (this.active(now)) return true;
    if (uid) this.hits.set(uid, now);
    for (const [k, ts] of this.hits.entries()) {
      if (now - ts > this.windowMs) this.hits.delete(k);
    }
    if (this.hits.size >= this.threshold) {
      this.until = now + this.windowMs;
      this.hits.clear();
      console.warn(`[waf-ip] 60s 内 ${this.threshold}+ 不同账号命中 403，启用 IP 级止损至 ${new Date(this.until).toISOString()}`);
      return true;
    }
    return false;
  }
}

export class DegradeGate {
  constructor() {
    this.until = 0;
  }

  active(now = Date.now()) {
    return now < this.until;
  }

  trigger(now = Date.now()) {
    if (!this.active(now)) {
      this.until = getNextMidnightCSTMs(now);
    }
    return this.until;
  }
}

export class Scheduler {
  constructor(accountStore, options = {}) {
    this.store = accountStore;
    this.client = options.client || null;
    this.configStore = options.configStore || null;
    this.alertManager = options.alertManager || null;
    this.maxInFlightCN = options.maxInFlightCN || 3;
    this.maxInFlightGlobal = options.maxInFlightGlobal || 2;
    this.queueTimeoutMs = options.queueTimeoutMs ?? 5000;

    this.circuitBreakers = new Map(); // uid -> { failures, cooldownUntil, kind, reason }
    this.modelBreakers = new Map();   // `${uid}::${bareModel}` -> { failures, cooldownUntil, kind, reason }
    this.routeModelBreakers = new Map(); // fullOrBareModel -> cooldownUntil (多模型路由级别熔断)
    this.inFlight = new Map();        // uid -> current concurrent count
    this._activeLeases = new Map();   // uid -> Set<{ id, acquiredAt }>
    this._leaseSeq = 0;
    this.inFlightRequests = new Map();// reqId -> { id, uid, nickname, realm, model, rate, mode, startedAt }
    this.accountCredits = new Map();  // uid -> { remain, expiringRemain, earliestExpireAt, updatedAt }
    this.modelCosts = new Map();      // `${uid}::${bareModel}` -> { costPer1k, observedAt }
    this.exploreLast = new Map();     // `${realm}::${bareModel}` -> ts
    this.lastUsedAt = new Map();      // uid -> ts (闲置补偿与防并发撞号)
    this.usedSeq = new Map();         // uid -> monotonic seq
    this._pickSeq = 0;
    this._compRecoveryAt = new Map(); // uid -> last compensation attempt ts
    this._welfareCatchupDate = '';
    this.stickyMap = new Map();       // `${sessionKey}::${bareModel}` -> { uid, expiresAt }
    this.accountStats = new Map();    // uid -> { successCount, failCount, lastSuccessAt, lastErrorAt, lastErrorMsg, lastModel }
    this.consecutiveFails = new Map(); // uid -> consecutive transient failure count
    this.waiters = [];

    this.wafIPGate = new WafIPGate();
    this.degradeGate = new DegradeGate();
    this._executedScheduleSlots = new Set();
    this.checkinRecords = new Map(); // uid -> { date, ok, status, message, updatedAt }
    this.checkinHistory = []; // persisted run history (last 60)

    const dshHome = options.dshHome || accountStore?.dshHome || '';
    this.statePath = options.statePath === false
      ? ''
      : (options.statePath || (dshHome ? path.join(dshHome, '.workbuddy2api-state.json') : ''));
    this._stateSaveTimer = null;
    this._loadState();
    this._hydrateCreditsFromStore();

    this.autoTimer = null;
    this.scheduleTimer = null;
    this.keepaliveTimer = null;
  }

  _loadState() {
    if (!this.statePath) return;
    try {
      if (!fs.existsSync(this.statePath)) return;
      const raw = JSON.parse(fs.readFileSync(this.statePath, 'utf8'));
      const now = Date.now();
      if (raw.degradeUntil && raw.degradeUntil > now) {
        this.degradeGate.until = Number(raw.degradeUntil);
      }
      if (raw.circuitBreakers && typeof raw.circuitBreakers === 'object') {
        for (const [k, v] of Object.entries(raw.circuitBreakers)) {
          if (v && v.cooldownUntil > now) this.circuitBreakers.set(k, v);
        }
      }
      if (raw.modelBreakers && typeof raw.modelBreakers === 'object') {
        for (const [k, v] of Object.entries(raw.modelBreakers)) {
          if (v && v.cooldownUntil > now) this.modelBreakers.set(k, v);
        }
      }
      if (raw.accountCredits && typeof raw.accountCredits === 'object') {
        for (const [k, v] of Object.entries(raw.accountCredits)) {
          if (v && typeof v === 'object') this.accountCredits.set(k, v);
        }
      }
      if (raw.modelCosts && typeof raw.modelCosts === 'object') {
        for (const [k, v] of Object.entries(raw.modelCosts)) {
          if (v && typeof v === 'object' && now - Number(v.observedAt || 0) <= MODEL_COST_TTL_MS) {
            this.modelCosts.set(k, v);
          }
        }
      }
      if (typeof raw.welfareCatchupDate === 'string') {
        this._welfareCatchupDate = raw.welfareCatchupDate;
      }
      if (raw.checkinRecords && typeof raw.checkinRecords === 'object') {
        const todayCST = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
        for (const [uid, rec] of Object.entries(raw.checkinRecords)) {
          if (rec && rec.date === todayCST) this.checkinRecords.set(uid, rec);
        }
      }
      if (Array.isArray(raw.checkinHistory)) {
        this.checkinHistory = raw.checkinHistory.slice(-60);
      }
    } catch (err) {
      console.warn('[scheduler] 读取持久化运行状态异常:', err.message);
    }
  }

  _hydrateCreditsFromStore() {
    if (!this.store?.getAll) return;
    for (const acc of this.store.getAll()) {
      const uid = acc?.account?.uid;
      if (!uid || this.accountCredits.has(uid)) continue;
      if (acc.balance && typeof acc.balance.remain === 'number') {
        const soonHrs = Number(this.configStore?.get?.('expiringSoonHours') || 168);
        const buckets = this._extractExpiringBuckets(acc.balance.packages, soonHrs);
        this.updateAccountCredits(
          uid,
          acc.balance.remain,
          acc.balance.expiringRemain || 0,
          acc.balance.earliestExpireAt || 0,
          buckets
        );
      }
    }
  }

  noteModelCost(uid, model, credit, totalTokens = 0) {
    const bare = stripModelRealm(model);
    const numCredit = Number(credit);
    if (!uid || !bare || !Number.isFinite(numCredit) || numCredit < 0) return;
    const tok = Math.max(0, Number(totalTokens || 0));
    const costPer1k = numCredit <= 0 ? 0 : (tok > 0 ? numCredit / (tok / 1000) : numCredit);
    this.modelCosts.set(`${uid}::${bare}`, {
      costPer1k,
      observedAt: Date.now()
    });
    this._scheduleSaveState();
  }

  getModelCostTier(uid, bareModel, now = Date.now()) {
    const bare = stripModelRealm(bareModel);
    if (!uid || !bare) return { tier: 1, costPer1k: 0 };
    const k = `${uid}::${bare}`;
    const mc = this.modelCosts.get(k);
    if (!mc) return { tier: 1, costPer1k: 0 };
    if (now - Number(mc.observedAt || 0) > MODEL_COST_TTL_MS) {
      this.modelCosts.delete(k);
      return { tier: 1, costPer1k: 0 };
    }
    if (Number(mc.costPer1k || 0) <= 0) {
      return { tier: 0, costPer1k: 0 };
    }
    return { tier: 2, costPer1k: Number(mc.costPer1k) };
  }

  hasMoreUrgentExpiring(uid, bareModel = '', targetRealm = null) {
    if (!uid) return false;
    const now = Date.now();
    const bare = stripModelRealm(bareModel);
    const accounts = this.store.getAll().filter((a) => !this.isAccountUnavailable(a));
    if (bare) {
      for (const acc of accounts) {
        const u = acc.account.uid;
        const realm = acc.auth?.realm === 'global' ? 'global' : 'cn';
        if (targetRealm && targetRealm !== realm) continue;
        if (this.isCoolingDown(u, bare)) continue;
        if (this.getInFlight(u) >= this.getLimitForAccount(acc)) continue;
        if (this.getModelCostTier(u, bare, now).tier === 0) {
          return false; // 存在已知实测免费账号，不抢占消耗快过期积分
        }
      }
    }
    let minExpireAt = 0;
    const expList = [];
    for (const acc of accounts) {
      const u = acc.account.uid;
      const realm = acc.auth?.realm === 'global' ? 'global' : 'cn';
      if (targetRealm && targetRealm !== realm) continue;
      if (this.isCoolingDown(u, bare) || this.getInFlight(u) >= this.getLimitForAccount(acc)) continue;
      const c = this._getActiveCreditInfo(u, now);
      if (!c || c.remain <= 0) continue;
      const expAt = Number(c.earliestExpireAt > 0 ? c.earliestExpireAt : (c.nextExpireAt || 0));
      if (c.expiringRemain > 0 || expAt > 0) {
        expList.push({ uid: u, expAt });
        if (expAt > 0 && (!minExpireAt || expAt < minExpireAt)) {
          minExpireAt = expAt;
        }
      }
    }
    if (expList.length === 0) return false;
    const cutoff = minExpireAt > 0 ? minExpireAt + 3600 * 1000 : 0;
    return !expList.some((item) => item.uid === uid && (!cutoff || (item.expAt > 0 && item.expAt <= cutoff)));
  }

  flushState() {
    if (this._stateSaveTimer) {
      clearTimeout(this._stateSaveTimer);
      this._stateSaveTimer = null;
    }
    if (!this.statePath) return;
    try {
      const now = Date.now();
      const circuitBreakers = {};
      for (const [k, v] of this.circuitBreakers.entries()) {
        if (v && v.cooldownUntil > now) circuitBreakers[k] = v;
      }
      const modelBreakers = {};
      for (const [k, v] of this.modelBreakers.entries()) {
        if (v && v.cooldownUntil > now) modelBreakers[k] = v;
      }
      const accountCredits = {};
      for (const [k, v] of this.accountCredits.entries()) {
        accountCredits[k] = v;
      }
      const modelCosts = {};
      for (const [k, v] of this.modelCosts.entries()) {
        if (v && now - Number(v.observedAt || 0) <= MODEL_COST_TTL_MS) {
          modelCosts[k] = v;
        }
      }
      const checkinRecords = {};
      const todayCST = new Date(now + 8 * 3600 * 1000).toISOString().slice(0, 10);
      for (const [uid, rec] of this.checkinRecords.entries()) {
        if (rec && rec.date === todayCST) checkinRecords[uid] = rec;
      }
      const payload = {
        savedAt: now,
        degradeUntil: this.degradeGate.active(now) ? this.degradeGate.until : 0,
        circuitBreakers,
        modelBreakers,
        accountCredits,
        modelCosts,
        welfareCatchupDate: this._welfareCatchupDate,
        checkinRecords,
        checkinHistory: this.checkinHistory.slice(-60)
      };
      fs.mkdirSync(path.dirname(this.statePath), { recursive: true });
      const tmpPath = `${this.statePath}.tmp`;
      fs.writeFileSync(tmpPath, JSON.stringify(payload, null, 2), 'utf8');
      fs.renameSync(tmpPath, this.statePath);
    } catch (err) {
      console.warn('[scheduler] 保存持久化运行状态异常:', err.message);
    }
  }

  _scheduleSaveState() {
    if (!this.statePath) return;
    if (this._stateSaveTimer) return;
    this._stateSaveTimer = setTimeout(() => {
      this._stateSaveTimer = null;
      this.flushState();
    }, 200);
    if (this._stateSaveTimer.unref) this._stateSaveTimer.unref();
  }

  _extractAllExpireBuckets(packages = [], now = Date.now()) {
    if (!Array.isArray(packages) || packages.length === 0) return null;
    const buckets = [];
    for (const p of packages) {
      const r = Number(p?.remain || 0);
      const expMs = Number(p?.expireAtMs || 0);
      if (r > 0 && expMs > now - 60000) {
        buckets.push({ remain: r, expireAtMs: expMs });
      }
    }
    if (buckets.length === 0) return null;
    buckets.sort((a, b) => a.expireAtMs - b.expireAtMs);
    return buckets;
  }

  _extractExpiringBuckets(packages = [], soonHours = 168, now = Date.now()) {
    if (!Array.isArray(packages) || packages.length === 0) return null;
    const cutoff = now + (soonHours > 0 ? soonHours : 168) * 3600 * 1000;
    const buckets = [];
    for (const p of packages) {
      const r = Number(p?.remain || 0);
      const expMs = Number(p?.expireAtMs || 0);
      if (r > 0 && expMs > now - 60000 && expMs <= cutoff) {
        buckets.push({ remain: r, expireAtMs: expMs });
      }
    }
    if (buckets.length === 0) return null;
    buckets.sort((a, b) => a.expireAtMs - b.expireAtMs);
    return buckets;
  }

  _getActiveCreditInfo(uid, now = Date.now()) {
    const cur = this.accountCredits.get(uid);
    if (!cur) return null;
    if (Array.isArray(cur.allExpireBuckets) && cur.allExpireBuckets.length > 0) {
      const aliveAll = cur.allExpireBuckets.filter((b) => b.remain > 0 && b.expireAtMs > now);
      if (aliveAll.length !== cur.allExpireBuckets.length) {
        cur.allExpireBuckets = aliveAll;
        cur.nextExpireAt = cur.remain > 0 && aliveAll[0] ? aliveAll[0].expireAtMs : 0;
      }
    } else if (cur.nextExpireAt > 0 && cur.nextExpireAt <= now) {
      cur.nextExpireAt = 0;
    }
    if (Array.isArray(cur.expiringBuckets) && cur.expiringBuckets.length > 0) {
      const alive = cur.expiringBuckets.filter((b) => b.remain > 0 && b.expireAtMs > now);
      if (alive.length !== cur.expiringBuckets.length) {
        const expRemain = alive.reduce((s, b) => s + b.remain, 0);
        cur.expiringBuckets = alive;
        cur.expiringRemain = Math.round(Math.min(cur.remain, expRemain) * 100) / 100;
        cur.earliestExpireAt = cur.expiringRemain > 0 && alive[0] ? alive[0].expireAtMs : 0;
      }
    } else if (cur.earliestExpireAt > 0 && cur.earliestExpireAt <= now) {
      cur.expiringRemain = 0;
      cur.earliestExpireAt = 0;
    }
    return cur;
  }

  updateAccountCredits(uid, remain = 0, expiringRemain = 0, earliestExpireAt = 0, expiringBuckets = null, nextExpireAt = 0, allExpireBuckets = null) {
    if (!uid) return;
    const rem = Math.max(0, Number(remain || 0));
    const exp = Math.max(0, Math.min(rem, Number(expiringRemain || 0)));
    const earliest = exp > 0 ? Number(earliestExpireAt || 0) : 0;
    const nextExp = rem > 0 ? Number(nextExpireAt || earliest || 0) : 0;
    const entry = {
      remain: rem,
      expiringRemain: exp,
      earliestExpireAt: earliest,
      nextExpireAt: nextExp,
      updatedAt: Date.now()
    };
    if (Array.isArray(expiringBuckets) && expiringBuckets.length > 0 && exp > 0) {
      entry.expiringBuckets = expiringBuckets
        .filter((b) => Number(b.remain) > 0 && Number(b.expireAtMs) > 0)
        .map((b) => ({ remain: Number(b.remain), expireAtMs: Number(b.expireAtMs) }))
        .sort((a, b) => a.expireAtMs - b.expireAtMs);
    }
    if (Array.isArray(allExpireBuckets) && allExpireBuckets.length > 0 && rem > 0) {
      entry.allExpireBuckets = allExpireBuckets
        .filter((b) => Number(b.remain) > 0 && Number(b.expireAtMs) > 0)
        .map((b) => ({ remain: Number(b.remain), expireAtMs: Number(b.expireAtMs) }))
        .sort((a, b) => a.expireAtMs - b.expireAtMs);
      if (!entry.nextExpireAt && entry.allExpireBuckets[0]) {
        entry.nextExpireAt = entry.allExpireBuckets[0].expireAtMs;
      }
    }
    this.accountCredits.set(uid, entry);
    this._scheduleSaveState();
  }

  _deductFromBucketsFIFO(buckets, deductAmt) {
    let left = deductAmt;
    const remaining = [];
    for (const b of buckets) {
      const bRem = Number(b.remain || 0);
      if (bRem <= 0) continue;
      if (left > 0) {
        const take = Math.min(bRem, left);
        left -= take;
        const after = Math.round((bRem - take) * 100) / 100;
        if (after > 0) {
          remaining.push({ remain: after, expireAtMs: Number(b.expireAtMs || 0) });
        }
      } else {
        remaining.push({ remain: bRem, expireAtMs: Number(b.expireAtMs || 0) });
      }
    }
    return remaining;
  }

  deductAccountCredits(uid, credit = 0) {
    if (!uid || !(credit > 0)) return;
    const cur = this.accountCredits.get(uid);
    if (!cur) return;
    const deductAmt = Number(credit);
    const nextRemain = Math.max(0, Number(cur.remain || 0) - deductAmt);
    let nextExpiring = Math.max(0, Math.min(nextRemain, Number(cur.expiringRemain || 0) - deductAmt));
    let nextEarliest = nextExpiring > 0 ? Number(cur.earliestExpireAt || 0) : 0;
    let nextBuckets = cur.expiringBuckets;
    let nextExpAt = nextRemain > 0 ? Number(cur.nextExpireAt || 0) : 0;
    let nextAllBuckets = cur.allExpireBuckets;

    if (Array.isArray(cur.expiringBuckets) && cur.expiringBuckets.length > 0) {
      nextBuckets = this._deductFromBucketsFIFO(cur.expiringBuckets, deductAmt);
      nextExpiring = Math.min(nextRemain, nextBuckets.reduce((sum, b) => sum + b.remain, 0));
      nextEarliest = nextExpiring > 0 && nextBuckets[0] ? nextBuckets[0].expireAtMs : 0;
    }
    if (Array.isArray(cur.allExpireBuckets) && cur.allExpireBuckets.length > 0) {
      nextAllBuckets = nextRemain > 0 ? this._deductFromBucketsFIFO(cur.allExpireBuckets, deductAmt) : [];
      nextExpAt = nextRemain > 0 && nextAllBuckets[0] ? nextAllBuckets[0].expireAtMs : 0;
    } else if (cur.expiringRemain > 0 && nextExpiring <= 0 && (!cur.earliestExpireAt || Number(cur.nextExpireAt || 0) === Number(cur.earliestExpireAt || 0))) {
      // 未传全量桶数组时，若唯一记录的到期积分已扣完，则同步清空 nextExpireAt，让后续顺延至其余有过期时间的账号
      nextExpAt = 0;
    }

    const updated = {
      remain: Math.round(nextRemain * 100) / 100,
      expiringRemain: Math.round(nextExpiring * 100) / 100,
      earliestExpireAt: nextEarliest,
      nextExpireAt: nextExpAt > 0 ? nextExpAt : nextEarliest,
      updatedAt: Date.now()
    };
    if (Array.isArray(nextBuckets)) updated.expiringBuckets = nextBuckets;
    if (Array.isArray(nextAllBuckets)) updated.allExpireBuckets = nextAllBuckets;
    this.accountCredits.set(uid, updated);
    this._scheduleSaveState();
  }

  beginInFlight(reqId, info) {
    if (!reqId) return;
    this.inFlightRequests.set(reqId, {
      id: reqId,
      ...info,
      startedAt: Date.now()
    });
  }

  endInFlight(reqId) {
    if (!reqId) return;
    this.inFlightRequests.delete(reqId);
  }

  getInFlightRequests() {
    const now = Date.now();
    return [...this.inFlightRequests.values()].map((r) => ({
      ...r,
      elapsedMs: now - (r.startedAt || now)
    }));
  }

  _getLimits() {
    const cfg = this.configStore ? this.configStore.getAll() : null;
    return {
      maxInFlightCN: cfg?.maxInFlightCN || this.maxInFlightCN,
      maxInFlightGlobal: cfg?.maxInFlightGlobal || this.maxInFlightGlobal,
      queueTimeoutMs: cfg?.queueTimeoutMs ?? this.queueTimeoutMs
    };
  }

  getLimitForAccount(account) {
    const { maxInFlightCN, maxInFlightGlobal } = this._getLimits();
    return account?.auth?.realm === 'global' ? maxInFlightGlobal : maxInFlightCN;
  }

  _pruneStaleLeases(uid, now = Date.now()) {
    const set = this._activeLeases.get(uid);
    if (!set || set.size === 0) {
      if (this.inFlight.has(uid) && (!set || set.size === 0)) {
        // 兼容直接测试修改 inFlight 的场景：仅当 _activeLeases 曾管理过该 uid 时同步清空
        if (set) {
          this._activeLeases.delete(uid);
          this.inFlight.delete(uid);
        }
      }
      return;
    }
    let pruned = false;
    for (const lease of set) {
      if (now - lease.acquiredAt > MAX_LEASE_HOLD_MS) {
        set.delete(lease);
        pruned = true;
      }
    }
    if (pruned) {
      if (set.size === 0) {
        this._activeLeases.delete(uid);
        this.inFlight.delete(uid);
      } else {
        this.inFlight.set(uid, set.size);
      }
    }
  }

  getInFlight(uid) {
    this._pruneStaleLeases(uid);
    return this.inFlight.get(uid) || 0;
  }

  isCoolingDown(uid, model = '') {
    const now = Date.now();
    const cb = this.circuitBreakers.get(uid);
    if (cb && now < cb.cooldownUntil) {
      return true;
    }
    if (model) {
      const bare = stripModelRealm(model);
      const mb = this.modelBreakers.get(`${uid}::${bare}`);
      if (mb && now < mb.cooldownUntil) {
        return true;
      }
    }
    return false;
  }

  isAccountUnavailable(acc) {
    if (!acc) return true;
    return typeof this.store?.isAccountUnavailable === 'function'
      ? this.store.isAccountUnavailable(acc)
      : Boolean(acc.disabled || acc.manualDisabled);
  }

  tripRouteModel(modelId, ttlMs = 60000) {
    if (!modelId) return;
    this.routeModelBreakers.set(String(modelId), Date.now() + ttlMs);
  }

  isRouteModelCooling(modelId) {
    if (!modelId) return false;
    const until = this.routeModelBreakers.get(String(modelId)) || 0;
    if (Date.now() < until) return true;
    if (until > 0) this.routeModelBreakers.delete(String(modelId));
    return false;
  }

  /**
   * 申请账号槽位租约令牌（返回幂等租约对象或 null，超时自动回收防永久死锁）
   */
  acquireLease(account) {
    if (this.isAccountUnavailable(account)) return null;
    const uid = account.account?.uid;
    if (!uid) return null;
    const now = Date.now();
    this._pruneStaleLeases(uid, now);
    const current = this.inFlight.get(uid) || 0;
    const limit = this.getLimitForAccount(account);
    if (current >= limit) {
      return null;
    }
    let set = this._activeLeases.get(uid);
    if (!set) {
      set = new Set();
      this._activeLeases.set(uid, set);
    }
    const lease = { id: ++this._leaseSeq, uid, acquiredAt: now, released: false };
    set.add(lease);
    this.inFlight.set(uid, current + 1);
    this.lastUsedAt.set(uid, now);
    this._pickSeq += 1;
    this.usedSeq.set(uid, this._pickSeq);
    return lease;
  }

  /**
   * 申请账号槽位租约（兼容布尔返回值）
   */
  acquire(account) {
    return Boolean(this.acquireLease(account));
  }

  /**
   * 释放账号槽位租约并唤醒排队等待者（支持按租约令牌幂等释放或按 account 兼容释放）
   */
  release(account, leaseToken = null) {
    if (leaseToken && typeof leaseToken === 'object') {
      if (leaseToken.released) return;
      leaseToken.released = true;
      const uid = leaseToken.uid || account?.account?.uid;
      if (!uid) return;
      const set = this._activeLeases.get(uid);
      if (set) {
        set.delete(leaseToken);
        if (set.size === 0) this._activeLeases.delete(uid);
      }
      const current = this.inFlight.get(uid) || 0;
      if (current <= 1) {
        this.inFlight.delete(uid);
      } else {
        this.inFlight.set(uid, current - 1);
      }
      this._notifyWaiters();
      return;
    }
    if (!account) return;
    const uid = account.account?.uid;
    if (!uid) return;
    const set = this._activeLeases.get(uid);
    if (set && set.size > 0) {
      const first = set.values().next().value;
      if (first) {
        first.released = true;
        set.delete(first);
      }
      if (set.size === 0) this._activeLeases.delete(uid);
    }
    const current = this.inFlight.get(uid) || 0;
    if (current <= 1) {
      this.inFlight.delete(uid);
    } else {
      this.inFlight.set(uid, current - 1);
    }
    this._notifyWaiters();
  }

  _notifyWaiters() {
    if (this.waiters.length === 0) return;
    // 唤醒所有正在排队的等待者，各自重新竞争调度槽位
    const pending = this.waiters.splice(0, this.waiters.length);
    for (const w of pending) {
      clearTimeout(w.timer);
      w.resolve(true);
    }
  }

  /**
   * 当候选账号仅因并发饱和无法取得槽位时，进入短时 FIFO 等待队列
   */
  acquireWithQueue(candidatesFn, timeoutMs = 5000, withLease = false) {
    const wrap = (acc, lease) => (withLease ? { acc, lease } : acc);
    const candidates = candidatesFn();
    for (const acc of candidates) {
      const lease = this.acquireLease(acc);
      if (lease) {
        return Promise.resolve(wrap(acc, lease));
      }
    }
    if (!timeoutMs || timeoutMs <= 0 || candidates.length === 0) {
      return Promise.resolve(null);
    }

    const deadline = Date.now() + timeoutMs;
    return new Promise((resolve) => {
      const tryOnce = () => {
        const latest = candidatesFn();
        for (const acc of latest) {
          const lease = this.acquireLease(acc);
          if (lease) {
            resolve(wrap(acc, lease));
            return;
          }
        }
        const remaining = deadline - Date.now();
        if (remaining <= 0 || latest.length === 0) {
          resolve(null);
          return;
        }
        const waiter = {
          resolve: () => tryOnce(),
          timer: setTimeout(() => {
            const idx = this.waiters.indexOf(waiter);
            if (idx !== -1) this.waiters.splice(idx, 1);
            resolve(null);
          }, remaining)
        };
        if (waiter.timer.unref) waiter.timer.unref();
        this.waiters.push(waiter);
      };
      tryOnce();
    });
  }

  _getOrCreateStats(uid) {
    let st = this.accountStats.get(uid);
    if (!st) {
      st = {
        successCount: 0,
        failCount: 0,
        lastSuccessAt: null,
        lastErrorAt: null,
        lastErrorMsg: '',
        lastModel: ''
      };
      this.accountStats.set(uid, st);
    }
    return st;
  }

  /**
   * 记录调用成功，重置对应熔断器与连续失败计数并更新统计
   */
  recordSuccess(account, model = '') {
    const uid = account?.account?.uid;
    if (!uid) return;
    const hadCb = this.circuitBreakers.delete(uid);
    const hadMb = model ? this.modelBreakers.delete(`${uid}::${stripModelRealm(model)}`) : false;
    this.consecutiveFails.delete(uid);
    const st = this._getOrCreateStats(uid);
    st.successCount += 1;
    st.lastSuccessAt = Date.now();
    if (model) st.lastModel = stripModelRealm(model);
    if (hadCb || hadMb) {
      this._scheduleSaveState();
    }
  }

  /**
   * 记录瞬态失败（5 次连续未知/传输错误触发 300s 固定临时降级，不叠加延长已有冷却，对齐 Go pool/degrade.go）
   */
  noteTransientFailure(uid, kind = 'transient', message = '') {
    if (!uid) return false;
    const next = (this.consecutiveFails.get(uid) || 0) + 1;
    this.consecutiveFails.set(uid, next);
    if (next < CONSECUTIVE_FAIL_THRESHOLD) {
      console.warn(`[degrade] 账号 ${uid} 瞬态异常 (${next}/${CONSECUTIVE_FAIL_THRESHOLD}, ${kind}): ${message}`);
      return false;
    }
    const now = Date.now();
    const prev = this.circuitBreakers.get(uid);
    if (prev && now < prev.cooldownUntil) {
      // 已处于冷却期间则不延长 cooldownUntil
      return false;
    }
    this.consecutiveFails.delete(uid);
    this.circuitBreakers.set(uid, {
      failures: next,
      cooldownUntil: now + DEGRADE_COOLDOWN_MS,
      kind: kind || 'degraded',
      reason: `连续 ${next} 次瞬态异常降级 ${DEGRADE_COOLDOWN_MS / 1000}s: ${message}`
    });
    this._scheduleSaveState();
    console.warn(`[degrade] 账号 ${uid} 连续 ${next} 次异常，触发固定 ${DEGRADE_COOLDOWN_MS / 1000}s 临时降级: ${message}`);
    return true;
  }

  /**
   * 记录调用异常，按错误类型分流进入模型级软熔断或账号级熔断
   */
  recordFailure(account, kind, message = '', model = '') {
    const uid = account?.account?.uid;
    if (!uid) return;

    const bareModel = stripModelRealm(model);
    const st = this._getOrCreateStats(uid);
    st.failCount += 1;
    st.lastErrorAt = Date.now();
    st.lastErrorMsg = message;
    if (bareModel) st.lastModel = bareModel;

    // 请求侧内容违规、图片无效或参数问题，属于客户端请求特征，不施加账号或模型熔断
    if (
      kind === ErrKind.CONTENT_BLOCKED ||
      kind === ErrKind.BAD_PARAMS ||
      kind === ErrKind.PROMPT_TOO_LONG ||
      kind === ErrKind.IMAGE_INVALID
    ) {
      return;
    }

    // 11102 模型不存在 / 不支持该后端：按 (账号, 模型) 指数退避 6h -> 12h -> 24h
    if (bareModel && kind === ErrKind.MODEL_BLOCKED) {
      const mKey = `${uid}::${bareModel}`;
      const prev = this.modelBreakers.get(mKey) || { failures: 0, cooldownUntil: 0, kind: '', reason: '' };
      const hits = prev.failures + 1;
      const ttl = Math.min(MODEL_BLOCK_MAX_MS, MODEL_BLOCK_BASE_MS * Math.pow(2, Math.min(hits - 1, 2)));
      this.modelBreakers.set(mKey, {
        failures: hits,
        cooldownUntil: Date.now() + ttl,
        kind,
        reason: `11102 ${message}`
      });
      this._scheduleSaveState();
      console.warn(`[scheduler] 账号 ${uid} 模型 [${bareModel}] 11102 后端不支持，负缓存 ${Math.round(ttl / 3600000)}h`);
      return;
    }

    // 模型级软熔断：仅隔离当前账号下的特定模型，避免误杀其他可用模型
    if (
      bareModel &&
      (kind === ErrKind.NOT_FOUND || kind === ErrKind.SOFT_RATE || kind === ErrKind.SERVER)
    ) {
      const mKey = `${uid}::${bareModel}`;
      const mb = this.modelBreakers.get(mKey) || { failures: 0, cooldownUntil: 0, kind: '', reason: '' };
      mb.failures += 1;
      mb.kind = kind;
      mb.reason = message;

      let cooldownMs = 45000;
      if (kind === ErrKind.NOT_FOUND) {
        cooldownMs = 15 * 60 * 1000;
      } else if (kind === ErrKind.SOFT_RATE) {
        cooldownMs = Math.min(30000 * Math.pow(2, mb.failures - 1), 10 * 60 * 1000);
      } else if (kind === ErrKind.SERVER) {
        cooldownMs = Math.min(30000 * mb.failures, 180000);
      }

      mb.cooldownUntil = Date.now() + cooldownMs;
      this.modelBreakers.set(mKey, mb);
      this._scheduleSaveState();
      console.warn(`[scheduler] 账号 ${uid} 模型 [${bareModel}] 触发模型级软熔断 (${kind}), 冷却 ${Math.round(cooldownMs / 1000)}s: ${message}`);
      return;
    }

    // 未知/传输/客户端瞬态异常走 NoteFailures 连续 5 次阈值保护，不立刻踢出账号池
    if (!kind || kind === ErrKind.CLIENT || kind === 'unknown' || kind === 'network') {
      this.noteTransientFailure(uid, kind || 'transient', message);
      return;
    }

    // 账号级熔断
    this.consecutiveFails.delete(uid);
    const cb = this.circuitBreakers.get(uid) || { failures: 0, cooldownUntil: 0, kind: '', reason: '' };
    cb.failures += 1;
    cb.kind = kind;
    cb.reason = message;

    let cooldownMs = 60000;
    const acc = this.store.get(uid);
    const nick = acc?.account?.nickname || uid;

    switch (kind) {
      case ErrKind.SOFT_RATE:
        cooldownMs = Math.min(30000 * Math.pow(2, cb.failures - 1), 600000);
        break;
      case ErrKind.HARD_CREDIT:
        cooldownMs = 1800000;
        this._scheduleCreditCompensationRecovery(acc);
        break;
      case ErrKind.SESSION_DEAD:
        cooldownMs = 7200000;
        this.alertManager?.notifyAuthFailed(uid, nick, message);
        if (cb.failures >= 3 && typeof this.store.setAutoDisabled === 'function') {
          this.store.setAutoDisabled(uid, true, `凭证失效(401/12153): ${String(message).slice(0, 80)}`);
          this.alertManager?.notifyBan(uid, nick, '连续 401/12153 会话失效自动禁用');
        }
        break;
      case ErrKind.ACCOUNT_FAULT:
        cooldownMs = 43200000;
        if (typeof this.store.setAutoDisabled === 'function') {
          this.store.setAutoDisabled(uid, true, `账号异常(11140): ${String(message).slice(0, 80)}`);
        }
        this.alertManager?.notifyBan(uid, nick, message);
        break;
      case ErrKind.WAF_BLOCK:
        cooldownMs = 180000;
        this.wafIPGate.noteWaf(uid);
        break;
      default:
        cooldownMs = 45000;
    }

    cb.cooldownUntil = Date.now() + cooldownMs;
    this.circuitBreakers.set(uid, cb);
    this._scheduleSaveState();
    console.warn(`[scheduler] 账号 ${uid} 触发账号级熔断保护 (${kind}), 冷却时长 ${Math.round(cooldownMs / 1000)}s: ${message}`);
  }

  /**
   * 免费模型额度耗尽触发的模型级精准墙钟冷却（对齐 quota.reset_at 或次日 00:00 CST，上限 24h）
   */
  cooldownFreeQuotaModel(uid, resetAtMs = 0, model = '', reason = '') {
    const bare = stripModelRealm(model);
    if (!uid || !bare) return;
    const now = Date.now();
    const maxCap = now + 24 * 3600 * 1000;
    let until = resetAtMs && resetAtMs > now ? resetAtMs : getNextMidnightCSTMs(now);
    if (until > maxCap) until = maxCap;

    this.modelBreakers.set(`${uid}::${bare}`, {
      failures: 1,
      cooldownUntil: until,
      resetAt: until,
      kind: ErrKind.SOFT_RATE,
      reason: reason || 'free_quota_exhausted'
    });
    this._scheduleSaveState();
    console.warn(`[free-guard] 账号 ${uid} 免费模型 [${bare}] 额度耗尽，模型级锁定至 ${new Date(until).toISOString()}`);
  }

  /**
   * 当巡检发现账号重新获得有效积分余额（remain > 0）时自动解除积分不足引发的冷却/自动禁用（绝不覆盖 manualDisabled）
   */
  reenableIfCredits(uid, remain = 0) {
    if (!uid || Number(remain || 0) <= 0) return false;
    const acc = this.store.get(uid);
    if (!acc || acc.manualDisabled) return false;

    let changed = false;
    if (
      acc.disabled &&
      /credit|余额|11111|11112|402|quota/i.test(acc.disabledReason || '') &&
      typeof this.store.reviveAccount === 'function'
    ) {
      this.store.reviveAccount(uid);
      changed = true;
    }
    const cb = this.circuitBreakers.get(uid);
    if (cb && (cb.kind === ErrKind.HARD_CREDIT || /credit|余额|11111|11112|quota/i.test(cb.reason || ''))) {
      this.circuitBreakers.delete(uid);
      changed = true;
    }
    if (changed) {
      this._scheduleSaveState();
      console.log(`[scheduler] 账号 ${uid} 检测到可用余额 (${remain})，已自动解除积分冷却`);
    }
    return changed;
  }

  /**
   * 清除单个账号的账号级与模型级冷却状态
   */
  clearCooldown(uid) {
    if (!uid) return false;
    let cleared = this.circuitBreakers.delete(uid);
    this.consecutiveFails.delete(uid);
    const prefix = `${uid}::`;
    for (const key of this.modelBreakers.keys()) {
      if (key.startsWith(prefix)) {
        this.modelBreakers.delete(key);
        cleared = true;
      }
    }
    if (cleared) this._scheduleSaveState();
    return cleared;
  }

  /**
   * 一键清除所有账号及模型冷却状态
   */
  clearAllCooldowns() {
    const count = this.circuitBreakers.size + this.modelBreakers.size + this.routeModelBreakers.size;
    this.circuitBreakers.clear();
    this.modelBreakers.clear();
    this.routeModelBreakers.clear();
    this.consecutiveFails.clear();
    if (count > 0) this._scheduleSaveState();
    return count;
  }

  getCountsDetailed(realmFilter = null) {
    const now = Date.now();
    const list = this.store.getAll().filter((a) => !realmFilter || (a.auth?.realm || 'cn') === realmFilter);
    let total = 0;
    let healthy = 0;
    let cooling = 0;
    let disabled = 0;
    let manualDisabled = 0;
    let inFlightFull = 0;

    for (const acc of list) {
      total++;
      if (acc.manualDisabled) manualDisabled++;
      if (acc.disabled || acc.manualDisabled) {
        disabled++;
        continue;
      }
      const cb = this.circuitBreakers.get(acc.account.uid);
      if (cb && now < cb.cooldownUntil) {
        cooling++;
        continue;
      }
      if (this.getInFlight(acc.account.uid) >= this.getLimitForAccount(acc)) {
        inFlightFull++;
        continue;
      }
      healthy++;
    }
    return { total, healthy, cooling, disabled, manualDisabled, inFlightFull };
  }

  getPoolDiagnostics(bareModel = '', targetRealm = null) {
    const now = Date.now();
    const list = this.store.getAll().filter((a) => !targetRealm || (a.auth?.realm || 'cn') === targetRealm);
    let earliestResetAt = 0;
    let rateLimitedCount = 0;
    let disabledCount = 0;
    let busyCount = 0;

    for (const acc of list) {
      if (this.isAccountUnavailable(acc)) {
        disabledCount++;
        continue;
      }
      const uid = acc.account.uid;
      const cb = this.circuitBreakers.get(uid);
      const mb = bareModel ? this.modelBreakers.get(`${uid}::${stripModelRealm(bareModel)}`) : null;
      const coolingUntil = Math.max(cb && now < cb.cooldownUntil ? cb.cooldownUntil : 0, mb && now < mb.cooldownUntil ? mb.cooldownUntil : 0);
      if (coolingUntil > 0) {
        rateLimitedCount++;
        if (!earliestResetAt || coolingUntil < earliestResetAt) earliestResetAt = coolingUntil;
        continue;
      }
      if (this.getInFlight(uid) >= this.getLimitForAccount(acc)) {
        busyCount++;
      }
    }

    const isRateLimited = list.length > 0 && rateLimitedCount > 0 && rateLimitedCount + disabledCount >= list.length;
    return {
      total: list.length,
      disabled: disabledCount,
      rateLimited: rateLimitedCount,
      inFlightFull: busyCount,
      isRateLimited,
      earliestResetAt,
      retryAfterSec: earliestResetAt > now ? Math.ceil((earliestResetAt - now) / 1000) : 0,
      summary: `total=${list.length} disabled=${disabledCount} cooling=${rateLimitedCount} busy=${busyCount}`
    };
  }

  /**
   * 获取账号运行期诊断信息
   */
  getAccountDiagnostics(uid) {
    const acc = this.store.get(uid);
    const now = Date.now();
    const cb = this.circuitBreakers.get(uid);
    const coolingDown = !!(cb && now < cb.cooldownUntil);

    const modelCooldowns = [];
    const prefix = `${uid}::`;
    for (const [key, mb] of this.modelBreakers.entries()) {
      if (key.startsWith(prefix) && now < mb.cooldownUntil) {
        modelCooldowns.push({
          model: key.slice(prefix.length),
          kind: mb.kind,
          reason: mb.reason,
          cooldownUntil: mb.cooldownUntil,
          remainingSec: Math.ceil((mb.cooldownUntil - now) / 1000)
        });
      }
    }

    return {
      uid,
      disabled: !!acc?.disabled,
      disabledReason: acc?.disabledReason || '',
      manualDisabled: !!acc?.manualDisabled,
      manualDisabledReason: acc?.manualDisabledReason || '',
      inFlight: this.getInFlight(uid),
      limit: acc ? this.getLimitForAccount(acc) : this.maxInFlightCN,
      coolingDown,
      cooldownUntil: coolingDown ? cb.cooldownUntil : 0,
      cooldownRemainingSec: coolingDown ? Math.ceil((cb.cooldownUntil - now) / 1000) : 0,
      kind: coolingDown ? cb.kind : '',
      reason: coolingDown ? cb.reason : '',
      failures: cb?.failures || 0,
      modelCooldowns,
      stats: { ...this._getOrCreateStats(uid) }
    };
  }

  _getStickyUid(sessionKey, bareModel) {
    if (!sessionKey) return null;
    const key = `${sessionKey}::${bareModel || ''}`;
    const entry = this.stickyMap.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.stickyMap.delete(key);
      return null;
    }
    return entry.uid;
  }

  _setStickyUid(sessionKey, bareModel, uid) {
    if (!sessionKey || !uid) return;
    if (this.stickyMap.size > 2000) {
      const now = Date.now();
      for (const [k, v] of this.stickyMap.entries()) {
        if (now > v.expiresAt) this.stickyMap.delete(k);
      }
      if (this.stickyMap.size > 2000) {
        this.stickyMap.clear();
      }
    }
    this.stickyMap.set(`${sessionKey}::${bareModel || ''}`, {
      uid,
      expiresAt: Date.now() + STICKY_TTL_MS
    });
  }

  /**
   * 选出当前最佳可用账号候选序列（跳过手动/自动停用账号，融合 Sticky 亲和性、熔断状态与并发度）
   */
  pickCandidates(targetRealm = null, options = {}) {
    let accounts = this.store.getAll().filter((a) => !this.isAccountUnavailable(a));
    if (options.strictRealm && targetRealm) {
      accounts = accounts.filter((a) => (a.auth?.realm === 'global' ? 'global' : 'cn') === targetRealm);
    }
    if (accounts.length === 0) return [];

    const now = Date.now();
    const bareModel = stripModelRealm(options.bareModel || '');
    let stickyUid = this._getStickyUid(options.sessionKey, bareModel);
    const isFree = Boolean(options.isFree);
    const freeRealmsSet = options.freeRealms instanceof Set
      ? options.freeRealms
      : Array.isArray(options.freeRealms)
        ? new Set(options.freeRealms)
        : null;
    const cfg = this.configStore ? this.configStore.getAll() : {};
    const idlePerHour = Number(cfg.idleWeightPerHour ?? DEFAULT_IDLE_WEIGHT_PER_HOUR);
    const idleMax = Number(cfg.idleWeightMax ?? DEFAULT_IDLE_WEIGHT_MAX);
    const exploreInterval = Number(cfg.costExploreIntervalMs ?? DEFAULT_COST_EXPLORE_MS);

    let maxRemain = 0;
    let bestTier = 2;
    let hasTier1 = false;
    let hasHealthyCatalogFreeRealm = false;
    let hasUrgentExpiring = false;
    let minExpireAt = 0;

    for (const acc of accounts) {
      const uid = acc.account.uid;
      const realm = acc.auth?.realm === 'global' ? 'global' : 'cn';
      const c = this._getActiveCreditInfo(uid, now);
      if (c && c.remain > maxRemain) maxRemain = c.remain;

      const cb = this.circuitBreakers.get(uid);
      const mb = bareModel ? this.modelBreakers.get(`${uid}::${bareModel}`) : null;
      const cooling = (cb && now < cb.cooldownUntil) || (mb && now < mb.cooldownUntil);
      const full = this.getInFlight(uid) >= this.getLimitForAccount(acc);

      if (!cooling && !full && (!targetRealm || targetRealm === realm)) {
        if (freeRealmsSet && freeRealmsSet.has(realm)) {
          hasHealthyCatalogFreeRealm = true;
        }
        if (bareModel) {
          const { tier } = this.getModelCostTier(uid, bareModel, now);
          if (tier < bestTier) bestTier = tier;
          if (tier === 1) hasTier1 = true;
        }
        if (c && c.remain > 0) {
          const expAt = Number(c.earliestExpireAt > 0 ? c.earliestExpireAt : (c.nextExpireAt || 0));
          if (c.expiringRemain > 0 || expAt > 0) {
            hasUrgentExpiring = true;
            if (expAt > 0 && (!minExpireAt || expAt < minExpireAt)) {
              minExpireAt = expAt;
            }
          }
        }
      }
    }

    // 原版 Go 条件探索（首次发现 Tier 0 后开始计时，满 30 分钟探索 1 次未知 Tier 1 账号以发现新限免号）
    let exploreTier1 = false;
    if (exploreInterval > 0 && !isFree && !hasHealthyCatalogFreeRealm && bareModel && bestTier === 0 && hasTier1) {
      const expKey = `${targetRealm || ''}::${bareModel}`;
      const lastExp = this.exploreLast.get(expKey) || 0;
      if (!lastExp) {
        this.exploreLast.set(expKey, now);
      } else if (now - lastExp >= exploreInterval) {
        this.exploreLast.set(expKey, now);
        exploreTier1 = true;
      }
    }

    // 仅在无已知实测/目录免费账号（bestTier > 0 且无免费域）或未指定模型时，才优先消耗快过期积分；
    // 免费路由模型（isFree=true）也不抢占快过期账号
    const useExpiringPriority = !isFree && !hasHealthyCatalogFreeRealm && hasUrgentExpiring && (bestTier > 0 || !bareModel);
    if (stickyUid && useExpiringPriority && !this.hasMoreUrgentExpiring(stickyUid, '', targetRealm)) {
      // keep sticky if it belongs to the urgent expiring cohort
    } else if (stickyUid && useExpiringPriority) {
      stickyUid = null;
    }

    const EXPIRING_COHORT_MS = 3600 * 1000;
    const scored = accounts.map((acc) => {
      const uid = acc.account.uid;
      const isGlobal = acc.auth?.realm === 'global';
      const realm = isGlobal ? 'global' : 'cn';
      const inFlight = this.getInFlight(uid);
      const limit = this.getLimitForAccount(acc);

      let penalty = 0;

      // 1. 账号级冷却重罚
      const cb = this.circuitBreakers.get(uid);
      if (cb && now < cb.cooldownUntil) {
        penalty += 1000000;
      }

      // 2. 模型级软熔断重罚
      if (bareModel) {
        const mb = this.modelBreakers.get(`${uid}::${bareModel}`);
        if (mb && now < mb.cooldownUntil) {
          penalty += 800000;
        }
      }

      // 3. 槽位已满惩罚
      if (inFlight >= limit) {
        penalty += 500000;
      }

      // 4. 在途请求惩罚
      penalty += inFlight * 1000;

      // 5. 目标域偏好匹配（严禁跨域抢占）
      if (targetRealm && targetRealm !== realm) {
        penalty += 100000;
      }

      // 6. 实测免费与目录免费分层（Tier 0 已实测免费 / 目录免费域绝对优先，避免在免费模型上烧付费积分）
      const { tier, costPer1k } = bareModel
        ? this.getModelCostTier(uid, bareModel, now)
        : { tier: 1, costPer1k: 0 };
      if (bareModel) {
        if (exploreTier1 && tier === 1) {
          penalty -= 250000;
        } else if (tier === 0) {
          penalty -= 200000;
        } else if (tier === 1 && freeRealmsSet && freeRealmsSet.has(realm)) {
          penalty -= 150000;
        } else if (tier === 2) {
          penalty += 120000 + Math.min(50000, costPer1k * 100);
        }
      }

      // 7. 快过期积分与有限到期时间按到期先后绝对优先调度（仅在非免费/非 Tier0 时压倒常规余额与粘性）
      const creditInfo = this._getActiveCreditInfo(uid, now);
      const expAt = Number(
        creditInfo ? (creditInfo.earliestExpireAt > 0 ? creditInfo.earliestExpireAt : (creditInfo.nextExpireAt || 0)) : 0
      );
      const hasExpiring = Boolean(creditInfo && creditInfo.remain > 0 && (creditInfo.expiringRemain > 0 || expAt > 0));
      let inUrgentCohort = false;
      if (useExpiringPriority && hasExpiring && (!targetRealm || targetRealm === realm)) {
        penalty -= 50000;
        if (minExpireAt > 0) {
          if (expAt > 0 && expAt <= minExpireAt + EXPIRING_COHORT_MS) {
            penalty -= 20000;
            inUrgentCohort = true;
          } else if (expAt > 0) {
            const diffHours = Math.max(0, (expAt - minExpireAt) / 3600000);
            penalty -= Math.max(500, 15000 - diffHours * 5);
          }
        } else {
          inUrgentCohort = true;
        }
        const expAmt = creditInfo.expiringRemain > 0 ? creditInfo.expiringRemain : creditInfo.remain;
        const expRatio = Math.min(1, expAmt / creditInfo.remain);
        penalty -= expRatio * 500;
      }

      // 非免费模型下，已知缓存余量为 0 的账号后置
      if (!isFree && !(freeRealmsSet && freeRealmsSet.has(realm)) && tier > 0 && creditInfo && creditInfo.remain <= 0) {
        penalty += 30000;
      }

      // 8. Sticky 会话亲和奖励
      if (stickyUid && uid === stickyUid && (!useExpiringPriority || inUrgentCohort)) {
        penalty -= 500;
      }

      // 9. 常规余额比例权重
      if (creditInfo && creditInfo.remain > 0 && maxRemain > 0) {
        penalty -= (creditInfo.remain / maxRemain) * 120;
      }

      // 10. 原版 Go 闲置补偿 (idleWeight)：久未使用的账号获得权重加成，防止单号被反复打干
      if (idleMax > 0 && idlePerHour > 0) {
        const lastUsed = this.lastUsedAt.get(uid) || 0;
        const idleScore = lastUsed <= 0
          ? idleMax
          : Math.min(idleMax, Math.max(0, (now - lastUsed) / 3600000) * idlePerHour);
        penalty -= idleScore * 20;
      }

      // 11. 并发防撞号短窗（100ms 内刚被选中过的账号适度让路）
      const lastPicked = this.lastUsedAt.get(uid) || 0;
      if (lastPicked > 0 && now - lastPicked < MIN_PICK_GAP_MS) {
        penalty += 120;
      }

      // 12. 轻微主号微调（不再压倒闲置补偿）
      if (uid === this.store.activeUid) {
        penalty -= 10;
      }

      return { account: acc, score: penalty, seq: this.usedSeq.get(uid) || 0 };
    });

    scored.sort((a, b) => (a.score !== b.score ? a.score - b.score : a.seq - b.seq));
    return scored.map((s) => s.account);
  }

  /**
   * 执行带模型级软熔断、并发排队与自动轮换的请求执行流
   */
  async executeWithFailover(model, reqFn, options = {}) {
    const rawModel = String(model || '');
    const targetRealm = rawModel.startsWith('global:') ? 'global' : rawModel.startsWith('cn:') ? 'cn' : null;
    const bareModel = stripModelRealm(rawModel);
    const { queueTimeoutMs } = this._getLimits();
    const waitMs = options.queueTimeoutMs ?? queueTimeoutMs;

    const allEnabled = this.store.getAll().filter((a) => !this.isAccountUnavailable(a));
    if (allEnabled.length === 0) {
      throw new Error('当前无可用启用账号，请在设置中添加或启用至少一个 WorkBuddy / CodeBuddy 账号');
    }

    if (this.wafIPGate.active()) {
      const wafErr = new Error('waf ip-level block: upstream firewall is blocking the gateway IP, rotation stopped');
      wafErr.status = 403;
      wafErr.kind = ErrKind.WAF_BLOCK;
      wafErr.code = 'waf_ip_blocked';
      throw wafErr;
    }

    const strictRealm = Boolean(
      options.strictRealm ||
      (targetRealm && options.isFree) ||
      (targetRealm && options.hasBackupCandidate) ||
      (targetRealm === 'global' && bareModel.endsWith('-sg'))
    );
    const pickOpts = {
      sessionKey: options.sessionKey,
      bareModel,
      isFree: Boolean(options.isFree),
      freeRealms: options.freeRealms,
      strictRealm
    };
    let candidates = this.pickCandidates(targetRealm, pickOpts);
    if (strictRealm && targetRealm && candidates.length === 0) {
      const realmLabel = targetRealm === 'global' ? '国际版 (Global)' : '国内版 (CN)';
      const realmAll = this.store.getAll().filter((a) => (a.auth?.realm === 'global' ? 'global' : 'cn') === targetRealm);
      if (realmAll.length === 0) {
        const noRealmErr = new Error(`当前未绑定任何${realmLabel}账号，无法调用 ${rawModel}，请先授权或导入${realmLabel}账号`);
        noRealmErr.status = 503;
        throw noRealmErr;
      }
      const reasons = realmAll
        .map((a) => a.manualDisabledReason || a.disabledReason || '已停用')
        .filter(Boolean)
        .slice(0, 2)
        .join('; ');
      const disErr = new Error(`当前${realmLabel}账号均处于停用状态 (${reasons || 'disabled'})，请在控制台启用/复活或重新授权`);
      disErr.status = 503;
      throw disErr;
    }
    // 若客户端传裸名（如 deepseek-v4.1-flash）且存在免费域（如 global），当免费域尚有非冷却账号时，
    // 优先在免费域内排队等待，避免高并发瞬间溢出打到收费域（cn）白白扣积分。
    let activeTargetRealm = targetRealm;
    if (!targetRealm && !strictRealm && Array.isArray(options.freeRealms) && options.freeRealms.length > 0) {
      const freeSet = new Set(options.freeRealms);
      const healthyFreeCands = candidates.filter(
        (a) => freeSet.has(a.auth?.realm === 'global' ? 'global' : 'cn') && !this.isCoolingDown(a.account.uid, bareModel)
      );
      if (healthyFreeCands.length > 0) {
        candidates = healthyFreeCands;
        if (options.freeRealms.length === 1) {
          activeTargetRealm = options.freeRealms[0];
          pickOpts.strictRealm = true;
        }
      }
    }
    if (options.isFree || options.hasBackupCandidate) {
      const nonCooling = candidates.filter((a) => !this.isCoolingDown(a.account.uid, bareModel));
      if (nonCooling.length > 0) {
        candidates = nonCooling;
      } else if (options.hasBackupCandidate || candidates.every((a) => this.isCoolingDown(a.account.uid, bareModel))) {
        // 免费/多模型队列下当前候选全部处于冷却保护期（或目标域均冷却），立即失败交由上层切换下一个免费模型，绝不硬撞冷却账号或跨区打付费号
        const diag = this.getPoolDiagnostics(bareModel, strictRealm ? targetRealm : null);
        const fastErr = new Error(diag.summary ? `model ${bareModel || rawModel} cooling down (${diag.summary})` : 'all accounts cooling down');
        fastErr.status = diag.isRateLimited ? 429 : 503;
        fastErr.kind = ErrKind.SOFT_RATE;
        throw fastErr;
      }
    }
    let lastError = null;
    const attempted = new Set();

    const tryAccount = async (account, lease = null) => {
      attempted.add(account.account.uid);
      try {
        const result = await reqFn(account);

        if (result && result.ok === false) {
          this.recordFailure(account, result.kind, result.message, bareModel);
          this.release(account, lease);
          const err = new Error(result.message);
          err.status = result.status;
          err.kind = result.kind;
          err.nonRetryable = (
            result.kind === ErrKind.CONTENT_BLOCKED ||
            result.kind === ErrKind.BAD_PARAMS ||
            result.kind === ErrKind.PROMPT_TOO_LONG ||
            result.kind === ErrKind.IMAGE_INVALID
          );
          if (err.nonRetryable) {
            throw err;
          }
          if (result.kind === ErrKind.WAF_BLOCK && this.wafIPGate.active()) {
            err.code = 'waf_ip_blocked';
            throw err;
          }
          if (
            result.kind === ErrKind.SOFT_RATE ||
            result.kind === ErrKind.HARD_CREDIT ||
            result.kind === ErrKind.SESSION_DEAD ||
            result.kind === ErrKind.NOT_FOUND ||
            result.kind === ErrKind.MODEL_BLOCKED ||
            result.kind === ErrKind.ACCOUNT_FAULT ||
            result.kind === ErrKind.WAF_BLOCK ||
            result.kind === ErrKind.SERVER
          ) {
            lastError = err;
            console.log(`[scheduler] 账号 ${account.account.uid} [${bareModel || rawModel}] 遇 ${result.kind}，自动切换下一个账号...`);
            return null;
          }
          throw err;
        }

        if (result?.degradedTriggered) {
          this.degradeGate.trigger();
        }
        this.recordSuccess(account, bareModel);
        if (options.sessionKey) {
          this._setStickyUid(options.sessionKey, bareModel, account.account.uid);
        }
        return {
          ...result,
          account,
          release: () => this.release(account, lease)
        };
      } catch (err) {
        if (err.nonRetryable) {
          this.release(account, lease);
          throw err;
        }
        const errKind = err.kind || ErrKind.CLIENT;
        this.recordFailure(account, errKind, err.message, bareModel);
        this.release(account, lease);
        lastError = err;
        if (err.code === 'waf_ip_blocked') throw err;
        console.warn(`[scheduler] 账号 ${account.account.uid} 调用异常 (${errKind})，尝试容灾轮换:`, err.message);
        return null;
      }
    };

    for (const account of candidates) {
      if (this.wafIPGate.active()) break;
      const lease = this.acquireLease(account);
      if (!lease) {
        continue;
      }
      const res = await tryAccount(account, lease);
      if (res) return res;
    }

    // 若尚未尝试任何账号且确实存在非冷却但并发满载的账号，才进入并发等待队列（无健康号时不空等 60s）
    const hasNonCoolingBusy = candidates.some((a) => !this.isCoolingDown(a.account.uid, bareModel));
    if (attempted.size === 0 && waitMs > 0 && hasNonCoolingBusy) {
      const queued = await this.acquireWithQueue(() => {
        return this.pickCandidates(activeTargetRealm, pickOpts).filter(
          (a) => !this.isCoolingDown(a.account.uid, bareModel)
        );
      }, waitMs, true);

      if (queued) {
        const queuedAcc = queued.acc || queued;
        const queuedLease = queued.lease || null;
        const res = await tryAccount(queuedAcc, queuedLease);
        if (res) return res;
      }
    }

    const diag = this.getPoolDiagnostics(bareModel, strictRealm ? targetRealm : null);
    if (diag.isRateLimited) {
      this.alertManager?.notifyAllCooling(targetRealm || 'all', bareModel || rawModel);
      let sampleReason = '';
      for (const acc of candidates) {
        const uid = acc.account.uid;
        const cb = this.circuitBreakers.get(uid);
        const mb = bareModel ? this.modelBreakers.get(`${uid}::${bareModel}`) : null;
        const r = cb?.reason || mb?.reason || '';
        if (r) {
          sampleReason = String(r).slice(0, 120);
          break;
        }
      }
      const realmTag = targetRealm === 'global' ? '国际版 (Global) ' : targetRealm === 'cn' ? '国内版 (CN) ' : '';
      const waitHint = diag.retryAfterSec > 0 ? `，预计 ${diag.retryAfterSec}s 后恢复` : '';
      const reasonHint = sampleReason ? ` [最近原因: ${sampleReason}]` : '';
      const err = lastError || new Error(`${realmTag}账号均处于冷却保护期${waitHint}${reasonHint}`);
      if (!err.status || err.status >= 500) err.status = 429;
      if (diag.retryAfterSec > 0) err.retryAfterSec = diag.retryAfterSec;
      throw err;
    }

    const realmTag = targetRealm === 'global' ? '国际版 (Global) ' : targetRealm === 'cn' ? '国内版 (CN) ' : '';
    throw lastError || new Error(`${realmTag}可用账号均并发占满或处于冷却保护期 (${diag.summary})，请稍后重试`);
  }

  /**
   * 同步全池非禁用账号（包含 CN 与 global 域）实时积分与快过期额度，确保快过期调度梯队始终最新
   */
  async syncAllCredits() {
    if (!this.client || typeof this.client.fetchBalance !== 'function') {
      return { total: 0, synced: 0, failed: 0 };
    }
    const accounts = this.store.getAll().filter((a) => !a.disabled && a.auth?.accessToken);
    let synced = 0;
    let failed = 0;
    for (const acc of accounts) {
      const uid = acc.account?.uid;
      if (!uid) continue;
      try {
        const bal = await this.client.fetchBalance(acc);
        const soonHrs = Number(this.configStore?.get?.('expiringSoonHours') || 168);
        const buckets = this._extractExpiringBuckets(bal.packages, soonHrs);
        const allBuckets = this._extractAllExpireBuckets(bal.packages);
        this.updateAccountCredits(uid, bal.remain, bal.expiringRemain, bal.earliestExpireAt, buckets, bal.nextExpireAt, allBuckets);
        acc.balance = bal;
        this.reenableIfCredits(uid, bal.remain);
        synced++;
      } catch (_) {
        failed++;
      }
      await new Promise((r) => setTimeout(r, 200));
    }
    this.store?.save?.();
    return { total: accounts.length, synced, failed };
  }

  /**
   * 账号遇到积分耗尽 (HARD_CREDIT) 时异步触发官方补偿/礼包/签到与余额刷新抢救
   */
  _scheduleCreditCompensationRecovery(account) {
    const uid = account?.account?.uid;
    if (!uid || !this.client || typeof this.client.fetchBalance !== 'function') return;
    if (this.store?.skipDiscovery) return;
    const cfg = this.configStore ? this.configStore.getAll() : {};
    if (cfg.autoCheckin === false) return;
    const now = Date.now();
    const last = this._compRecoveryAt.get(uid) || 0;
    if (now - last < COMP_RECOVERY_COOLDOWN_MS) return;
    this._compRecoveryAt.set(uid, now);

    Promise.resolve()
      .then(() => this.recoverCreditWithCompensation(account))
      .catch(() => {});
  }

  async recoverCreditWithCompensation(account) {
    const uid = account?.account?.uid;
    if (!uid || !account.auth?.accessToken) return { recovered: false, remain: 0 };
    if (account.auth?.realm === 'global') {
      try { await claimGlobalTrial(account, this.client); } catch (_) {}
    } else {
      const proxyFn = (u, o) => fetchWithAutoProxy(u, o, account, this.client);
      try { await performCheckin(account, proxyFn); } catch (_) {}
      try { await claimGift(account, proxyFn); } catch (_) {}
      try { await claimCompensation(account, proxyFn); } catch (_) {}
    }
    try {
      const bal = await this.client.fetchBalance(account);
      const soonHrs = Number(this.configStore?.get?.('expiringSoonHours') || 168);
      const buckets = this._extractExpiringBuckets(bal.packages, soonHrs);
      const allBuckets = this._extractAllExpireBuckets(bal.packages);
      this.updateAccountCredits(uid, bal.remain, bal.expiringRemain, bal.earliestExpireAt, buckets, bal.nextExpireAt, allBuckets);
      account.balance = bal;
      this.store?.save?.();
      const revived = this.reenableIfCredits(uid, bal.remain);
      return { recovered: Boolean(revived || bal.remain > 0), remain: bal.remain };
    } catch (_) {
      return { recovered: false, remain: 0 };
    }
  }

  /**
   * 每日开机补偿兜底：错过整点排程时，启动后对全池启用账号执行当日一次全套福利与活动补偿领取
   */
  async runDailyWelfareCatchup(force = false) {
    const { date } = getCSTDateHour();
    if (!force && this._welfareCatchupDate === date) {
      return { skipped: true, date };
    }
    this._welfareCatchupDate = date;
    this._scheduleSaveState();
    return this.runAllWelfare();
  }

  /**
   * 批量刷新全部账号 Token（主动续期）
   */
  async refreshAllTokens(onlyExpiringSoon = false) {
    if (!this.client) {
      return { total: 0, refreshed: 0, skipped: 0, failed: 0, results: [] };
    }
    const accounts = this.store.getAll();
    const now = Date.now();
    let refreshed = 0;
    let skipped = 0;
    let failed = 0;
    const results = [];

    for (const acc of accounts) {
      const uid = acc.account?.uid;
      if (!acc.auth?.refreshToken) {
        skipped++;
        results.push({ uid, status: 'skipped', reason: 'no_refresh_token' });
        continue;
      }
      const expAt = acc.auth?.expiresAt || 0;
      if (onlyExpiringSoon && expAt > 0 && expAt - now > TOKEN_REFRESH_WINDOW_MS) {
        skipped++;
        results.push({ uid, status: 'skipped', reason: 'still_fresh' });
        continue;
      }
      try {
        await this.client.refreshToken(acc);
        this.store.upsert(acc);
        // 若此前因凭证失效处于冷却，立即恢复可用
        const cb = this.circuitBreakers.get(uid);
        if (cb && cb.kind === ErrKind.SESSION_DEAD) {
          this.circuitBreakers.delete(uid);
        }
        refreshed++;
        results.push({ uid, status: 'refreshed' });
      } catch (err) {
        failed++;
        results.push({ uid, status: 'failed', error: err.message });
      }
      await new Promise((r) => setTimeout(r, 300));
    }

    return { total: accounts.length, refreshed, skipped, failed, results };
  }

  /**
   * 保活巡检：仅刷新即将过期（2 小时内）或缺失过期时间的账号
   */
  async refreshKeepalive() {
    return this.refreshAllTokens(true);
  }

  /**
   * 对所有国内账号批量巡检猫猫旅行（领养、领奖、派出）
   */
  async runAllTravel() {
    const accounts = this.store.getAll().filter((a) => !a.disabled && a.auth?.realm !== 'global');
    const results = [];
    for (const acc of accounts) {
      try {
        const res = await runTravelForAccount(acc);
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ...res });
      } catch (err) {
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, status: 'error', error: err.message });
      }
      await new Promise((r) => setTimeout(r, 800));
    }
    await this.syncAllCredits().catch(() => {});
    return results;
  }

  recordCheckinResult(uid, res) {
    if (!uid || !res) return;
    const todayCST = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
    const ok = Boolean(res.ok || res.status === 'OK' || res.status === 'SUCCESS' || res.status === 'ALREADY');
    this.checkinRecords.set(uid, {
      date: todayCST,
      ok,
      status: res.status || (ok ? 'SUCCESS' : 'FAIL'),
      message: res.message || res.error || '',
      updatedAt: Date.now()
    });
    this._scheduleSaveState();
  }

  recordCheckinRun(trigger, results = []) {
    const todayCST = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
    let ok = 0, already = 0, fail = 0, skipped = 0;
    const details = [];
    for (const r of results) {
      const st = String(r.status || '').toUpperCase();
      if (st === 'ALREADY') already++;
      else if (st === 'SKIPPED') skipped++;
      else if (r.ok || st === 'OK' || st === 'SUCCESS') ok++;
      else fail++;
      details.push({ uid: r.uid, nickname: r.nickname || '', status: r.status || (r.ok ? 'OK' : 'FAIL'), message: r.message || r.error || '' });
    }
    this.checkinHistory.push({ dateCST: todayCST, at: Date.now(), trigger, total: results.length, ok, already, fail, skipped, details });
    if (this.checkinHistory.length > 60) {
      this.checkinHistory = this.checkinHistory.slice(-60);
    }
    this._scheduleSaveState();
  }

  hasPendingCNCheckinToday() {
    const todayCST = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
    let pending = 0;
    for (const acc of this.store.getAll()) {
      if (acc.disabled || acc.auth?.realm === 'global' || !acc.auth?.accessToken) continue;
      const rec = this.checkinRecords.get(acc.account.uid);
      if (rec && rec.date === todayCST && rec.ok) continue;
      pending++;
    }
    return pending;
  }

  /**
   * 对全量账号批量吃满全套福利（签到+活跃+礼包+补偿+猫猫+连登+抽奖）
   */
  async runAllWelfare() {
    const accounts = this.store.getAll().filter((a) => !a.disabled);
    const results = [];
    for (const acc of accounts) {
      try {
        const res = await claimAllWelfare(acc);
        const chkRes = res?.checkinStatus
          ? { ok: res.checkinStatus === 'OK' || res.checkinStatus === 'ALREADY', status: res.checkinStatus, message: res.checkinMessage || '' }
          : null;
        if (chkRes) this.recordCheckinResult(acc.account.uid, chkRes);
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ok: chkRes ? chkRes.ok : true, status: chkRes?.status || 'OK', ...res });
      } catch (err) {
        this.recordCheckinResult(acc.account.uid, { ok: false, status: 'ERROR', message: err.message });
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ok: false, status: 'error', error: err.message });
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
    this.recordCheckinRun('auto_welfare', results);
    await this.syncAllCredits().catch(() => {});
    return results;
  }

  /**
   * 对全量账号批量执行每日签到
   */
  async runAllSignin(onlyPending = false, trigger = 'manual') {
    const todayCST = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
    const accounts = this.store.getAll().filter((a) => !a.disabled);
    const results = [];
    for (const acc of accounts) {
      if (acc.auth?.realm === 'global') {
        const sk = { uid: acc.account.uid, nickname: acc.account.nickname, ok: true, status: 'SKIPPED', message: '国际版无每日签到活动' };
        this.recordCheckinResult(acc.account.uid, sk);
        results.push(sk);
        continue;
      }
      if (onlyPending) {
        const rec = this.checkinRecords.get(acc.account.uid);
        if (rec && rec.date === todayCST && rec.ok) continue;
      }
      try {
        const res = await performCheckin(acc);
        this.recordCheckinResult(acc.account.uid, res);
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ...res });
      } catch (err) {
        const er = { ok: false, status: 'ERROR', message: err.message };
        this.recordCheckinResult(acc.account.uid, er);
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ...er });
      }
      await new Promise((r) => setTimeout(r, 500));
    }
    if (!onlyPending || results.length > 0) {
      this.recordCheckinRun(trigger, results);
    }
    await this.syncAllCredits().catch(() => {});
    return results;
  }

  /**
   * 对所有国内账号批量执行全量成长任务与活动领奖
   */
  async runAllTasks() {
    const accounts = this.store.getAll().filter((a) => !a.disabled && a.auth?.realm !== 'global');
    const results = [];
    for (const acc of accounts) {
      try {
        const res = await runAllGrowthTasks(acc);
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ok: true, result: res });
      } catch (err) {
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ok: false, error: err.message });
      }
      await new Promise((r) => setTimeout(r, 800));
    }
    return results;
  }

  /**
   * 对所有国内账号批量执行开学季活动（领任务 + 自动点灯 + 领积分 + 大转盘抽奖，保留手动停用账号参与）
   */
  async runAllSchool(options = {}) {
    const accounts = this.store.getAll().filter((a) => !a.disabled && a.auth?.realm !== 'global');
    const results = [];
    for (const acc of accounts) {
      try {
        const res = await runSchoolActivity(acc, options);
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ...res });
      } catch (err) {
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ok: false, error: err.message });
      }
      await new Promise((r) => setTimeout(r, 800));
    }
    return results;
  }

  /**
   * 对所有国内账号在 CST 23:00-08:00 窗口批量执行「深夜猫猫 / black_cat」任务
   */
  async runAllNightCat(now = new Date()) {
    if (!isCSTNightWindow(now)) {
      return [];
    }
    const accounts = this.store.getAll().filter((a) => !a.disabled && a.auth?.realm !== 'global');
    const results = [];
    for (const acc of accounts) {
      try {
        const res = await runNightCatTask(acc);
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ...res });
      } catch (err) {
        results.push({ uid: acc.account.uid, nickname: acc.account.nickname, ok: false, error: err.message });
      }
      await new Promise((r) => setTimeout(r, 500));
    }
    return results;
  }

  async _runScheduledHourTick() {
    const cfg = this.configStore ? this.configStore.getAll() : {};
    const sched = cfg.schedule || {};
    const { hour, slot } = getCSTDateHour();

    const oncePerSlot = (tag, fn) => {
      const key = `${tag}:${slot}`;
      if (this._executedScheduleSlots.has(key)) return;
      this._executedScheduleSlots.add(key);
      if (this._executedScheduleSlots.size > 200) {
        const first = this._executedScheduleSlots.keys().next().value;
        this._executedScheduleSlots.delete(first);
      }
      Promise.resolve().then(fn).catch((e) => console.warn(`[scheduler] 定时排程(${tag})异常:`, e.message));
    };

    if (sched.checkinEnabled !== false && cfg.autoCheckin !== false && (sched.checkinHours || [0, 9, 13, 18, 21]).includes(hour)) {
      oncePerSlot('checkin', () => this.runAllWelfare());
    }
    if (sched.travelEnabled !== false && cfg.autoTravel !== false && (sched.travelHours || [9, 21]).includes(hour)) {
      oncePerSlot('travel', () => this.runAllTravel());
    }
    if (sched.tasksEnabled !== false && cfg.autoTasks !== false && (sched.tasksHours || [11]).includes(hour)) {
      oncePerSlot('tasks', () => this.runAllTasks());
    }
    if (sched.schoolEnabled !== false && (sched.schoolHours || [12]).includes(hour)) {
      oncePerSlot('school', () => this.runAllSchool());
    }
    if (sched.catEnabled !== false && (sched.catHours || [1]).includes(hour) && isCSTNightWindow()) {
      oncePerSlot('nightcat', () => this.runAllNightCat());
    }
    if (sched.keepaliveEnabled !== false && cfg.autoRefreshToken !== false && (sched.keepaliveHours || [22]).includes(hour)) {
      oncePerSlot('keepalive', () => this.refreshAllTokens(false));
    }
  }

  /**
   * 启动后台自动化排程任务（定时小时排程 + 保活刷新 + 兜底巡检 + auths 热监听）
   */
  startAutoRoutines(intervalMs = 2 * 60 * 60 * 1000) {
    this.store?.startAuthDirWatch?.(5000);

    if (!this.scheduleTimer) {
      this.scheduleTimer = setInterval(() => {
        this._runScheduledHourTick().catch(() => {});
      }, SCHEDULE_TICK_MS);
      if (this.scheduleTimer.unref) this.scheduleTimer.unref();
    }

    if (!this.autoTimer) {
      console.log(`[scheduler] 启动后台自动化排程：定时整点任务与 Token 保活 (兜底巡检 ${Math.round(intervalMs / 60000)} 分钟)`);
      this.autoTimer = setInterval(async () => {
        const cfg = this.configStore ? this.configStore.getAll() : {};
        try {
          if (cfg.autoCheckin !== false) {
            await this.runAllWelfare();
          } else if (cfg.autoTravel !== false) {
            await this.runAllTravel();
          }
        } catch (e) {
          console.warn('[scheduler] 自动福利/旅行巡检异常:', e.message);
        }
      }, intervalMs);
      if (this.autoTimer.unref) this.autoTimer.unref();
    }

    if (!this.creditSyncTimer) {
      this.creditSyncTimer = setInterval(() => {
        this.syncAllCredits().catch(() => {});
      }, 30 * 60 * 1000);
      if (this.creditSyncTimer.unref) this.creditSyncTimer.unref();
    }

    if (!this.checkinRetryTimer) {
      this.checkinRetryTimer = setInterval(async () => {
        const cfg = this.configStore ? this.configStore.getAll() : {};
        if (cfg.autoCheckin === false || cfg.schedule?.checkinEnabled === false) return;
        const pending = this.hasPendingCNCheckinToday();
        if (pending > 0) {
          console.log(`[scheduler] 自动补签巡检：发现 ${pending} 个 CN 账号今日尚未成功签到，执行补签...`);
          await this.runAllSignin(true, 'auto_retry').catch(() => {});
        }
      }, 30 * 60 * 1000);
      if (this.checkinRetryTimer.unref) this.checkinRetryTimer.unref();
    }

    if (!this.keepaliveTimer) {
      this.keepaliveTimer = setInterval(async () => {
        const cfg = this.configStore ? this.configStore.getAll() : {};
        if (cfg.autoRefreshToken === false) return;
        try {
          await this.refreshKeepalive();
        } catch (e) {
          console.warn('[scheduler] Token 保活刷新异常:', e.message);
        }
      }, KEEPALIVE_INTERVAL_MS);
      if (this.keepaliveTimer.unref) this.keepaliveTimer.unref();
    }
  }

  /**
   * 停止后台自动化排程与保活定时器
   */
  stopAutoRoutines() {
    this.store?.stopAuthDirWatch?.();
    if (this._stateSaveTimer) {
      this.flushState();
    }
    if (this.scheduleTimer) {
      clearInterval(this.scheduleTimer);
      this.scheduleTimer = null;
    }
    if (this.checkinRetryTimer) {
      clearInterval(this.checkinRetryTimer);
      this.checkinRetryTimer = null;
    }
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
    if (this.creditSyncTimer) {
      clearInterval(this.creditSyncTimer);
      this.creditSyncTimer = null;
    }
    if (this.keepaliveTimer) {
      clearInterval(this.keepaliveTimer);
      this.keepaliveTimer = null;
    }
    // 清理未完成的排队等待者
    const pending = this.waiters.splice(0, this.waiters.length);
    for (const w of pending) {
      clearTimeout(w.timer);
      w.resolve(false);
    }
  }
}
