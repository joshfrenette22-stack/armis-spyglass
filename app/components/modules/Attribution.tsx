'use client';

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { useTokens, Tokens } from '@/app/context/useTokens';

type ModelId =
  | 'first_touch'
  | 'last_touch'
  | 'linear'
  | 'time_decay'
  | 'u_shaped'
  | 'w_shaped'
  | 'full_path'
  | 'data_driven';

type SubTab = 'overview' | 'journeys' | 'accounts' | 'stages' | 'compare';

// ─── Model Definitions ────────────────────────────────────────────────────────

const MODELS: { id: ModelId; label: string; shortDesc: string; desc: string; creditMap: string }[] = [
  {
    id: 'first_touch',
    label: 'First Touch',
    shortDesc: '100% → First',
    desc: 'All credit goes to the first interaction that introduced the account to Armis.',
    creditMap: 'Awareness channels (organic, events, content) gain the most credit.',
  },
  {
    id: 'last_touch',
    label: 'Last Touch',
    shortDesc: '100% → Last',
    desc: 'All credit goes to the final touchpoint immediately before the close or opportunity creation.',
    creditMap: 'Sales-led channels (SDR, direct) dominate credit allocation.',
  },
  {
    id: 'linear',
    label: 'Linear',
    shortDesc: 'Equal / All',
    desc: 'Credit is distributed equally across every touchpoint in the buyer journey.',
    creditMap: 'All channels share credit proportionally to touchpoint frequency.',
  },
  {
    id: 'time_decay',
    label: 'Time Decay',
    shortDesc: 'Recency Weighted',
    desc: 'Touchpoints closer to the close date receive exponentially more credit.',
    creditMap: 'Late-stage channels (SDR, 6sense retargeting, email) win most credit.',
  },
  {
    id: 'u_shaped',
    label: 'U-Shaped',
    shortDesc: '40% · 20% · 40%',
    desc: '40% to first touch, 40% to opportunity creation, 20% split across middle touchpoints.',
    creditMap: 'Awareness and opportunity-creation moments share dominant credit.',
  },
  {
    id: 'w_shaped',
    label: 'W-Shaped',
    shortDesc: '30% · 30% · 30%',
    desc: '30% each to first touch, lead creation, and opportunity creation. 10% to other touches.',
    creditMap: 'Three key milestones share credit — rewards multi-stage influence.',
  },
  {
    id: 'full_path',
    label: 'Full Path',
    shortDesc: '22.5% × 4 + 10%',
    desc: '22.5% each to first touch, lead create, opportunity create, and close touch. 10% distributed across others.',
    creditMap: 'Most balanced model — rewards both awareness and late-stage influence.',
  },
  {
    id: 'data_driven',
    label: 'Data Driven',
    shortDesc: 'ML Algorithmic',
    desc: 'Armis proprietary ML model trained on 3 years of win/loss data. Dynamically weights touchpoints by actual conversion probability contribution.',
    creditMap: '6sense intent data and events show highest predictive lift in the Armis model.',
  },
];

// ─── Attribution Data ──────────────────────────────────────────────────────────

type ChannelRow = { channel: string; revenue: number; pct: number; deals: number };

const CHANNEL_COLORS: Record<string, string> = {
  'SDR Outreach': '#AA56FD',
  '6sense ABM': '#2ABAFF',
  'Organic Search': '#70DA25',
  'Events': '#ED8905',
  'LinkedIn Ads': '#EF2146',
  'Content': '#5A9FFF',
  'Partner Referral': '#70DA25',
  'Email Marketing': '#ED8905',
  'Google Ads': '#AA56FD',
  'Direct': '#5A5A7A',
};

