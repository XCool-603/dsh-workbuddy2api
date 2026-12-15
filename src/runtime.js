/**
 * runtime.js - WorkBuddy 2API 共享网关运行时引擎
 * 同时被 DSH 宿主插件 (src/index.js)、独立 CLI serve 命令与 WorkBuddy/VS Code 扩展复用
 */

import { ConfigStore } from './config.js';
import { AccountStore } from './pool/account-store.js';
import { Scheduler } from './pool/scheduler.js';
import { UpstreamClient } from './upstream/client.js';
import { UsageLedger } from './pool/ledger.js';
import { LoopbackGateway } from './server/loopback.js';
import { AlertManager } from './server/alerts.js';
import { UserManager } from './server/auth-users.js';
import { registerWebRoutes } from './server/web-routes.js';
import { claimAllWelfare } from './upstream/growth.js';

export function createGatewayRuntime(options = {}) {
  const rawConfig = options.rawConfig || {};
  const storeOpts = options.dshHome ? { dshHome: options.dshHome } : undefined;
  const configStore = new ConfigStore(rawConfig, storeOpts);
  const cfg = configStore.getAll();
  const resolvedHome = options.dshHome || configStore.dshHome;

  const store = new AccountStore({
    dshHome: resolvedHome,
    authDir: options.authDir ?? cfg.authDir,
    skipDiscovery: Boolean(options.skipDiscovery)
  });
  const alertManager = new AlertManager({ configStore });
  const userManager = new UserManager({ configStore, dshHome: resolvedHome });
  const client = new UpstreamClient({
    configStore,
    dshHome: resolvedHome,
    proxy: options.proxy ?? cfg.proxy,
    onTokenRefresh: (acc) => store.upsert(acc)
  });
  const scheduler = new Scheduler(store, {
    client,
    configStore,
    alertManager,
    dshHome: resolvedHome,
    maxInFlightCN: cfg.maxInFlightCN,
    maxInFlightGlobal: cfg.maxInFlightGlobal,
    queueTimeoutMs: cfg.queueTimeoutMs
  });
  const ledger = new UsageLedger({ dshHome: resolvedHome });

  const port = options.port ?? cfg.gatewayPort;
  const loopback = new LoopbackGateway(scheduler, client, ledger, {
    configStore,
    userManager,
    alertManager,
    port,
    apiKey: cfg.apiKey,
    aliases: cfg.aliases,
    enabledModels: cfg.enabledModels
  });

  const routesInfo = registerWebRoutes(options.ctx || null, {
    scheduler,
    client,
    ledger,
    loopback,
    configStore,
    userManager,
    alertManager
  });

  let startupTimer = null;
  let creditWarmupTimer = null;
  let started = false;
  const log = options.logger || console;

  async function start() {
    if (started) {
      return loopback.actualPort || port;
    }
    started = true;

    const boundPort = await loopback.start();
    loopback.refreshDiscoveredModels().catch(() => {});
    scheduler.startAutoRoutines();

    if (!options.skipInitialWelfare && !options.skipDiscovery) {
      creditWarmupTimer = setTimeout(() => {
        scheduler.syncAllCredits().catch(() => {});
      }, 300);
      if (creditWarmupTimer.unref) creditWarmupTimer.unref();
    }

    if (cfg.autoCheckin !== false && !options.skipInitialWelfare) {
      startupTimer = setTimeout(async () => {
        try {
          log?.info?.('[workbuddy2api] 启动每日全池福利与活动补偿兜底巡检...');
          const res = await scheduler.runDailyWelfareCatchup();
          if (res?.skipped) {
            log?.info?.(`[workbuddy2api] 今日 (${res.date}) 已完成全池福利与补偿巡检`);
          } else if (Array.isArray(res)) {
            const gained = res.reduce((acc, item) => acc + Number(item.totalCreditsGained || 0), 0);
            log?.info?.(`[workbuddy2api] 全池福利与补偿巡检完成: ${res.length} 个账号，累计获得 +${gained} 积分`);
          }
        } catch (e) {
          log?.warn?.(`[workbuddy2api] 启动自动化例行任务警告: ${e.message}`);
        }
      }, 2500);
      if (startupTimer.unref) startupTimer.unref();
    }

    return boundPort;
  }

  function stop() {
    if (creditWarmupTimer) {
      clearTimeout(creditWarmupTimer);
      creditWarmupTimer = null;
    }
    if (startupTimer) {
      clearTimeout(startupTimer);
      startupTimer = null;
    }
    scheduler.stopAutoRoutines();
    loopback.stop();
    started = false;
  }

  return {
    dshHome: resolvedHome,
    configStore,
    store,
    alertManager,
    userManager,
    client,
    scheduler,
    ledger,
    loopback,
    routesInfo,
    start,
    stop
  };
}
