/**
 * proxy-fetch.js - 零外部依赖的 Node.js 原生 HTTP CONNECT / SOCKS5 代理流式 Fetch
 * 解决 Node 内置 fetch 无法读取 Windows 系统代理且宿主环境无外部 undici 包导致国际版 (Global) 无法连通的问题。
 */

import net from 'node:net';
import tls from 'node:tls';
import http from 'node:http';
import https from 'node:https';
import { Readable } from 'node:stream';
import { execFileSync } from 'node:child_process';

const NATIVE_FETCH = globalThis.fetch;
let cachedWinProxy = { value: '', checkedAt: 0 };
const WIN_PROXY_TTL_MS = 60 * 1000;

function normalizeDetectedProxy(raw) {
  let s = String(raw || '').trim();
  if (!s) return '';
  // 处理 Windows 分协议格式: "http=127.0.0.1:7897;https=127.0.0.1:7897"
  if (s.includes('=')) {
    const parts = s.split(';').map((p) => p.trim()).filter(Boolean);
    const httpsPart = parts.find((p) => p.toLowerCase().startsWith('https=')) ||
      parts.find((p) => p.toLowerCase().startsWith('http=')) ||
      parts.find((p) => p.toLowerCase().startsWith('socks='));
    if (!httpsPart) return '';
    const [schemeKey, addr] = httpsPart.split('=');
    if (!addr) return '';
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(addr)) return addr;
    const scheme = schemeKey.toLowerCase().includes('socks') ? 'socks5' : 'http';
    return `${scheme}://${addr}`;
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s)) return s;
  return `http://${s}`;
}

/**
 * 自动探测环境变量或 Windows 系统代理（仅用于国际版 Global 回退，CN 保持直连）
 */
export function detectSystemProxy() {
  const envP = process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy || process.env.ALL_PROXY || '';
  if (envP.trim()) return normalizeDetectedProxy(envP);

  if (process.platform !== 'win32') return '';
  const now = Date.now();
  if (now - cachedWinProxy.checkedAt < WIN_PROXY_TTL_MS) {
    return cachedWinProxy.value;
  }
  cachedWinProxy.checkedAt = now;
  try {
    const out = execFileSync(
      'reg.exe',
      ['query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings'],
      { encoding: 'utf8', timeout: 1500, windowsHide: true }
    );
    const enableMatch = out.match(/ProxyEnable\s+REG_DWORD\s+0x([0-9a-fA-F]+)/i);
    const enabled = enableMatch ? parseInt(enableMatch[1], 16) === 1 : false;
    if (!enabled) {
      cachedWinProxy.value = '';
      return '';
    }
    const serverMatch = out.match(/ProxyServer\s+REG_SZ\s+([^\r\n]+)/i);
    cachedWinProxy.value = serverMatch ? normalizeDetectedProxy(serverMatch[1]) : '';
    return cachedWinProxy.value;
  } catch (_) {
    cachedWinProxy.value = '';
    return '';
  }
}

function openHttpConnectTunnel(proxyUrlObj, targetHost, targetPort, signal) {
  return new Promise((resolve, reject) => {
    const isHttpsProxy = proxyUrlObj.protocol === 'https:';
    const proxyPort = Number(proxyUrlObj.port) || (isHttpsProxy ? 443 : 8080);
    const headers = {
      Host: `${targetHost}:${targetPort}`,
      'Proxy-Connection': 'Keep-Alive'
    };
    if (proxyUrlObj.username || proxyUrlObj.password) {
      const auth = Buffer.from(
        `${decodeURIComponent(proxyUrlObj.username)}:${decodeURIComponent(proxyUrlObj.password)}`
      ).toString('base64');
      headers['Proxy-Authorization'] = `Basic ${auth}`;
    }
    const reqMod = isHttpsProxy ? https : http;
    const connectReq = reqMod.request({
      host: proxyUrlObj.hostname,
      port: proxyPort,
      method: 'CONNECT',
      path: `${targetHost}:${targetPort}`,
      headers
    });
    const onAbort = () => {
      connectReq.destroy(new Error('The operation was aborted'));
    };
    if (signal) {
      if (signal.aborted) return reject(new Error('The operation was aborted'));
      signal.addEventListener('abort', onAbort, { once: true });
    }
    connectReq.once('connect', (res, socket) => {
      if (signal) signal.removeEventListener('abort', onAbort);
      if (res.statusCode !== 200) {
        socket.destroy();
        reject(new Error(`Proxy CONNECT failed with HTTP ${res.statusCode}`));
        return;
      }
      resolve(socket);
    });
    connectReq.once('error', (err) => {
      if (signal) signal.removeEventListener('abort', onAbort);
      reject(err);
    });
    connectReq.end();
  });
}

