'use client';

import { useState } from 'react';
import { Module } from '@/app/types';
import { useTheme } from '@/app/context/ThemeContext';

interface DashboardProps {
  onNavigate: (module: Module) => void;
}

// ── Notification data ────────────────────────────────────────────────────────
const notifications = [
  {
    id: 1,
    type: 'SURGE',
    typeColor: '#ED8905',
    account: 'Lockheed Martin',
    detail: '847% intent spike on "OT Security" — 4 contacts engaged this week',
    time: '2h ago',
    module: 'bowtie' as Module,
    unread: true,
  },
  {
    id: 2,
    type: 'CLOSED WON',
    typeColor: '#70DA25',
    account: 'JPMorgan Chase',
    detail: '$2.4M ARR enterprise contract signed · 3-year deal · Signed by Sarah Chen',
    time: '4h ago',
    module: 'goals' as Module,
    unread: true,
  },
  {
    id: 3,
    type: 'RE-ENGAGE',
    typeColor: '#EF2146',
    account: 'Raytheon Technologies',
    detail: '$2.1M opportunity gone dark for 67 days — high intent signals returning',
    time: '6h ago',
    module: 'recommended' as Module,
    unread: true,
  },
  {
    id: 4,
    type: 'CAMPAIGN',
    typeColor: '#2ABAFF',
    account: 'Boeing',
    detail: '3 contacts converted from "Q1 Federal Defense Push" to demo requests',
    time: '6h ago',
    module: 'media' as Module,
    unread: true,
  },
  {
    id: 5,
    type: 'PIPELINE',
    typeColor: '#EF2146',
    account: 'Pipeline Alert',
    detail: 'Coverage dropped to 1.7x (target: 3x) — insufficient pipeline for Q2 quota',
    time: '3h ago',
    module: 'goals' as Module,
    unread: true,
  },
  {
    id: 6,
    type: 'GOAL',
    typeColor: '#AA56FD',
    account: 'Q4 Attainment',
    detail: 'Revenue at 68% attainment with 3 months remaining — behind by $58M',
    time: '5h ago',
    module: 'goals' as Module,
    unread: false,
  },
  {
    id: 7,
    type: 'EXPANSION',
    typeColor: '#70DA25',
    account: 'Pfizer',
    detail: '$890K expansion closed · OT Security add-on · Owned by Jennifer Wu',
    time: '2d ago',
    module: 'crosssell' as Module,
    unread: false,
  },
  {
    id: 8,
    type: 'INTENT',
    typeColor: '#2ABAFF',
    account: 'CrowdStrike',
    detail: 'Competitor research signals detected via 6sense — review recommended',
    time: '8h ago',
    module: 'recommended' as Module,
    unread: false,
  },
  {
    id: 9,
    type: 'BUDGET',
    typeColor: '#ED8905',
    account: 'Q1 Paid Media',
    detail: '94% spend rate reached — reallocation to 6sense recommended before cutoff',
    time: '12h ago',
    module: 'media' as Module,
    unread: false,
  },
  {
    id: 10,
    type: 'WIN RISK',
    typeColor: '#EF2146',
    account: 'Duke Energy',
    detail: '$2.8M opportunity evaluating a competitor — immediate action required',
    time: '1d ago',
    module: 'recommended' as Module,
    unread: false,
  },
];

// ── KPI data ─────────────────────────────────────────────────────────────────
const kpis = [
  {
    label: 'Pipeline Generated',
    value: '$312M',
    target: '$480M',
    progress: 65,
    trend: '-12% vs last qtr',
    trendUp: false,
    sub: '65% of target',
  },
  {
    label: 'Revenue Closed',
    value: '$127M',
    target: '$185M',
    progress: 69,
    trend: '+4% vs last qtr',
    trendUp: true,
    sub: '69% of target',
  },
  {
    label: 'Win Rate',
    value: '24.3%',
    target: '28%',
    progress: 87,
    trend: '-2.1pp vs last qtr',
    trendUp: false,
    sub: 'Target: 28%',
  },
  {
    label: 'Active Opportunities',
    value: '47',
    target: '60',
    progress: 78,
    trend: '+6 vs last month',
    trendUp: true,
    sub: '3 in final stage',
  },
];

