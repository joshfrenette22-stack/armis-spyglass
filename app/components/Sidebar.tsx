'use client';

import { useState, useEffect } from 'react';
import { Module } from '@/app/types';
import { useTheme } from '@/app/context/ThemeContext';

const modules: { id: Module; label: string; tag: string; icon: (active: boolean, muted: string) => React.ReactNode }[] = [
  {
    id: 'dashboard', label: 'Dashboard', tag: 'HOME',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'goals', label: 'Goals & Attainment', tag: 'MOD 1',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill={a ? '#2ABAFF' : m} stroke="none" />
      </svg>
    ),
  },
  {
    id: 'bowtie', label: 'Bowtie Funnel', tag: 'MOD 2',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3l10 9L2 21" /><path d="M22 3l-10 9 10 9" />
      </svg>
    ),
  },
  {
    id: 'crosssell', label: 'Cross-Sell / Expansion', tag: 'MOD 3',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </svg>
    ),
  },
  {
    id: 'attribution', label: 'Attribution', tag: 'MOD 4',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: 'recommended', label: 'Recommended Actions', tag: 'MOD 5',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: 'media', label: 'Paid Media & Campaigns', tag: 'MOD 6',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'data', label: 'Data Flow', tag: 'MOD 7',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#2ABAFF' : m} strokeWidth="2" strokeLinecap="round">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
  },
  {
    id: 'report', label: 'Report Builder', tag: 'AI',
    icon: (a, m) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={a ? '#7B13E8' : m} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
];

interface SidebarProps {
  activeModule: Module;
  onModuleChange: (module: Module) => void;
  onOpenChat: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({ activeModule, onModuleChange, onOpenChat, mobileOpen = false, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  const [tooltip, setTooltip] = useState<{ label: string; y: number } | null>(null);
  const { theme, setTheme } = useTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    const saved = localStorage.getItem('sidebar-collapsed');
    if (saved === 'true') setCollapsed(true);
  }, []);