function readExactBytes(socket, n) {
  return new Promise((resolve, reject) => {
    const tryRead = () => {
      const chunk = socket.read(n);
      if (chunk !== null) {
        cleanup();
        resolve(chunk);
      }
    };
    const onErr = (e) => { cleanup(); reject(e); };
    const onClose = () => { cleanup(); reject(new Error('SOCKS5 socket closed unexpectedly')); };
    const cleanup = () => {
      socket.off('readable', tryRead);
      socket.off('error', onErr);
      socket.off('end', onClose);
      socket.off('close', onClose);
    };
    socket.on('readable', tryRead);
    socket.once('error', onErr);
    socket.once('end', onClose);
    socket.once('close', onClose);
    tryRead();
  });
}

async function openSocks5Tunnel(proxyUrlObj, targetHost, targetPort, signal) {
  const proxyPort = Number(proxyUrlObj.port) || 1080;
  const socket = await new Promise((resolve, reject) => {
    const s = net.connect(proxyPort, proxyUrlObj.hostname);
    const onAbort = () => s.destroy(new Error('The operation was aborted'));
    if (signal) {
      if (signal.aborted) { s.destroy(); return reject(new Error('The operation was aborted')); }
      signal.addEventListener('abort', onAbort, { once: true });
    }
    s.once('connect', () => {
      if (signal) signal.removeEventListener('abort', onAbort);
      resolve(s);
    });
    s.once('error', (err) => {
      if (signal) signal.removeEventListener('abort', onAbort);
      reject(err);
    });
  });

  try {
    const hasAuth = Boolean(proxyUrlObj.username || proxyUrlObj.password);
    socket.write(hasAuth ? Buffer.from([0x05, 0x02, 0x00, 0x02]) : Buffer.from([0x05, 0x01, 0x00]));
    const greet = await readExactBytes(socket, 2);
    if (greet[0] !== 0x05) throw new Error('Invalid SOCKS5 version');
    if (greet[1] === 0x02) {
      const u = Buffer.from(decodeURIComponent(proxyUrlObj.username || ''), 'utf8');
      const p = Buffer.from(decodeURIComponent(proxyUrlObj.password || ''), 'utf8');
      socket.write(Buffer.concat([Buffer.from([0x01, u.length]), u, Buffer.from([p.length]), p]));
      const authRes = await readExactBytes(socket, 2);
      if (authRes[1] !== 0x00) throw new Error('SOCKS5 authentication failed');
    } else if (greet[1] !== 0x00) {
      throw new Error(`SOCKS5 unsupported auth method: ${greet[1]}`);
    }

    const hostBuf = Buffer.from(targetHost, 'utf8');
    const portBuf = Buffer.alloc(2);
    portBuf.writeUInt16BE(targetPort, 0);
    socket.write(Buffer.concat([Buffer.from([0x05, 0x01, 0x00, 0x03, hostBuf.length]), hostBuf, portBuf]));

    const head = await readExactBytes(socket, 4);
    if (head[1] !== 0x00) throw new Error(`SOCKS5 connect error code ${head[1]}`);
    if (head[3] === 0x01) {
      await readExactBytes(socket, 4 + 2);
    } else if (head[3] === 0x04) {
      await readExactBytes(socket, 16 + 2);
    } else if (head[3] === 0x03) {
      const lenBuf = await readExactBytes(socket, 1);
      await readExactBytes(socket, lenBuf[0] + 2);
    }
    return socket;
  } catch (err) {
    socket.destroy();
    throw err;
  }
}

