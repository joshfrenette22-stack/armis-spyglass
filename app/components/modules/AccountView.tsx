'use client';

import { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, RadialBarChart, RadialBar,
  PieChart, Pie, Cell,
} from 'recharts';
import { accounts, AccountRecord, generateImpressionData, generateTouchpoints } from '@/app/data/accounts';

// ── Tooltip style ─────────────────────────────────────────────────────────────
const tooltipStyle = {
  background: '#1A1A2E',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  fontSize: 12,
  color: '#fff',
};

// ── Intent topic colors ───────────────────────────────────────────────────────
const TOPIC_COLORS = ['#EF2146', '#ED8905', '#7B13E8', '#2ABAFF', '#70DA25'];

// ── Channel attribution (static weights — same for all accounts) ──────────────
const channelAttrib = [
  { name: '6sense',        value: 42, color: '#7B13E8' },
  { name: 'Events',        value: 28, color: '#2ABAFF' },
  { name: 'Paid Media',    value: 16, color: '#ED8905' },
  { name: 'Direct Outbound', value: 14, color: '#70DA25' },
];

// ── Industry-appropriate org-chart contacts ───────────────────────────────────
type OrgNode = {
  name: string;
  title: string;
  role: string;
  engaged: boolean;
  children: OrgNode[];
};

