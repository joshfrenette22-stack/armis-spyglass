'use client';

import { useState, useEffect, useRef } from 'react';
import { Module } from '@/app/types';
import { useTheme } from '@/app/context/ThemeContext';

// ── Sparkline component ──────────────────────────────────────────────────────
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 72; const h = 24;
  const min = Math.min(...data); const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - ((v - min) / range) * (h - 4) - 2,
  }));
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>
  );
}

// ── Count-up hook ────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 500): number {
  const [val, setVal] = useState(0);
  const once = useRef(false);
  useEffect(() => {
    if (once.current) return;
    once.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      setVal(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(tick);
      else setVal(target);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return val;
}

// ── Data ─────────────────────────────────────────────────────────────────────
const notifications = [
  { id: 1,  type: 'SURGE',      dot: '#2ABAFF',  account: 'Lockheed Martin',      detail: '847% intent spike on "OT Security" via 6sense — 4 contacts engaged this week',  time: '2h ago',  module: 'account'      as Module, unread: true  },
  { id: 2,  type: 'CLOSED WON', dot: '#70DA25',  account: 'JPMorgan Chase',        detail: '$2.4M ARR enterprise contract signed · 3-year deal, sealed by Sarah Chen',       time: '4h ago',  module: 'goals'        as Module, unread: true  },
  { id: 3,  type: 'RE-ENGAGE',  dot: '#EF2146',  account: 'Raytheon Technologies', detail: '$2.1M opportunity gone dark for 67 days — high intent signals returning now',     time: '6h ago',  module: 'recommended'  as Module, unread: true  },
  { id: 4,  type: 'CAMPAIGN',   dot: '#7B13E8',  account: 'Boeing',                detail: '3 contacts from "Q1 Federal Defense Push" converted to demo requests',            time: '6h ago',  module: 'media'        as Module, unread: true  },
  { id: 5,  type: 'ALERT',      dot: '#EF2146',  account: 'Pipeline Coverage',     detail: 'Coverage dropped to 1.7× (target: 3×) — insufficient pipeline for Q2 quota',    time: '3h ago',  module: 'goals'        as Module, unread: true  },
  { id: 6,  type: 'GOAL',       dot: '#7B13E8',  account: 'Q4 Revenue',            detail: '68% attainment with 3 months remaining — $58M behind plan',                      time: '5h ago',  module: 'goals'        as Module, unread: false },
  { id: 7,  type: 'EXPANSION',  dot: '#70DA25',  account: 'Pfizer',                detail: '$890K expansion closed · OT Security add-on · Jennifer Wu',                      time: '2d ago',  module: 'crosssell'    as Module, unread: false },
  { id: 8,  type: 'INTENT',     dot: '#2ABAFF',  account: 'CrowdStrike',           detail: 'Competitor research signals detected via 6sense — review recommended',             time: '8h ago',  module: 'recommended'  as Module, unread: false },
  { id: 9,  type: 'BUDGET',     dot: '#ED8905',  account: 'Q1 Paid Media',         detail: '94% spend rate reached — reallocation to 6sense recommended',                    time: '12h ago', module: 'media'        as Module, unread: false },
  { id: 10, type: 'WIN RISK',   dot: '#EF2146',  account: 'Duke Energy',           detail: '$2.8M opp is evaluating a competitor — immediate action required',               time: '1d ago',  module: 'recommended'  as Module, unread: false },
];

const kpis = [
  { label: 'Pipeline Generated', raw: 312,  display: '$312M', sub: 'of $480M target', trend: '↓ 12% vs last quarter', trendUp: false, spark: [310,290,320,280,260,295,312], sparkColor: '#2ABAFF', primary: true  },
  { label: 'Revenue Closed',     raw: 127,  display: '$127M', sub: 'of $185M target', trend: '↑ 4% vs last quarter',  trendUp: true,  spark: [100,110,108,118,122,120,127], sparkColor: '#70DA25', primary: false },
  { label: 'Win Rate',           raw: 243,  display: '24.3%', sub: 'target is 28%',   trend: '↓ 2.1pp vs last quarter',trendUp: false, spark: [28,27,26,25.5,25,24.5,24.3],sparkColor: '#ED8905', primary: false },
  { label: 'Active Opportunities',raw: 47,  display: '47',    sub: '3 in final stage',trend: '↑ 6 vs last month',     trendUp: true,  spark: [35,38,40,41,43,45,47],       sparkColor: '#7B13E8', primary: false },
];

const moduleCards = [
  { id: 'goals'       as Module, tag: 'MOD 1', title: 'Goals & Attainment',      stats: [{ v: '$312M', l: 'Pipeline' }, { v: '$127M', l: 'Revenue' }, { v: '24.3%', l: 'Win Rate'  }], status: '↓ Q4 revenue behind by 34%',         statusColor: '#EF2146' },
  { id: 'bowtie'      as Module, tag: 'MOD 2', title: 'Bowtie Funnel',           stats: [{ v: '4,820', l: 'Awareness'}, { v: '312',   l: 'Decision'}, { v: '234',   l: 'Closed Won'}], status: '12 accounts in surge today',          statusColor: '#ED8905' },
  { id: 'crosssell'   as Module, tag: 'MOD 3', title: 'Cross-Sell & Expansion',  stats: [{ v: '10',    l: '>$1M Opps'}, { v: '5',     l: 'Gone Dark'}, { v: '$42M',  l: 'Whitespace'}], status: '5 accounts gone dark this month',     statusColor: '#EF2146' },
  { id: 'attribution' as Module, tag: 'MOD 4', title: 'Attribution',             stats: [{ v: '$89M',  l: '6sense'  }, { v: '$34M',  l: 'Events'  }, { v: '$18M',  l: 'Direct'  }], status: '6sense driving 51% of pipeline',      statusColor: '#2ABAFF' },
  { id: 'recommended' as Module, tag: 'MOD 5', title: 'Recommended Actions',     stats: [{ v: '4',     l: 'Critical' }, { v: '11',    l: 'AI Insights'}, { v: '8',   l: 'Next Steps'}], status: '4 critical alerts need review',       statusColor: '#EF2146' },
  { id: 'media'       as Module, tag: 'MOD 6', title: 'Paid Media & Campaigns',  stats: [{ v: '$577K', l: 'Spend'   }, { v: '3,182', l: 'Leads'    }, { v: '+31%',  l: 'vs Target'}], status: '6sense SURGE — reallocate budget',    statusColor: '#ED8905' },
];

const recentDeals = [
  { account: 'JPMorgan Chase',      arr: '$2.4M', owner: 'Sarah Chen',  stage: 'Closed Won',  date: 'Mar 8'  },
  { account: 'Abbott Laboratories', arr: '$1.1M', owner: 'David Kim',   stage: 'Closed Won',  date: 'Mar 5'  },
  { account: 'Pfizer (Expansion)',  arr: '$890K', owner: 'Jennifer Wu', stage: 'Closed Won',  date: 'Mar 2'  },
  { account: 'Northrop Grumman',    arr: '$1.6M', owner: 'Mike Torres', stage: 'Negotiation', date: 'Mar 1'  },
  { account: 'Duke Energy',         arr: '$2.8M', owner: 'Lisa Park',   stage: 'Evaluation',  date: 'Feb 28' },
];

const stageConfig: Record<string, { color: string; bg: string }> = {
  'Closed Won':  { color: '#70DA25', bg: 'rgba(112,218,37,0.10)' },
  'Negotiation': { color: '#ED8905', bg: 'rgba(237,137,5,0.10)'  },
  'Evaluation':  { color: '#2ABAFF', bg: 'rgba(42,186,255,0.10)' },
};

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function Dashboard({ onNavigate }: { onNavigate: (m: Module) => void }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [readAll, setReadAll] = useState(false);

  // Tokens
  const card       = isLight ? '#FFFFFF'                : '#13131F';
  const cardBorder = isLight ? 'rgba(0,0,0,0.07)'      : 'rgba(255,255,255,0.06)';
  const divider    = isLight ? 'rgba(0,0,0,0.05)'      : 'rgba(255,255,255,0.04)';
  const t1         = isLight ? '#0D0D17'                : 'rgba(255,255,255,0.90)';
  const t2         = isLight ? 'rgba(0,0,0,0.45)'      : 'rgba(255,255,255,0.45)';
  const t3         = isLight ? 'rgba(0,0,0,0.28)'      : 'rgba(255,255,255,0.25)';
  const progBg     = isLight ? 'rgba(0,0,0,0.07)'      : 'rgba(255,255,255,0.07)';
  const primaryCardBg   = isLight ? '#F5FBFF' : 'rgba(42,186,255,0.04)';
  const unreadRowBg     = isLight ? 'rgba(78,22,131,0.04)' : 'rgba(78,22,131,0.07)';

  const unread = readAll ? 0 : notifications.filter(n => n.unread).length;

  // Count-up values for KPIs (for the numeric raw value only)
  const p0 = useCountUp(kpis[0].raw);
  const p1 = useCountUp(kpis[1].raw);
  const p2 = useCountUp(kpis[2].raw);
  const p3 = useCountUp(kpis[3].raw);
  const animVals = [p0, p1, p2, p3];
  const animDisplays = ['$' + p0 + 'M', '$' + p1 + 'M', (p2 / 10).toFixed(1) + '%', String(p3)];

  return (
    <div className="page-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── KPI Row ── */}
      <div className="grid-kpi">
        {kpis.map((k, i) => (
          <div
            key={k.label}
            className="hov-card"
            style={{
              background: k.primary ? primaryCardBg : card,
              border: `1px solid ${k.primary ? 'rgba(42,186,255,0.2)' : cardBorder}`,
              borderLeft: k.primary ? '3px solid rgba(42,186,255,0.7)' : `1px solid ${cardBorder}`,
              borderRadius: 12,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {/* Eyebrow */}
            <span style={{ fontSize: 11, fontWeight: 400, color: t3, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              {k.label}
            </span>

            {/* Hero number */}
            <div style={{ fontSize: 36, fontWeight: 800, color: t1, lineHeight: 1, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>
              {animDisplays[i]}
            </div>

            {/* Subtext + trend */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 12, color: t2 }}>{k.sub}</span>
              <span style={{ fontSize: 11, fontWeight: 500, color: k.trendUp ? '#70DA25' : '#EF2146', whiteSpace: 'nowrap' }}>
                {k.trend}
              </span>
            </div>

            {/* Sparkline */}
            <Sparkline data={k.spark} color={k.sparkColor} />
          </div>
        ))}
      </div>

      {/* ── Notification / Activity Feed ── */}
      <div
        style={{
          background: card,
          border: `1px solid ${cardBorder}`,
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: `1px solid ${divider}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: t1 }}>Notifications</span>
            {unread > 0 && (
              <span style={{
                fontSize: 11,
                fontWeight: 600,
                color: '#2ABAFF',
                background: 'rgba(42,186,255,0.12)',
                padding: '2px 8px',
                borderRadius: 99,
              }}>
                {unread} new
              </span>
            )}
          </div>
          <button
            onClick={() => setReadAll(true)}
            style={{
              fontSize: 12,
              color: t3,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              padding: '2px 0',
            }}
          >
            Mark all read
          </button>
        </div>

        {/* Rows */}
        <div style={{ maxHeight: 220, overflowY: 'auto' }}>
          {notifications.map((n, i) => {
            const isUnread = n.unread && !readAll;
            return (
              <div
                key={n.id}
                className="hov-row"
                onClick={() => onNavigate(n.module)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '8px 20px',
                  minHeight: 52,
                  height: 'auto',
                  flexWrap: 'wrap' as const,
                  borderBottom: i < notifications.length - 1 ? `1px solid ${divider}` : 'none',
                  background: isUnread ? unreadRowBg : 'transparent',
                }}
              >
                {/* Status dot */}
                <div style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: isUnread ? n.dot : 'transparent',
                  border: isUnread ? 'none' : `1.5px solid ${t3}`,
                  flexShrink: 0,
                  transition: 'background 0.2s',
                }} />

                {/* Type badge */}
                <span style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  color: n.dot,
                  background: `${n.dot}14`,
                  padding: '3px 7px',
                  borderRadius: 5,
                  flexShrink: 0,
                  minWidth: 72,
                  textAlign: 'center',
                }}>
                  {n.type}
                </span>

                {/* Account */}
                <span style={{
                  fontSize: 13,
                  fontWeight: isUnread ? 600 : 400,
                  color: t1,
                  flexShrink: 0,
                  maxWidth: 148,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {n.account}
                </span>

                {/* Detail */}
                <span className="hide-mobile" style={{
                  fontSize: 12,
                  color: t2,
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {n.detail}
                </span>

                {/* Time */}
                <span style={{ fontSize: 11, color: t3, flexShrink: 0, marginLeft: 8 }}>
                  {n.time}
                </span>

                {/* Chevron */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={t3} strokeWidth="2" strokeLinecap="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Module Overview Grid (2 col × 3 rows) ── */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: t1 }}>Module Overview</span>
          <span style={{ fontSize: 11, color: t3 }}>Click to explore</span>
        </div>
        <div className="grid-2col">
          {moduleCards.map((m) => (
            <button
              key={m.id}
              className="hov-card"
              onClick={() => onNavigate(m.id)}
              style={{
                background: card,
                border: `1px solid ${cardBorder}`,
                borderRadius: 12,
                padding: '20px 22px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                cursor: 'pointer',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 400, color: t3, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 4 }}>
                    {m.tag}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: t1, lineHeight: 1.2 }}>
                    {m.title}
                  </div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t3} strokeWidth="2" strokeLinecap="round" style={{ flexShrink: 0, marginTop: 2 }}>
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 24 }}>
                {m.stats.map((s) => (
                  <div key={s.l}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: t1, lineHeight: 1, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>
                      {s.v}
                    </div>
                    <div style={{ fontSize: 11, color: t3, marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>

              {/* Status line */}
              <div style={{ fontSize: 12, fontWeight: 500, color: m.statusColor }}>
                {m.status}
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
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: `1px solid ${divider}`,
        }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: t1 }}>Recent Deals</span>
          <button
            onClick={() => onNavigate('goals')}
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: '#2ABAFF',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            View all →
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
        {/* Column headers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 100px 100px 70px 55px',
          padding: '8px 20px',
          borderBottom: `1px solid ${divider}`,
        }}>
          {['ACCOUNT', 'OWNER', 'STAGE', 'ARR', 'DATE'].map((h, i) => (
            <span key={h} style={{
              fontSize: 10,
              fontWeight: 400,
              color: t3,
              letterSpacing: '0.07em',
              textAlign: i >= 3 ? 'right' : 'left',
            }}>
              {h}
            </span>
          ))}
        </div>

        {/* Rows */}
        {recentDeals.map((d, i) => {
          const sc = stageConfig[d.stage] ?? { color: '#2ABAFF', bg: 'rgba(42,186,255,0.1)' };
          return (
            <div
              key={d.account}
              className="hov-row"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 100px 100px 70px 55px',
                alignItems: 'center',
                padding: '0 20px',
                height: 50,
                borderBottom: i < recentDeals.length - 1 ? `1px solid ${divider}` : 'none',
              }}
            >
              {/* Account */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${divider}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 9,
                  fontWeight: 700,
                  color: t3,
                  flexShrink: 0,
                  letterSpacing: '0.04em',
                }}>
                  {d.account.slice(0, 2).toUpperCase()}
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: t1 }}>{d.account}</span>
              </div>

              <span style={{ fontSize: 12, color: t2 }}>{d.owner}</span>

              {/* Stage */}
              <span style={{
                fontSize: 11,
                fontWeight: 500,
                color: sc.color,
                background: sc.bg,
                padding: '3px 9px',
                borderRadius: 99,
                display: 'inline-block',
              }}>
                {d.stage}
              </span>

              {/* ARR */}
              <span style={{ fontSize: 13, fontWeight: 700, color: t1, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                {d.arr}
              </span>

              {/* Date */}
              <span style={{ fontSize: 11, color: t3, textAlign: 'right' }}>{d.date}</span>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}
