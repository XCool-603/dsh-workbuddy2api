/**
 * SidebarPanel.jsx - DSH 左侧栏图标与侧边抽屉面板
 */

import React from 'react';
import { SettingsCard } from './SettingsCard.jsx';

export function SidebarPanel({ close }) {
  return (
    <div style={{ padding: 16, height: '100%', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h3 style={{ margin: 0, color: '#38bdf8' }}>WorkBuddy 2API 控制台</h3>
        {close && (
          <button
            onClick={close}
            style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 16 }}
          >
            ✕
          </button>
        )}
      </div>
      <SettingsCard />
    </div>
  );
}

export function SidebarGlyph() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24 }} title="WorkBuddy 2API">
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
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
    </div>
  );
}
