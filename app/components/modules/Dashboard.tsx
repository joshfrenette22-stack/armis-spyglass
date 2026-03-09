'use client';

import { Module } from '@/app/types';

interface DashboardProps {
  onNavigate: (module: Module) => void;
}

function AlertTypeIcon({ type, color }: { type: string; color: string }) {
  if (type === 'SURGE')
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  if (type === 'CLOSED WON')
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill={color} stroke="none" />
      </svg>
    );
  if (type === 'RE-ENGAGE')
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    );
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5L6 9H2v6h4l5 4V5z" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );
}

const surgeAlerts = [
  {
    type: 'SURGE',
    color: '#ED8905',
    bg: 'rgba(237,137,5,0.1)',
    border: 'rgba(237,137,5,0.25)',
    account: 'Lockheed Martin',
    industry: 'Aerospace & Defense',
    detail: '847% intent spike on "OT Security" via 6sense — 4 contacts engaged this week',
    cta: 'View in Bowtie',
    module: 'bowtie' as Module,
    arr: '$1.6M opp',
    time: '2h ago',
  },
  {
    type: 'CLOSED WON',
    color: '#70DA25',
    bg: 'rgba(112,218,37,0.08)',
    border: 'rgba(112,218,37,0.22)',
    account: 'JPMorgan Chase',
    industry: 'Financial Services',
    detail: '$2.4M ARR closed · 3-year enterprise contract · Signed by Sarah Chen',
    cta: 'View Goals',
    module: 'goals' as Module,
    arr: '$2.4M ARR',
    time: '4h ago',
  },
  {
    type: 'RE-ENGAGE',
    color: '#EF2146',
    bg: 'rgba(239,33,70,0.08)',
    border: 'rgba(239,33,70,0.22)',
    account: 'Raytheon Technologies',
    industry: 'Defense Manufacturing',
    detail: 'Gone dark 67 days on $2.1M opp — now showing high intent signal again',
    cta: 'Take Action',
    module: 'recommended' as Module,
    arr: '$2.1M at risk',
    time: '1d ago',
  },
  {
    type: 'CAMPAIGN',
    color: '#2ABAFF',
    bg: 'rgba(42,186,255,0.08)',
    border: 'rgba(42,186,255,0.22)',
    account: 'Boeing',
    industry: 'Aerospace & Defense',
    detail: '3 contacts from "Q1 Federal Defense Push" campaign converted to demo requests',
    cta: 'View Campaign',
    module: 'media' as Module,
    arr: '$3.2M opp',
    time: '6h ago',
  },
];

const moduleCards = [
  {
    id: 'goals' as Module,
    title: 'Goals & Attainment',
    tag: 'MOD 1',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ABAFF" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill="#2ABAFF" stroke="none" />
      </svg>
    ),
    stats: [
      { label: 'Pipeline', value: '$312M', sub: 'vs $480M target', trend: 'neutral' },
      { label: 'Revenue', value: '$127M', sub: 'vs $185M target', trend: 'down' },
      { label: 'Win Rate', value: '24.3%', sub: 'vs 28% target', trend: 'down' },
    ],
    alert: '↓ Q4 revenue behind by 34%',
    alertColor: '#EF2146',
    accentColor: '#2ABAFF',
  },
  {
    id: 'bowtie' as Module,
    title: 'Bowtie Funnel',
    tag: 'MOD 2',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#AA56FD" strokeWidth="2">
        <path d="M2 3l10 9L2 21" />
        <path d="M22 3l-10 9 10 9" />
      </svg>
    ),
    stats: [
      { label: 'Awareness', value: '4,820', sub: 'accounts', trend: 'up' },
      { label: 'Decision', value: '312', sub: 'accounts', trend: 'neutral' },
      { label: 'Closed Won', value: '234', sub: 'accounts', trend: 'up' },
    ],
    alert: '12 accounts in surge today',
    alertColor: '#ED8905',
    accentColor: '#AA56FD',
  },
  {
    id: 'crosssell' as Module,
    title: 'Cross Sell / Expansion',
    tag: 'MOD 3',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#70DA25" strokeWidth="2">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </svg>
    ),
    stats: [
      { label: 'Opps > $1M', value: '10', sub: 'active', trend: 'up' },
      { label: 'Gone Dark', value: '5', sub: 'accounts', trend: 'down' },
      { label: 'Whitespace', value: '$42M', sub: 'TAM available', trend: 'neutral' },
    ],
    alert: '5 accounts gone dark this month',
    alertColor: '#EF2146',
    accentColor: '#70DA25',
  },
  {
    id: 'recommended' as Module,
    title: 'Recommended Actions',
    tag: 'MOD 4',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ED8905" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
      </svg>
    ),
    stats: [
      { label: 'Critical Alerts', value: '4', sub: 'require action', trend: 'down' },
      { label: 'AI Insights', value: '11', sub: 'this week', trend: 'up' },
      { label: 'Next Steps', value: '8', sub: 'prioritized', trend: 'neutral' },
    ],
    alert: '4 critical alerts need attention',
    alertColor: '#EF2146',
    accentColor: '#ED8905',
  },
  {
    id: 'media' as Module,
    title: 'Paid Media & Campaigns',
    tag: 'MOD 5',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ABAFF" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    stats: [
      { label: 'Total Spend', value: '$577K', sub: 'this quarter', trend: 'neutral' },
      { label: 'Total Leads', value: '3,182', sub: 'generated', trend: 'up' },
      { label: '6sense Surge', value: '+31%', sub: 'above target', trend: 'up' },
    ],
    alert: '6sense SURGE — reallocate budget',
    alertColor: '#ED8905',
    accentColor: '#2ABAFF',
  },
];

