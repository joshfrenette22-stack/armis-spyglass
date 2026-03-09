'use client';

import { Module } from '@/app/types';
import { useTheme } from '@/app/context/ThemeContext';

const moduleInfo: Record<Module, string> = {
  dashboard:   'GTM Command Center',
  goals:       'Goals & Attainment',
  bowtie:      'Bowtie Funnel',
  crosssell:   'Cross-Sell & Expansion',
  attribution: 'Attribution',
  recommended: 'Recommended Actions',
  media:       'Paid Media & Campaigns',
  data:        'Data Flow',
};

export default function TopBar({ activeModule }: { activeModule: Module }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const bg      = isLight ? '#FFFFFF'                  : '#0D0D17';
  const border  = isLight ? 'rgba(0,0,0,0.07)'        : 'rgba(255,255,255,0.06)';
  const text1   = isLight ? '#0D0D17'                  : 'rgba(255,255,255,0.9)';
  const text2   = isLight ? 'rgba(0,0,0,0.4)'         : 'rgba(255,255,255,0.4)';
  const pillBg  = isLight ? '#F5F5FC'                  : 'rgba(255,255,255,0.04)';
  const pillBdr = isLight ? 'rgba(0,0,0,0.08)'        : 'rgba(255,255,255,0.08)';

  return (
    <div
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
      }}
    >
      {/* Module title */}
      <h1 style={{
        fontSize: 16,
        fontWeight: 600,
        color: text1,
        margin: 0,
        letterSpacing: '-0.01em',
      }}>
        {moduleInfo[activeModule]}
      </h1>

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Date range */}
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 12px',
            borderRadius: 8,
            border: `1px solid ${pillBdr}`,
            background: pillBg,
            fontSize: 12,
            color: text2,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          Mar – Apr 2026
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {/* Filter */}
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: '5px 12px',
            borderRadius: 8,
            border: `1px solid ${pillBdr}`,
            background: pillBg,
            fontSize: 12,
            color: text2,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filter
        </button>

        {/* Live dot */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          padding: '5px 10px',
          borderRadius: 8,
          border: '1px solid rgba(112,218,37,0.2)',
          background: 'rgba(112,218,37,0.06)',
          fontSize: 11,
          fontWeight: 600,
          color: '#70DA25',
          letterSpacing: '0.06em',
        }}>
          <span style={{
            width: 5,
            height: 5,
            borderRadius: '50%',
            background: '#70DA25',
            display: 'inline-block',
            boxShadow: '0 0 5px rgba(112,218,37,0.6)',
          }} />
          LIVE
        </div>
      </div>
    </div>
  );
}