// ── Module overview cards ─────────────────────────────────────────────────────
const moduleCards = [
  {
    id: 'goals' as Module,
    title: 'Goals & Attainment',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2ABAFF" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill="#2ABAFF" stroke="none" />
      </svg>
    ),
    accent: '#2ABAFF',
    stats: [
      { label: 'Pipeline',  value: '$312M', trend: 'neutral' },
      { label: 'Revenue',   value: '$127M', trend: 'down'    },
      { label: 'Win Rate',  value: '24.3%', trend: 'down'    },
    ],
    alert: 'Q4 revenue behind by 34%',
    alertColor: '#EF2146',
  },
  {
    id: 'bowtie' as Module,
    title: 'Bowtie Funnel',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#AA56FD" strokeWidth="2">
        <path d="M2 3l10 9L2 21" />
        <path d="M22 3l-10 9 10 9" />
      </svg>
    ),
    accent: '#AA56FD',
    stats: [
      { label: 'Awareness', value: '4,820',  trend: 'up'      },
      { label: 'Decision',  value: '312',    trend: 'neutral' },
      { label: 'Won',       value: '234',    trend: 'up'      },
    ],
    alert: '12 accounts surging today',
    alertColor: '#ED8905',
  },
  {
    id: 'crosssell' as Module,
    title: 'Cross-Sell & Expansion',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#70DA25" strokeWidth="2">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
      </svg>
    ),
    accent: '#70DA25',
    stats: [
      { label: 'Opps >$1M',   value: '10',  trend: 'up'   },
      { label: 'Gone Dark',   value: '5',   trend: 'down' },
      { label: 'Whitespace',  value: '$42M', trend: 'neutral' },
    ],
    alert: '5 accounts gone dark',
    alertColor: '#EF2146',
  },
  {
    id: 'recommended' as Module,
    title: 'Recommended Actions',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ED8905" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
      </svg>
    ),
    accent: '#ED8905',
    stats: [
      { label: 'Critical',   value: '4',  trend: 'down'    },
      { label: 'AI Insights',value: '11', trend: 'up'      },
      { label: 'Next Steps', value: '8',  trend: 'neutral' },
    ],
    alert: '4 critical alerts need review',
    alertColor: '#EF2146',
  },
  {
    id: 'media' as Module,
    title: 'Paid Media & Campaigns',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2ABAFF" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    accent: '#2ABAFF',
    stats: [
      { label: 'Spend',      value: '$577K',  trend: 'neutral' },
      { label: 'Leads',      value: '3,182',  trend: 'up'      },
      { label: '6s Surge',   value: '+31%',   trend: 'up'      },
    ],
    alert: 'Reallocate budget to 6sense',
    alertColor: '#ED8905',
  },
];

// ── Recent deals ──────────────────────────────────────────────────────────────
const recentDeals = [
  { account: 'JPMorgan Chase',      arr: '$2.4M', owner: 'Sarah Chen',    stage: 'Closed Won',  date: 'Mar 8' },
  { account: 'Abbott Laboratories', arr: '$1.1M', owner: 'David Kim',     stage: 'Closed Won',  date: 'Mar 5' },
  { account: 'Pfizer (Expansion)',  arr: '$890K', owner: 'Jennifer Wu',   stage: 'Closed Won',  date: 'Mar 2' },
  { account: 'Northrop Grumman',    arr: '$1.6M', owner: 'Mike Torres',   stage: 'Negotiation', date: 'Mar 1' },
  { account: 'Duke Energy',         arr: '$2.8M', owner: 'Lisa Park',     stage: 'Evaluation',  date: 'Feb 28' },
];

const stageStyle = (stage: string): { bg: string; color: string } => {
  if (stage === 'Closed Won')  return { bg: 'rgba(112,218,37,0.12)',  color: '#70DA25' };
  if (stage === 'Negotiation') return { bg: 'rgba(237,137,5,0.12)',   color: '#ED8905' };
  return                              { bg: 'rgba(42,186,255,0.10)',  color: '#2ABAFF' };
};

