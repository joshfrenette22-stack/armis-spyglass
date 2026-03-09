'use client';

import { Module } from '@/app/types';
import { useTheme } from '@/app/context/ThemeContext';

const moduleInfo: Record<Module, { title: string; description: string }> = {
  dashboard:   { title: 'GTM Command Center',     description: 'Live overview of all go-to-market activity' },
  goals:       { title: 'Goals & Attainment',     description: 'Revenue targets, pipeline and quota tracking' },
  bowtie:      { title: 'Bowtie Funnel',          description: 'Full-funnel account movement and stage velocity' },
  crosssell:   { title: 'Cross-Sell & Expansion', description: 'Customer expansion and whitespace opportunities' },
  attribution: { title: 'Attribution',            description: 'Pipeline attribution by channel and campaign' },
  recommended: { title: 'Recommended Actions',    description: 'AI-prioritized next steps for your team' },
  media:       { title: 'Paid Media & Campaigns', description: 'Campaign performance, spend and ROI' },
  data:        { title: 'Data Flow',              description: 'Integration health and data pipeline status' },
};

interface TopBarProps {
  activeModule: Module;
}

export default function TopBar({ activeModule }: TopBarProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const bg       = isLight ? '#FFFFFF'                  : '#0D0D17';
  const border   = isLight ? 'rgba(0,0,0,0.07)'        : 'rgba(255,255,255,0.06)';
  const text1    = isLight ? '#0D0D17'                  : '#EEEEFF';
  const text2    = isLight ? '#6060A0'                  : '#8888AA';
  const pillBg   = isLight ? '#F5F5FC'                  : '#13131F';
  const pillBorder = isLight ? 'rgba(0,0,0,0.08)'      : '#2A2A40';

  const { title, description } = moduleInfo[activeModule];

  return (
    <div
      style={{
        background: bg,
        borderBottom: `1px solid ${border}`,
        padding: '14px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        transition: 'background 0.3s ease',
      }}
    >
      {/* Left: breadcrumb + title */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
          <span style={{ fontSize: 11, color: text2, letterSpacing: '0.06em', fontWeight: 600 }}>ARMIS SPYGLASS</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span style={{ fontSize: 11, color: '#7B13E8', letterSpacing: '0.06em', fontWeight: 600 }}>
            {title.toUpperCase()}
          </span>
        </div>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: text1, margin: 0, lineHeight: 1.2 }}>{title}</h1>
        <p style={{ fontSize: 12, color: text2, margin: 0, marginTop: 1 }}>{description}</p>
      </div>

      {/* Right: controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Date range pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 8,
            border: `1px solid ${pillBorder}`,
            background: pillBg,
            fontSize: 12,
            color: text2,
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>Mar – Apr 2026</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>

        {/* Refresh button */}
        <div
          style={{
            padding: '6px 10px',
            borderRadius: 8,
            border: `1px solid ${pillBorder}`,
            background: pillBg,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={text2} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 1 10 7 10" />
            <path d="M3.51 15a9 9 0 1 0 .49-4.5" />
          </svg>
        </div>

        {/* Live badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 8,
            border: '1px solid rgba(112,218,37,0.25)',
            background: 'rgba(112,218,37,0.07)',
            fontSize: 12,
            fontWeight: 600,
            color: '#70DA25',
            letterSpacing: '0.06em',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#70DA25',
              display: 'inline-block',
              boxShadow: '0 0 6px rgba(112,218,37,0.7)',
            }}
          />
          LIVE
        </div>
      </div>
    </div>
  );
}