export async function proxyFetch(targetUrl, init = {}, proxyRaw = '') {
  if (globalThis.fetch && globalThis.fetch !== NATIVE_FETCH) {
    return globalThis.fetch(targetUrl, init);
  }
  const proxyStr = normalizeDetectedProxy(proxyRaw);
  if (!proxyStr) return fetch(targetUrl, init);

  const proxyUrlObj = new URL(proxyStr);
  const targetObj = new URL(String(targetUrl));
  const isTargetHttps = targetObj.protocol === 'https:';
  const targetPort = Number(targetObj.port) || (isTargetHttps ? 443 : 80);
  const isSocks = proxyUrlObj.protocol === 'socks5:' || proxyUrlObj.protocol === 'socks5h:';

  // HTTP 目标 + HTTP 代理可直接走标准转发请求；其余统一建隧道
  let rawSocket = isSocks
    ? await openSocks5Tunnel(proxyUrlObj, targetObj.hostname, targetPort, init.signal)
    : await openHttpConnectTunnel(proxyUrlObj, targetObj.hostname, targetPort, init.signal);

  let transportSocket = rawSocket;
  if (isTargetHttps) {
    transportSocket = await new Promise((resolve, reject) => {
      const tlsSock = tls.connect({
        socket: rawSocket,
        servername: targetObj.hostname
      });
      tlsSock.once('secureConnect', () => resolve(tlsSock));
      tlsSock.once('error', (err) => {
        rawSocket.destroy();
        reject(err);
      });
    });
  }

  return new Promise((resolve, reject) => {
    const reqHeaders = {};
    if (init.headers) {
      if (typeof init.headers.forEach === 'function') {
        init.headers.forEach((v, k) => { reqHeaders[k] = v; });
      } else {
        Object.assign(reqHeaders, init.headers);
      }
    }
    let bodyBuf = null;
    if (init.body !== undefined && init.body !== null) {
      bodyBuf = Buffer.isBuffer(init.body) || init.body instanceof Uint8Array
        ? Buffer.from(init.body)
        : Buffer.from(String(init.body), 'utf8');
      if (!Object.keys(reqHeaders).some((k) => k.toLowerCase() === 'content-length')) {
        reqHeaders['Content-Length'] = Buffer.byteLength(bodyBuf);
      }
    }

    const reqMod = isTargetHttps ? https : http;
    const agent = new reqMod.Agent({ keepAlive: false });
    agent.createConnection = () => transportSocket;

    const req = reqMod.request(
      {
        protocol: targetObj.protocol,
        hostname: targetObj.hostname,
        port: targetPort,
        path: `${targetObj.pathname}${targetObj.search}`,
        method: init.method || 'GET',
        headers: reqHeaders,
        agent
      },
      (res) => {
        if (init.signal) init.signal.removeEventListener('abort', onAbort);
        const webHeaders = new Headers();
        for (const [k, v] of Object.entries(res.headers)) {
          if (Array.isArray(v)) v.forEach((item) => webHeaders.append(k, item));
          else if (v !== undefined) webHeaders.set(k, String(v));
        }
        let cachedBufPromise = null;
        const readAll = () => {
          if (!cachedBufPromise) {
            cachedBufPromise = new Promise((resAll, rejAll) => {
              const chunks = [];
              res.on('data', (c) => chunks.push(Buffer.from(c)));
              res.on('end', () => resAll(Buffer.concat(chunks)));
              res.on('error', rejAll);
            });
          }
          return cachedBufPromise;
        };
        const status = res.statusCode || 502;
        resolve({
          ok: status >= 200 && status < 300,
          status,
          statusText: res.statusMessage || '',
          headers: webHeaders,
          get body() {
            return Readable.toWeb(res);
          },
          async text() {
            return (await readAll()).toString('utf8');
          },
          async json() {
            return JSON.parse(await this.text());
          }
        });
      }
    );

    const onAbort = () => {
      req.destroy(new Error('The operation was aborted'));
      transportSocket.destroy();
    };
    if (init.signal) {
      if (init.signal.aborted) {
        onAbort();
        return reject(new Error('The operation was aborted'));
      }
      init.signal.addEventListener('abort', onAbort, { once: true });
    }
    req.once('error', (err) => {
      if (init.signal) init.signal.removeEventListener('abort', onAbort);
      transportSocket.destroy();
      reject(err);
    });
    if (bodyBuf) req.write(bodyBuf);
    req.end();
  });
}
