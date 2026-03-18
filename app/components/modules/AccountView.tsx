'use client';

import { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, RadialBarChart, RadialBar,
  PieChart, Pie, Cell,
} from 'recharts';

// ── Impressions data ─────────────────────────────────────────────────────────
const impressionData = [
  { week: 'Jan 13', visits: 312, pageviews: 890, uniqueVisitors: 214 },
  { week: 'Jan 20', visits: 428, pageviews: 1240, uniqueVisitors: 310 },
  { week: 'Jan 27', visits: 398, pageviews: 1180, uniqueVisitors: 287 },
  { week: 'Feb 3',  visits: 510, pageviews: 1520, uniqueVisitors: 378 },
  { week: 'Feb 10', visits: 620, pageviews: 1890, uniqueVisitors: 441 },
  { week: 'Feb 17', visits: 744, pageviews: 2240, uniqueVisitors: 532 },
  { week: 'Feb 24', visits: 918, pageviews: 2780, uniqueVisitors: 647 },
  { week: 'Mar 3',  visits: 1247, pageviews: 3890, uniqueVisitors: 891 },
  { week: 'Mar 10', visits: 1580, pageviews: 4920, uniqueVisitors: 1124 },
  { week: 'Mar 17', visits: 2140, pageviews: 6480, uniqueVisitors: 1530 },
];

// ── Intent topics ─────────────────────────────────────────────────────────────
const intentTopics = [
  { topic: 'OT Security', score: 94, color: '#EF2146' },
  { topic: 'ICS Protection', score: 87, color: '#ED8905' },
  { topic: 'Zero Trust', score: 76, color: '#7B13E8' },
  { topic: 'Asset Visibility', score: 71, color: '#2ABAFF' },
  { topic: 'Compliance & CMMC', score: 63, color: '#70DA25' },
];

// ── Touch points ──────────────────────────────────────────────────────────────
const touchpoints = [
  { date: 'Mar 17', type: 'INTENT',    icon: '⚡', label: '6sense Surge Detected',        detail: '847% spike on "OT Security" — 4 contacts researching',   color: '#EF2146', channel: '6sense'    },
  { date: 'Mar 14', type: 'EVENT',     icon: '🎯', label: 'RSA Conference — Demo Booth',  detail: 'James Whitfield & Karen Rhodes attended — 40 min session', color: '#2ABAFF', channel: 'Events'    },
  { date: 'Mar 12', type: 'EMAIL',     icon: '✉️', label: 'Executive Outreach Sequence',  detail: 'Opened 3× by CISO office — link to OT Security brief clicked', color: '#70DA25', channel: 'Outreach' },
  { date: 'Mar 10', type: 'PAID',      icon: '📢', label: '6sense Display — OT Security', detail: 'LM domain served 128 impressions — 14 clicks to product page', color: '#7B13E8', channel: '6sense'   },
  { date: 'Mar 7',  type: 'WEBINAR',   icon: '🎥', label: 'OT Security for Defense',      detail: '3 registrants — James Whitfield watched 87% of session',      color: '#ED8905', channel: 'Content'  },
  { date: 'Mar 5',  type: 'CALL',      icon: '📞', label: 'Discovery Call — AE (Torres)', detail: '42-min call · CISO + Dir. OT Security present · Strong fit',   color: '#2ABAFF', channel: 'Sales'    },
  { date: 'Feb 28', type: 'PAID',      icon: '📢', label: 'LinkedIn Sponsored Content',   detail: '2.1K impressions to LM segment — 31 clicks to whitepaper',     color: '#7B13E8', channel: 'LinkedIn' },
  { date: 'Feb 20', type: 'EMAIL',     icon: '✉️', label: 'Cold Outbound Sequence',       detail: '6 contacts identified via 6sense · 4 opens · 2 replies',       color: '#70DA25', channel: 'Outreach' },
  { date: 'Feb 14', type: 'EVENT',     icon: '🎯', label: 'S4 Conference — Sponsor',      detail: 'Spoke with Karen Rhodes & David Ng — requested product brief',  color: '#2ABAFF', channel: 'Events'   },
  { date: 'Feb 6',  type: 'INTENT',    icon: '⚡', label: 'Intent Signal — 6sense',       detail: 'First detection of research activity on OT & ICS security',     color: '#EF2146', channel: '6sense'   },
];