const modelData: Record<ModelId, ChannelRow[]> = {
  first_touch: [
    { channel: 'Organic Search',   revenue: 18400000, pct: 26.7, deals: 89 },
    { channel: 'Events',           revenue: 14200000, pct: 20.6, deals: 67 },
    { channel: 'Content',          revenue:  9800000, pct: 14.2, deals: 48 },
    { channel: 'Partner Referral', revenue:  6400000, pct:  9.3, deals: 31 },
    { channel: '6sense ABM',       revenue:  6200000, pct:  9.0, deals: 29 },
    { channel: 'LinkedIn Ads',     revenue:  5400000, pct:  7.8, deals: 26 },
    { channel: 'Direct',           revenue:  3800000, pct:  5.5, deals: 18 },
    { channel: 'Google Ads',       revenue:  2400000, pct:  3.5, deals: 12 },
    { channel: 'SDR Outreach',     revenue:  1400000, pct:  2.0, deals:  7 },
    { channel: 'Email Marketing',  revenue:   900000, pct:  1.3, deals:  4 },
  ],
  last_touch: [
    { channel: 'SDR Outreach',     revenue: 20800000, pct: 30.2, deals: 98 },
    { channel: 'Direct',           revenue: 14600000, pct: 21.2, deals: 69 },
    { channel: 'Email Marketing',  revenue:  8600000, pct: 12.5, deals: 41 },
    { channel: '6sense ABM',       revenue:  7800000, pct: 11.3, deals: 37 },
    { channel: 'Events',           revenue:  5200000, pct:  7.5, deals: 25 },
    { channel: 'LinkedIn Ads',     revenue:  4800000, pct:  7.0, deals: 23 },
    { channel: 'Google Ads',       revenue:  3200000, pct:  4.6, deals: 15 },
    { channel: 'Organic Search',   revenue:  1900000, pct:  2.8, deals:  9 },
    { channel: 'Content',          revenue:  1600000, pct:  2.3, deals:  8 },
    { channel: 'Partner Referral', revenue:   500000, pct:  0.7, deals:  3 },
  ],
  linear: [
    { channel: 'SDR Outreach',     revenue: 14200000, pct: 20.6, deals: 68 },
    { channel: '6sense ABM',       revenue: 12800000, pct: 18.6, deals: 61 },
    { channel: 'Organic Search',   revenue:  9400000, pct: 13.6, deals: 45 },
    { channel: 'Events',           revenue:  8800000, pct: 12.8, deals: 42 },
    { channel: 'LinkedIn Ads',     revenue:  8200000, pct: 11.9, deals: 39 },
    { channel: 'Email Marketing',  revenue:  6400000, pct:  9.3, deals: 31 },
    { channel: 'Google Ads',       revenue:  5100000, pct:  7.4, deals: 24 },
    { channel: 'Direct',           revenue:  2900000, pct:  4.2, deals: 14 },
    { channel: 'Content',          revenue:  2200000, pct:  3.2, deals: 11 },
    { channel: 'Partner Referral', revenue:  1000000, pct:  1.5, deals:  5 },
  ],
  time_decay: [
    { channel: 'SDR Outreach',     revenue: 18200000, pct: 26.4, deals: 86 },
    { channel: '6sense ABM',       revenue: 14600000, pct: 21.2, deals: 69 },
    { channel: 'Email Marketing',  revenue:  9400000, pct: 13.6, deals: 45 },
    { channel: 'LinkedIn Ads',     revenue:  8100000, pct: 11.8, deals: 38 },
    { channel: 'Direct',           revenue:  7200000, pct: 10.4, deals: 34 },
    { channel: 'Events',           revenue:  5600000, pct:  8.1, deals: 27 },
    { channel: 'Google Ads',       revenue:  3400000, pct:  4.9, deals: 16 },
    { channel: 'Organic Search',   revenue:  1600000, pct:  2.3, deals:  8 },
    { channel: 'Content',          revenue:   800000, pct:  1.2, deals:  4 },
    { channel: 'Partner Referral', revenue:   500000, pct:  0.7, deals:  3 },
  ],
  u_shaped: [
    { channel: 'SDR Outreach',     revenue: 15800000, pct: 22.9, deals: 75 },
    { channel: 'Organic Search',   revenue: 13200000, pct: 19.2, deals: 63 },
    { channel: '6sense ABM',       revenue: 12400000, pct: 18.0, deals: 59 },
    { channel: 'Events',           revenue: 10200000, pct: 14.8, deals: 48 },
    { channel: 'LinkedIn Ads',     revenue:  7400000, pct: 10.7, deals: 35 },
    { channel: 'Email Marketing',  revenue:  4200000, pct:  6.1, deals: 20 },
    { channel: 'Google Ads',       revenue:  3100000, pct:  4.5, deals: 15 },
    { channel: 'Direct',           revenue:  1400000, pct:  2.0, deals:  7 },
    { channel: 'Content',          revenue:   900000, pct:  1.3, deals:  4 },
    { channel: 'Partner Referral', revenue:   300000, pct:  0.4, deals:  2 },
  ],
  w_shaped: [
    { channel: 'SDR Outreach',     revenue: 14400000, pct: 20.9, deals: 68 },
    { channel: 'Organic Search',   revenue: 12800000, pct: 18.6, deals: 61 },
    { channel: '6sense ABM',       revenue: 12200000, pct: 17.7, deals: 58 },
    { channel: 'Events',           revenue:  9800000, pct: 14.2, deals: 46 },
    { channel: 'LinkedIn Ads',     revenue:  7600000, pct: 11.0, deals: 36 },
    { channel: 'Email Marketing',  revenue:  5400000, pct:  7.8, deals: 26 },
    { channel: 'Google Ads',       revenue:  3200000, pct:  4.6, deals: 15 },
    { channel: 'Direct',           revenue:  2000000, pct:  2.9, deals:  9 },
    { channel: 'Content',          revenue:  1200000, pct:  1.7, deals:  6 },
    { channel: 'Partner Referral', revenue:   300000, pct:  0.4, deals:  2 },
  ],
  full_path: [
    { channel: 'SDR Outreach',     revenue: 14800000, pct: 21.5, deals: 70 },
    { channel: '6sense ABM',       revenue: 13600000, pct: 19.7, deals: 64 },
    { channel: 'Organic Search',   revenue: 12600000, pct: 18.3, deals: 60 },
    { channel: 'Events',           revenue:  9400000, pct: 13.6, deals: 45 },
    { channel: 'LinkedIn Ads',     revenue:  7800000, pct: 11.3, deals: 37 },
    { channel: 'Email Marketing',  revenue:  5600000, pct:  8.1, deals: 27 },
    { channel: 'Google Ads',       revenue:  3000000, pct:  4.4, deals: 14 },
    { channel: 'Direct',           revenue:  1600000, pct:  2.3, deals:  8 },
    { channel: 'Content',          revenue:  1200000, pct:  1.7, deals:  6 },
    { channel: 'Partner Referral', revenue:   300000, pct:  0.4, deals:  2 },
  ],
  data_driven: [
    { channel: '6sense ABM',       revenue: 17400000, pct: 25.2, deals: 82 },
    { channel: 'SDR Outreach',     revenue: 15200000, pct: 22.1, deals: 72 },
    { channel: 'Events',           revenue: 11400000, pct: 16.5, deals: 54 },
    { channel: 'Organic Search',   revenue:  9800000, pct: 14.2, deals: 46 },
    { channel: 'LinkedIn Ads',     revenue:  7200000, pct: 10.5, deals: 34 },
    { channel: 'Email Marketing',  revenue:  4200000, pct:  6.1, deals: 20 },
    { channel: 'Google Ads',       revenue:  2100000, pct:  3.1, deals: 10 },
    { channel: 'Partner Referral', revenue:   900000, pct:  1.3, deals:  4 },
    { channel: 'Direct',           revenue:   600000, pct:  0.9, deals:  3 },
    { channel: 'Content',          revenue:   100000, pct:  0.1, deals:  1 },
  ],
};

// ─── Journey Paths ─────────────────────────────────────────────────────────────