const recentDeals = [
  { account: 'JPMorgan Chase', arr: '$2.4M', owner: 'Sarah Chen', stage: 'Closed Won', date: 'Mar 8' },
  { account: 'Abbott Laboratories', arr: '$1.1M', owner: 'David Kim', stage: 'Closed Won', date: 'Mar 5' },
  { account: 'Pfizer (Expansion)', arr: '$890K', owner: 'Jennifer Wu', stage: 'Closed Won', date: 'Mar 2' },
  { account: 'Northrop Grumman', arr: '$1.6M', owner: 'Mike Torres', stage: 'Negotiation', date: 'Mar 1' },
  { account: 'Duke Energy', arr: '$2.8M', owner: 'Lisa Park', stage: 'Evaluation', date: 'Feb 28' },
];

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold" style={{ color: '#FFFFFF' }}>
              GTM Command Center
            </h1>
            <span
              className="px-2 py-0.5 rounded text-xs font-bold"
              style={{ background: 'rgba(112,218,37,0.12)', color: '#70DA25', letterSpacing: '0.08em' }}
            >
              LIVE
            </span>
          </div>
          <p className="text-sm" style={{ color: '#5A5A7A' }}>
            Armis Spyglass · Updated March 9, 2026 at 9:14 AM
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
            style={{ background: '#13131F', border: '1px solid #2A2A40', color: '#5A5A7A' }}
          >
            <span className="inline-block rounded-full" style={{ width: 7, height: 7, background: '#70DA25', flexShrink: 0 }} /> All systems operational
          </div>
        </div>
      </div>

      {/* Surge Alert Banner */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold tracking-wider" style={{ color: '#ED8905' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ED8905" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', marginRight: 6 }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            SURGE ALERTS &amp; RECENT ACTIVITY
          </span>
          <span
            className="px-2 py-0.5 rounded-full text-xs font-bold"
            style={{ background: 'rgba(237,137,5,0.15)', color: '#ED8905' }}
          >
            4 new
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {surgeAlerts.map((alert) => (
            <div
              key={alert.account}
              className="rounded-xl p-4 flex flex-col gap-3"
              style={{ background: alert.bg, border: `1px solid ${alert.border}` }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-bold"
                    style={{ background: `${alert.color}22`, color: alert.color, letterSpacing: '0.08em' }}
                  >
                    {alert.type}
                  </span>
                  <span className="text-xs" style={{ color: '#3A3A5A' }}>
                    {alert.time}
                  </span>
                </div>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded"
                  style={{ background: '#13131F', color: '#8888AA', border: '1px solid #2A2A40' }}
                >
                  {alert.arr}
                </span>
              </div>
              <div>
                <div className="font-semibold text-sm" style={{ color: '#FFFFFF' }}>
                  <span className="inline-flex items-center gap-1.5"><AlertTypeIcon type={alert.type} color={alert.color} />{alert.account}</span>
                </div>
                <div className="text-xs mt-0.5" style={{ color: '#5A5A7A' }}>
                  {alert.industry}
                </div>
                <div className="text-xs mt-2" style={{ color: '#8888AA' }}>
                  {alert.detail}
                </div>
              </div>
              <button
                onClick={() => onNavigate(alert.module)}
                className="self-start text-xs font-semibold px-3 py-1.5 rounded-lg transition-opacity hover:opacity-80"
                style={{ background: `${alert.color}22`, color: alert.color, border: `1px solid ${alert.color}44` }}
              >
                {alert.cta} →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Module Overview Cards */}
      <div>
        <p className="text-xs font-bold tracking-wider mb-3" style={{ color: '#3A3A5A' }}>
          MODULE OVERVIEW — CLICK TO EXPLORE
        </p>
        <div className="grid grid-cols-3 gap-4">
          {moduleCards.slice(0, 3).map((card) => (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className="rounded-xl p-5 text-left flex flex-col gap-4 transition-all hover:opacity-90 group"
              style={{ background: '#13131F', border: '1px solid #2A2A40' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {card.icon}
                  <div>
                    <div className="text-xs font-bold" style={{ color: '#FFFFFF' }}>
                      {card.title}
                    </div>
                    <div className="text-xs" style={{ color: '#3A3A5A' }}>
                      {card.tag}
                    </div>
                  </div>
                </div>
                <svg
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={card.accentColor}
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {card.stats.map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="text-lg font-bold"
                      style={{
                        color: stat.trend === 'up' ? '#70DA25' : stat.trend === 'down' ? '#EF2146' : '#FFFFFF',
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs" style={{ color: '#5A5A7A' }}>
                      {stat.label}
                    </div>
                    <div className="text-xs" style={{ color: '#3A3A5A' }}>
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="text-xs px-2 py-1.5 rounded-lg"
                style={{ background: `${card.alertColor}12`, color: card.alertColor, border: `1px solid ${card.alertColor}22` }}
              >
                {card.alert}
              </div>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          {moduleCards.slice(3).map((card) => (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className="rounded-xl p-5 text-left flex flex-col gap-4 transition-all hover:opacity-90 group"
              style={{ background: '#13131F', border: '1px solid #2A2A40' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {card.icon}
                  <div>
                    <div className="text-xs font-bold" style={{ color: '#FFFFFF' }}>
                      {card.title}
                    </div>
                    <div className="text-xs" style={{ color: '#3A3A5A' }}>
                      {card.tag}
                    </div>
                  </div>
                </div>
                <svg
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={card.accentColor}
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {card.stats.map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="text-lg font-bold"
                      style={{
                        color: stat.trend === 'up' ? '#70DA25' : stat.trend === 'down' ? '#EF2146' : '#FFFFFF',
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs" style={{ color: '#5A5A7A' }}>
                      {stat.label}
                    </div>
                    <div className="text-xs" style={{ color: '#3A3A5A' }}>
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="text-xs px-2 py-1.5 rounded-lg"
                style={{ background: `${card.alertColor}12`, color: card.alertColor, border: `1px solid ${card.alertColor}22` }}
              >
                {card.alert}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Deals & Activity */}
      <div
        className="rounded-xl p-5"
        style={{ background: '#13131F', border: '1px solid #2A2A40' }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-bold" style={{ color: '#FFFFFF' }}>
            Recent Deal Activity
          </span>
          <button
            onClick={() => onNavigate('goals')}
            className="text-xs font-semibold"
            style={{ color: '#2ABAFF' }}
          >
            View all →
          </button>
        </div>
        <div className="flex flex-col gap-0">
          {recentDeals.map((deal, i) => (
            <div
              key={deal.account}
              className="flex items-center justify-between py-3"
              style={{
                borderBottom: i < recentDeals.length - 1 ? '1px solid #1E1E32' : 'none',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold"
                  style={{ background: '#0F0F1C', border: '1px solid #2A2A40', color: '#5A5A7A' }}
                >
                  {deal.account.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-sm font-medium" style={{ color: '#FFFFFF' }}>
                    {deal.account}
                  </div>
                  <div className="text-xs" style={{ color: '#5A5A7A' }}>
                    {deal.owner} · {deal.date}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background:
                      deal.stage === 'Closed Won'
                        ? 'rgba(112,218,37,0.12)'
                        : deal.stage === 'Negotiation'
                        ? 'rgba(237,137,5,0.12)'
                        : 'rgba(42,186,255,0.1)',
                    color:
                      deal.stage === 'Closed Won'
                        ? '#70DA25'
                        : deal.stage === 'Negotiation'
                        ? '#ED8905'
                        : '#2ABAFF',
                  }}
                >
                  {deal.stage}
                </span>
                <span className="text-sm font-bold" style={{ color: '#FFFFFF' }}>
                  {deal.arr}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