// ── Decision makers ───────────────────────────────────────────────────────────
const decisionMakers = [
  {
    name: 'James Whitfield',
    title: 'Director, OT Security',
    dept: 'IT Security',
    engagement: 94,
    engagementLabel: 'HOT',
    engagementColor: '#EF2146',
    lastTouch: '3 days ago',
    channel: 'RSA Conference + Email',
    role: 'CHAMPION',
    roleColor: '#70DA25',
    avatar: 'JW',
    avatarBg: '#EF214614',
    notes: 'Budget authority confirmed. Requested custom demo of OT asset visibility.',
  },
  {
    name: 'Karen Rhodes',
    title: 'CISO',
    dept: 'Executive',
    engagement: 81,
    engagementLabel: 'WARM',
    engagementColor: '#ED8905',
    lastTouch: '5 days ago',
    channel: 'RSA Conference',
    role: 'ECONOMIC BUYER',
    roleColor: '#2ABAFF',
    avatar: 'KR',
    avatarBg: '#2ABAFF14',
    notes: 'Evaluating 2 vendors. Mentioned Claroty. Prioritizes compliance (CMMC).',
  },
  {
    name: 'David Ng',
    title: 'VP, IT Infrastructure',
    dept: 'Engineering',
    engagement: 67,
    engagementLabel: 'WARM',
    engagementColor: '#ED8905',
    lastTouch: '12 days ago',
    channel: 'S4 Conference',
    role: 'TECHNICAL EVALUATOR',
    roleColor: '#7B13E8',
    avatar: 'DN',
    avatarBg: '#7B13E814',
    notes: 'Strong preference for API-first architecture. Has existing Splunk SIEM stack.',
  },
  {
    name: 'Sandra Kim',
    title: 'Dir. Compliance & Risk',
    dept: 'Legal / Compliance',
    engagement: 55,
    engagementLabel: 'ENGAGED',
    engagementColor: '#2ABAFF',
    lastTouch: '18 days ago',
    channel: 'Email Open',
    role: 'INFLUENCER',
    roleColor: '#ED8905',
    avatar: 'SK',
    avatarBg: '#ED890514',
    notes: 'CMMC Level 3 deadline driver. Opened whitepaper on ICS compliance 3×.',
  },
  {
    name: 'Robert Hale',
    title: 'SVP, Defense Programs',
    dept: 'Business Unit',
    engagement: 30,
    engagementLabel: 'COLD',
    engagementColor: '#FFFFFF40',
    lastTouch: '34 days ago',
    channel: 'LinkedIn Ad',
    role: 'EXECUTIVE SPONSOR',
    roleColor: '#70DA25',
    avatar: 'RH',
    avatarBg: '#70DA2514',
    notes: 'P&L owner. Not yet engaged directly. Introduction needed via James Whitfield.',
  },
];

// ── Org chart nodes ───────────────────────────────────────────────────────────
// We'll render this manually with flex + connecting lines via SVG overlay approach
const orgData = {
  name: 'Robert Hale', title: 'SVP, Defense Programs', role: 'Exec Sponsor', engaged: false,
  children: [
    {
      name: 'Karen Rhodes', title: 'CISO', role: 'Economic Buyer', engaged: true,
      children: [
        { name: 'James Whitfield', title: 'Dir. OT Security', role: 'Champion', engaged: true, children: [] },
        { name: 'Sandra Kim', title: 'Dir. Compliance', role: 'Influencer', engaged: true, children: [] },
      ],
    },
    {
      name: 'David Ng', title: 'VP, IT Infrastructure', role: 'Tech Evaluator', engaged: true,
      children: [
        { name: 'Mark Espinoza', title: 'Sr. Network Eng.', role: 'Evaluator', engaged: false, children: [] },
        { name: 'Priya Sharma', title: 'Infra Architect', role: 'Evaluator', engaged: false, children: [] },
      ],
    },
  ],
};

// ── Channel attribution ───────────────────────────────────────────────────────
const channelAttrib = [
  { name: '6sense', value: 42, color: '#7B13E8' },
  { name: 'Events', value: 28, color: '#2ABAFF' },
  { name: 'Paid Media', value: 16, color: '#ED8905' },
  { name: 'Direct Outbound', value: 14, color: '#70DA25' },
];

