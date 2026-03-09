'use client';

type Module = 'goals' | 'bowtie' | 'media' | 'data';

const modules: {
  id: Module;
  label: string;
  tag: string;
  icon: (active: boolean) => React.ReactNode;
}[] = [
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
    id: 'media',
    label: 'Paid Media & Campaigns',
    tag: 'MOD 3',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'data',
    label: 'Data Import',
    tag: 'MOD 4',
    icon: (active) => (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={active ? '#2ABAFF' : '#5A5A7A'} strokeWidth="2" strokeLinecap="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
  },
];

interface SidebarProps {
  activeModule: Module;
  onModuleChange: (module: Module) => void;
}

export default function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  return (
    <aside
      className="flex flex-col h-screen flex-shrink-0"
      style={{
        width: 248,
        background: 'linear-gradient(180deg, #130826 0%, #0D0D17 100%)',
        borderRight: '1px solid #1E1E32',
      }}
    >
      {/* Brand */}
      <div className="px-5 pt-6 pb-5" style={{ borderBottom: '1px solid #1E1E32' }}>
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
              style={{ color: '#FFFFFF', letterSpacing: '0.12em' }}
            >
              SPYGLASS
            </div>
            <div className="text-xs" style={{ color: '#5A5A7A' }}>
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
      <nav className="flex flex-col gap-0.5 px-3 py-4 flex-1">
        <p
          className="text-xs font-semibold px-2 mb-2"
          style={{ color: '#2A2A44', letterSpacing: '0.12em' }}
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
                background: isActive ? 'rgba(78, 22, 131, 0.35)' : 'transparent',
                borderLeft: isActive ? '2px solid #2ABAFF' : '2px solid transparent',
              }}
            >
              <span className="flex-shrink-0">{m.icon(isActive)}</span>
              <span
                className="text-sm font-medium leading-tight"
                style={{ color: isActive ? '#FFFFFF' : '#5A5A7A' }}
              >
                {m.label}
              </span>
              <span
                className="ml-auto text-xs flex-shrink-0"
                style={{ color: isActive ? '#4E1683' : '#2A2A3A', fontWeight: 600 }}
              >
                {m.tag}
              </span>
            </button>
          );
        })}
      </nav>

      {/* AI Insights */}
      <div className="px-3 pb-5" style={{ borderTop: '1px solid #1E1E32', paddingTop: 16 }}>
        <p
          className="text-xs font-semibold px-2 mb-2"
          style={{ color: '#2A2A44', letterSpacing: '0.12em' }}
        >
          AI INSIGHTS
        </p>
        <div
          className="rounded-lg px-3 py-2.5 flex items-center gap-2"
          style={{
            background: '#0F0F1C',
            border: '1px solid #2A2A40',
            cursor: 'pointer',
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#3A3A5A" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <span className="text-xs" style={{ color: '#3A3A5A' }}>
            Ask Gemini...
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 px-1 mt-2"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z" fill="#2A2A44" />
          </svg>
          <span className="text-xs" style={{ color: '#2A2A44' }}>
            Powered by Gemini
          </span>
        </div>
      </div>
    </aside>
  );
}
