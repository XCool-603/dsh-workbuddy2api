/**
 * ComposerDock.jsx - 输入框底部极简状态小图标 + 点击悬浮快捷卡片 (不占用状态栏宽度)
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { copyToClipboard } from '../utils/clipboard.js';

let cachedCreatePortal = undefined;
function renderInBody(node) {
  if (typeof document === 'undefined' || !document.body) return node;
  if (cachedCreatePortal === undefined) {
    try {
      // eslint-disable-next-line no-undef
      const rd = typeof require === 'function' ? require('react-dom') : null;
      cachedCreatePortal = typeof rd?.createPortal === 'function' ? rd.createPortal : null;
    } catch (_) {
      cachedCreatePortal = null;
    }
  }
  return cachedCreatePortal ? cachedCreatePortal(node, document.body) : node;
}

export function ComposerDock() {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 16, bottom: 48 });
  const [balance, setBalance] = useState(null);
  const [summary, setSummary] = useState(null);
  const [activeAccount, setActiveAccount] = useState(null);
  const [gatewayPort, setGatewayPort] = useState(7863);
  const [online, setOnline] = useState(true);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const btnRef = useRef(null);
  const popRef = useRef(null);
  const timerRef = useRef(null);

  const fetchStatus = useCallback(async (forceRefresh = false) => {
    try {
      setLoading(true);
      const res = await fetch(`/plugins/dsh-workbuddy2api/status${forceRefresh ? '?refresh=1' : ''}`);
      if (res.ok) {
        const data = await res.json();
        setOnline(true);
        setBalance(data.balance);
        setSummary(data.summary || null);
        if (data.gatewayPort) setGatewayPort(data.gatewayPort);
        const active = data.accounts?.find((a) => a.uid === data.activeUid);
        setActiveAccount(active || null);
      } else {
        setOnline(false);
      }
    } catch (_) {
      setOnline(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus(false);

    const handleFocus = () => fetchStatus(false);
    const handleCustomUpdate = () => fetchStatus(false);

    window.addEventListener('focus', handleFocus);
    window.addEventListener('wb2a:refresh-balance', handleCustomUpdate);

    timerRef.current = setInterval(() => fetchStatus(false), 15000);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('wb2a:refresh-balance', handleCustomUpdate);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [fetchStatus]);

  const updatePopoverPosition = useCallback(() => {
    const el = btnRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const popWidth = 252;
    const margin = 10;
    const idealLeft = rect.left + rect.width / 2 - popWidth / 2;
    const maxLeft = Math.max(margin, window.innerWidth - popWidth - margin);
    const clampedLeft = Math.min(Math.max(margin, idealLeft), maxLeft);
    const bottomOffset = Math.max(margin, window.innerHeight - rect.top + 8);
    setPos({ left: Math.round(clampedLeft), bottom: Math.round(bottomOffset) });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePopoverPosition();

    const handlePointerDown = (e) => {
      if (btnRef.current?.contains(e.target)) return;
      if (popRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleReposition = () => updatePopoverPosition();

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, updatePopoverPosition]);

  const toggleOpen = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    if (!open) {
      updatePopoverPosition();
      fetchStatus(false);
    }
    setOpen((v) => !v);
  };

  const copyBaseUrl = async (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    const url = `http://127.0.0.1:${gatewayPort}/v1`;
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formattedRemain = typeof balance?.remain === 'number'
    ? balance.remain.toLocaleString()
    : (balance?.remain ?? '--');

  const poolTotal = typeof summary?.all?.remain === 'number'
    ? summary.all.remain.toLocaleString()
    : '--';

  const accountLabel = activeAccount
    ? (activeAccount.nickname || activeAccount.uid.slice(0, 10))
    : '';

  const tooltipParts = ['WorkBuddy 2API'];
  if (formattedRemain !== '--') tooltipParts.push(`主号: ${formattedRemain}`);
  if (poolTotal !== '--') tooltipParts.push(`全池: ${poolTotal}`);
  if (accountLabel) tooltipParts.push(accountLabel);

  return (
    <div className="wb2a-dock-anchor">
      <button
        ref={btnRef}
        type="button"
        className={`wb2a-dock-icon-btn ${open ? 'is-open' : ''}`}
        onClick={toggleOpen}
        aria-label="WorkBuddy 2API 快捷状态"
        aria-expanded={open}
        title={`${tooltipParts.join(' · ')}（点击展开）`}
      >
        <svg
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 4v3" />
          <circle cx="12" cy="3" r="1" fill="currentColor" stroke="none" />
          <rect x="5" y="7" width="14" height="12" rx="4" />
          <path d="M3 12v2" />
          <path d="M21 12v2" />
          <circle cx="9.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <path d="M9.5 15.5h5" />
        </svg>
        <span className={`wb2a-dock-mini-dot ${online ? 'is-online' : 'is-offline'}`} />
      </button>

      {open &&
        renderInBody(
          <div
            ref={popRef}
            className="wb2a-dock-popover"
            style={{ left: `${pos.left}px`, bottom: `${pos.bottom}px` }}
            role="dialog"
            aria-label="WorkBuddy 2API 快捷面板"
          >
            <div className="wb2a-pop-header">
              <div className="wb2a-pop-title">
                <span className={`wb2a-pop-dot ${online ? 'is-online' : 'is-offline'}`} />
                <span>WorkBuddy 2API</span>
                <span className="wb2a-pop-port">:{gatewayPort}</span>
              </div>
              <button
                type="button"
                className={`wb2a-pop-refresh ${loading ? 'is-loading' : ''}`}
                onClick={() => fetchStatus(true)}
                disabled={loading}
                title="强制刷新全池最新积分"
              >
                <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor">
                  <path d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z" />
                  <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z" />
                </svg>
              </button>
            </div>

            <div className="wb2a-pop-metrics">
              <div className="wb2a-pop-metric">
                <span className="wb2a-pop-metric-label">当前主号积分</span>
                <strong className="wb2a-pop-metric-val is-primary">{formattedRemain}</strong>
              </div>
              <div className="wb2a-pop-metric">
                <span className="wb2a-pop-metric-label">全池可用总额</span>
                <strong className="wb2a-pop-metric-val">{poolTotal}</strong>
              </div>
            </div>

            {activeAccount && (
              <div className="wb2a-pop-account" title={`当前调度主号: ${accountLabel} (${activeAccount.realm})`}>
                <span className="wb2a-pop-realm">
                  {activeAccount.realm === 'cn' ? 'CN' : 'Global'}
                </span>
                <span className="wb2a-pop-acc-text">{accountLabel}</span>
              </div>
            )}

            <div className="wb2a-pop-actions">
              <button
                type="button"
                className={`wb2a-pop-btn ${copied ? 'is-copied' : ''}`}
                onClick={copyBaseUrl}
                title={`复制 http://127.0.0.1:${gatewayPort}/v1`}
              >
                <span>{copied ? '✓ 已复制' : '复制 BaseURL'}</span>
              </button>
              <a
                href={`http://127.0.0.1:${gatewayPort}/console`}
                target="_blank"
                rel="noreferrer"
                className="wb2a-pop-btn is-primary"
                onClick={() => setOpen(false)}
              >
                <span>控制台 ↗</span>
              </a>
            </div>
          </div>
        )}
    </div>
  );
}