const journeyPaths = [
  { path: ['Events', '6sense ABM', 'SDR Outreach'], winRate: 51, avgArr: 2800000, days: 74,  accounts: 34, pipeline: 94800000 },
  { path: ['Organic Search', 'Content', '6sense ABM', 'SDR Outreach'], winRate: 42, avgArr: 1800000, days: 124, accounts: 61, pipeline: 109800000 },
  { path: ['Partner Referral', 'SDR Outreach'], winRate: 48, avgArr: 2200000, days: 58,  accounts: 22, pipeline: 48400000 },
  { path: ['6sense ABM', 'LinkedIn Ads', 'SDR Outreach'], winRate: 38, avgArr: 1600000, days: 91,  accounts: 47, pipeline: 75200000 },
  { path: ['Events', 'LinkedIn Ads', 'SDR Outreach'], winRate: 38, avgArr: 2100000, days: 98,  accounts: 39, pipeline: 81900000 },
  { path: ['Organic Search', 'Events', 'SDR Outreach'], winRate: 44, avgArr: 2400000, days: 136, accounts: 28, pipeline: 67200000 },
  { path: ['6sense ABM', 'Email Marketing', 'SDR Outreach'], winRate: 35, avgArr: 1400000, days: 87,  accounts: 54, pipeline: 75600000 },
  { path: ['LinkedIn Ads', 'Google Ads', 'Email Marketing', 'SDR Outreach'], winRate: 28, avgArr: 1100000, days: 112, accounts: 42, pipeline: 46200000 },
];

// ─── Account Journeys ──────────────────────────────────────────────────────────

const CHANNEL_COLORS_SHORT: Record<string, string> = {
  'Organic Search': '#70DA25',
  'Content': '#5A9FFF',
  'Events': '#ED8905',
  'LinkedIn Ads': '#EF2146',
  '6sense ABM': '#2ABAFF',
  'Email Marketing': '#ED8905',
  'SDR Outreach': '#AA56FD',
  'Direct': '#5A5A7A',
  'Google Ads': '#AA56FD',
  'Partner Referral': '#70DA25',
};

type Touchpoint = { date: string; channel: string; action: string; buyerStage: string };
type AccountJourney = { account: string; industry: string; arr: number; stage: string; days: number; touchpoints: Touchpoint[] };

const accountJourneys: AccountJourney[] = [
  {
    account: 'JPMorgan Chase',
    industry: 'Financial Services',
    arr: 2400000,
    stage: 'Closed Won',
    days: 389,
    touchpoints: [
      { date: "Feb '23", channel: 'Organic Search',  action: 'Searched "OT network security enterprise" — visited armis.com', buyerStage: 'Awareness' },
      { date: "Apr '23", channel: 'Content',         action: 'Downloaded Gartner OT Security Magic Quadrant report', buyerStage: 'Awareness' },
      { date: "Jun '23", channel: 'Events',          action: 'RSA Conference 2023 — CISO Sarah Thompson stopped at booth', buyerStage: 'Consideration' },
      { date: "Aug '23", channel: 'LinkedIn Ads',    action: 'Sponsored post engaged by VP of CISO office (2 clicks)', buyerStage: 'Consideration' },
      { date: "Sep '23", channel: '6sense ABM',      action: 'ABM display served to 3 contacts, intent score 81', buyerStage: 'Consideration' },
      { date: "Oct '23", channel: 'Email Marketing', action: 'Cold email → IT Director James Liu replied "Let\'s connect"', buyerStage: 'Evaluation' },
      { date: "Nov '23", channel: 'SDR Outreach',    action: 'Discovery call — 4 stakeholders, CISO + 3 IT leads', buyerStage: 'Evaluation' },
      { date: "Dec '23", channel: 'SDR Outreach',    action: 'Full technical demo with 2 SEs — 8-person buying committee', buyerStage: 'Evaluation' },
      { date: "Jan '24", channel: 'SDR Outreach',    action: '30-day POC initiated in prod environment — 1,200 devices', buyerStage: 'Evaluation' },
      { date: "Feb '24", channel: 'SDR Outreach',    action: 'Proposal delivered — $2.4M ARR, 3-year term', buyerStage: 'Decision' },
      { date: "Mar '24", channel: 'Direct',          action: 'Legal redline complete — procurement sign-off obtained', buyerStage: 'Decision' },
      { date: "Mar 8",   channel: 'Direct',          action: 'CLOSED WON — $2.4M ARR · 3-year enterprise contract', buyerStage: 'Closed Won' },
    ],
  },
  {
    account: 'Boeing',
    industry: 'Aerospace & Defense',
    arr: 3200000,
    stage: 'Evaluation',
    days: 98,
    touchpoints: [
      { date: "Oct '23", channel: 'Direct',          action: 'Federal Defense Summit — direct mail campaign (Q4 push)', buyerStage: 'Awareness' },
      { date: "Dec '23", channel: 'Content',         action: 'SC Magazine OT Security article — 3 page views from Boeing IP', buyerStage: 'Awareness' },
      { date: "Jan '24", channel: 'Google Ads',      action: 'Clicked paid ad: "industrial IoT cybersecurity platform"', buyerStage: 'Consideration' },
      { date: "Jan '24", channel: '6sense ABM',      action: 'Intent spike: 340% above baseline on "OT security" keywords', buyerStage: 'Consideration' },
      { date: "Feb '24", channel: 'LinkedIn Ads',    action: 'ABM campaign: VP IT Security + 2 OT architects engaged', buyerStage: 'Consideration' },
      { date: "Feb '24", channel: 'Events',          action: 'DC Federal IoT Summit — field meeting with 2 decision makers', buyerStage: 'Evaluation' },
      { date: "Mar '24", channel: 'SDR Outreach',    action: 'Discovery → demo booked for March 14', buyerStage: 'Evaluation' },
      { date: "Mar '24", channel: 'SDR Outreach',    action: 'Technical POC initiated — 500 OT devices, 30-day eval', buyerStage: 'Evaluation' },
    ],
  },
  {
    account: 'Duke Energy',
    industry: 'Electric Utilities',
    arr: 2800000,
    stage: 'Evaluation',
    days: 147,
    touchpoints: [
      { date: "Oct '23", channel: 'Organic Search',  action: 'Searched "ICS SCADA security solution" — 4 sessions', buyerStage: 'Awareness' },
      { date: "Nov '23", channel: 'Events',          action: 'S4 ICS Security Conference — attended Armis session', buyerStage: 'Awareness' },
      { date: "Dec '23", channel: '6sense ABM',      action: 'High-intent surge detected: OT + utility security topics', buyerStage: 'Consideration' },
      { date: "Jan '24", channel: 'LinkedIn Ads',    action: 'ABM LinkedIn: 4 contacts engaged from Infrastructure team', buyerStage: 'Consideration' },
      { date: "Jan '24", channel: 'Email Marketing', action: 'ICS Security ebook downloaded by OT Security Manager', buyerStage: 'Consideration' },
      { date: "Feb '24", channel: 'SDR Outreach',    action: 'Discovery call — Director of OT Security + 2 architects', buyerStage: 'Evaluation' },
      { date: "Feb '24", channel: 'SDR Outreach',    action: 'Technical demo: SCADA + ICS integration walkthrough', buyerStage: 'Evaluation' },
      { date: "Mar '24", channel: 'SDR Outreach',    action: 'Exec business review scheduled with CISO + VP Ops', buyerStage: 'Evaluation' },
    ],
  },
  {
    account: 'Lockheed Martin',
    industry: 'Aerospace & Defense',
    arr: 1600000,
    stage: 'Evaluation',
    days: 62,
    touchpoints: [
      { date: "Jan '24", channel: 'Partner Referral', action: 'Referred by SAIC — partner ecosystem introduction', buyerStage: 'Awareness' },
      { date: "Jan '24", channel: 'Events',           action: 'Cyber Summit DC — exec dinner, 2 Armis reps present', buyerStage: 'Consideration' },
      { date: "Feb '24", channel: 'SDR Outreach',     action: 'Discovery call: 2 security architects, 1 ISSO', buyerStage: 'Evaluation' },
      { date: "Feb '24", channel: '6sense ABM',       action: 'Retargeting served to 5 contacts in ISSO/CISO chain', buyerStage: 'Evaluation' },
      { date: "Mar '24", channel: 'SDR Outreach',     action: 'Technical review — awaiting security clearance confirmation', buyerStage: 'Evaluation' },
    ],
  },
];

