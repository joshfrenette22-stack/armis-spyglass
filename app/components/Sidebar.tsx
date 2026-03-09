'use client';

import { Module } from '@/app/types';
import { useTheme } from '@/app/context/ThemeContext';

const modules: {
  id: Module;
  label: string;
  tag: string;
  icon: (active: boolean) => React.ReactNode;
}[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    tag: 'HOME',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: 'goals',
    label: 'Goals & Attainment',
    tag: 'MOD 1',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill={active ? '#2ABAFF' : '#5A5A7A'} stroke="none" />
      </svg>
    ),
  },
  {
    id: 'bowtie',
    label: 'Bowtie Funnel',
    tag: 'MOD 2',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3l10 9L2 21" />
        <path d="M22 3l-10 9 10 9" />
      </svg>
    ),
  },
  {
    id: 'crosssell',
    label: 'Cross Sell / Expansion',
    tag: 'MOD 3',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </svg>
    ),
  },
  {
    id: 'attribution',
    label: 'Attribution',
    tag: 'MOD 4',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    id: 'recommended',
    label: 'Recommended Actions',
    tag: 'MOD 5',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: 'media',
    label: 'Paid Media & Campaigns',
    tag: 'MOD 6',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'data',
    label: 'Data Flow',
    tag: 'MOD 7',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
  },
];

interface SidebarProps {
  activeModule: Module;
  onModuleChange: (module: Module) => void;
  onOpenChat: () => void;
}

export default function Sidebar({ activeModule, onModuleChange, onOpenChat }: SidebarProps) {
  const { theme, setTheme } = useTheme();
  const isLight = theme === 'light';

  const sidebarBg = isLight
    ? 'linear-gradient(180deg, #EDE8F8 0%, #F4F4FA 100%)'
    : 'linear-gradient(180deg, #130826 0%, #0D0D17 100%)';
  const borderColor = isLight ? '#D4D4E8' : '#1E1E32';
  const textPrimary = isLight ? '#0D0D17' : '#FFFFFF';
  const textSecondary = isLight ? '#6060A0' : '#5A5A7A';
  const textMuted = isLight ? '#9090B8' : '#2A2A44';
  const navActiveBg = isLight ? 'rgba(78, 22, 131, 0.10)' : 'rgba(78, 22, 131, 0.35)';
  const chatBtnBg = isLight ? '#FFFFFF' : '#0F0F1C';
  const chatBtnBorder = isLight ? '#D4D4E8' : '#2A2A40';

  return (
    <aside
      className="flex flex-col h-screen flex-shrink-0"
      style={{
        width: 248,
        background: sidebarBg,
        borderRight: `1px solid ${borderColor}`,
        transition: 'background 0.3s ease, border-color 0.3s ease',
      }}
    >
      {/* Brand */}
      <div className="px-5 pt-6 pb-5" style={{ borderBottom: `1px solid ${borderColor}` }}>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="flex items-center justify-center rounded-lg flex-shrink-0"
            style={{
              width: 38,
              height: 38,
              background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2" />
              <path d="m21 21-4-4" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="11" cy="11" r="3.5" fill="rgba(255,255,255,0.25)" stroke="none" />
            </svg>
          </div>
          <div>
            <div
              className="text-sm font-bold tracking-widest"
              style={{ color: textPrimary, letterSpacing: '0.12em' }}
            >
              SPYGLASS
            </div>
            <div className="text-xs" style={{ color: textSecondary }}>
              GTM Intelligence
            </div>
          </div>
        </div>
        <div
          className="text-xs font-bold tracking-widest"
          style={{ color: '#7B13E8', letterSpacing: '0.14em' }}
        >
          ARMIS
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-0.5 px-3 py-4 flex-1 overflow-y-auto">
        <p
          className="text-xs font-semibold px-2 mb-2"
          style={{ color: textMuted, letterSpacing: '0.12em' }}
        >
          MODULES
        </p>
        {modules.map((m) => {
          const isActive = activeModule === m.id;
          return (
            <button
              key={m.id}
              onClick={() => onModuleChange(m.id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-left w-full transition-all"
              style={{
                background: isActive ? navActiveBg : 'transparent',
                borderLeft: isActive ? '2px solid #2ABAFF' : '2px solid transparent',
              }}
            >
              <span className="flex-shrink-0">{m.icon(isActive)}</span>
              <span
                className="text-sm font-medium leading-tight flex-1"
                style={{ color: isActive ? textPrimary : textSecondary }}
              >
                {m.label}
              </span>
              <span
                className="ml-auto text-xs flex-shrink-0"
                style={{ color: isActive ? '#4E1683' : textMuted, fontWeight: 600 }}
              >
                {m.tag}
              </span>
            </button>
          );
        })}
      </nav>

      {/* AI Assistant + Theme toggle */}
      <div className="px-3 pb-5" style={{ borderTop: `1px solid ${borderColor}`, paddingTop: 16 }}>
        <p
          className="text-xs font-semibold px-2 mb-2"
          style={{ color: textMuted, letterSpacing: '0.12em' }}
        >
          AI ASSISTANT
        </p>
        <button
          onClick={onOpenChat}
          className="w-full rounded-lg px-3 py-2.5 flex items-center gap-2 transition-all hover:opacity-80"
          style={{
            background: chatBtnBg,
            border: `1px solid ${chatBtnBorder}`,
            cursor: 'pointer',
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="#4E1683" />
          </svg>
          <span className="text-xs" style={{ color: textSecondary }}>
            Ask Gemini...
          </span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setTheme(isLight ? 'dark' : 'light')}
          className="w-full rounded-lg px-3 py-2 mt-2 flex items-center gap-2 transition-all hover:opacity-80"
          style={{
            background: 'transparent',
            border: `1px solid ${chatBtnBorder}`,
            cursor: 'pointer',
          }}
        >
          {isLight ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={textSecondary} strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={textSecondary} strokeWidth="2" strokeLinecap="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
          <span className="text-xs" style={{ color: textSecondary }}>
            {isLight ? 'Light mode' : 'Dark mode'}
          </span>
        </button>

        <div className="flex items-center gap-1.5 px-1 mt-2">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#70DA25' }} />
          <span className="text-xs" style={{ color: textMuted }}>
            Online · GTM Intelligence
          </span>
        </div>
      </div>
    </aside>
  );
}