// ── Opp data ─────────────────────────────────────────────────────────────────
const opp = {
  name: 'Lockheed Martin — OT Security Enterprise',
  arr: '$4.2M',
  acv: '$1.4M',
  stage: 'Technical Evaluation',
  stageNum: 4,
  totalStages: 7,
  closeDate: 'Jun 30, 2025',
  owner: 'Mike Torres',
  se: 'Priya Mehta',
  daysInStage: 18,
  probability: 62,
  competitorAlerts: ['Claroty', 'Dragos'],
  nextSteps: [
    'Schedule POC kick-off with James Whitfield + David Ng (this week)',
    'Send CMMC compliance brief to Sandra Kim',
    'Request exec intro from James → Robert Hale',
    'Deliver custom ROI model ($2.4M 3-yr savings)',
  ],
};

// ── Engagement score radial data ─────────────────────────────────────────────
const engagementGaugeData = [{ name: 'Score', value: 87, fill: '#2ABAFF' }];

// ── Tooltip style ─────────────────────────────────────────────────────────────
const tooltipStyle = {
  background: '#1A1A2E',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  fontSize: 12,
  color: '#fff',
};

// ── OrgNode component ─────────────────────────────────────────────────────────
type OrgNode = {
  name: string;
  title: string;
  role: string;
  engaged: boolean;
  children: OrgNode[];
};

