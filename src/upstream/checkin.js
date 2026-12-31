/**
 * checkin.js - 每日签到与福利领取
 */

import {
  CN_BILLING_BASE,
  GLOBAL_BASE,
  DAILY_CHECKIN_PATH_CN,
  GLOBAL_TRIAL_PATH
} from '../constants.js';
import { fetchWithAutoProxy } from './proxy-fetch.js';

/**
 * 为指定账号执行每日签到或福利领取
 */
export async function performCheckin(account, fetchFn = null) {
  if (!account || !account.auth?.accessToken) {
    return { ok: false, status: 'NO_TOKEN', message: '账号未登录或无有效令牌' };
  }

  const isGlobal = account.auth?.realm === 'global';
  const base = isGlobal ? GLOBAL_BASE : CN_BILLING_BASE;
  const path = isGlobal ? GLOBAL_TRIAL_PATH : DAILY_CHECKIN_PATH_CN;
  const url = `${base}${path}`;

  const maxAttempts = 3;
  let lastErr = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (attempt > 0) {
      await new Promise((r) => setTimeout(r, attempt * 800));
    }
    try {
      const doFetch = fetchFn
        ? fetchFn
        : (u, opts) => fetchWithAutoProxy(u, { ...opts, signal: AbortSignal.timeout(12000) }, account);
      const res = await doFetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${account.auth.accessToken}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-User-Id': account.account?.uid || '',
          'X-CodeBuddy-Request': '1',
          'Origin': base,
          'Referer': `${base}/`,
          'User-Agent': 'WorkBuddy/5.11.3'
        },
        body: JSON.stringify({})
      });

      const data = await res.json().catch(() => ({}));
      const msg = data.msg || data.message || '';
      const low = msg.toLowerCase();

      if (res.ok && (data.code === 0 || data.code === 200)) {
        return { ok: true, status: 'SUCCESS', message: isGlobal ? '试用额度领取成功 (+Trial)' : '签到成功' };
      }

      if (
        low.includes('已签到') ||
        low.includes('already') ||
        low.includes('今日已完成') ||
        low.includes('重复签到') ||
        data.code === 10001 ||
        data.code === 14001 ||
        data.code === 14051
      ) {
        return {
          ok: true,
          status: 'ALREADY',
          message: isGlobal ? '试用加速包此前已领取过' : '今日已完成签到'
        };
      }

      if (res.status >= 500 || res.status === 429) {
        lastErr = msg || `上游返回错误 (HTTP ${res.status}, code: ${data.code})`;
        continue;
      }

      return {
        ok: false,
        status: 'FAIL',
        httpStatus: res.status,
        code: data.code,
        message: msg || `上游返回错误 (HTTP ${res.status}, code: ${data.code})`
      };
    } catch (err) {
      lastErr = `网络异常: ${err.message}`;
    }
  }
  return { ok: false, status: 'ERROR', message: lastErr || '签到请求失败' };
}