// ─── Buyer Stage Attribution ────────────────────────────────────────────────────

const stageAttribution = [
  {
    stage: 'Awareness',
    color: '#5A5A7A',
    accent: '#8888AA',
    totalAccounts: 4820,
    avgTouchpoints: 1.4,
    channels: [
      { channel: 'Organic Search', pct: 34, accounts: 1639 },
      { channel: 'Events',         pct: 28, accounts: 1350 },
      { channel: 'Content',        pct: 18, accounts: 868 },
      { channel: 'LinkedIn Ads',   pct: 12, accounts: 578 },
      { channel: 'Partner Referral', pct: 8, accounts: 386 },
    ],
  },
  {
    stage: 'Consideration',
    color: '#AA56FD',
    accent: '#C07EFF',
    totalAccounts: 2140,
    avgTouchpoints: 2.8,
    channels: [
      { channel: '6sense ABM',   pct: 41, accounts: 877 },
      { channel: 'LinkedIn Ads', pct: 24, accounts: 514 },
      { channel: 'Google Ads',   pct: 16, accounts: 342 },
      { channel: 'Events',       pct: 12, accounts: 257 },
      { channel: 'Email Marketing', pct: 7, accounts: 150 },
    ],
  },
  {
    stage: 'Evaluation',
    color: '#2ABAFF',
    accent: '#60CEFF',
    totalAccounts: 893,
    avgTouchpoints: 4.6,
    channels: [
      { channel: 'SDR Outreach',    pct: 38, accounts: 339 },
      { channel: '6sense ABM',      pct: 26, accounts: 232 },
      { channel: 'Events',          pct: 18, accounts: 161 },
      { channel: 'Email Marketing', pct: 12, accounts: 107 },
      { channel: 'Direct',          pct:  6, accounts:  54 },
    ],
  },
  {
    stage: 'Decision',
    color: '#ED8905',
    accent: '#FFAA3A',
    totalAccounts: 312,
    avgTouchpoints: 6.2,
    channels: [
      { channel: 'SDR Outreach',    pct: 52, accounts: 162 },
      { channel: 'Direct',          pct: 24, accounts:  75 },
      { channel: 'Email Marketing', pct: 14, accounts:  44 },
      { channel: '6sense ABM',      pct:  7, accounts:  22 },
      { channel: 'Events',          pct:  3, accounts:   9 },
    ],
  },
  {
    stage: 'Closed Won',
    color: '#70DA25',
    accent: '#90F040',
    totalAccounts: 234,
    avgTouchpoints: 8.1,
    channels: [
      { channel: 'SDR Outreach',    pct: 48, accounts: 112 },
      { channel: 'Direct',          pct: 32, accounts:  75 },
      { channel: 'Email Marketing', pct: 12, accounts:  28 },
      { channel: 'Events',          pct:  5, accounts:  12 },
      { channel: '6sense ABM',      pct:  3, accounts:   7 },
    ],
  },
];

// ─── Cross-Model Comparison ────────────────────────────────────────────────────

const ALL_CHANNELS = ['SDR Outreach', '6sense ABM', 'Organic Search', 'Events', 'LinkedIn Ads', 'Email Marketing', 'Google Ads', 'Direct', 'Content', 'Partner Referral'];

function getRevByChannel(modelId: ModelId, channel: string): number {
  return modelData[modelId].find((r) => r.channel === channel)?.revenue ?? 0;
}

