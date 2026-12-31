/**
 * client.js - WorkBuddy / CodeBuddy 统一高可用出站协议客户端
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {
  CN_CHAT_BASE,
  CN_BILLING_BASE,
  GLOBAL_BASE,
  CHAT_COMPLETIONS_PATH,
  TOKEN_REFRESH_PATH,
  ENTERPRISE_MODELS_PATH,
  ENTERPRISE_MODELS_FALLBACK_PATH,
  CN_MODELS_PATH,
  V3_CONFIG_PATH,
  BILLING_METER_PATH_CN,
  BILLING_METER_PATH_GLOBAL,
  ErrKind,
  parseCreditMultiplier
} from '../constants.js';
import { prepareOutboundPayload, DEGRADED_SYSTEM_PROMPT } from './payload.js';
import { prepareMessagesWithVision } from './vision.js';
import { isVideoModel, executeVideoChatBridge } from './video.js';
import { isInvalidImageData, isModelBlockedBody } from './hint.js';
import { ModelCatalogEnricher } from './model-catalog.js';
import { detectSystemProxy, proxyFetch } from './proxy-fetch.js';
import { claimGlobalTrial } from './trial.js';

const CLIENT_VERSION = '5.11.3';
const CLI_VERSION = '2.176.0';
const DEFAULT_GZIP_MIN_BYTES = 32768;

function deriveAccountStableID(uid, purpose) {
  return crypto.createHash('sha256').update(`wb2a:${purpose}:${uid || ''}`).digest('hex').slice(0, 36);
}

function isValidHexTrace(s) {
  return typeof s === 'string' && /^[0-9a-f]{16}$|^[0-9a-f]{32}$/i.test(s);
}

function formatCSTDateTime(ms) {
  const d = new Date(ms + 8 * 3600 * 1000);
  return `${d.toISOString().slice(0, 10)} ${d.toISOString().slice(11, 19)}`;
}

function parseCSTDateMs(str) {
  const s = String(str || '').trim().replace(/\//g, '-');
  if (!s) return NaN;
  const normalized = s.replace(/\.\d+$/, '');
  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/.test(normalized)) {
    return Date.parse(`${normalized.replace(' ', 'T')}+08:00`);
  }
  return Date.parse(s);
}

export class UpstreamClient {
  constructor(options = {}) {
    this.configStore = options.configStore || null;
    this.proxy = options.proxy || process.env.HTTPS_PROXY || process.env.HTTP_PROXY || '';
    this.customUA = options.userAgent || '';
    this.onTokenRefresh = options.onTokenRefresh || null;
    this.deviceTokenPath = options.deviceTokenPath || process.env.WB_DEVICE_TOKEN_FILE || '';
    this.gzipMinBytes = options.gzipMinBytes ?? DEFAULT_GZIP_MIN_BYTES;
    this._deviceTokenCache = { path: '', token: '', readAt: 0 };
    this.modelCatalog = options.modelCatalog || new ModelCatalogEnricher({ dshHome: options.dshHome });
    this.refreshFlights = new Map();
    this._proxyAgents = new Map();
    this._proxyOffsets = new Map();
  }

  _parseProxyList(raw) {
    return String(raw || '')
      .split(/[,;\r\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  _expandProxyTemplate(proxyUrl, uid) {
    if (!proxyUrl || !proxyUrl.includes('{uid}')) return proxyUrl;
    const safe = String(uid || '').trim().replace(/[^a-zA-Z0-9_-]/g, '_') || 'default';
    return proxyUrl.replaceAll('{uid}', safe);
  }

  _effectiveProxiesForAccount(account) {
    const uid = String(account?.account?.uid || '').trim();
    const acctRaw = String(account?.proxy || account?.auth?.proxy || '').trim();
    if (acctRaw) {
      return this._parseProxyList(acctRaw).map((p) => this._expandProxyTemplate(p, uid));
    }
    const isGlobal = account?.auth?.realm === 'global';
    const allRealms =
      this.configStore?.get?.('proxyPoolAllRealms') === true ||
      process.env.PROXY_POOL_ALL_REALMS === '1' ||
      String(process.env.PROXY_POOL_ALL_REALMS || '').toLowerCase() === 'true';
    if (!isGlobal && !allRealms) {
      const fallback = String(this.configStore?.get?.('proxy') || this.proxy || '').trim();
      return fallback ? [this._expandProxyTemplate(fallback, uid)] : [];
    }
    const poolRaw =
      this.configStore?.get?.('proxyPool') ||
      process.env.PROXY_POOL ||
      process.env.WB2A_PROXY_POOL ||
      '';
    const pool = Array.isArray(poolRaw)
      ? poolRaw.map((s) => String(s || '').trim()).filter(Boolean)
      : this._parseProxyList(poolRaw);
    if (pool.length > 0) {
      let hash = 2166136261;
      for (let i = 0; i < uid.length; i++) {
        hash ^= uid.charCodeAt(i);
        hash = Math.imul(hash, 16777619) >>> 0;
      }
      const start = uid ? hash % pool.length : 0;
      const out = [];
      for (let i = 0; i < pool.length; i++) {
        out.push(this._expandProxyTemplate(pool[(start + i) % pool.length], uid));
      }
      return out;
    }
    const fallback = String(this.configStore?.get?.('proxy') || this.proxy || '').trim();
    if (fallback) return [this._expandProxyTemplate(fallback, uid)];
    // 国际版 (global) 在未显式配置代理时，自动读取 Windows 系统代理或系统环境变量，开箱即用；CN 保持直连
    if (isGlobal) {
      const sysProxy = detectSystemProxy();
      if (sysProxy) return [sysProxy];
    }
    return [];
  }

  _proxyForAccount(account) {
    const list = this._effectiveProxiesForAccount(account);
    if (list.length === 0) return '';
    const uid = String(account?.account?.uid || '').trim();
    if (list.length === 1 || !uid) return list[0];
    const offset = this._proxyOffsets.get(uid) || 0;
    return list[offset % list.length];
  }

  rotateProxyForAccount(account) {
    const uid = String(account?.account?.uid || '').trim();
    const list = this._effectiveProxiesForAccount(account);
    if (!uid || list.length <= 1) return false;
    const next = ((this._proxyOffsets.get(uid) || 0) + 1) % list.length;
    this._proxyOffsets.set(uid, next);
    return true;
  }

  async _getProxyDispatcher(proxyUrl) {
    if (!proxyUrl) return undefined;
    if (this._proxyAgents.has(proxyUrl)) return this._proxyAgents.get(proxyUrl);
    try {
      const mod = await import('undici');
      const AgentCtor = mod?.ProxyAgent || mod?.default?.ProxyAgent;
      if (typeof AgentCtor === 'function') {
        const agent = new AgentCtor(proxyUrl);
        this._proxyAgents.set(proxyUrl, agent);
        return agent;
      }
    } catch (_) {}
    this._proxyAgents.set(proxyUrl, undefined);
    return undefined;
  }

  async _fetchForAccount(account, url, init = {}) {
    const proxyUrl = this._proxyForAccount(account);
    if (!proxyUrl) return fetch(url, init);
    try {
      const res = await proxyFetch(url, init, proxyUrl);
      if (res && res.status === 403) {
        this.rotateProxyForAccount(account);
      }
      return res;
    } catch (err) {
      this.rotateProxyForAccount(account);
      throw err;
    }
  }

  readDeviceToken() {
    const filePath = String(this.configStore?.get('deviceTokenPath') || this.deviceTokenPath || '').trim();
    if (!filePath) return '';
    const now = Date.now();
    if (this._deviceTokenCache.path === filePath && now - this._deviceTokenCache.readAt < 5 * 60 * 1000) {
      return this._deviceTokenCache.token;
    }
    let token = '';
    try {
      const stat = fs.statSync(filePath);
      if (stat.isFile() && stat.size > 0 && stat.size <= 1024) {
        token = fs.readFileSync(filePath, 'utf8').trim();
      }
    } catch (_) {}
    this._deviceTokenCache = { path: filePath, token, readAt: now };
    return token;
  }

  getChatBase(account) {
    return account.auth?.realm === 'global' ? GLOBAL_BASE : CN_CHAT_BASE;
  }

  getBillingBase(account) {
    return account.auth?.realm === 'global' ? GLOBAL_BASE : CN_BILLING_BASE;
  }

  getOrigin(account) {
    return account.auth?.realm === 'global' ? GLOBAL_BASE : CN_BILLING_BASE;
  }

  /**
   * 构造上游全量统一请求头（全面对齐官方桌面端通道校验与追踪头族）
   */
  buildHeaders(account, isChat = false, meta = {}) {
    const isGlobal = account.auth?.realm === 'global';
    const origin = this.getOrigin(account);
    const platform = isGlobal ? 'WorkBuddy AI' : 'WorkBuddy';
    const fullUA = `WorkBuddy/${CLIENT_VERSION} ${platform}/${CLIENT_VERSION} CLI/${CLI_VERSION}`;
    const uid = account.account?.uid || '';

    const headers = {
      'Accept': isChat ? 'application/json, text/event-stream' : 'application/json',
      'Content-Type': 'application/json',
      'Origin': origin,
      'Referer': `${origin}/`,
      'X-Requested-With': 'XMLHttpRequest',
      'User-Agent': this.customUA || (isChat ? fullUA : `WorkBuddy/${CLIENT_VERSION}`),
      'X-CodeBuddy-Request': '1',
      'Accept-Language': isGlobal ? 'en-US' : 'zh-CN'
    };

    if (uid) {
      headers['X-Machine-ID'] = deriveAccountStableID(uid, 'machine');
      headers['X-Session-ID'] = deriveAccountStableID(uid, 'session');
      headers['X-User-Id'] = uid;
    } else {
      headers['X-No-User-Id'] = '1';
    }

    if (account.auth?.accessToken) {
      headers['Authorization'] = `Bearer ${account.auth.accessToken}`;
    } else if (isChat) {
      headers['X-No-Authorization'] = '1';
    }

    if (isGlobal) {
      headers['X-No-Enterprise-Id'] = '1';
      headers['X-Domain'] = 'www.workbuddy.ai';
    } else {
      if (account.account?.enterpriseId) {
        headers['X-Enterprise-Id'] = account.account.enterpriseId;
      } else {
        headers['X-No-Enterprise-Id'] = '1';
      }
      if (account.auth?.domain) {
        headers['X-Domain'] = account.auth.domain;
      } else {
        headers['X-No-Department-Info'] = '1';
      }
    }

    if (isChat) {
      headers['X-Agent-Purpose'] = 'conversation';
      headers['X-Agent-Intent'] = 'conversation';
      headers['X-IDE-Name'] = 'WorkBuddy';
      headers['X-IDE-Type'] = 'WorkBuddy';
      headers['X-IDE-Version'] = CLIENT_VERSION;
      headers['X-Product'] = 'WorkBuddy';
      headers['X-Client-Product'] = 'WorkBuddy';
      headers['X-Client-Version'] = CLIENT_VERSION;
      headers['X-Product-Version'] = CLIENT_VERSION;

      const convId = meta.conversationId || crypto.randomUUID();
      const convReqId = meta.conversationRequestId || crypto.randomBytes(16).toString('hex');
      const msgId = crypto.randomBytes(16).toString('hex');
      const traceId = meta.traceId || convReqId;
      const b3Trace = isValidHexTrace(convReqId) ? convReqId : msgId;

      headers['X-Conversation-ID'] = convId;
      headers['X-Conversation-Request-ID'] = convReqId;
      headers['X-Conversation-Message-ID'] = msgId;
      headers['X-Request-ID'] = msgId;
      headers['X-Root-Request-ID'] = convReqId;
      headers['X-Trace-ID'] = traceId;
      headers['X-B3-TraceId'] = b3Trace;
      headers['X-B3-SpanId'] = msgId.slice(0, 16);
      headers['X-B3-Sampled'] = '1';

      const devTok = this.readDeviceToken();
      if (devTok) {
        headers['X-Device-Token'] = devTok;
      }
    }

    return headers;
  }

  /**
   * 错误归类逻辑（严格对齐 Go 原版 Classify 优先级，严防 requestId 撞号误封 11140 或 429 误归余额耗尽）
   */
  classifyError(status, bodyText) {
    const raw = typeof bodyText === 'string' ? bodyText : JSON.stringify(bodyText || '');
    const text = raw.toLowerCase();

    if ((status === 400 || status === 404) && isModelBlockedBody(text)) {
      return ErrKind.MODEL_BLOCKED;
    }
    if (status === 402) {
      return ErrKind.HARD_CREDIT;
    }
    if (
      status === 401 ||
      /"code"\s*:\s*"?12153"?/.test(raw) ||
      text.includes('12153:') ||
      text.includes('offline user session not found') ||
      text.includes('authorization required') ||
      text.includes('token expired') ||
      text.includes('token is expired') ||
      text.includes('session dead')
    ) {
      return ErrKind.SESSION_DEAD;
    }
    // 11140 同时承载模型级限流 ("The model provider is rate-limiting requests.") 与授权风控 ("request illegal")，
    // 绝不能用 text.includes('11140') 全文匹配（还会撞中 requestId 导致健康号被永久误封）！
    if (text.includes('request illegal') || text.includes('account blocked')) {
      return ErrKind.ACCOUNT_FAULT;
    }
    // 14017 试用未激活可通过 /billing/ide/trial 自愈，不作永久封号
    if (/"code"\s*:\s*"?14017"?/.test(raw) || text.includes('trial not activated') || text.includes('trial version is not yet activated')) {
      return ErrKind.SOFT_RATE;
    }
    // 429 + 业务码 14018 为明确的积分耗尽；其余 429 一律归软限流（避免 "quota exceeded" 文案误触发长冷却）
    if (status === 429 && /"code"\s*:\s*"?14018"?/.test(raw)) {
      return ErrKind.HARD_CREDIT;
    }
    if (status === 429) {
      return ErrKind.SOFT_RATE;
    }
    if (
      /"code"\s*:\s*"?14018"?/.test(raw) ||
      text.includes('insufficient credit') ||
      text.includes('credits exhausted') ||
      text.includes('credit exhausted') ||
      text.includes('out of credit') ||
      text.includes('no credit') ||
      text.includes('credit not enough') ||
      text.includes('not enough credit') ||
      text.includes('payment required') ||
      text.includes('余额不足') ||
      text.includes('积分不足') ||
      text.includes('额度不足') ||
      text.includes('积分用完') ||
      text.includes('没有积分')
    ) {
      return ErrKind.HARD_CREDIT;
    }
    if (
      /"code"\s*:\s*"?6004"?/.test(raw) ||
      text.includes('rate limit') ||
      text.includes('rate-limiting') ||
      text.includes('rate-limited') ||
      text.includes('too many requests') ||
      text.includes('usage limit') ||
      text.includes('frequency') ||
      text.includes('请求过于频繁') ||
      text.includes('限流')
    ) {
      return ErrKind.SOFT_RATE;
    }
    if ((status === 400 || status === 404 || status === 413) && (/"code"\s*:\s*"?11115"?/.test(raw) || text.includes('prompt is too long'))) {
      return ErrKind.PROMPT_TOO_LONG;
    }
    if (status === 404) {
      return ErrKind.NOT_FOUND;
    }
    if (status >= 500) {
      return ErrKind.SERVER;
    }
    if (status === 403) {
      return ErrKind.WAF_BLOCK;
    }
    if (isInvalidImageData(text) || text.includes('image_invalid') || text.includes('invalid image')) {
      return ErrKind.IMAGE_INVALID;
    }
    if (
      /"code"\s*:\s*"?11128"?/.test(raw) ||
      text.includes('blocked by security policy') ||
      text.includes('unapproved channel') ||
      text.includes('illegal api invocation') ||
      text.includes('conversation id missing') ||
      text.includes('channel verification') ||
      text.includes('not sent from an official client') ||
      text.includes('sensitive') ||
      text.includes('violation')
    ) {
      return ErrKind.CONTENT_BLOCKED;
    }
    if (/"code"\s*:\s*"?11101"?/.test(raw) || text.includes('unmarshal') || text.includes('bad param')) {
      return ErrKind.BAD_PARAMS;
    }
    return ErrKind.CLIENT;
  }

  /**
   * 刷新账号 Token
   */
  /**
   * 刷新账号 Token（按 uid 单飞 coalescing，防止并发请求重复消费单次 refreshToken）
   */
  refreshToken(account) {
    const uid = account?.account?.uid || '';
    if (!uid) return this._doRefreshToken(account);
    if (this.refreshFlights.has(uid)) {
      return this.refreshFlights.get(uid);
    }
    const flight = Promise.resolve()
      .then(() => this._doRefreshToken(account))
      .finally(() => {
        if (this.refreshFlights.get(uid) === flight) {
          this.refreshFlights.delete(uid);
        }
      });
    this.refreshFlights.set(uid, flight);
    return flight;
  }

  async _doRefreshToken(account) {
    if (!account.auth?.refreshToken) {
      throw new Error('No refresh token available');
    }

    const base = this.getChatBase(account);
    const url = `${base}${TOKEN_REFRESH_PATH}`;
    const headers = this.buildHeaders(account, false);
    headers['X-Refresh-Token'] = account.auth.refreshToken;
    headers['X-Auth-Refresh-Source'] = 'plugin';

    const res = await this._fetchForAccount(account, url, {
      method: 'POST',
      headers,
      signal: AbortSignal.timeout(15000)
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || (data.code !== 0 && data.code !== 200)) {
      throw new Error(data.msg || `Token 刷新失败 (HTTP ${res.status})`);
    }

    const payload = data.data || {};
    const newAccess = payload.accessToken || payload.access_token;
    const newRefresh = payload.refreshToken || payload.refresh_token || account.auth.refreshToken;
    const expiresIn = payload.expiresIn || 7200;

    if (!newAccess) {
      throw new Error('未返回有效 accessToken');
    }

    account.auth.accessToken = newAccess;
    account.auth.refreshToken = newRefresh;
    account.auth.expiresAt = Date.now() + expiresIn * 1000;
    account.updatedAt = Date.now();

    if (typeof this.onTokenRefresh === 'function') {
      try {
        this.onTokenRefresh(account);
      } catch (_) {}
    }

    return account;
  }

  /**
   * 拉取账号余额与套餐信息（支持精确小数 *Precise 字段解析 + 国际版新号 0 积分自动激活 Trial 试用包）
   */
  async fetchBalance(account, _retryingTrial = false) {
    const isGlobal = account.auth?.realm === 'global';
    const base = this.getBillingBase(account);
    const primaryPath = isGlobal ? BILLING_METER_PATH_GLOBAL : BILLING_METER_PATH_CN;
    const fallbackPath = isGlobal ? BILLING_METER_PATH_CN : BILLING_METER_PATH_GLOBAL;

    const doRequest = async (path) => {
      const url = `${base}${path}`;
      const nowCst = Date.now();
      const res = await this._fetchForAccount(account, url, {
        method: 'POST',
        headers: this.buildHeaders(account, false),
        body: JSON.stringify({
          PageNumber: 1,
          PageSize: 100,
          ProductCode: 'p_tcaca',
          Status: [0, 3],
          PackageEndTimeRangeBegin: formatCSTDateTime(nowCst),
          PackageEndTimeRangeEnd: formatCSTDateTime(nowCst + 365 * 101 * 86400 * 1000)
        }),
        signal: AbortSignal.timeout(10000)
      });
      const data = await res.json().catch(() => ({}));
      return { res, data };
    };

    let { res, data } = await doRequest(primaryPath);

    // 1. 若返回 401 或 token 失效代码 (如 12153, 10002, 401)，且有 refreshToken 则自动续期后重试
    const isAuthErr = res.status === 401 || data.code === 401 || data.code === 12153 || data.code === 10002 ||
      (typeof data.msg === 'string' && /token|auth|expire|unauthorized/i.test(data.msg));

    if (isAuthErr && account.auth?.refreshToken) {
      try {
        await this.refreshToken(account);
        const retry = await doRequest(primaryPath);
        res = retry.res;
        data = retry.data;
      } catch (err) {
        throw new Error(`Token 已失效且刷新失败: ${err.message}`);
      }
    }

    // 2. 若返回 404，尝试备用路径
    if (res.status === 404) {
      const fallback = await doRequest(fallbackPath);
      if (fallback.res.ok) {
        res = fallback.res;
        data = fallback.data;
      }
    }

    if (!res.ok || (data.code !== 0 && data.code !== 200)) {
      throw new Error(data.msg || `查询余额失败 (${res.status})`);
    }

    const raw = data.data || {};
    let remain = 0;
    let total = 0;
    let used = 0;
    let baseRemain = 0;
    let bonusRemain = 0;
    let purchasedRemain = 0;
    let expiringRemain = 0;
    let earliestExpireAt = 0;
    let nextExpireAt = 0;
    let packCount = 0;
    let activePackCount = 0;
    const packages = [];
    const nowMs = Date.now();
    const cfgSoonHours = Number(this.configStore?.get?.('expiringSoonHours') || 168);
    const soonWindowMs = (cfgSoonHours > 0 ? cfgSoonHours : 168) * 3600 * 1000;

    const parsePrecise = (preciseStr, fallbackNum) => {
      if (preciseStr !== undefined && preciseStr !== null && String(preciseStr).trim() !== '') {
        const v = Number(String(preciseStr).trim());
        if (Number.isFinite(v)) return v;
      }
      const fb = Number(fallbackNum ?? 0);
      return Number.isFinite(fb) ? fb : 0;
    };

    // 1. 优先解析官方腾讯云底层计量账单结构 (Response.Data.Accounts)
    const accounts = raw.Response?.Data?.Accounts || data.Response?.Data?.Accounts || [];
    if (Array.isArray(accounts) && accounts.length > 0) {
      for (const a of accounts) {
        packCount++;
        const cycSize = parsePrecise(a.CycleCapacitySizePrecise, a.CycleCapacitySize);
        const cycRemain = parsePrecise(a.CycleCapacityRemainPrecise, a.CycleCapacityRemain);
        const cycUsed = parsePrecise(a.CycleCapacityUsedPrecise, a.CycleCapacityUsed);
        const capSize = parsePrecise(a.CapacitySizePrecise, a.CapacitySize);
        const capRemain = parsePrecise(a.CapacityRemainPrecise, a.CapacityRemain);
        const capUsed = parsePrecise(a.CapacityUsedPrecise, a.CapacityUsed);

        let pRemain = 0;
        let pSize = 0;
        let pUsed = 0;
        if (cycSize > 0 || cycRemain > 0 || cycUsed > 0) {
          pSize = cycSize > 0 ? cycSize : cycRemain + cycUsed;
          pRemain = Math.max(0, pSize > 0 ? Math.min(pSize, cycRemain) : cycRemain);
          pUsed = cycUsed > 0 ? cycUsed : Math.max(0, pSize - pRemain);
        } else {
          pRemain = Math.max(0, capRemain);
          pSize = capSize > 0 ? capSize : pRemain + capUsed;
          pUsed = capUsed > 0 ? capUsed : Math.max(0, pSize - pRemain);
        }

        const expireStr = a.CycleEndTime || a.ExpiredTime || '';
        const expMs = expireStr ? parseCSTDateMs(expireStr) : NaN;
        const alreadyExpired = !Number.isNaN(expMs) && expMs <= nowMs - 60 * 1000;
        const isEnded = a.Status === 3 || alreadyExpired;
        if (!isEnded) {
          remain += pRemain;
        }
        total += pSize;
        used += pUsed;

        const pkgName = String(a.PackageName || '积分包');
        const lowName = pkgName.toLowerCase();
        if (!isEnded) {
          if (lowName.includes('subscription') || lowName.includes('订阅') || lowName.includes('free plan') || lowName.includes('base')) {
            baseRemain += pRemain;
          } else if (lowName.includes('bonus') || lowName.includes('gift') || lowName.includes('试用') || lowName.includes('赠送') || lowName.includes('活动') || lowName.includes('trial')) {
            bonusRemain += pRemain;
          } else {
            purchasedRemain += pRemain;
          }
        }

        if (!isEnded && !Number.isNaN(expMs) && pRemain > 0) {
          if (!nextExpireAt || expMs < nextExpireAt) {
            nextExpireAt = expMs;
          }
          if (expMs <= nowMs + soonWindowMs) {
            expiringRemain += pRemain;
            if (!earliestExpireAt || expMs < earliestExpireAt) {
              earliestExpireAt = expMs;
            }
          }
        }

        if ((!isEnded && pRemain > 0) || (!isEnded && pSize > 0)) {
          activePackCount++;
          packages.push({
            name: pkgName,
            remain: pRemain,
            used: pUsed,
            size: pSize,
            expireTime: expireStr,
            expireAtMs: !Number.isNaN(expMs) ? expMs : 0
          });
        }
      }
    } else if (Array.isArray(raw.userPackageList)) {
      for (const p of raw.userPackageList) {
        packCount++;
        const pr = p.remain || 0;
        const pu = p.used || 0;
        const expireStr = p.expireTime || p.expiresAt || '';
        const expMs = expireStr ? parseCSTDateMs(expireStr) : NaN;
        const alreadyExpired = !Number.isNaN(expMs) && expMs <= nowMs - 60 * 1000;
        if (!alreadyExpired) {
          remain += pr;
          bonusRemain += pr;
          if (pr > 0) activePackCount++;
          if (!Number.isNaN(expMs) && pr > 0) {
            if (!nextExpireAt || expMs < nextExpireAt) {
              nextExpireAt = expMs;
            }
            if (expMs <= nowMs + soonWindowMs) {
              expiringRemain += pr;
              if (!earliestExpireAt || expMs < earliestExpireAt) {
                earliestExpireAt = expMs;
              }
            }
          }
        }
        used += pu;
        total += pr + pu;
        if (!alreadyExpired) {
          packages.push({
            name: p.packageName || p.name || '积分包',
            remain: pr,
            used: pu,
            size: pr + pu,
            expireTime: expireStr,
            expireAtMs: !Number.isNaN(expMs) ? expMs : 0
          });
        }
      }
    } else {
      const totalDosage = Number(raw.Response?.Data?.TotalDosage ?? data.Response?.Data?.TotalDosage ?? 0);
      remain = raw.totalRemain ?? raw.remain ?? raw.points ?? (totalDosage > 0 ? totalDosage : 0);
      total = remain;
    }

    // 国际版新绑账号若尚未激活 Trial 试用包（表现为 remain <= 0 且无有效资源包），自动触发一次 /billing/ide/trial 激活并重新拉取真实余额
    if (isGlobal && !_retryingTrial && remain <= 0 && activePackCount === 0 && !account._trialAutoChecked) {
      account._trialAutoChecked = true;
      try {
        const trialRes = await claimGlobalTrial(account, this);
        if (trialRes?.claimed) {
          return await this.fetchBalance(account, true);
        }
      } catch (_) {}
    }

    packages.sort((a, b) => {
      const ea = Number(a.expireAtMs || 0);
      const eb = Number(b.expireAtMs || 0);
      if (ea > 0 && eb > 0 && ea !== eb) return ea - eb;
      if (ea > 0 && eb <= 0) return -1;
      if (eb > 0 && ea <= 0) return 1;
      return Number(b.remain || 0) - Number(a.remain || 0);
    });

    return {
      remain: Math.round(remain * 100) / 100,
      total: Math.round(total * 100) / 100,
      used: Math.round(used * 100) / 100,
      baseRemain: Math.round(baseRemain * 100) / 100,
      bonusRemain: Math.round(bonusRemain * 100) / 100,
      purchasedRemain: Math.round(purchasedRemain * 100) / 100,
      expiringRemain: Math.round(expiringRemain * 100) / 100,
      earliestExpireAt,
      nextExpireAt,
      packCount,
      activePackCount,
      packages,
      fetchedAt: Date.now()
    };
  }

  /**
   * 向上游发现真实可用模型（合并 V2 / V3 / CN 模型目录）
   */
  async fetchModels(account) {
    const isGlobal = account.auth?.realm === 'global';
    const base = this.getChatBase(account);
    const prefix = isGlobal ? 'global:' : 'cn:';
    const models = [];
    const seen = new Set();

    const addItem = (item) => {
      if (!item || typeof item !== 'object') return;
      const bare = item.id || item.model || item.name;
      if (!bare || item.disabled) return;
      const fullId = /^(cn:|global:)/i.test(bare) ? bare : `${prefix}${bare}`;
      if (seen.has(fullId)) return;
      seen.add(fullId);

      const rateInfo = parseCreditMultiplier(item.credits || item.rate, item.tags);
      const supportedEfforts = Array.isArray(item.reasoning?.supportedEfforts)
        ? item.reasoning.supportedEfforts
        : (item.reasoning?.effort ? [item.reasoning.effort] : (item.supportedEfforts || []));
      const defaultEffort = item.reasoning?.defaultEffort || item.reasoning?.effort || '';

      const rawCtx = Number(item.maxInputTokens || item.maxAllowedSize || item.contextWindow || item.context_length || 0);
      const rawMax = Number(item.maxOutputTokens || item.maxTokens || 0);
      const limits = this.modelCatalog.lookupLimits(bare, rawCtx, rawMax);

      models.push({
        id: fullId,
        bareId: bare,
        realm: isGlobal ? 'global' : 'cn',
        name: item.displayName || item.name || bare,
        description: item.descriptionZh || item.descriptionEn || item.description || '',
        credits: rateInfo.credits,
        rate: rateInfo.rate,
        multiplier: rateInfo.multiplier,
        isFree: rateInfo.isFree,
        badge: rateInfo.badge,
        vendor: item.vendor || '',
        tags: Array.isArray(item.tags) ? item.tags : [],
        isDefault: Boolean(item.isDefault),
        supportsImages: Boolean(item.supportsImages ?? item.multimodal ?? !item.disabledMultimodal),
        supportsReasoning: Boolean(item.supportsReasoning),
        supportsToolCall: Boolean(item.supportsToolCall ?? true),
        onlyReasoning: Boolean(item.onlyReasoning),
        canDisableThinking: item.reasoning?.canDisableThinking,
        contextWindow: limits.contextWindow,
        maxTokens: limits.maxTokens,
        supportedEfforts,
        defaultEffort
      });
    };

    const probeGet = async (path) => {
      let res = await this._fetchForAccount(account, `${base}${path}`, {
        headers: this.buildHeaders(account, false),
        signal: AbortSignal.timeout(10000)
      });
      if (res.status === 401 && account.auth?.refreshToken) {
        try {
          await this.refreshToken(account);
          res = await this._fetchForAccount(account, `${base}${path}`, {
            headers: this.buildHeaders(account, false),
            signal: AbortSignal.timeout(10000)
          });
        } catch (_) {}
      }
      if (!res.ok) return null;
      return await res.json().catch(() => null);
    };

    // 1. 首选官方实时倍率目录端点 (/v2/enterprises/personal/models 及 /console fallback)
    for (const path of [ENTERPRISE_MODELS_PATH, ENTERPRISE_MODELS_FALLBACK_PATH]) {
      try {
        const json = await probeGet(path);
        if (json && (json.code === 0 || json.code === 200 || Array.isArray(json.data) || json.data?.models)) {
          const list = json.data?.models || (Array.isArray(json.data) ? json.data : (json.models || []));
          for (const item of list) addItem(item);
          if (models.length > 0) break;
        }
      } catch (_) {}
    }

    // 2. 兜底探测 /v3/config、/v2/models 与 /v2/plugin/auth/models
    if (models.length === 0) {
      for (const path of [V3_CONFIG_PATH, '/v2/models', CN_MODELS_PATH]) {
        try {
          const json = await probeGet(path);
          if (!json) continue;
          const list = json.data?.config?.models || json.data?.models || json.models || (Array.isArray(json.data) ? json.data : []);
          for (const item of list) addItem(item);
        } catch (_) {}
      }
    }

    return models;
  }

  /**
   * 发起流式 Chat Completions 调用
   */
  async chatStream(account, reqBody, signal, meta = {}) {
    const realm = account.auth?.realm || 'cn';
    const uid = account.account?.uid || '';
    const bareModel = (reqBody.model || '').replace(/^(cn:|global:|solo:|trae:)/i, '');

    // 检查是否为专属视频大模型直出请求
    if (isVideoModel(bareModel)) {
      return {
        isVideo: true,
        executeVideo: (onChunk) => executeVideoChatBridge(account, bareModel, reqBody.messages, onChunk)
      };
    }

    // 视觉与多模态预处理
    const preparedMessages = await prepareMessagesWithVision(reqBody.messages);

    // 解析或生成统一会话标识符（防 11128 conversation id missing）
    const conversationId =
      reqBody.conversation_id ||
      reqBody.conversationId ||
      meta.conversationId ||
      crypto.randomUUID();
    const convReqId = meta.conversationRequestId || crypto.randomBytes(16).toString('hex');

    // 组装完整兼容官方渠道校验、风控脱敏、工具与思考协议的请求体
    const upstreamBody = prepareOutboundPayload(reqBody, preparedMessages, {
      realm,
      uid,
      bareModel,
      conversationId
    });

    const base = this.getChatBase(account);
    const url = `${base}${CHAT_COMPLETIONS_PATH}`;
    const chatMeta = {
      conversationId,
      conversationRequestId: convReqId,
      traceId: meta.traceId || convReqId
    };
    const headers = this.buildHeaders(account, true, chatMeta);

    const bodyJson = JSON.stringify(upstreamBody);
    let postBody = bodyJson;
    if (this.gzipMinBytes > 0 && Buffer.byteLength(bodyJson, 'utf8') >= this.gzipMinBytes) {
      postBody = zlib.gzipSync(bodyJson);
      headers['Content-Encoding'] = 'gzip';
    }

    let res = await this._fetchForAccount(account, url, {
      method: 'POST',
      headers,
      body: postBody,
      signal
    });

    // 若返回 401，尝试刷新 Token 后重试一次
    let refreshErrMsg = '';
    if (res.status === 401 && account.auth?.refreshToken) {
      try {
        await this.refreshToken(account);
        const retryHeaders = this.buildHeaders(account, true, chatMeta);
        if (headers['Content-Encoding'] === 'gzip') {
          retryHeaders['Content-Encoding'] = 'gzip';
        }
        res = await this._fetchForAccount(account, url, {
          method: 'POST',
          headers: retryHeaders,
          body: postBody,
          signal
        });
      } catch (rerr) {
        refreshErrMsg = rerr?.message || String(rerr);
        console.warn(`[upstream] chatStream 401 自动刷新 Token 失败 (${account.account?.uid}): ${refreshErrMsg}`);
      }
    }

    if (!res.ok) {
      let errText = await res.text().catch(() => '');

      // 国际版账号若遇 14017 (trial not activated)，自动激活一次 Trial 试用包并原地自愈重试
      if (
        realm === 'global' &&
        (/"code"\s*:\s*"?14017"?/.test(errText) || /trial (version is )?not (yet )?activated/i.test(errText))
      ) {
        try {
          const trialRes = await claimGlobalTrial(account, this);
          if (trialRes?.ok) {
            const retryTrialRes = await this._fetchForAccount(account, url, {
              method: 'POST',
              headers: this.buildHeaders(account, true, chatMeta),
              body: postBody,
              signal
            });
            if (retryTrialRes.ok) {
              return {
                ok: true,
                status: retryTrialRes.status,
                response: retryTrialRes,
                bodyStream: retryTrialRes.body
              };
            }
            res = retryTrialRes;
            errText = await retryTrialRes.text().catch(() => errText);
          }
        } catch (_) {}
      }

      let kind = this.classifyError(res.status, errText);

      // 若遇到内容策略 / 11128 拦截，自动使用中性精简 System Prompt 进行降级自愈重试一次
      if (kind === ErrKind.CONTENT_BLOCKED || res.status === 403) {
        const degradedMsgs = upstreamBody.messages.map((m) =>
          m.role === 'system' ? { ...m, content: DEGRADED_SYSTEM_PROMPT } : m
        );
        const degradedBody = { ...upstreamBody, messages: degradedMsgs };
        try {
          const degRes = await this._fetchForAccount(account, url, {
            method: 'POST',
            headers: this.buildHeaders(account, true, chatMeta),
            body: JSON.stringify(degradedBody),
            signal
          });
          if (degRes.ok) {
            return {
              ok: true,
              degradedTriggered: true,
              status: degRes.status,
              response: degRes,
              bodyStream: degRes.body
            };
          }
          errText = await degRes.text().catch(() => errText);
          kind = this.classifyError(degRes.status, errText);
        } catch (_) {}
      }

      return {
        ok: false,
        status: res.status,
        kind,
        message: refreshErrMsg && res.status === 401
          ? `${errText || `上游返回 HTTP ${res.status}`} (auto-refresh failed: ${refreshErrMsg})`
          : (errText || `上游返回 HTTP ${res.status}`)
      };
    }

    return {
      ok: true,
      status: res.status,
      response: res,
      bodyStream: res.body
    };
  }
}