  const toggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem('sidebar-collapsed', String(next));
    if (!next) setTooltip(null);
  };

  const w = collapsed ? 64 : 240;

  // ── Tokens ──────────────────────────────────────────────────
  const bg         = isLight ? 'linear-gradient(180deg, #EDE8F8 0%, #F4F4FA 100%)' : 'linear-gradient(180deg, #0E0820 0%, #0D0D17 100%)';
  const border     = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.06)';
  const divider    = isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)';
  const text1      = isLight ? '#0D0D17' : 'rgba(255,255,255,0.9)';
  const text2      = isLight ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.45)';
  const text3      = isLight ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.25)';
  const iconMuted  = isLight ? '#9090B0' : '#4A4A6A';
  const groupLabel = isLight ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.3)';
  const tooltipBg  = isLight ? '#FFFFFF' : '#1C1C2E';
  const tooltipBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  return (
    <>
      {/* Mobile backdrop */}
      {isMobile && mobileOpen && (
        <div
          className="mobile-overlay"
          onClick={onMobileClose}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 99,
          }}
        />
      )}
      <aside
        className={isMobile ? (mobileOpen ? 'sidebar-mobile-open sidebar-transition' : 'sidebar-mobile-hidden sidebar-transition') : 'sidebar-transition'}
        style={{
          width: w,
          minWidth: w,
          height: '100vh',
          background: bg,
          borderRight: `1px solid ${border}`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'visible',
          position: 'relative',
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        {/* ── Brand ── */}
        <div
          style={{
            padding: collapsed ? '20px 0' : '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: 10,
            borderBottom: `1px solid ${divider}`,
            flexShrink: 0,
          }}
        >
          {/* Armis logo mark */}
          <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32 }}>
            <svg width="26" height="24" viewBox="0 0 52 46" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M26 0L52 46H0L26 0ZM26 16L42 44H10L26 16Z"
                fill={isLight ? '#3D1A78' : '#AA56FD'}
              />
            </svg>
          </div>
          {!collapsed && (
            <div style={{ overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: isLight ? '#3D1A78' : '#AA56FD', letterSpacing: '0.12em', lineHeight: 1 }}>
                  ARMIS
                </span>
                <span style={{ fontSize: 7, fontWeight: 700, color: isLight ? '#3D1A78' : '#AA56FD', marginBottom: 3 }}>®</span>
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color: text1, letterSpacing: '0.1em', lineHeight: 1.2, marginTop: 2 }}>
                SPYGLASS
              </div>
              <div style={{ fontSize: 10, color: text3, letterSpacing: '0.03em', marginTop: 1 }}>
                GTM Intelligence
              </div>
            </div>
          )}
        </div>

        {/* ── Navigation ── */}
        <nav
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'visible',
            padding: collapsed ? '12px 0' : '12px 8px',
          }}
        >
          {!collapsed && (
            <p style={{
              fontSize: 10,
              fontWeight: 600,
              color: groupLabel,
              letterSpacing: '0.10em',
              padding: '0 8px',
              marginBottom: 6,
              marginTop: 0,
            }}>
              MODULES
            </p>
          )}

          {modules.map((m) => {
            const isActive = activeModule === m.id;
            return (
              <button
                key={m.id}
                className="sb-btn"
                onClick={() => { onModuleChange(m.id); if (isMobile && onMobileClose) onMobileClose(); }}
                onMouseEnter={collapsed ? (e) => {
                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                  setTooltip({ label: m.label, y: rect.top + rect.height / 2 });
                } : undefined}
                onMouseLeave={collapsed ? () => setTooltip(null) : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  gap: 10,
                  padding: collapsed ? '10px 0' : '9px 10px',
                  borderRadius: collapsed ? 0 : 8,
                  borderLeft: isActive ? '3px solid #2ABAFF' : '3px solid transparent',
                  background: isActive ? 'rgba(42,186,255,0.08)' : 'transparent',
                  marginBottom: 1,
                }}
              >
                <span style={{ flexShrink: 0, display: 'flex' }}>
                  {m.icon(isActive, iconMuted)}
                </span>
                {!collapsed && (
                  <span style={{
                    fontSize: 13,
                    fontWeight: isActive ? 500 : 400,
                    color: isActive ? text1 : text2,
                    lineHeight: 1.3,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}>
                    {m.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Bottom section ── */}
        <div style={{ borderTop: `1px solid ${divider}`, flexShrink: 0 }}>
          {/* AI button — full mode only */}
          {!collapsed && (
            <div style={{ padding: '12px 16px 8px' }}>
              <p style={{
                fontSize: 10,
                fontWeight: 600,
                color: groupLabel,
                letterSpacing: '0.10em',
                marginBottom: 8,
                marginTop: 0,
              }}>
                AI ASSISTANT
              </p>
              <button
                onClick={onOpenChat}
                className="sb-btn"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: `1px solid ${border}`,
                  background: isLight ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.03)',
                  cursor: 'pointer',
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="#4E1683" />
                </svg>
                <span style={{ fontSize: 12, color: text3 }}>Ask Gemini...</span>
              </button>
            </div>
          )}

          {/* Bottom row: initials + theme + collapse */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            padding: collapsed ? '12px 0' : '10px 16px',
            flexDirection: collapsed ? 'column' : 'row',
            gap: collapsed ? 10 : 0,
          }}>
            {/* User initials */}
            {!collapsed && (
              <div style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #4E1683, #2ABAFF)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                fontWeight: 700,
                color: '#fff',
                flexShrink: 0,
              }}>
                JF
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {/* Theme toggle */}
              <button
                onClick={() => setTheme(isLight ? 'dark' : 'light')}
                className="sb-btn"
                title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 7,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                {isLight ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2" strokeLinecap="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>

              {/* Collapse toggle */}
              <button
                onClick={toggle}
                className="sb-btn"
                title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 7,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={text2}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Fixed tooltip for collapsed mode */}
      {collapsed && tooltip && (
        <div
          style={{
            position: 'fixed',
            left: 64 + 14,
            top: tooltip.y,
            transform: 'translateY(-50%)',
            zIndex: 200,
            background: tooltipBg,
            border: `1px solid ${tooltipBorder}`,
            color: text1,
            padding: '6px 12px',
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 500,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          {tooltip.label}
        </div>
      )}
    </>
  );
}