// ── Component ─────────────────────────────────────────────────────────────────
export default function Dashboard({ onNavigate }: DashboardProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [readAll, setReadAll] = useState(false);

  const card         = isLight ? '#FFFFFF'               : '#111120';
  const cardBorder   = isLight ? 'rgba(0,0,0,0.07)'     : 'rgba(255,255,255,0.06)';
  const cardHover    = isLight ? '#F9F9FF'               : '#14142A';
  const text1        = isLight ? '#0D0D17'               : '#EEEEFF';
  const text2        = isLight ? '#5060A0'               : '#8888AA';
  const text3        = isLight ? '#9090C0'               : '#44445A';
  const divider      = isLight ? 'rgba(0,0,0,0.06)'     : 'rgba(255,255,255,0.05)';
  const inputBg      = isLight ? '#F5F5FC'               : '#0D0D1A';
  const unreadRowBg  = isLight ? 'rgba(123,19,232,0.04)' : 'rgba(123,19,232,0.07)';
  const progressBg   = isLight ? 'rgba(0,0,0,0.07)'     : 'rgba(255,255,255,0.07)';

  const unreadCount = readAll ? 0 : notifications.filter(n => n.unread).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <style>{`
        .dash-card { transition: box-shadow 0.15s ease, transform 0.15s ease; }
        .dash-card:hover { transform: translateY(-1px); }
        .notif-row { transition: background 0.12s ease; cursor: pointer; }
        .notif-row:hover { background: ${cardHover} !important; }
        .mod-card { transition: box-shadow 0.15s ease, transform 0.15s ease; cursor: pointer; }
        .mod-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.14); }
        .deal-row { transition: background 0.12s ease; }
        .deal-row:hover { background: ${cardHover}; }
      `}</style>

      {/* ── KPI Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {kpis.map((k) => (
          <div
            key={k.label}
            className="dash-card"
            style={{
              background: card,
              border: `1px solid ${cardBorder}`,
              borderRadius: 14,
              padding: '20px 22px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 600, color: text2, letterSpacing: '0.07em' }}>
              {k.label.toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: text1, lineHeight: 1, letterSpacing: '-0.02em' }}>
                {k.value}
              </div>
              <div style={{ fontSize: 11, color: text3, marginTop: 4 }}>vs {k.target} target</div>
            </div>
            {/* Progress bar */}
            <div>
              <div style={{ height: 4, borderRadius: 99, background: progressBg, overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${k.progress}%`,
                    borderRadius: 99,
                    background: k.progress >= 85 ? '#70DA25' : k.progress >= 70 ? '#ED8905' : '#EF2146',
                    transition: 'width 0.6s ease',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontSize: 11, color: text3 }}>{k.sub}</span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: k.trendUp ? '#70DA25' : '#EF2146',
                  }}
                >
                  {k.trendUp ? '↑' : '↓'} {k.trend}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Notification / Activity Feed ── */}
      <div
        style={{
          background: card,
          border: `1px solid ${cardBorder}`,
          borderRadius: 14,
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: `1px solid ${divider}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: text1 }}>Activity Feed</span>
            {unreadCount > 0 && (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#7B13E8',
                  background: 'rgba(123,19,232,0.12)',
                  padding: '2px 8px',
                  borderRadius: 99,
                  letterSpacing: '0.04em',
                }}
              >
                {unreadCount} new
              </span>
            )}
          </div>
          <button
            onClick={() => setReadAll(true)}
            style={{
              fontSize: 12,
              color: text2,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: 6,
              transition: 'color 0.15s',
            }}
          >
            Mark all read
          </button>
        </div>

        {/* Scrollable list */}
        <div style={{ maxHeight: 320, overflowY: 'auto' }}>
          {notifications.map((n, i) => {
            const isUnread = n.unread && !readAll;
            return (
              <div
                key={n.id}
                className="notif-row"
                onClick={() => onNavigate(n.module)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 20px',
                  borderBottom: i < notifications.length - 1 ? `1px solid ${divider}` : 'none',
                  background: isUnread ? unreadRowBg : 'transparent',
                }}
              >
                {/* Unread dot */}
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: isUnread ? n.typeColor : 'transparent',
                    border: isUnread ? 'none' : `1.5px solid ${text3}`,
                    flexShrink: 0,
                    transition: 'background 0.2s',
                  }}
                />

                {/* Type badge */}
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: '0.07em',
                    color: n.typeColor,
                    background: `${n.typeColor}18`,
                    padding: '3px 8px',
                    borderRadius: 6,
                    flexShrink: 0,
                    minWidth: 76,
                    textAlign: 'center',
                  }}
                >
                  {n.type}
                </span>

                {/* Account */}
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: isUnread ? 600 : 500,
                    color: text1,
                    flexShrink: 0,
                    width: 160,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {n.account}
                </span>

                {/* Detail */}
                <span
                  style={{
                    fontSize: 12,
                    color: text2,
                    flex: 1,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {n.detail}
                </span>

                {/* Time */}
                <span style={{ fontSize: 11, color: text3, flexShrink: 0, marginLeft: 8 }}>
                  {n.time}
                </span>

                {/* Chevron */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={text3} strokeWidth="2" strokeLinecap="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Module Overview ── */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: text1 }}>Module Overview</span>
          <span style={{ fontSize: 11, color: text3 }}>Click any module to explore</span>
        </div>

        {/* 3-col row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {moduleCards.slice(0, 3).map((m) => (
            <button
              key={m.id}
              className="mod-card"
              onClick={() => onNavigate(m.id)}
              style={{
                background: card,
                border: `1px solid ${cardBorder}`,
                borderRadius: 14,
                padding: '18px 20px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                cursor: 'pointer',
              }}
            >
              {/* Card header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: `${m.accent}14`,
                      border: `1px solid ${m.accent}28`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {m.icon}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: text1, lineHeight: 1.3 }}>{m.title}</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={text3} strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>

              {/* Stats row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {m.stats.map((s) => (
                  <div key={s.label}>
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        color:
                          s.trend === 'up'   ? '#70DA25' :
                          s.trend === 'down' ? '#EF2146' :
                          text1,
                        lineHeight: 1,
                      }}
                    >
                      {s.value}
                    </div>
                    <div style={{ fontSize: 11, color: text2, marginTop: 3 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Alert strip */}
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: m.alertColor,
                  background: `${m.alertColor}0E`,
                  border: `1px solid ${m.alertColor}20`,
                  borderRadius: 7,
                  padding: '6px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill={m.alertColor}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
                {m.alert}
              </div>
            </button>
          ))}
        </div>

        {/* 2-col row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginTop: 14 }}>
          {moduleCards.slice(3).map((m) => (
            <button
              key={m.id}
              className="mod-card"
              onClick={() => onNavigate(m.id)}
              style={{
                background: card,
                border: `1px solid ${cardBorder}`,
                borderRadius: 14,
                padding: '18px 20px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: `${m.accent}14`,
                      border: `1px solid ${m.accent}28`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {m.icon}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: text1, lineHeight: 1.3 }}>{m.title}</span>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={text3} strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {m.stats.map((s) => (
                  <div key={s.label}>
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        color:
                          s.trend === 'up'   ? '#70DA25' :
                          s.trend === 'down' ? '#EF2146' :
                          text1,
                        lineHeight: 1,
                      }}
                    >
                      {s.value}
                    </div>
                    <div style={{ fontSize: 11, color: text2, marginTop: 3 }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: m.alertColor,
                  background: `${m.alertColor}0E`,
                  border: `1px solid ${m.alertColor}20`,
                  borderRadius: 7,
                  padding: '6px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill={m.alertColor}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
                {m.alert}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Recent Deal Activity ── */}
      <div
        style={{
          background: card,
          border: `1px solid ${cardBorder}`,
          borderRadius: 14,
          overflow: 'hidden',
        }}
      >
        {/* Table header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 20px',
            borderBottom: `1px solid ${divider}`,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 700, color: text1 }}>Recent Deal Activity</span>
          <button
            onClick={() => onNavigate('goals')}
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: '#7B13E8',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: 6,
            }}
          >
            See all →
          </button>
        </div>

        {/* Column headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto auto auto auto',
            gap: 16,
            padding: '8px 20px',
            borderBottom: `1px solid ${divider}`,
          }}
        >
          {['ACCOUNT', 'OWNER', 'STAGE', 'ARR', 'DATE'].map((h) => (
            <span key={h} style={{ fontSize: 10, fontWeight: 700, color: text3, letterSpacing: '0.08em' }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {recentDeals.map((deal, i) => {
          const ss = stageStyle(deal.stage);
          return (
            <div
              key={deal.account}
              className="deal-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto auto auto auto',
                gap: 16,
                alignItems: 'center',
                padding: '12px 20px',
                borderBottom: i < recentDeals.length - 1 ? `1px solid ${divider}` : 'none',
              }}
            >
              {/* Account with avatar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    background: inputBg,
                    border: `1px solid ${cardBorder}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 700,
                    color: text2,
                    flexShrink: 0,
                  }}
                >
                  {deal.account.slice(0, 2).toUpperCase()}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: text1 }}>{deal.account}</span>
              </div>

              <span style={{ fontSize: 12, color: text2 }}>{deal.owner}</span>

              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: ss.color,
                  background: ss.bg,
                  padding: '4px 10px',
                  borderRadius: 99,
                }}
              >
                {deal.stage}
              </span>

              <span style={{ fontSize: 13, fontWeight: 700, color: text1 }}>{deal.arr}</span>

              <span style={{ fontSize: 12, color: text3 }}>{deal.date}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
