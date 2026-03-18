'use client';

import { useState, useRef, useEffect } from 'react';
import { Module } from '@/app/types';
import { useTokens } from '@/app/context/useTokens';
import { useDateFilter, DatePreset } from '@/app/context/DateFilterContext';

const moduleInfo: Record<Module, string> = {
  dashboard:   'GTM Command Center',
  goals:       'Goals & Attainment',
  bowtie:      'Bowtie Funnel',
  crosssell:   'Cross-Sell & Expansion',
  attribution: 'Attribution',
  recommended: 'Recommended Actions',
  media:       'Paid Media & Campaigns',
  data:        'Data Flow',
  report:      'Report Builder',
  accounts:    'Account Intelligence',
  account:     'Account Intelligence',
};

const PRESETS: { label: string; preset: DatePreset; sub: string }[] = [
  { preset: '7d',  label: 'Last 7 days',    sub: 'Rolling 7-day window'  },
  { preset: '30d', label: 'Last 30 days',   sub: 'Rolling 30-day window' },
  { preset: '90d', label: 'Last quarter',   sub: 'Rolling 90-day window' },
  { preset: '1y',  label: 'Last 12 months', sub: 'Rolling 12-month window'},
];

// Custom range inputs
function CustomRange({ onApply, tk }: { onApply: (from: Date, to: Date) => void; tk: ReturnType<typeof useTokens> }) {
  const [from, setFrom] = useState('');
  const [to,   setTo]   = useState('');
  const inputStyle = {
    background: tk.inputBg,
    border: `1px solid ${tk.border}`,
    borderRadius: 6,
    padding: '6px 10px',
    fontSize: 12,
    color: tk.t1,
    outline: 'none',
    fontFamily: 'inherit',
    width: '100%',
    colorScheme: tk.isLight ? 'light' : 'dark',
  } as React.CSSProperties;

  return (
    <div style={{ padding: '10px 14px', borderTop: `1px solid ${tk.divider}` }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: tk.t3, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Custom Range</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input type="date" value={from} onChange={e => setFrom(e.target.value)} style={inputStyle} />
        <input type="date" value={to}   onChange={e => setTo(e.target.value)}   style={inputStyle} />
      </div>
      <button
        onClick={() => { if (from && to) onApply(new Date(from), new Date(to + 'T23:59:59')); }}
        disabled={!from || !to}
        style={{
          width: '100%', padding: '7px 0', borderRadius: 6, border: 'none',
          background: from && to ? '#4E1683' : tk.progBg,
          color: from && to ? '#fff' : tk.t3,
          fontSize: 12, fontWeight: 600, cursor: from && to ? 'pointer' : 'default',
          fontFamily: 'inherit', transition: 'all 0.15s',
        }}
      >
        Apply Range
      </button>
    </div>
  );
}

export default function TopBar({ activeModule, onOpenSidebar }: { activeModule: Module; onOpenSidebar?: () => void }) {
  const tk = useTokens();
  const { range, setPreset, setCustomRange } = useDateFilter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const bg      = tk.isLight ? '#FFFFFF' : '#0D0D17';
  const border  = tk.border;
  const pillBg  = tk.isLight ? '#F5F5FC' : 'rgba(255,255,255,0.04)';
  const pillBdr = tk.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';

  return (
    <div
      className="topbar-padding"
      style={{
        height: 56,
        background: bg,
        borderBottom: `1px solid ${border}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 32px',
        flexShrink: 0,
        transition: 'background 0.25s ease',
        position: 'relative',
        zIndex: 50,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          onClick={onOpenSidebar}
          className="mobile-hamburger"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 36,
            height: 36,
            borderRadius: 8,
            border: `1px solid ${tk.border}`,
            background: 'transparent',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={tk.t2} strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <h1 style={{ fontSize: 16, fontWeight: 600, color: tk.t1, margin: 0, letterSpacing: '-0.01em' }}>
          {moduleInfo[activeModule]}
        </h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Date range picker */}
        <div ref={ref} style={{ position: 'relative' }}>
          <button
            onClick={() => setOpen(v => !v)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '5px 12px', borderRadius: 8,
              border: open ? `1px solid rgba(78,22,131,0.5)` : `1px solid ${pillBdr}`,
              background: open ? 'rgba(78,22,131,0.08)' : pillBg,
              fontSize: 12, color: open ? '#7B13E8' : tk.t2,
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.15s',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8"  y1="2" x2="8"  y2="6" />
              <line x1="3"  y1="10" x2="21" y2="10" />
            </svg>
            {range.label}
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }}>
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {open && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 6px)', right: 0,
              background: tk.tooltipBg, border: `1px solid ${tk.border}`,
              borderRadius: 10, overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
              minWidth: 240, zIndex: 200,
            }}>
              <div style={{ padding: '8px 14px', borderBottom: `1px solid ${tk.divider}` }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: tk.t3, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Date Range</span>
              </div>
              {PRESETS.map(p => (
                <button
                  key={p.preset}
                  onClick={() => { setPreset(p.preset); setOpen(false); }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px 14px', background: range.preset === p.preset ? 'rgba(78,22,131,0.08)' : 'transparent',
                    border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                    borderBottom: `1px solid ${tk.divider}`, transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => { if (range.preset !== p.preset) (e.currentTarget as HTMLButtonElement).style.background = tk.hoverBg; }}
                  onMouseLeave={e => { if (range.preset !== p.preset) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                >
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: 13, fontWeight: range.preset === p.preset ? 600 : 400, color: range.preset === p.preset ? '#7B13E8' : tk.t1 }}>{p.label}</div>
                    <div style={{ fontSize: 11, color: tk.t3, marginTop: 1 }}>{p.sub}</div>
                  </div>
                  {range.preset === p.preset && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7B13E8" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              ))}
              <CustomRange tk={tk} onApply={(f, t) => { setCustomRange(f, t); setOpen(false); }} />
            </div>
          )}
        </div>

        {/* Live dot */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '5px 10px', borderRadius: 8,
          border: '1px solid rgba(112,218,37,0.2)',
          background: 'rgba(112,218,37,0.06)',
          fontSize: 11, fontWeight: 600, color: '#70DA25', letterSpacing: '0.06em',
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#70DA25', display: 'inline-block', boxShadow: '0 0 5px rgba(112,218,37,0.6)' }} />
          LIVE
        </div>
      </div>
    </div>
  );
}