const compareData = ALL_CHANNELS.map((ch) => ({
  channel: ch.replace(' ', '\n'),
  first_touch: Math.round(getRevByChannel('first_touch', ch) / 1000000 * 10) / 10,
  linear:      Math.round(getRevByChannel('linear', ch)      / 1000000 * 10) / 10,
  u_shaped:    Math.round(getRevByChannel('u_shaped', ch)    / 1000000 * 10) / 10,
  data_driven: Math.round(getRevByChannel('data_driven', ch) / 1000000 * 10) / 10,
}));

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmtM(n: number) {
  return `$${(n / 1000000).toFixed(1)}M`;
}
function fmtK(n: number) {
  return n >= 1000000 ? fmtM(n) : `$${(n / 1000).toFixed(0)}K`;
}

const STAGE_COLORS: Record<string, string> = {
  Awareness: '#5A5A7A',
  Consideration: '#AA56FD',
  Evaluation: '#2ABAFF',
  Decision: '#ED8905',
  'Closed Won': '#70DA25',
};

// ─── Custom Recharts Tooltip ──────────────────────────────────────────────────

function AttrTooltip({ active, payload, tk }: { active?: boolean; payload?: ReadonlyArray<{ payload?: ChannelRow }>; tk: Tokens }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  if (!d) return null;
  return (
    <div
      className="rounded-xl px-4 py-3 text-xs flex flex-col gap-1.5"
      style={{ background: tk.tooltipBg, border: `1px solid ${tk.tooltipBdr}`, minWidth: 180 }}
    >
      <div className="font-bold" style={{ color: tk.t1 }}>{d.channel}</div>
      <div style={{ color: tk.t3 }}>Revenue: <span style={{ color: '#70DA25', fontWeight: 700 }}>{fmtM(d.revenue)}</span></div>
      <div style={{ color: tk.t3 }}>Share: <span style={{ color: '#2ABAFF', fontWeight: 700 }}>{d.pct}%</span></div>
      <div style={{ color: tk.t3 }}>Deals: <span style={{ color: tk.t1 }}>{d.deals}</span></div>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Attribution() {
  const tk = useTokens();
  const [activeModel, setActiveModel] = useState<ModelId>('data_driven');
  const [activeTab, setActiveTab] = useState<SubTab>('overview');
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);

  const current = MODELS.find((m) => m.id === activeModel)!;
  const rows = modelData[activeModel];
  const total = rows.reduce((s, r) => s + r.revenue, 0);

  const subTabs: { id: SubTab; label: string }[] = [
    { id: 'overview',  label: 'Channel Attribution' },
    { id: 'journeys',  label: 'Journey Paths' },
    { id: 'accounts',  label: 'Account Journeys' },
    { id: 'stages',    label: 'Buyer Stages' },
    { id: 'compare',   label: 'Model Comparison' },
  ];

  return (
    <div className="page-in flex flex-col gap-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold" style={{ color: tk.t1 }}>
            Attribution Intelligence
          </h1>
          <span className="px-2 py-0.5 rounded text-xs font-bold" style={{ background: 'rgba(42,186,255,0.12)', color: '#2ABAFF', letterSpacing: '0.08em' }}>
            MULTI-TOUCH
          </span>
        </div>
        <p className="text-sm" style={{ color: tk.t4 }}>
          Revenue attribution across 8 models · Buyer journey analysis · Channel performance · SFDC + 6sense + Marketo + GA4
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Attributed Revenue',    value: '$68.9M',  color: '#70DA25',  sub: 'Closed Won FY2024' },
          { label: 'Influenced Pipeline',   value: '$312M',   color: '#2ABAFF',  sub: 'Marketing touched' },
          { label: 'Total Touchpoints',     value: '24,841',  color: '#AA56FD',  sub: 'Across all channels' },
          { label: 'Avg Journey Length',    value: '9.4 tp',  color: '#ED8905',  sub: 'Touchpoints to close' },
          { label: 'Avg Days to Close',     value: '97 days', color: '#EF2146',  sub: 'Influenced accounts' },
        ].map((k) => (
          <div key={k.label} className="rounded-xl p-4" style={{ background: tk.card, border: `1px solid ${tk.borderMed}` }}>
            <div className="text-2xl font-bold" style={{ color: k.color }}>{k.value}</div>
            <div className="text-xs font-semibold mt-1" style={{ color: tk.t1 }}>{k.label}</div>
            <div className="text-xs" style={{ color: tk.t4 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Attribution Model Selector */}
      <div className="flex flex-col gap-3">
        <p className="text-xs font-bold tracking-wider" style={{ color: tk.t4, letterSpacing: '0.1em' }}>
          ATTRIBUTION MODEL
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {MODELS.slice(0, 4).map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveModel(m.id)}
              className="rounded-xl px-4 py-3 text-left transition-all"
              style={{
                background: activeModel === m.id ? 'rgba(78,22,131,0.4)' : tk.cardDark,
                border: `1px solid ${activeModel === m.id ? '#7B13E8' : tk.borderMed}`,
                boxShadow: activeModel === m.id ? '0 0 16px rgba(123,19,232,0.2)' : 'none',
              }}
            >
              <div className="text-sm font-bold" style={{ color: activeModel === m.id ? tk.t1 : tk.t3 }}>{m.label}</div>
              <div className="text-xs mt-0.5" style={{ color: activeModel === m.id ? '#AA56FD' : tk.t4 }}>{m.shortDesc}</div>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {MODELS.slice(4).map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveModel(m.id)}
              className="rounded-xl px-4 py-3 text-left transition-all"
              style={{
                background: activeModel === m.id ? 'rgba(78,22,131,0.4)' : tk.cardDark,
                border: `1px solid ${activeModel === m.id ? '#7B13E8' : tk.borderMed}`,
                boxShadow: activeModel === m.id ? '0 0 16px rgba(123,19,232,0.2)' : 'none',
              }}
            >
              <div className="text-sm font-bold" style={{ color: activeModel === m.id ? tk.t1 : tk.t3 }}>{m.label}</div>
              <div className="text-xs mt-0.5" style={{ color: activeModel === m.id ? '#AA56FD' : tk.t4 }}>{m.shortDesc}</div>
            </button>
          ))}
        </div>
        {/* Active model description */}
        <div className="rounded-xl px-4 py-3 flex items-start gap-3" style={{ background: 'rgba(78,22,131,0.12)', border: '1px solid rgba(123,19,232,0.2)' }}>
          <span className="flex-shrink-0 flex items-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#AA56FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="M9 8h6M9 12h4" /></svg>
          </span>
          <div>
            <span className="text-xs font-bold" style={{ color: '#AA56FD' }}>{current.label}: </span>
            <span className="text-xs" style={{ color: tk.t3 }}>{current.desc}</span>
            <span className="text-xs" style={{ color: tk.t3 }}> · <em>{current.creditMap}</em></span>
          </div>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: tk.tabBg, border: `1px solid ${tk.tabBdr}`, overflowX: 'auto' }}>
        {subTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className="flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: activeTab === t.id ? '#4E1683' : 'transparent',
              color: activeTab === t.id ? tk.t1 : tk.t3,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ─────────────────────────────────────────────────────── */}
      {activeTab === 'overview' && (
        <div className="flex flex-col gap-6">
          {/* Bar chart */}
          <div className="rounded-xl p-6" style={{ background: tk.card, border: `1px solid ${tk.borderMed}` }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm font-bold" style={{ color: tk.t1 }}>
                  Attributed Revenue by Channel — {current.label}
                </div>
                <div className="text-xs mt-0.5" style={{ color: tk.t4 }}>
                  Total: {fmtM(total)} · {rows[0].deals + rows[1].deals} deals
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                layout="vertical"
                data={[...rows].sort((a, b) => b.revenue - a.revenue)}
                margin={{ left: 110, right: 60, top: 4, bottom: 4 }}
              >
                <CartesianGrid horizontal={false} stroke={tk.dividerMed} />
                <XAxis
                  type="number"
                  tickFormatter={(v) => `$${(v / 1000000).toFixed(0)}M`}
                  tick={{ fill: tk.t4, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="channel"
                  tick={{ fill: tk.t3, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={108}
                />
                <Tooltip content={(props) => <AttrTooltip {...props} tk={tk} />} cursor={{ fill: tk.hoverBg }} />
                <Bar dataKey="revenue" radius={[0, 4, 4, 0]} maxBarSize={24}>
                  {[...rows].sort((a, b) => b.revenue - a.revenue).map((r) => (
                    <Cell key={r.channel} fill={CHANNEL_COLORS[r.channel] || '#4E1683'} fillOpacity={0.9} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Table */}
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.borderMed}` }}>
            <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.borderMed}` }}>
                  {['Rank', 'Channel', 'Attributed Revenue', '% of Total', '# Deals', 'Avg Deal Size'].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.06em' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...rows].sort((a, b) => b.revenue - a.revenue).map((r, i) => (
                  <tr key={r.channel} style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.dividerMed}` }}>
                    <td className="px-5 py-3 text-xs font-bold" style={{ color: tk.t4 }}>#{i + 1}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: CHANNEL_COLORS[r.channel] || '#4E1683' }} />
                        <span className="font-semibold text-sm" style={{ color: tk.t1 }}>{r.channel}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-bold" style={{ color: '#70DA25' }}>{fmtM(r.revenue)}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="rounded-full overflow-hidden flex-shrink-0" style={{ background: tk.cardDark, height: 4, width: 60 }}>
                          <div style={{ width: `${r.pct}%`, height: '100%', background: CHANNEL_COLORS[r.channel] || '#4E1683', borderRadius: 9999 }} />
                        </div>
                        <span className="text-xs font-bold" style={{ color: tk.t1 }}>{r.pct}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-xs" style={{ color: tk.t3 }}>{r.deals}</td>
                    <td className="px-5 py-3 text-xs" style={{ color: tk.t3 }}>{fmtK(Math.round(r.revenue / r.deals / 1000) * 1000)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}

      {/* ── JOURNEYS TAB ─────────────────────────────────────────────────────── */}
      {activeTab === 'journeys' && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold" style={{ color: tk.t1 }}>Most Common Winning Journey Paths</p>
              <p className="text-xs mt-0.5" style={{ color: tk.t4 }}>
                Top sequences of touchpoints that lead to Closed Won · Ranked by win rate
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs" style={{ color: tk.t4 }}>
              {['Awareness', 'Consideration', 'Evaluation', 'Decision'].map((s) => (
                <span key={s} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: STAGE_COLORS[s] }} />{s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {journeyPaths.map((jp, i) => (
              <div
                key={i}
                className="rounded-xl p-5 flex flex-col gap-4"
                style={{ background: tk.card, border: `1px solid ${tk.borderMed}` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold" style={{ color: tk.t4 }}>#{i + 1}</span>
                    {jp.path.map((step, j) => (
                      <span key={j} className="flex items-center gap-2">
                        <span
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold"
                          style={{ background: `${CHANNEL_COLORS[step] || '#4E1683'}18`, color: CHANNEL_COLORS[step] || '#AA56FD', border: `1px solid ${CHANNEL_COLORS[step] || '#4E1683'}30` }}
                        >
                          {step}
                        </span>
                        {j < jp.path.length - 1 && (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={tk.borderMed} strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        )}
                      </span>
                    ))}
                    <span className="flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={tk.borderMed} strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-bold" style={{ background: 'rgba(112,218,37,0.15)', color: '#70DA25', border: '1px solid rgba(112,218,37,0.3)' }}>
                        Close
                      </span>
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <div className="text-xs" style={{ color: tk.t4 }}>Win Rate</div>
                    <div className="text-lg font-bold" style={{ color: jp.winRate >= 45 ? '#70DA25' : jp.winRate >= 35 ? '#ED8905' : '#EF2146' }}>{jp.winRate}%</div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: tk.t4 }}>Avg Deal Size</div>
                    <div className="text-lg font-bold" style={{ color: tk.t1 }}>{fmtK(jp.avgArr)}</div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: tk.t4 }}>Accounts on Path</div>
                    <div className="text-lg font-bold" style={{ color: '#2ABAFF' }}>{jp.accounts}</div>
                  </div>
                  <div>
                    <div className="text-xs" style={{ color: tk.t4 }}>Avg Days to Close</div>
                    <div className="text-lg font-bold" style={{ color: jp.days < 80 ? '#70DA25' : jp.days < 120 ? '#ED8905' : '#EF2146' }}>{jp.days}d</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Insight */}
          <div className="rounded-xl p-4" style={{ background: 'rgba(42,186,255,0.06)', border: '1px solid rgba(42,186,255,0.18)' }}>
            <p className="text-sm font-semibold flex items-center gap-1.5" style={{ color: '#2ABAFF' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2ABAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              Path Intelligence Insight
            </p>
            <p className="text-xs mt-1.5" style={{ color: tk.t3, lineHeight: 1.6 }}>
              The highest win-rate path (51%) flows through <strong style={{ color: tk.t1 }}>Events → 6sense ABM → SDR Outreach</strong> and closes in just 74 days — 23 days faster than average. This pattern suggests that in-person event interactions followed by ABM retargeting dramatically accelerate deal velocity. Recommendation: allocate more SDR follow-up capacity within 72h of event interactions.
            </p>
          </div>
        </div>
      )}

      {/* ── ACCOUNT JOURNEYS TAB ─────────────────────────────────────────────── */}
      {activeTab === 'accounts' && (
        <div className="flex flex-col gap-4">
          <p className="text-sm font-bold" style={{ color: tk.t1 }}>Full Account Journey Timelines</p>
          <p className="text-xs" style={{ color: tk.t4 }}>
            Complete touchpoint sequence for select Fortune 500 accounts — click to expand
          </p>

          {accountJourneys.map((aj) => {
            const isOpen = selectedAccount === aj.account;
            return (
              <div key={aj.account} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.borderMed}` }}>
                {/* Header */}
                <button
                  className="w-full flex items-center gap-4 px-5 py-4 text-left"
                  style={{ background: isOpen ? 'rgba(78,22,131,0.2)' : tk.card }}
                  onClick={() => setSelectedAccount(isOpen ? null : aj.account)}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold"
                    style={{ background: tk.cardDark, border: `1px solid ${tk.borderMed}`, color: tk.t3 }}
                  >
                    {aj.account.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold" style={{ color: tk.t1 }}>{aj.account}</div>
                    <div className="text-xs" style={{ color: tk.t3 }}>{aj.industry} · {aj.touchpoints.length} touchpoints · {aj.days} days</div>
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      background: aj.stage === 'Closed Won' ? 'rgba(112,218,37,0.12)' : 'rgba(42,186,255,0.1)',
                      color: aj.stage === 'Closed Won' ? '#70DA25' : '#2ABAFF',
                    }}
                  >
                    {aj.stage}
                  </span>
                  <span className="font-bold text-sm" style={{ color: '#70DA25' }}>{fmtK(aj.arr)}</span>
                  <svg
                    width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={tk.t3} strokeWidth="2"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {/* Timeline */}
                {isOpen && (
                  <div className="px-5 pb-6 pt-2" style={{ borderTop: `1px solid ${tk.dividerMed}` }}>
                    {/* Mini header row: buyer stages */}
                    <div className="flex items-center gap-4 mb-4 text-xs">
                      {Object.entries(STAGE_COLORS).map(([s, c]) => (
                        <span key={s} className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c }} />{s}
                        </span>
                      ))}
                    </div>

                    {/* Timeline line */}
                    <div className="relative flex flex-col gap-0">
                      {aj.touchpoints.map((tp, i) => {
                        const stageColor = STAGE_COLORS[tp.buyerStage] || tk.t3;
                        const chColor = CHANNEL_COLORS_SHORT[tp.channel] || '#4E1683';
                        const isLast = i === aj.touchpoints.length - 1;
                        return (
                          <div key={i} className="flex items-start gap-3" style={{ position: 'relative' }}>
                            {/* Vertical track */}
                            {!isLast && (
                              <div
                                style={{
                                  position: 'absolute',
                                  left: 15,
                                  top: 28,
                                  width: 2,
                                  height: 'calc(100% - 4px)',
                                  background: `linear-gradient(180deg, ${tk.borderMed} 0%, transparent 100%)`,
                                }}
                              />
                            )}
                            {/* Node */}
                            <div
                              className="flex items-center justify-center rounded-full flex-shrink-0 z-10"
                              style={{
                                width: 30,
                                height: 30,
                                background: `${stageColor}20`,
                                border: `2px solid ${stageColor}`,
                                marginTop: 4,
                              }}
                            >
                              <div className="w-2 h-2 rounded-full" style={{ background: stageColor }} />
                            </div>

                            {/* Content */}
                            <div className="flex-1 pb-4">
                              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                <span className="text-xs font-bold" style={{ color: tk.t3 }}>{tp.date}</span>
                                <span
                                  className="text-xs px-2 py-0.5 rounded font-semibold"
                                  style={{ background: `${chColor}15`, color: chColor, border: `1px solid ${chColor}25` }}
                                >
                                  {tp.channel}
                                </span>
                                <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: `${stageColor}12`, color: stageColor }}>
                                  {tp.buyerStage}
                                </span>
                              </div>
                              <p className="text-xs" style={{ color: tk.t3, lineHeight: 1.5 }}>{tp.action}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── BUYER STAGES TAB ─────────────────────────────────────────────────── */}
      {activeTab === 'stages' && (
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-bold" style={{ color: tk.t1 }}>Channel Influence by Buyer Stage</p>
            <p className="text-xs mt-0.5" style={{ color: tk.t4 }}>
              Which channels influence accounts at each stage of the buying journey
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {stageAttribution.map((stage) => (
              <div
                key={stage.stage}
                className="rounded-xl p-5"
                style={{ background: tk.card, border: `1px solid ${stage.color}30` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ background: stage.color }} />
                    <div>
                      <div className="text-sm font-bold" style={{ color: tk.t1 }}>{stage.stage}</div>
                      <div className="text-xs" style={{ color: tk.t4 }}>
                        {stage.totalAccounts.toLocaleString()} accounts · {stage.avgTouchpoints} avg touchpoints
                      </div>
                    </div>
                  </div>
                  <div
                    className="text-xs px-2 py-1 rounded-lg font-semibold"
                    style={{ background: `${stage.color}15`, color: stage.color }}
                  >
                    {stage.channels[0].channel} dominates
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  {stage.channels.map((ch) => (
                    <div key={ch.channel} className="flex items-center gap-3">
                      <div className="text-xs w-32 flex-shrink-0" style={{ color: tk.t3 }}>{ch.channel}</div>
                      <div className="flex-1 rounded-full overflow-hidden" style={{ background: tk.cardDark, height: 6 }}>
                        <div
                          style={{
                            width: `${ch.pct}%`,
                            height: '100%',
                            background: CHANNEL_COLORS[ch.channel] || stage.color,
                            borderRadius: 9999,
                            transition: 'width 0.6s ease',
                          }}
                        />
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0 w-24 justify-end">
                        <span className="text-xs font-bold" style={{ color: CHANNEL_COLORS[ch.channel] || stage.color }}>{ch.pct}%</span>
                        <span className="text-xs" style={{ color: tk.t4 }}>{ch.accounts.toLocaleString()} accts</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── COMPARE TAB ──────────────────────────────────────────────────────── */}
      {activeTab === 'compare' && (
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-bold" style={{ color: tk.t1 }}>Multi-Model Revenue Comparison</p>
            <p className="text-xs mt-0.5" style={{ color: tk.t4 }}>
              Channel revenue attribution (in $M) across 4 key models side-by-side — revealing model variance
            </p>
          </div>

          <div className="rounded-xl p-6" style={{ background: tk.card, border: `1px solid ${tk.borderMed}` }}>
            <ResponsiveContainer width="100%" height={380}>
              <BarChart data={compareData} margin={{ left: 16, right: 16, top: 8, bottom: 50 }}>
                <CartesianGrid vertical={false} stroke={tk.dividerMed} />
                <XAxis
                  dataKey="channel"
                  tick={{ fill: tk.t3, fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-30}
                  textAnchor="end"
                />
                <YAxis
                  tickFormatter={(v) => `$${v}M`}
                  tick={{ fill: tk.t4, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{ background: tk.tooltipBg, border: `1px solid ${tk.tooltipBdr}`, borderRadius: 12, fontSize: 11 }}
                  labelStyle={{ color: tk.t1 }}
                  formatter={(val) => [`$${val}M`, undefined]}
                />
                <Legend
                  wrapperStyle={{ paddingTop: 12, fontSize: 11, color: tk.t3 }}
                  formatter={(val) => MODELS.find((m) => m.id === val)?.label || val}
                />
                <Bar dataKey="first_touch" fill="#5A5A7A"  fillOpacity={0.85} radius={[3,3,0,0]} maxBarSize={16} />
                <Bar dataKey="linear"      fill="#2ABAFF"  fillOpacity={0.85} radius={[3,3,0,0]} maxBarSize={16} />
                <Bar dataKey="u_shaped"    fill="#ED8905"  fillOpacity={0.85} radius={[3,3,0,0]} maxBarSize={16} />
                <Bar dataKey="data_driven" fill="#AA56FD"  fillOpacity={0.9}  radius={[3,3,0,0]} maxBarSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Insight table */}
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.borderMed}` }}>
            <div className="px-5 py-3 flex items-center gap-3 flex-wrap" style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.borderMed}` }}>
              <span className="text-sm font-bold" style={{ color: tk.t1 }}>Model Variance Analysis</span>
              <span className="text-xs" style={{ color: tk.t4 }}>Channels that swing most across models signal measurement risk</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.dividerMed}` }}>
                  {['Channel', 'First Touch', 'Linear', 'U-Shaped', 'Data Driven', 'Variance', 'Insight'].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.05em' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ALL_CHANNELS.map((ch, i) => {
                  const ft = getRevByChannel('first_touch', ch);
                  const li = getRevByChannel('linear', ch);
                  const us = getRevByChannel('u_shaped', ch);
                  const dd = getRevByChannel('data_driven', ch);
                  const all = [ft, li, us, dd].filter((v) => v > 0);
                  const variance = all.length > 1 ? Math.max(...all) / Math.min(...all) : 1;
                  const insight =
                    variance > 3 ? 'High variance — model-sensitive channel' :
                    variance > 1.8 ? 'Moderate variance — position matters' :
                    'Low variance — consistent influence';
                  const insightColor = variance > 3 ? '#EF2146' : variance > 1.8 ? '#ED8905' : '#70DA25';
                  return (
                    <tr key={ch} style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.dividerMed}` }}>
                      <td className="px-4 py-2.5 font-semibold text-xs" style={{ color: tk.t1 }}>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full" style={{ background: CHANNEL_COLORS[ch] || '#4E1683' }} />
                          {ch}
                        </div>
                      </td>
                      {[ft, li, us, dd].map((v, j) => (
                        <td key={j} className="px-4 py-2.5 text-xs font-semibold" style={{ color: v === Math.max(ft, li, us, dd) ? '#70DA25' : tk.t3 }}>
                          {v > 0 ? fmtK(v) : '—'}
                        </td>
                      ))}
                      <td className="px-4 py-2.5 text-xs font-bold" style={{ color: insightColor }}>
                        {variance.toFixed(1)}×
                      </td>
                      <td className="px-4 py-2.5 text-xs" style={{ color: insightColor }}>
                        {insight}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