function OrgChartNode({ node, isLight, t1, t2, t3, cardBorder }: {
  node: OrgNode; isLight: boolean; t1: string; t2: string; t3: string; cardBorder: string;
}) {
  const roleColors: Record<string, string> = {
    'Champion': '#70DA25',
    'Economic Buyer': '#2ABAFF',
    'Tech Evaluator': '#7B13E8',
    'Influencer': '#ED8905',
    'Exec Sponsor': '#EF2146',
    'Evaluator': '#FFFFFF40',
  };
  const roleColor = roleColors[node.role] ?? '#FFFFFF40';
  const initials = node.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
      {/* Node box */}
      <div style={{
        background: node.engaged
          ? isLight ? 'rgba(42,186,255,0.06)' : 'rgba(42,186,255,0.08)'
          : isLight ? '#FFFFFF' : '#13131F',
        border: `1.5px solid ${node.engaged ? 'rgba(42,186,255,0.3)' : cardBorder}`,
        borderRadius: 10,
        padding: '10px 14px',
        minWidth: 130,
        maxWidth: 150,
        textAlign: 'center',
        position: 'relative',
      }}>
        {/* Avatar */}
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: node.engaged ? 'rgba(42,186,255,0.15)' : 'rgba(255,255,255,0.05)',
          border: `1.5px solid ${node.engaged ? '#2ABAFF' : cardBorder}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 700, color: node.engaged ? '#2ABAFF' : t3,
          margin: '0 auto 6px',
        }}>
          {initials}
        </div>
        <div style={{ fontSize: 11, fontWeight: 600, color: t1, lineHeight: 1.3 }}>{node.name}</div>
        <div style={{ fontSize: 10, color: t2, marginTop: 2, lineHeight: 1.3 }}>{node.title}</div>
        <div style={{
          fontSize: 9, fontWeight: 600, letterSpacing: '0.05em',
          color: roleColor, background: `${roleColor}14`,
          padding: '2px 6px', borderRadius: 4, marginTop: 5, display: 'inline-block',
        }}>
          {node.role.toUpperCase()}
        </div>
        {node.engaged && (
          <div style={{
            position: 'absolute', top: -5, right: -5,
            width: 10, height: 10, borderRadius: '50%',
            background: '#70DA25', border: '2px solid #13131F',
          }} />
        )}
      </div>

      {/* Children */}
      {node.children.length > 0 && (
        <>
          {/* Vertical line down */}
          <div style={{ width: 1.5, height: 16, background: 'rgba(255,255,255,0.1)' }} />
          {/* Horizontal connector + children */}
          <div style={{ display: 'flex', gap: 0, position: 'relative' }}>
            {node.children.length > 1 && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: `calc(100% - 130px)`,
                height: 1.5,
                background: 'rgba(255,255,255,0.1)',
              }} />
            )}
            {node.children.map((child, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 12px' }}>
                <div style={{ width: 1.5, height: 16, background: 'rgba(255,255,255,0.1)' }} />
                <OrgChartNode node={child} isLight={isLight} t1={t1} t2={t2} t3={t3} cardBorder={cardBorder} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── Main AccountView ──────────────────────────────────────────────────────────
export default function AccountView({ onBack }: { onBack: () => void }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [activeTab, setActiveTab] = useState<'overview' | 'contacts' | 'touchpoints' | 'opportunity'>('overview');

  // Tokens
  const bg          = isLight ? '#F5F5FA'                : '#09090F';
  const card        = isLight ? '#FFFFFF'                : '#13131F';
  const cardBorder  = isLight ? 'rgba(0,0,0,0.08)'      : 'rgba(255,255,255,0.06)';
  const divider     = isLight ? 'rgba(0,0,0,0.05)'      : 'rgba(255,255,255,0.04)';
  const t1          = isLight ? '#0D0D17'                : 'rgba(255,255,255,0.92)';
  const t2          = isLight ? 'rgba(0,0,0,0.50)'      : 'rgba(255,255,255,0.50)';
  const t3          = isLight ? 'rgba(0,0,0,0.30)'      : 'rgba(255,255,255,0.28)';
  const progBg      = isLight ? 'rgba(0,0,0,0.07)'      : 'rgba(255,255,255,0.07)';
  const tabActiveBg = isLight ? '#FFFFFF'                : 'rgba(255,255,255,0.06)';

  const tabs = ['overview', 'contacts', 'touchpoints', 'opportunity'] as const;
  const tabLabels = ['Overview', 'Decision Makers', 'Touch Points', 'Opportunity'];

  const stageProgress = (opp.stageNum / opp.totalStages) * 100;

  return (
    <div className="page-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Back button ── */}
      <button
        onClick={onBack}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'inherit', color: t3, fontSize: 12, padding: 0, width: 'fit-content',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Back to Notifications
      </button>

      {/* ── Account Hero Banner ── */}
      <div style={{
        background: isLight
          ? 'linear-gradient(135deg, #0D0D17 0%, #1A1240 100%)'
          : 'linear-gradient(135deg, #0D0D17 0%, #1A0A2E 60%, #0A1A2E 100%)',
        border: `1px solid rgba(255,255,255,0.06)`,
        borderRadius: 16,
        padding: '28px 32px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Glow orbs */}
        <div style={{
          position: 'absolute', top: -60, right: -60, width: 240, height: 240,
          borderRadius: '50%', background: 'rgba(42,186,255,0.06)', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -80, left: 200, width: 200, height: 200,
          borderRadius: '50%', background: 'rgba(123,19,232,0.07)', pointerEvents: 'none',
        }} />

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, position: 'relative' }}>
          {/* Left: identity */}
          <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
            {/* Logo badge */}
            <div style={{
              width: 64, height: 64, borderRadius: 14,
              background: 'linear-gradient(135deg, #0B3D91 0%, #1565C0 100%)',
              border: '1.5px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, fontWeight: 900, color: '#FFFFFF',
              letterSpacing: '-0.02em', flexShrink: 0,
              boxShadow: '0 8px 24px rgba(11,61,145,0.4)',
            }}>
              LM
            </div>

            <div>
              {/* Badges row */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                  color: '#EF2146', background: 'rgba(239,33,70,0.15)',
                  border: '1px solid rgba(239,33,70,0.3)',
                  padding: '3px 9px', borderRadius: 5,
                }}>
                  🔥 HOT ACCOUNT
                </span>
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
                  color: '#ED8905', background: 'rgba(237,137,5,0.12)',
                  border: '1px solid rgba(237,137,5,0.25)',
                  padding: '3px 9px', borderRadius: 5,
                }}>
                  ⚡ 6SENSE SURGE
                </span>
                <span style={{
                  fontSize: 10, fontWeight: 600, letterSpacing: '0.04em',
                  color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.05)',
                  padding: '3px 9px', borderRadius: 5,
                }}>
                  FORTUNE 100
                </span>
              </div>

              <div style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                Lockheed Martin
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>
                Aerospace & Defense · Bethesda, MD · ~115,000 employees · NYSE: LMT
              </div>
            </div>
          </div>

          {/* Right: intent gauge */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Intent Score
            </div>
            <div style={{ position: 'relative', width: 90, height: 90 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  innerRadius="68%"
                  outerRadius="100%"
                  startAngle={225}
                  endAngle={-45}
                  data={[{ value: 94, fill: '#EF2146' }, { value: 100, fill: 'rgba(255,255,255,0.06)' }]}
                >
                  <RadialBar dataKey="value" cornerRadius={6} background={false} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: '#EF2146', lineHeight: 1 }}>94</div>
                <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em', marginTop: 1 }}>/ 100</div>
              </div>
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#EF2146', letterSpacing: '0.06em' }}>
              SURGE
            </div>
          </div>
        </div>

        {/* ── Hero KPI row ── */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 1, marginTop: 24, borderRadius: 10, overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            { label: 'Open Opportunity', value: '$4.2M', sub: 'ARR · Technical Evaluation', color: '#70DA25' },
            { label: 'Contacts Engaged', value: '12', sub: 'this week · 4 new', color: '#2ABAFF' },
            { label: 'Intent Spike', value: '847%', sub: 'vs 30-day avg · 6sense', color: '#EF2146' },
            { label: 'Engagement Score', value: '87/100', sub: '↑ 22 pts vs last month', color: '#ED8905' },
          ].map((kpi, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.03)',
              padding: '14px 18px',
              borderRight: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none',
            }}>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 6 }}>
                {kpi.label}
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: kpi.color, lineHeight: 1, letterSpacing: '-0.02em' }}>
                {kpi.value}
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.30)', marginTop: 4 }}>
                {kpi.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tab nav ── */}
      <div style={{
        display: 'flex', gap: 4,
        background: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.03)',
        border: `1px solid ${cardBorder}`,
        borderRadius: 10, padding: 4, width: 'fit-content',
      }}>
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              fontSize: 12, fontWeight: activeTab === tab ? 600 : 400,
              color: activeTab === tab ? t1 : t3,
              background: activeTab === tab ? tabActiveBg : 'transparent',
              border: activeTab === tab ? `1px solid ${cardBorder}` : '1px solid transparent',
              borderRadius: 7, padding: '6px 16px',
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.15s ease',
              boxShadow: activeTab === tab ? '0 1px 4px rgba(0,0,0,0.15)' : 'none',
            }}
          >
            {tabLabels[i]}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════════
          OVERVIEW TAB
      ══════════════════════════════════════════ */}
      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* ── 2-col row: Impressions + Intent Topics ── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>

            {/* Website Impressions */}
            <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: t1 }}>Website Impressions</div>
                  <div style={{ fontSize: 12, color: t2, marginTop: 3 }}>Lockheed Martin domain activity · Last 10 weeks</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: '#2ABAFF', letterSpacing: '-0.02em' }}>2,140</div>
                  <div style={{ fontSize: 11, color: '#70DA25', fontWeight: 500 }}>↑ 71% WoW</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={impressionData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="impGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2ABAFF" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#2ABAFF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="pvGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7B13E8" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="#7B13E8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={divider} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="week" tick={{ fontSize: 9, fill: t3 }} axisLine={false} tickLine={false} interval={1} />
                  <YAxis tick={{ fontSize: 9, fill: t3 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="pageviews" stroke="#7B13E8" strokeWidth={1.5} fill="url(#pvGrad)" name="Pageviews" dot={false} />
                  <Area type="monotone" dataKey="visits" stroke="#2ABAFF" strokeWidth={2} fill="url(#impGrad)" name="Visits" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
                {[{ label: 'Total Visits', value: '8,897', color: '#2ABAFF' }, { label: 'Total Pageviews', value: '27,030', color: '#7B13E8' }, { label: 'Unique Visitors', value: '6,354', color: '#70DA25' }].map(m => (
                  <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: m.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 11, color: t3 }}>{m.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: t1 }}>{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Intent Topics */}
            <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '20px 24px' }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: t1, marginBottom: 4 }}>Intent Topics</div>
              <div style={{ fontSize: 12, color: t2, marginBottom: 20 }}>via 6sense · Last 30 days</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {intentTopics.map((topic) => (
                  <div key={topic.topic}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 12, fontWeight: 500, color: t1 }}>{topic.topic}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: topic.color }}>{topic.score}</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 99, background: progBg, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', width: `${topic.score}%`,
                        background: `linear-gradient(90deg, ${topic.color}99, ${topic.color})`,
                        borderRadius: 99, transition: 'width 0.8s ease',
                      }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Channel attribution donut */}
              <div style={{ marginTop: 24, borderTop: `1px solid ${divider}`, paddingTop: 18 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: t1, marginBottom: 12 }}>Pipeline Attribution</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 70, height: 70, flexShrink: 0 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={channelAttrib} cx="50%" cy="50%" innerRadius={22} outerRadius={34} dataKey="value" strokeWidth={0}>
                          {channelAttrib.map((c, i) => <Cell key={i} fill={c.color} />)}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {channelAttrib.map(c => (
                      <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 7, height: 7, borderRadius: 2, background: c.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 11, color: t2 }}>{c.name}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: t1, marginLeft: 'auto' }}>{c.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Org Chart ── */}
          <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '20px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: t1 }}>Org Chart · Key Stakeholders</div>
                <div style={{ fontSize: 12, color: t2, marginTop: 3 }}>Green dot = currently engaged in buying process</div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#70DA25' }} />
                  <span style={{ fontSize: 11, color: t3 }}>Engaged</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: cardBorder, border: `1.5px solid ${t3}` }} />
                  <span style={{ fontSize: 11, color: t3 }}>Not Yet Engaged</span>
                </div>
              </div>
            </div>
            <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'center', minWidth: 600 }}>
                <OrgChartNode node={orgData} isLight={isLight} t1={t1} t2={t2} t3={t3} cardBorder={cardBorder} />
              </div>
            </div>
          </div>

          {/* ── Recent Touchpoints summary strip ── */}
          <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: `1px solid ${divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: t1 }}>Recent Activity</div>
              <button onClick={() => setActiveTab('touchpoints')} style={{ fontSize: 12, fontWeight: 500, color: '#2ABAFF', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                View all →
              </button>
            </div>
            {touchpoints.slice(0, 4).map((tp, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '10px 20px',
                borderBottom: i < 3 ? `1px solid ${divider}` : 'none',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                  background: `${tp.color}14`, border: `1px solid ${tp.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                }}>
                  {tp.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: t1 }}>{tp.label}</div>
                  <div style={{ fontSize: 11, color: t2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tp.detail}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 2, flexShrink: 0 }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: tp.color, background: `${tp.color}14`, padding: '2px 6px', borderRadius: 4, letterSpacing: '0.05em' }}>{tp.type}</span>
                  <span style={{ fontSize: 10, color: t3 }}>{tp.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════
          CONTACTS / DECISION MAKERS TAB
      ══════════════════════════════════════════ */}
      {activeTab === 'contacts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <div style={{ fontSize: 13, color: t2 }}>5 key stakeholders identified · 4 engaged in buying process</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['CHAMPION', 'ECONOMIC BUYER', 'TECHNICAL EVALUATOR', 'INFLUENCER'].map(r => (
                <span key={r} style={{ fontSize: 9, fontWeight: 600, color: t3, background: progBg, padding: '3px 7px', borderRadius: 4, letterSpacing: '0.04em' }}>{r}</span>
              ))}
            </div>
          </div>
          {decisionMakers.map((dm, i) => (
            <div key={i} style={{
              background: card, border: `1px solid ${cardBorder}`, borderRadius: 12,
              padding: '20px 24px',
              borderLeft: `3px solid ${dm.engagementColor}`,
            }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                {/* Avatar */}
                <div style={{
                  width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                  background: dm.avatarBg, border: `1.5px solid ${dm.engagementColor}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 15, fontWeight: 800, color: dm.engagementColor,
                }}>
                  {dm.avatar}
                </div>

                {/* Identity */}
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 4 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: t1 }}>{dm.name}</span>
                    <span style={{
                      fontSize: 9, fontWeight: 700, color: dm.roleColor,
                      background: `${dm.roleColor}14`, border: `1px solid ${dm.roleColor}30`,
                      padding: '2px 7px', borderRadius: 4, letterSpacing: '0.06em',
                    }}>
                      {dm.role}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: t2, marginBottom: 2 }}>{dm.title} · {dm.dept}</div>
                  <div style={{ fontSize: 11, color: t3, marginBottom: 10 }}>Last touch: {dm.lastTouch} via {dm.channel}</div>
                  <div style={{
                    fontSize: 12, color: t2, fontStyle: 'italic',
                    background: progBg, borderRadius: 7, padding: '8px 12px',
                    borderLeft: `2px solid ${dm.engagementColor}40`,
                  }}>
                    {dm.notes}
                  </div>
                </div>

                {/* Engagement meter */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <div style={{ fontSize: 9, color: t3, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Engagement</div>
                  <div style={{ position: 'relative', width: 70, height: 70 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart innerRadius="68%" outerRadius="100%" startAngle={225} endAngle={-45}
                        data={[
                          { value: dm.engagement, fill: dm.engagementColor },
                          { value: 100, fill: 'rgba(255,255,255,0.05)' },
                        ]}
                      >
                        <RadialBar dataKey="value" cornerRadius={5} background={false} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: 16, fontWeight: 900, color: dm.engagementColor }}>{dm.engagement}</span>
                    </div>
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 700, color: dm.engagementColor,
                    background: `${dm.engagementColor}14`, padding: '2px 8px', borderRadius: 4,
                    letterSpacing: '0.05em',
                  }}>
                    {dm.engagementLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ══════════════════════════════════════════
          TOUCHPOINTS TAB
      ══════════════════════════════════════════ */}
      {activeTab === 'touchpoints' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Channel breakdown bar chart */}
          <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '20px 24px' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: t1, marginBottom: 4 }}>Touch Points by Channel</div>
            <div style={{ fontSize: 12, color: t2, marginBottom: 16 }}>10 interactions across 5 channels · Last 45 days</div>
            <ResponsiveContainer width="100%" height={130}>
              <BarChart
                data={[
                  { channel: '6sense', count: 3, color: '#7B13E8' },
                  { channel: 'Events', count: 2, color: '#2ABAFF' },
                  { channel: 'Outbound Email', count: 2, color: '#70DA25' },
                  { channel: 'Paid Media', count: 2, color: '#ED8905' },
                  { channel: 'Sales Call', count: 1, color: '#EF2146' },
                ]}
                margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
              >
                <CartesianGrid stroke={divider} vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="channel" tick={{ fontSize: 10, fill: t3 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: t3 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[5, 5, 0, 0]} name="Touches">
                  {[
                    { channel: '6sense', count: 3, color: '#7B13E8' },
                    { channel: 'Events', count: 2, color: '#2ABAFF' },
                    { channel: 'Outbound Email', count: 2, color: '#70DA25' },
                    { channel: 'Paid Media', count: 2, color: '#ED8905' },
                    { channel: 'Sales Call', count: 1, color: '#EF2146' },
                  ].map((d, i) => <Cell key={i} fill={d.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Timeline */}
          <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', borderBottom: `1px solid ${divider}` }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: t1 }}>Full Touch Point Timeline</div>
            </div>
            <div style={{ padding: '8px 0' }}>
              {touchpoints.map((tp, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 16, padding: '12px 20px',
                  borderBottom: i < touchpoints.length - 1 ? `1px solid ${divider}` : 'none',
                  alignItems: 'flex-start',
                }}>
                  {/* Date */}
                  <div style={{ width: 50, flexShrink: 0, paddingTop: 2 }}>
                    <span style={{ fontSize: 10, color: t3, fontVariantNumeric: 'tabular-nums' }}>{tp.date}</span>
                  </div>

                  {/* Icon + line */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, flexShrink: 0 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: 9, flexShrink: 0,
                      background: `${tp.color}12`, border: `1px solid ${tp.color}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                    }}>
                      {tp.icon}
                    </div>
                    {i < touchpoints.length - 1 && (
                      <div style={{ width: 1.5, height: 24, background: `${tp.color}20`, marginTop: 2 }} />
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, paddingTop: 4 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 3 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: t1 }}>{tp.label}</span>
                      <span style={{
                        fontSize: 9, fontWeight: 700, color: tp.color,
                        background: `${tp.color}14`, padding: '2px 6px', borderRadius: 4,
                        letterSpacing: '0.06em',
                      }}>
                        {tp.type}
                      </span>
                      <span style={{ fontSize: 10, color: t3, background: progBg, padding: '2px 6px', borderRadius: 4 }}>
                        {tp.channel}
                      </span>
                    </div>
                    <div style={{ fontSize: 12, color: t2 }}>{tp.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════
          OPPORTUNITY TAB
      ══════════════════════════════════════════ */}
      {activeTab === 'opportunity' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Opportunity Hero */}
          <div style={{
            background: isLight
              ? 'linear-gradient(135deg, #0D2B0D 0%, #0A1A0A 100%)'
              : 'linear-gradient(135deg, #071A07 0%, #0A1F0A 100%)',
            border: '1px solid rgba(112,218,37,0.15)',
            borderRadius: 16, padding: '24px 28px',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(112,218,37,0.05)', pointerEvents: 'none' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#70DA25', background: 'rgba(112,218,37,0.12)', border: '1px solid rgba(112,218,37,0.25)', padding: '3px 9px', borderRadius: 5, letterSpacing: '0.06em' }}>
                    ACTIVE OPPORTUNITY
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#ED8905', background: 'rgba(237,137,5,0.12)', border: '1px solid rgba(237,137,5,0.25)', padding: '3px 9px', borderRadius: 5, letterSpacing: '0.06em' }}>
                    STAGE {opp.stageNum}/{opp.totalStages}
                  </span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginBottom: 6 }}>{opp.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
                  Owner: {opp.owner} · SE: {opp.se} · Close Target: {opp.closeDate}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#70DA25', letterSpacing: '-0.03em', lineHeight: 1 }}>{opp.arr}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>ARR · {opp.acv} ACV</div>
              </div>
            </div>

            {/* Stage progress bar */}
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                {['Prospecting', 'Qualification', 'Discovery', 'Tech Eval', 'Proposal', 'Negotiation', 'Closed'].map((s, i) => (
                  <span key={s} style={{
                    fontSize: 9, fontWeight: i + 1 <= opp.stageNum ? 600 : 400,
                    color: i + 1 < opp.stageNum ? '#70DA25' : i + 1 === opp.stageNum ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
                    letterSpacing: '0.03em',
                  }}>
                    {s}
                  </span>
                ))}
              </div>
              <div style={{ height: 6, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', width: `${stageProgress}%`,
                  background: 'linear-gradient(90deg, #2ABAFF, #70DA25)',
                  borderRadius: 99, transition: 'width 1s ease',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{opp.daysInStage} days in current stage</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: '#70DA25' }}>Win Probability: {opp.probability}%</span>
              </div>
            </div>
          </div>

          {/* 3-col stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { label: 'Win Probability', value: `${opp.probability}%`, sub: '↑ 8pp from last stage', color: '#70DA25', icon: '🎯' },
              { label: 'Days in Pipeline', value: '127', sub: 'First touch: Feb 6, 2025', color: '#2ABAFF', icon: '📅' },
              { label: 'Competitor Threat', value: 'HIGH', sub: `${opp.competitorAlerts.join(' · ')} detected`, color: '#EF2146', icon: '⚠️' },
            ].map((s, i) => (
              <div key={i} style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '18px 20px' }}>
                <div style={{ fontSize: 20, marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: 10, color: t3, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 5 }}>{s.label}</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: s.color, letterSpacing: '-0.02em', lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 11, color: t2, marginTop: 5 }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Competitor Alert */}
          <div style={{
            background: 'rgba(239,33,70,0.05)',
            border: '1px solid rgba(239,33,70,0.2)',
            borderRadius: 12, padding: '16px 20px',
          }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 20 }}>⚠️</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#EF2146', marginBottom: 4 }}>
                  Competitor Activity Detected — Immediate Action Required
                </div>
                <div style={{ fontSize: 12, color: t2, lineHeight: 1.6 }}>
                  6sense has detected active competitor research on <strong style={{ color: t1 }}>Claroty</strong> and{' '}
                  <strong style={{ color: t1 }}>Dragos</strong> from the Lockheed Martin domain in the last 7 days.
                  Karen Rhodes (CISO) mentioned evaluating two vendors on the Mar 5 discovery call.
                  AE should expedite POC scheduling and deliver competitive battle card + custom ROI model.
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '20px 24px' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: t1, marginBottom: 14 }}>AI-Recommended Next Steps</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {opp.nextSteps.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 6, background: 'rgba(42,186,255,0.1)',
                    border: '1px solid rgba(42,186,255,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, fontWeight: 800, color: '#2ABAFF', flexShrink: 0, marginTop: 1,
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ fontSize: 13, color: t1, lineHeight: 1.5 }}>{step}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ROI model */}
          <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '20px 24px' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: t1, marginBottom: 4 }}>Deal Value Analysis</div>
            <div style={{ fontSize: 12, color: t2, marginBottom: 16 }}>Projected 3-year customer value</div>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart
                data={[
                  { year: 'Year 1', arr: 1.4, services: 0.3, expansion: 0 },
                  { year: 'Year 2', arr: 1.4, services: 0.3, expansion: 0.5 },
                  { year: 'Year 3', arr: 1.4, services: 0.3, expansion: 1.1 },
                ]}
                margin={{ top: 5, right: 0, left: -10, bottom: 0 }}
              >
                <CartesianGrid stroke={divider} vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: t3 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: t3 }} axisLine={false} tickLine={false} unit="M" />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${v}M`]} />
                <Bar dataKey="arr" name="ARR" stackId="a" fill="#2ABAFF" radius={[0, 0, 0, 0]} />
                <Bar dataKey="services" name="Services" stackId="a" fill="#7B13E8" />
                <Bar dataKey="expansion" name="Expansion" stackId="a" fill="#70DA25" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
              {[{ label: 'Total 3-yr Value', value: '$7.1M', color: '#2ABAFF' }, { label: 'Expansion Potential', value: '+$1.6M', color: '#70DA25' }, { label: 'Est. ROI for LM', value: '312%', color: '#ED8905' }].map(m => (
                <div key={m.label}>
                  <div style={{ fontSize: 10, color: t3, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{m.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: m.color, letterSpacing: '-0.02em' }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