function getOrgData(account: AccountRecord): OrgNode {
  const industry = account.industry;

  // Generic first-initial + last-name pool for deterministic picking
  const namePool = [
    'K. Martinez', 'J. Williams', 'D. Chen', 'S. Patel', 'R. Thompson',
    'A. Johnson', 'M. Rivera', 'L. Brooks', 'T. Nguyen', 'C. Robinson',
  ];
  function pick(offset: number): string {
    const idx = (account.name.charCodeAt(0) + offset) % namePool.length;
    return namePool[idx];
  }

  if (industry === 'Healthcare') {
    return {
      name: pick(0), title: 'VP Compliance & Risk', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'Dir. Clinical IT Security', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Dir. Medical Devices', role: 'Influencer', engaged: true, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP Compliance', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'Sr. Compliance Analyst', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  if (industry === 'Energy') {
    return {
      name: pick(0), title: 'VP Operations', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'Dir. SCADA/ICS Security', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Sr. OT Security Engineer', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP OT Security', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'OT Architect', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  if (industry === 'Technology') {
    return {
      name: pick(0), title: 'CTO', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'VP Infrastructure Security', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Dir. Cloud Security', role: 'Influencer', engaged: true, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP Engineering', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'Sr. Security Architect', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  if (industry === 'Financial') {
    return {
      name: pick(0), title: 'CRO', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'VP Cybersecurity', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Dir. Infrastructure', role: 'Influencer', engaged: true, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP Technology', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'Sr. Security Engineer', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  if (industry === 'Automotive') {
    return {
      name: pick(0), title: 'SVP Manufacturing', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'Dir. OT Security', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Dir. Compliance', role: 'Influencer', engaged: true, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP Manufacturing IT', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'Sr. OT Engineer', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  if (industry === 'Defense') {
    return {
      name: pick(0), title: 'SVP Defense Programs', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'Dir. OT Security', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Dir. Compliance', role: 'Influencer', engaged: true, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP IT Security', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'Sr. Network Engineer', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  if (industry === 'Retail') {
    return {
      name: pick(0), title: 'CTO', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'VP Technology', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Dir. Store Systems Security', role: 'Influencer', engaged: true, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP IT Security', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'Sr. Security Engineer', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  if (industry === 'Telecom') {
    return {
      name: pick(0), title: 'CTO', role: 'Exec Sponsor', engaged: false,
      children: [
        {
          name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
          children: [
            { name: pick(2), title: 'VP Network Security', role: 'Champion', engaged: true, children: [] },
            { name: pick(3), title: 'Dir. Infrastructure', role: 'Influencer', engaged: true, children: [] },
          ],
        },
        {
          name: pick(4), title: 'VP Network Operations', role: 'Tech Evaluator', engaged: true,
          children: [
            { name: pick(5), title: 'Sr. Network Architect', role: 'Evaluator', engaged: false, children: [] },
          ],
        },
      ],
    };
  }

  // Default
  return {
    name: pick(0), title: 'COO', role: 'Exec Sponsor', engaged: false,
    children: [
      {
        name: pick(1), title: 'CISO', role: 'Economic Buyer', engaged: true,
        children: [
          { name: pick(2), title: 'VP IT Security', role: 'Champion', engaged: true, children: [] },
          { name: pick(3), title: 'Dir. Cybersecurity', role: 'Influencer', engaged: true, children: [] },
        ],
      },
      {
        name: pick(4), title: 'VP Technology', role: 'Tech Evaluator', engaged: true,
        children: [
          { name: pick(5), title: 'Sr. Security Analyst', role: 'Evaluator', engaged: false, children: [] },
        ],
      },
    ],
  };
}

// ── Decision makers derived from org chart ────────────────────────────────────
type DecisionMaker = {
  name: string;
  title: string;
  dept: string;
  engagement: number;
  engagementLabel: string;
  engagementColor: string;
  lastTouch: string;
  channel: string;
  role: string;
  roleColor: string;
  avatar: string;
  avatarBg: string;
  notes: string;
};

function getEngagementMeta(score: number): { label: string; color: string } {
  if (score >= 85) return { label: 'HOT', color: '#EF2146' };
  if (score >= 65) return { label: 'WARM', color: '#ED8905' };
  if (score >= 45) return { label: 'ENGAGED', color: '#2ABAFF' };
  return { label: 'COLD', color: '#FFFFFF40' };
}

function roleToColor(role: string): string {
  const map: Record<string, string> = {
    'Champion': '#70DA25',
    'Economic Buyer': '#2ABAFF',
    'Tech Evaluator': '#7B13E8',
    'Influencer': '#ED8905',
    'Exec Sponsor': '#EF2146',
    'Evaluator': '#FFFFFF40',
  };
  return map[role] ?? '#FFFFFF40';
}

function flattenOrgNodes(node: OrgNode): OrgNode[] {
  return [node, ...node.children.flatMap(flattenOrgNodes)];
}

function buildDecisionMakers(account: AccountRecord): DecisionMaker[] {
  const org = getOrgData(account);
  const nodes = flattenOrgNodes(org).slice(0, 5);
  const channels = ['RSA Conference + Email', 'Events + Email', 'LinkedIn + Call', 'Email Open', 'LinkedIn Ad'];
  const touchDays = ['2 days ago', '5 days ago', '12 days ago', '18 days ago', '34 days ago'];
  const deptMap: Record<string, string> = {
    'Champion': 'IT Security',
    'Economic Buyer': 'Executive',
    'Tech Evaluator': 'Engineering',
    'Influencer': 'Legal / Compliance',
    'Exec Sponsor': 'Business Unit',
    'Evaluator': 'Engineering',
  };
  const noteTemplates = [
    `Budget authority confirmed. Requested custom demo of ${account.topIntentTopics[0]?.topic ?? 'OT Security'}.`,
    `Evaluating ${account.competitors.length > 0 ? account.competitors.length : 2} vendors. Prioritizes ${account.topIntentTopics[1]?.topic ?? 'compliance'}.`,
    `Strong preference for API-first architecture. Has existing SIEM stack.`,
    `Regulatory deadline is a primary driver. Opened security brief multiple times.`,
    `P&L owner. Not yet engaged directly. Introduction needed via champion.`,
  ];
  const baseEngagement = account.engagementScore;

  return nodes.map((node, i) => {
    const engScore = Math.max(5, Math.round(baseEngagement * (1 - i * 0.15)));
    const { label, color } = getEngagementMeta(engScore);
    const initials = node.name.replace('.', '').split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
    const roleColor = roleToColor(node.role);
    return {
      name: node.name,
      title: node.title,
      dept: deptMap[node.role] ?? 'Operations',
      engagement: engScore,
      engagementLabel: label,
      engagementColor: color,
      lastTouch: touchDays[i] ?? '30 days ago',
      channel: channels[i] ?? 'Email',
      role: node.role.toUpperCase(),
      roleColor,
      avatar: initials,
      avatarBg: `${roleColor}14`,
      notes: noteTemplates[i] ?? `Engaged via ${account.industry} channel.`,
    };
  });
}

// ── OrgChartNode ──────────────────────────────────────────────────────────────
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
  const initials = node.name.replace('.', '').split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase();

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

// ── Next steps generator ──────────────────────────────────────────────────────
function getNextSteps(account: AccountRecord): string[] {
  const topic0 = account.topIntentTopics[0]?.topic ?? 'OT Security';
  const topic1 = account.topIntentTopics[1]?.topic ?? 'compliance';
  const org = getOrgData(account);
  const champion = org.children[0]?.children[0]?.name ?? 'primary champion';
  const sponsor = org.name;
  return [
    `Schedule POC kick-off with ${champion} (this week)`,
    `Send ${topic1} brief to compliance stakeholder`,
    `Request exec intro from champion → ${sponsor}`,
    `Deliver custom ROI model for ${topic0} — quantify 3-yr savings`,
  ];
}

// ── Main AccountView ──────────────────────────────────────────────────────────
export default function AccountView({ accountId, onBack }: { accountId: string; onBack: () => void }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [activeTab, setActiveTab] = useState<'overview' | 'contacts' | 'touchpoints' | 'opportunity'>('overview');

  // Tokens
  // bg kept for potential future use — not directly applied here
  const _bg         = isLight ? '#F5F5FA'                : '#09090F'; void _bg;
  const card        = isLight ? '#FFFFFF'                : '#13131F';
  const cardBorder  = isLight ? 'rgba(0,0,0,0.08)'      : 'rgba(255,255,255,0.06)';
  const divider     = isLight ? 'rgba(0,0,0,0.05)'      : 'rgba(255,255,255,0.04)';
  const t1          = isLight ? '#0D0D17'                : 'rgba(255,255,255,0.92)';
  const t2          = isLight ? 'rgba(0,0,0,0.50)'      : 'rgba(255,255,255,0.50)';
  const t3          = isLight ? 'rgba(0,0,0,0.30)'      : 'rgba(255,255,255,0.28)';
  const progBg      = isLight ? 'rgba(0,0,0,0.07)'      : 'rgba(255,255,255,0.07)';
  const tabActiveBg = isLight ? '#FFFFFF'                : 'rgba(255,255,255,0.06)';

  // ── Find account ──────────────────────────────────────────────────────────
  const account = accounts.find(a => a.id === accountId);

  if (!account) {
    return (
      <div className="page-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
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
        <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '40px 32px', textAlign: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: t1, marginBottom: 8 }}>Account not found</div>
          <div style={{ fontSize: 13, color: t2 }}>No account with ID "{accountId}" exists.</div>
        </div>
      </div>
    );
  }

  // ── Derived data ──────────────────────────────────────────────────────────
  const impressionData = generateImpressionData(account);
  const touchpoints = generateTouchpoints(account);
  const intentTopics = account.topIntentTopics.map((t, i) => ({
    topic: t.topic,
    score: t.score,
    color: TOPIC_COLORS[i % TOPIC_COLORS.length],
  }));
  const orgData = getOrgData(account);
  const decisionMakers = buildDecisionMakers(account);
  const nextSteps = getNextSteps(account);

  // Hero KPI derived values
  const intentSpike = account.heat === 'SURGE' ? '847%' : account.heat === 'HOT' ? `${Math.round(account.intentScore * 4.5)}%` : `${Math.round(account.intentScore * 2.1)}%`;
  const intentSpikeColor = account.heat === 'SURGE' || account.heat === 'HOT' ? '#EF2146' : '#ED8905';

  // Gauge color
  const gaugeColor = account.intentScore >= 90 ? '#EF2146' : account.intentScore >= 70 ? '#ED8905' : '#2ABAFF';

  // Stage progress
  const totalStages = 7;
  const stageProgress = (account.stageNum / totalStages) * 100;

  // 3-year deal chart values
  const y1arr = Math.round(account.pipelineRaw * 0.33 * 10) / 10;
  const y2arr = Math.round(account.pipelineRaw * 0.33 * 10) / 10;
  const y2exp = Math.round(account.pipelineRaw * 0.12 * 10) / 10;
  const y3arr = Math.round(account.pipelineRaw * 0.33 * 10) / 10;
  const y3exp = Math.round(account.pipelineRaw * 0.26 * 10) / 10;
  const totalThreeYr = Math.round((y1arr + y2arr + y2exp + y3arr + y3exp) * 10) / 10;
  const expansionPotential = Math.round((y2exp + y3exp) * 10) / 10;

  // Impression summary numbers
  const lastVisits = impressionData[impressionData.length - 1]?.visits ?? 0;
  const prevVisits = impressionData[impressionData.length - 2]?.visits ?? 1;
  const wowPct = Math.round(((lastVisits - prevVisits) / prevVisits) * 100);
  const totalVisits = impressionData.reduce((s, d) => s + d.visits, 0);
  const totalPageviews = impressionData.reduce((s, d) => s + d.pageviews, 0);
  const totalUnique = impressionData.reduce((s, d) => s + d.uniqueVisitors, 0);

  // Channel bar chart for touchpoints tab
  const tpByChannel: Record<string, number> = {};
  touchpoints.forEach(tp => { tpByChannel[tp.channel] = (tpByChannel[tp.channel] ?? 0) + 1; });
  const channelBarData = Object.entries(tpByChannel).map(([channel, count]) => {
    const colors: Record<string, string> = { '6sense': '#7B13E8', 'Events': '#2ABAFF', 'Outreach': '#70DA25', 'Paid Media': '#ED8905', 'Sales': '#EF2146', 'Content': '#ED8905' };
    return { channel, count, color: colors[channel] ?? '#2ABAFF' };
  });

  const tabs = ['overview', 'contacts', 'touchpoints', 'opportunity'] as const;
  const tabLabels = ['Overview', 'Decision Makers', 'Touch Points', 'Opportunity'];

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
              background: `linear-gradient(135deg, ${account.avatarGradient[0]} 0%, ${account.avatarGradient[1]} 100%)`,
              border: '1.5px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, fontWeight: 900, color: '#FFFFFF',
              letterSpacing: '-0.02em', flexShrink: 0,
              boxShadow: `0 8px 24px ${account.avatarGradient[0]}40`,
            }}>
              {account.avatar}
            </div>

            <div>
              {/* Badges row */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                {(account.heat === 'SURGE' || account.heat === 'HOT') && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
                    color: '#EF2146', background: 'rgba(239,33,70,0.15)',
                    border: '1px solid rgba(239,33,70,0.3)',
                    padding: '3px 9px', borderRadius: 5,
                  }}>
                    🔥 HOT ACCOUNT
                  </span>
                )}
                {account.heat === 'SURGE' && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
                    color: '#ED8905', background: 'rgba(237,137,5,0.12)',
                    border: '1px solid rgba(237,137,5,0.25)',
                    padding: '3px 9px', borderRadius: 5,
                  }}>
                    ⚡ 6SENSE SURGE
                  </span>
                )}
                {account.heat === 'WARM' && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
                    color: '#2ABAFF', background: 'rgba(42,186,255,0.12)',
                    border: '1px solid rgba(42,186,255,0.25)',
                    padding: '3px 9px', borderRadius: 5,
                  }}>
                    🌊 WARMING UP
                  </span>
                )}
                {account.heat === 'COLD' && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
                    color: 'rgba(255,255,255,0.45)', background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    padding: '3px 9px', borderRadius: 5,
                  }}>
                    ❄️ COLD
                  </span>
                )}
                <span style={{
                  fontSize: 10, fontWeight: 600, letterSpacing: '0.04em',
                  color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.05)',
                  padding: '3px 9px', borderRadius: 5,
                }}>
                  {account.industry.toUpperCase()}
                </span>
              </div>

              <div style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                {account.name}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>
                {account.subIndustry} · {account.hq} · ~{account.employees} employees · {account.ticker ? `NYSE: ${account.ticker}` : account.industry}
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
                  data={[{ value: account.intentScore, fill: gaugeColor }, { value: 100, fill: 'rgba(255,255,255,0.06)' }]}
                >
                  <RadialBar dataKey="value" cornerRadius={6} background={false} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: gaugeColor, lineHeight: 1 }}>{account.intentScore}</div>
                <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em', marginTop: 1 }}>/ 100</div>
              </div>
            </div>
            <div style={{ fontSize: 10, fontWeight: 700, color: gaugeColor, letterSpacing: '0.06em' }}>
              {account.heat}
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
            { label: 'Open Opportunity', value: account.pipeline, sub: `ARR · ${account.stage}`, color: '#70DA25' },
            { label: 'Contacts Engaged', value: String(account.contacts), sub: 'key stakeholders identified', color: '#2ABAFF' },
            { label: 'Intent Spike', value: intentSpike, sub: 'vs 30-day avg · 6sense', color: intentSpikeColor },
            { label: 'Engagement Score', value: `${account.engagementScore}/100`, sub: '↑ pts vs last month', color: '#ED8905' },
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
                  <div style={{ fontSize: 12, color: t2, marginTop: 3 }}>{account.name} domain activity · Last 10 weeks</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: '#2ABAFF', letterSpacing: '-0.02em' }}>{lastVisits.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: '#70DA25', fontWeight: 500 }}>↑ {wowPct}% WoW</div>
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
                {[
                  { label: 'Total Visits', value: totalVisits.toLocaleString(), color: '#2ABAFF' },
                  { label: 'Total Pageviews', value: totalPageviews.toLocaleString(), color: '#7B13E8' },
                  { label: 'Unique Visitors', value: totalUnique.toLocaleString(), color: '#70DA25' },
                ].map(m => (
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
            <div style={{ fontSize: 13, color: t2 }}>{decisionMakers.length} key stakeholders identified · {decisionMakers.filter(d => d.engagementLabel !== 'COLD').length} engaged in buying process</div>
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
            <div style={{ fontSize: 12, color: t2, marginBottom: 16 }}>{touchpoints.length} interactions across {channelBarData.length} channels · Last 45 days</div>
            <ResponsiveContainer width="100%" height={130}>
              <BarChart data={channelBarData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={divider} vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="channel" tick={{ fontSize: 10, fill: t3 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: t3 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[5, 5, 0, 0]} name="Touches">
                  {channelBarData.map((d, i) => <Cell key={i} fill={d.color} />)}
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
                    STAGE {account.stageNum}/{totalStages}
                  </span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginBottom: 6 }}>
                  {account.name} — {account.topIntentTopics[0]?.topic ?? 'OT Security'} Enterprise
                </div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
                  Owner: {account.owner} · Close Target: {account.closeDate}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#70DA25', letterSpacing: '-0.03em', lineHeight: 1 }}>{account.pipeline}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>ARR · {account.stage}</div>
              </div>
            </div>

            {/* Stage progress bar */}
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                {['Prospecting', 'Qualification', 'Discovery', 'Tech Eval', 'Proposal', 'Negotiation', 'Closed'].map((s, i) => (
                  <span key={s} style={{
                    fontSize: 9, fontWeight: i + 1 <= account.stageNum ? 600 : 400,
                    color: i + 1 < account.stageNum ? '#70DA25' : i + 1 === account.stageNum ? '#FFFFFF' : 'rgba(255,255,255,0.25)',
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
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)'  }}>{account.daysInPipeline} days in pipeline</span>
                <span style={{ fontSize: 10, fontWeight: 600, color: '#70DA25' }}>Win Probability: {account.winProbability}%</span>
              </div>
            </div>
          </div>

          {/* 3-col stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { label: 'Win Probability', value: `${account.winProbability}%`, sub: `Based on stage & engagement`, color: '#70DA25', icon: '🎯' },
              { label: 'Days in Pipeline', value: String(account.daysInPipeline), sub: `Stage: ${account.stage}`, color: '#2ABAFF', icon: '📅' },
              { label: 'Competitor Threat', value: account.competitors.length > 0 ? 'HIGH' : 'LOW', sub: account.competitors.length > 0 ? `${account.competitors.join(' · ')} detected` : 'No known competitors', color: account.competitors.length > 0 ? '#EF2146' : '#70DA25', icon: '⚠️' },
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
          {account.competitors.length > 0 && (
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
                    6sense has detected active competitor research on{' '}
                    {account.competitors.map((c, i) => (
                      <span key={c}>
                        <strong style={{ color: t1 }}>{c}</strong>
                        {i < account.competitors.length - 1 ? ' and ' : ''}
                      </span>
                    ))}{' '}
                    from the {account.name} domain in the last 7 days.
                    AE should expedite POC scheduling and deliver competitive battle card + custom ROI model.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div style={{ background: card, border: `1px solid ${cardBorder}`, borderRadius: 12, padding: '20px 24px' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: t1, marginBottom: 14 }}>AI-Recommended Next Steps</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {nextSteps.map((step, i) => (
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
                  { year: 'Year 1', arr: y1arr, services: 0, expansion: 0 },
                  { year: 'Year 2', arr: y2arr, services: 0, expansion: y2exp },
                  { year: 'Year 3', arr: y3arr, services: 0, expansion: y3exp },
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
              {[
                { label: 'Total 3-yr Value', value: `$${totalThreeYr}M`, color: '#2ABAFF' },
                { label: 'Expansion Potential', value: `+$${expansionPotential}M`, color: '#70DA25' },
                { label: `Est. ROI for ${account.name.split(' ')[0]}`, value: `${Math.round(account.winProbability * 4.5)}%`, color: '#ED8905' },
              ].map(m => (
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
