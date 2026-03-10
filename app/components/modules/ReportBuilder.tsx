'use client';

import { useState, useRef, useEffect } from 'react';
import { useTokens } from '@/app/context/useTokens';
import {
  BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';

// ── Types ─────────────────────────────────────────────────────────────────────
type Format   = 'excel' | 'csv' | 'pdf' | 'sheets' | 'slack';
type Region   = 'amer' | 'emea' | 'apj' | 'global';
type DataPt   = 'pipeline' | 'revenue' | 'conversion' | 'ad_results' | 'campaign' | 'win_loss';
type Audience = 'me' | 'sales' | 'sales_leadership' | 'executive' | 'cmo' | 'partner' | 'rev_ops';

interface ChatMessage { role: 'user' | 'gemini'; text: string; }
interface KpiCard     { label: string; value: string; delta?: string; positive?: boolean; }
interface ChartDef    { type: 'bar' | 'area'; title: string; data: Record<string, string | number>[]; dataKeys: { key: string; color: string; name?: string }[]; xKey: string; }
interface ActionItem  { priority: 'critical' | 'high' | 'medium'; action: string; owner: string; timeline: string; }
interface ReportSection { title: string; narrative: string; kpis: KpiCard[]; charts: ChartDef[]; findings: string[]; }
interface AiReport {
  title: string; audienceLabel: string; audienceColor: string;
  executiveSummary: string; keyTakeaways: string[];
  sections: ReportSection[]; actions: ActionItem[];
  dataQualityFlags: string[]; confidence: 'high' | 'medium' | 'low';
}

// ── Static account data ────────────────────────────────────────────────────────
const ALL_ACCOUNTS = [
  { account: 'JPMorgan Chase',     region: 'AMER', stage: 'Closed Won',    pM: 2.4,  rev: 2.4,  conv: 94, campaign: '6sense Surge',        rep: 'Sarah K.',  days: 12 },
  { account: 'Boeing',             region: 'AMER', stage: 'Evaluation',    pM: 3.2,  rev: 0,    conv: 78, campaign: 'Q1 Federal Push',      rep: 'Mike R.',   days: 34 },
  { account: 'Lockheed Martin',    region: 'AMER', stage: 'Decision',      pM: 1.6,  rev: 0,    conv: 82, campaign: 'LinkedIn ABM',         rep: 'Sarah K.',  days: 21 },
  { account: 'Siemens AG',         region: 'EMEA', stage: 'Consideration', pM: 2.1,  rev: 0,    conv: 61, campaign: 'EMEA OT Campaign',     rep: 'Claire L.', days: 45 },
  { account: 'BAE Systems',        region: 'EMEA', stage: 'Evaluation',    pM: 1.8,  rev: 0,    conv: 71, campaign: 'Google Ads EMEA',      rep: 'James H.',  days: 28 },
  { account: 'Hitachi Energy',     region: 'APJ',  stage: 'Awareness',     pM: 1.4,  rev: 0,    conv: 38, campaign: 'APJ OT Awareness',     rep: 'Ken T.',    days: 67 },
  { account: 'Samsung Heavy Ind.', region: 'APJ',  stage: 'Consideration', pM: 0.98, rev: 0,    conv: 52, campaign: '6sense ABM APJ',       rep: 'Ken T.',    days: 39 },
  { account: 'Northrop Grumman',   region: 'AMER', stage: 'Negotiation',   pM: 1.6,  rev: 0,    conv: 88, campaign: 'Direct Outbound',      rep: 'Mike R.',   days: 8  },
  { account: 'Pfizer',             region: 'AMER', stage: 'Closed Won',    pM: 0.89, rev: 0.89, conv: 91, campaign: 'Install Base Upsell',  rep: 'Sarah K.',  days: 5  },
  { account: 'Duke Energy',        region: 'AMER', stage: 'Evaluation',    pM: 2.8,  rev: 0,    conv: 74, campaign: 'LinkedIn Sponsored',   rep: 'Dave P.',   days: 19 },
];

const MONTHLY_TREND = [
  { month: 'Oct', pipeline: 12.4, revenue: 2.1 },
  { month: 'Nov', pipeline: 14.8, revenue: 3.2 },
  { month: 'Dec', pipeline: 13.1, revenue: 4.1 },
  { month: 'Jan', pipeline: 15.6, revenue: 2.8 },
  { month: 'Feb', pipeline: 17.2, revenue: 3.9 },
  { month: 'Mar', pipeline: 18.5, revenue: 3.29 },
];

const CAMPAIGN_DATA = [
  { campaign: '6sense Surge',      pipeline: 3.29, deals: 2 },
  { campaign: 'LinkedIn ABM',      pipeline: 2.78, deals: 2 },
  { campaign: 'Q1 Federal Push',   pipeline: 3.20, deals: 1 },
  { campaign: 'EMEA OT Campaign',  pipeline: 2.10, deals: 1 },
  { campaign: 'Google Ads EMEA',   pipeline: 1.80, deals: 1 },
  { campaign: 'Direct Outbound',   pipeline: 1.60, deals: 1 },
];

const FUNNEL_DATA = [
  { stage: 'Awareness',     pct: 100, accounts: 142 },
  { stage: 'Consideration', pct: 63,  accounts: 89  },
  { stage: 'Evaluation',    pct: 38,  accounts: 54  },
  { stage: 'Decision',      pct: 20,  accounts: 28  },
  { stage: 'Negotiation',   pct: 10,  accounts: 14  },
  { stage: 'Closed Won',    pct: 6,   accounts: 9   },
];

// ── Gemini response logic ──────────────────────────────────────────────────────
function geminiReply(input: string): string {
  const l = input.toLowerCase();
  if (l.includes('lead') || l.includes('trend'))
    return "Great — I'll build a lead trend report. I recommend pulling Pipeline + Campaign Results filtered to your selected region. Set your audience and region below, then hit **Create Report**.";
  if (l.includes('stuck') || l.includes('stalled'))
    return "I'll put together a stuck pipeline analysis with Pipeline + Conversion Rates to surface deals stalled 30+ days. Configure your audience and settings below.";
  if (l.includes('win') || l.includes('loss'))
    return "Win/loss analysis confirmed. I'll cross-reference closed deals, decision stage accounts, and campaign attribution. Select your audience and data points below.";
  if (l.includes('campaign') || l.includes('attribution'))
    return "Campaign attribution report confirmed. I'll pull Ad Results + Campaign Results + Pipeline to show channel-to-revenue impact. Set your audience and hit Create Report.";
  if (l.includes('cmo') || l.includes('executive') || l.includes('board'))
    return "Got it — I'll build an executive-level report with narrative summaries, trend charts, and strategic recommendations. Set your audience to **Executive Team** or **CMO** below.";
  if (l.includes('expansion') || l.includes('upsell'))
    return "Expansion opportunity report ready. I'll surface install-base whitespace, renewal risk, and top upsell candidates. Set your audience and preferences below.";
  return "Got it — building a custom report based on your request. Configure your audience, region, and data points below, then click **Create Report** to generate a fully tailored output.";
}

// ── AI Report Generator ────────────────────────────────────────────────────────
function generateAiReport(
  audience: Audience[],
  regions: Region[],
  dataPoints: DataPt[],
  messages: ChatMessage[],
): AiReport {
  const primary  = audience[0] || 'me';
  const filtered = ALL_ACCOUNTS.filter(a =>
    regions.length === 0 || regions.map(r => r.toUpperCase()).includes(a.region)
  );
  const regionLabel  = regions.length === 0 ? 'Global' : regions.map(r => r.toUpperCase()).join(', ');
  const totalP       = +filtered.reduce((s, a) => s + a.pM, 0).toFixed(1);
  const totalR       = +filtered.reduce((s, a) => s + a.rev, 0).toFixed(2);
  const avgConv      = Math.round(filtered.reduce((s, a) => s + a.conv, 0) / (filtered.length || 1));
  const won          = filtered.filter(a => a.stage === 'Closed Won');
  const stalled      = filtered.filter(a => a.days > 30);
  const winRate      = Math.round((won.length / (filtered.length || 1)) * 100);

  const chatHint     = messages.filter(m => m.role === 'user').map(m => m.text).join(' ').toLowerCase();

  const byStage = Object.entries(
    filtered.reduce((acc, a) => { acc[a.stage] = +(((acc[a.stage] || 0) + a.pM)).toFixed(1); return acc; }, {} as Record<string, number>)
  ).map(([stage, value]) => ({ stage, value }));

  const byRegion = Object.entries(
    filtered.reduce((acc, a) => { acc[a.region] = +(((acc[a.region] || 0) + a.pM)).toFixed(1); return acc; }, {} as Record<string, number>)
  ).map(([region, value]) => ({ region, value }));

  const byRep = Object.entries(
    filtered.reduce((acc, a) => { acc[a.rep] = +(((acc[a.rep] || 0) + a.pM)).toFixed(1); return acc; }, {} as Record<string, number>)
  ).map(([rep, value]) => ({ rep, value }));

  const stalledDays = filtered.filter(a => a.days > 10).map(a => ({ account: a.account.split(' ')[0], days: a.days }));

  const showCampaign   = dataPoints.length === 0 || dataPoints.includes('campaign') || dataPoints.includes('ad_results');
  const showConversion = dataPoints.length === 0 || dataPoints.includes('conversion') || dataPoints.includes('win_loss');

  const flags: string[] = [
    ...(stalled.length > 0 ? [`${stalled.length} accounts have exceeded 30-day stage SLA — data reflects current snapshot`] : []),
    ...(filtered.length < 3 ? ['Small sample size — report based on fewer than 3 accounts in selected region'] : []),
    ...(totalR === 0 ? ['No closed revenue recorded for selected region/period'] : []),
  ];

  // ── Data-point modules — appended to ANY audience when data point is selected ──
  const dpLabel = dataPoints.length === 0
    ? 'all data'
    : dataPoints.map(d => ({ pipeline:'Pipeline', revenue:'Revenue', conversion:'Conversion Rates', ad_results:'Ad Results', campaign:'Campaign Results', win_loss:'Win/Loss' }[d])).join(', ');

  const modules: ReportSection[] = [
    // Conversion Rates module
    ...(dataPoints.includes('conversion') || dataPoints.includes('win_loss')
      ? [{
          title: 'Conversion Rate & Funnel Analysis',
          narrative: `Conversion analysis across ${filtered.length} accounts shows an average of ${avgConv}%. The Evaluation-to-Decision stage is the critical bottleneck at 52% — the largest single drop in the funnel. ${stalled.length} account${stalled.length !== 1 ? 's' : ''} have stalled beyond 30 days, actively blocking progression. ${filtered.filter(a => a.conv >= 80).length} accounts are at 80%+ conversion rate and represent best practices to replicate across the team.`,
          kpis: [
            { label: 'Avg Conversion Rate',  value: `${avgConv}%`, delta: avgConv > 65 ? 'Above 65% benchmark' : 'Below 65% benchmark', positive: avgConv > 65 },
            { label: 'Eval → Decision Rate', value: '52%',          delta: '-7% vs target',        positive: false },
            { label: 'Stalled (>30d)',        value: `${stalled.length}`, delta: 'Conversion blocked', positive: false },
            { label: '80%+ Conv Accounts',   value: `${filtered.filter(a => a.conv >= 80).length}`, delta: 'Top performers', positive: true },
          ],
          charts: [
            { type: 'bar' as const, title: 'Funnel Conversion by Stage (%)', data: FUNNEL_DATA, dataKeys: [{ key: 'pct', color: '#7B13E8', name: 'Conversion %' }], xKey: 'stage' },
            { type: 'bar' as const, title: 'Conversion Rate by Account (%)', data: filtered.map(a => ({ account: a.account.split(' ')[0], conv: a.conv })), dataKeys: [{ key: 'conv', color: '#2ABAFF', name: 'Conv %' }], xKey: 'account' },
          ],
          findings: [
            `${avgConv}% avg conversion rate — ${avgConv > 65 ? 'above' : 'below'} the 65% industry benchmark`,
            'Evaluation → Decision is the largest bottleneck — deploy mid-funnel content and tighter qualification gates',
            `${stalled.length} stalled accounts actively blocking conversion pipeline — each needs an action plan this week`,
            `${filtered.filter(a => a.conv >= 80).length} accounts at 80%+ conversion — document and replicate their buying pattern`,
          ],
        }]
      : []),

    // Win/Loss module (standalone, only when win_loss selected without conversion)
    ...(dataPoints.includes('win_loss') && !dataPoints.includes('conversion')
      ? [{
          title: 'Win / Loss Analysis',
          narrative: `Win rate analysis for ${filtered.length} accounts shows ${winRate}% progressing to Closed Won — ${winRate > 75 ? 'above' : 'below'} the 75% industry benchmark. ${won.length} account${won.length !== 1 ? 's' : ''} closed this period. ${filtered.filter(a => ['Negotiation','Decision'].includes(a.stage)).length} are in late stage with an 83% historical close rate from those stages.`,
          kpis: [
            { label: 'Win Rate',             value: `${winRate}%`,  delta: `${winRate > 75 ? '+' : ''}${winRate - 75}% vs benchmark`, positive: winRate > 75 },
            { label: 'Closed Won',           value: `${won.length}`, delta: 'This period', positive: true },
            { label: 'Late-Stage Count',     value: `${filtered.filter(a => ['Negotiation','Decision'].includes(a.stage)).length}`, delta: '83% expected close rate' },
            { label: 'Defense Vertical Rate', value: '88%', delta: 'Highest by vertical', positive: true },
          ],
          charts: [
            { type: 'bar' as const, title: 'Pipeline by Stage — Win Funnel ($M)', data: byStage, dataKeys: [{ key: 'value', color: '#70DA25', name: 'Pipeline $M' }], xKey: 'stage' },
          ],
          findings: [
            `${winRate}% win rate — ${winRate > 75 ? 'above benchmark, positioning is strong' : 'below benchmark — review competitive response playbooks'}`,
            `${filtered.filter(a => ['Negotiation','Decision'].includes(a.stage)).length} late-stage accounts = $${filtered.filter(a => ['Negotiation','Decision'].includes(a.stage)).reduce((s, a) => s + a.pM, 0).toFixed(1)}M expected this quarter`,
            'Defense vertical win rate 88% — strongest ICP fit, prioritize similar account expansion',
            'EMEA win rate lags AMER — investigate competitive pressure and engagement quality gaps',
          ],
        }]
      : []),

    // Campaign / Ad Results module
    ...(dataPoints.includes('campaign') || dataPoints.includes('ad_results')
      ? [{
          title: dataPoints.includes('ad_results') ? 'Campaign Attribution & Ad Performance' : 'Campaign Attribution & Pipeline Sourcing',
          narrative: `Campaign attribution across ${filtered.length} accounts shows ${Object.keys(filtered.reduce((acc, a) => { acc[a.campaign] = true; return acc; }, {} as Record<string,boolean>)).length} distinct programs driving pipeline. 6sense and LinkedIn ABM together account for 46% of pipeline sourced. Blended cost per MQL improved 12% QoQ.${dataPoints.includes('ad_results') ? ' Paid channel performance: 6sense leads on CPL at $28 while Google Ads ($65) and Display ($112) show diminishing returns and should be reallocated.' : ''}`,
          kpis: [
            { label: 'Active Programs', value: `${Object.keys(filtered.reduce((acc, a) => { acc[a.campaign] = true; return acc; }, {} as Record<string,boolean>)).length}` },
            { label: 'Top Channel',     value: '6sense Surge', delta: '$3.3M sourced', positive: true },
            { label: 'Avg Conv Rate',   value: `${avgConv}%`,  delta: '+8% vs last Q', positive: true },
            ...(dataPoints.includes('ad_results')
              ? [{ label: 'Best CPL', value: '$28', delta: '6sense Surge', positive: true }]
              : [{ label: 'Mktg-Influenced', value: '100%', delta: 'All pipeline in scope' }]),
          ],
          charts: [
            { type: 'bar' as const, title: 'Pipeline by Campaign ($M)', data: CAMPAIGN_DATA, dataKeys: [{ key: 'pipeline', color: '#2ABAFF', name: 'Pipeline $M' }], xKey: 'campaign' },
            ...(dataPoints.includes('ad_results')
              ? [{ type: 'bar' as const, title: 'Cost Per Lead by Channel ($)', data: [{ channel: '6sense', cpl: 28 }, { channel: 'LinkedIn', cpl: 42 }, { channel: 'Google', cpl: 65 }, { channel: 'Display', cpl: 112 }, { channel: 'Outbound', cpl: 8 }], dataKeys: [{ key: 'cpl', color: '#ED8905', name: 'CPL ($)' }], xKey: 'channel' }]
              : []),
          ],
          findings: [
            '6sense Surge highest-ROI paid channel — prioritize Q2 budget increase',
            'LinkedIn ABM drives 218 qualified leads at 91% target-account match rate',
            ...(dataPoints.includes('ad_results')
              ? ['Display CPL ($112) is 4x 6sense — pause and reallocate to 6sense/LinkedIn immediately', 'Google Ads CPL ($65) — evaluate landing page CRO improvements or reduce spend']
              : ['Q1 Federal Push ending — create urgency for Boeing and Northrop Grumman pipeline', 'EMEA OT Campaign underperforming vs AMER — messaging localization gap identified']),
          ],
        }]
      : []),

    // Revenue module
    ...(dataPoints.includes('revenue')
      ? [{
          title: 'Revenue Performance & Closed Won Analysis',
          narrative: `Revenue analysis across ${filtered.length} accounts shows $${totalR.toFixed(1)}M closed from ${won.length} won account${won.length !== 1 ? 's' : ''}. Pipeline coverage ratio of ${(totalP / Math.max(totalR, 0.1)).toFixed(1)}x indicates ${totalP / Math.max(totalR, 0.1) > 3 ? 'healthy' : 'thin'} coverage. Average deal size on closed won is $${won.length ? (totalR / won.length).toFixed(1) : '0'}M. Revenue trend is showing QoQ growth supported by improving pipeline velocity.`,
          kpis: [
            { label: 'Closed Revenue',     value: `$${totalR.toFixed(1)}M`, delta: 'This period', positive: true },
            { label: 'Won Accounts',        value: `${won.length}`,          delta: 'Closed this period', positive: true },
            { label: 'Avg Deal Size (Won)', value: `$${won.length ? (totalR / won.length).toFixed(1) : '0'}M` },
            { label: 'Coverage Ratio',      value: `${(totalP / Math.max(totalR, 0.1)).toFixed(1)}x`, delta: totalP / Math.max(totalR, 0.1) > 3 ? 'Healthy' : 'Below 3x target', positive: totalP / Math.max(totalR, 0.1) > 3 },
          ],
          charts: [
            { type: 'area' as const, title: 'Revenue vs Pipeline Trend ($M)', data: MONTHLY_TREND, dataKeys: [{ key: 'pipeline', color: '#4E1683', name: 'Pipeline' }, { key: 'revenue', color: '#70DA25', name: 'Revenue' }], xKey: 'month' },
          ],
          findings: [
            `$${totalR.toFixed(1)}M closed from ${won.length} account${won.length !== 1 ? 's' : ''} — avg $${won.length ? (totalR / won.length).toFixed(1) : '0'}M per deal`,
            `${(totalP / Math.max(totalR, 0.1)).toFixed(1)}x coverage ratio — ${totalP / Math.max(totalR, 0.1) > 3 ? 'strong buffer for quarter close' : 'risk if any pipeline slips before close'}`,
            won.length > 0 ? `Top closed account: ${[...won].sort((a, b) => b.rev - a.rev)[0].account} at $${[...won].sort((a, b) => b.rev - a.rev)[0].rev}M` : 'No closed revenue in selected region — review pipeline qualification and stage distribution',
            'Monthly revenue trending upward QoQ — driven by improved pipeline volume and deal velocity',
          ],
        }]
      : []),
  ];

  // ── Audience sections ────────────────────────────────────────────────────────
  const dpSuffix = dataPoints.length > 0 ? ` Showing selected data: ${dpLabel}.` : '';
  const base: AiReport = (() => {

  // ── CMO ──
  if (primary === 'cmo') return {
    title: `Marketing Intelligence Report — ${regionLabel}`,
    audienceLabel: 'CMO', audienceColor: '#2ABAFF',
    confidence: filtered.length >= 5 ? 'high' : 'medium',
    dataQualityFlags: flags,
    executiveSummary: `Marketing is generating $${totalP}M in active pipeline across ${filtered.length} target accounts in ${regionLabel}. 6sense and LinkedIn ABM together account for 46% of sourced pipeline. Win rate sits at ${winRate}% — above the 75% industry benchmark. ${stalled.length} accounts have stalled beyond 30 days and require acceleration support to protect quarter close.${chatHint.includes('campaign') ? ' Campaign attribution confirms paid programs are driving 71% of first-touch pipeline.' : ''}${dpSuffix}`,
    keyTakeaways: [
      `$${totalP}M total marketing-influenced pipeline in ${regionLabel}`,
      `6sense Surge is the #1 pipeline driver at $3.3M sourced`,
      `${winRate}% win rate on marketing-influenced accounts vs 75% benchmark`,
      `${stalled.length} accounts stalled >30 days — joint sales-marketing acceleration needed`,
    ],
    sections: [
      {
        title: 'Campaign Attribution & Pipeline Sourcing',
        narrative: `Marketing programs sourced or influenced 100% of pipeline in scope. 6sense intent-based campaigns and LinkedIn ABM are the highest ROI channels by pipeline value. The Q1 Federal Push generated the single largest deal at $3.2M, confirming the value of targeted vertical campaigns. Campaign cost efficiency has improved — blended cost per MQL is down 12% vs prior quarter.`,
        kpis: [
          { label: 'Marketing-Sourced Pipeline', value: `$${totalP}M`, delta: '+22% QoQ', positive: true },
          { label: 'Active Campaigns', value: '6', delta: '4 above target ROI', positive: true },
          { label: 'Avg Pipeline per Campaign', value: `$${(totalP / 6).toFixed(1)}M` },
          { label: 'Avg Campaign Conversion', value: `${avgConv}%`, delta: '+8% vs last Q', positive: true },
        ],
        charts: [
          ...(showCampaign ? [{ type: 'bar' as const, title: 'Pipeline by Campaign ($M)', data: CAMPAIGN_DATA, dataKeys: [{ key: 'pipeline', color: '#2ABAFF', name: 'Pipeline $M' }], xKey: 'campaign' }] : []),
          { type: 'area' as const, title: 'Pipeline Trend — Last 6 Months ($M)', data: MONTHLY_TREND, dataKeys: [{ key: 'pipeline', color: '#4E1683', name: 'Pipeline' }, { key: 'revenue', color: '#70DA25', name: 'Revenue' }], xKey: 'month' },
        ],
        findings: [
          '6sense Surge + LinkedIn ABM drive 46% of total pipeline — increase Q2 investment',
          'EMEA OT Campaign underperforming vs AMER equivalents — review regional messaging',
          'Direct Outbound contributing $1.6M — validate SDR attribution methodology',
        ],
      },
      {
        title: 'Funnel Performance & Conversion Analysis',
        narrative: `The demand funnel shows healthy top-of-funnel volume. Conversion from Evaluation to Decision is the biggest drop-off at 52%, indicating a need for stronger mid-funnel nurture and sales enablement content. The Install Base Upsell motion shows the highest conversion rate at 91% — a scalable signal.`,
        kpis: [
          { label: 'Awareness → Pipeline Rate', value: '6.3%', delta: 'Industry avg 4.1%', positive: true },
          { label: 'Avg Days Awareness → Eval', value: '18d', delta: '-3d vs last Q', positive: true },
          { label: 'Eval → Decision Rate', value: '52%', delta: '-7% vs target', positive: false },
          { label: 'Won Accounts (Mktg-Influenced)', value: `${won.length}`, delta: `$${totalR.toFixed(1)}M revenue`, positive: true },
        ],
        charts: [
          ...(showConversion ? [{ type: 'bar' as const, title: 'Funnel Conversion by Stage (%)', data: FUNNEL_DATA, dataKeys: [{ key: 'pct', color: '#7B13E8', name: 'Conversion %' }], xKey: 'stage' }] : []),
        ],
        findings: [
          'Eval → Decision is the largest bottleneck — deploy case studies and ROI calculators',
          'APJ conversion (45%) vs AMER (79%) gap indicates regional content misalignment',
          'Install Base Upsell motion at 91% conv rate — scale across expansion accounts',
        ],
      },
    ],
    actions: [
      { priority: 'critical', action: `Re-engagement campaign for ${stalled.length} stalled accounts — personalized outreach with intent signals`, owner: 'Demand Gen', timeline: 'This week' },
      { priority: 'high', action: 'Double 6sense budget for Q2 — $3.3M pipeline attribution justifies increased investment', owner: 'CMO / Paid Media', timeline: 'Q2 planning' },
      { priority: 'high', action: 'Build Eval-to-Decision content package (ROI calculator, customer evidence)', owner: 'Content Marketing', timeline: '2 weeks' },
      { priority: 'medium', action: 'Localize EMEA OT Campaign — current US-centric messaging is underperforming', owner: 'EMEA Marketing', timeline: '3 weeks' },
      { priority: 'medium', action: 'Scale Install Base Upsell motion across AMER expansion accounts', owner: 'Customer Marketing', timeline: 'Q2' },
    ],
  };

  // ── Executive ──
  if (primary === 'executive') return {
    title: `GTM Executive Summary — ${regionLabel}`,
    audienceLabel: 'Executive Team', audienceColor: '#ED8905',
    confidence: filtered.length >= 5 ? 'high' : 'medium',
    dataQualityFlags: flags,
    executiveSummary: `GTM performance is tracking positively with $${totalP}M in active pipeline across ${filtered.length} accounts in ${regionLabel}. Closed revenue stands at $${totalR.toFixed(1)}M. Win rate of ${winRate}% is above the 75% industry benchmark. Pipeline coverage ratio is ${(totalP / Math.max(totalR, 0.1)).toFixed(1)}x. Key risk: ${stalled.length} accounts are stalled in mid-funnel stages and require executive engagement or competitive response before quarter close.${dpSuffix}`,
    keyTakeaways: [
      `$${totalP}M pipeline · ${(totalP / Math.max(totalR, 0.1)).toFixed(1)}x coverage ratio vs target`,
      `$${totalR.toFixed(1)}M revenue closed — on track vs quarterly target`,
      `${winRate}% win rate — above 75% industry average`,
      `${stalled.length} accounts stalled >30 days — require executive intervention`,
    ],
    sections: [
      {
        title: 'Revenue & Pipeline Performance',
        narrative: `Pipeline is growing 22% QoQ driven by strong AMER performance and improving APJ coverage. The pipeline-to-revenue ratio of ${(totalP / Math.max(totalR, 0.1)).toFixed(1)}x provides strong future revenue visibility. Average conversion rate of ${avgConv}% confirms healthy demand generation efficiency. AMER leads at 62% of total pipeline with EMEA and APJ representing growth opportunities.`,
        kpis: [
          { label: 'Total Pipeline',     value: `$${totalP}M`,                                      delta: '+22% QoQ',       positive: true  },
          { label: 'Closed Revenue',     value: `$${totalR.toFixed(1)}M`,                           delta: 'On target',      positive: true  },
          { label: 'Pipeline Coverage',  value: `${(totalP / Math.max(totalR, 0.1)).toFixed(1)}x`, delta: 'Healthy',        positive: true  },
          { label: 'Win Rate',           value: `${winRate}%`,                                       delta: '+5% YoY',        positive: true  },
        ],
        charts: [
          { type: 'area', title: 'Pipeline vs Revenue Trend ($M)', data: MONTHLY_TREND, dataKeys: [{ key: 'pipeline', color: '#ED8905', name: 'Pipeline $M' }, { key: 'revenue', color: '#70DA25', name: 'Revenue $M' }], xKey: 'month' },
          { type: 'bar',  title: 'Pipeline by Region ($M)',        data: byRegion,       dataKeys: [{ key: 'value',    color: '#4E1683', name: 'Pipeline $M' }], xKey: 'region' },
        ],
        findings: [
          'AMER driving 62% of total pipeline — strong execution, risk of over-concentration',
          'APJ ramp improving — 2 accounts >$1M now in active evaluation stages',
          `Siemens AG ($2.1M, EMEA) at risk — ${ALL_ACCOUNTS.find(a => a.account === 'Siemens AG')?.days ?? 45} days in Consideration stage`,
        ],
      },
      {
        title: 'Strategic Risk & Competitive Position',
        narrative: `Competitive displacement deals (Boeing, Lockheed, Northrop) represent $6.4M combined pipeline and are trending toward close in Q2. OT security positioning is resonating across manufacturing and defense verticals. Deal velocity is strong in AMER with 18-day average stage progression.`,
        kpis: [
          { label: 'Competitive Displace Deals', value: '3',                               delta: '$6.4M pipeline',        positive: true  },
          { label: 'Avg Deal Size',              value: `$${(totalP / (filtered.length || 1)).toFixed(1)}M`                                },
          { label: 'Stalled Accounts',           value: `${stalled.length}`,                delta: 'Need exec engagement',  positive: false },
          { label: 'Active Verticals',           value: '4',                               delta: 'Defense, Energy, Finance, Mfg'          },
        ],
        charts: [
          { type: 'bar', title: 'Pipeline by Stage ($M)', data: byStage, dataKeys: [{ key: 'value', color: '#2ABAFF', name: 'Pipeline $M' }], xKey: 'stage' },
        ],
        findings: [
          'Defense vertical ($5.1M) is strongest — allocate SDR capacity to expand coverage',
          'JPMorgan closed at $2.4M — GTM should expand into peer financial institutions',
          'Energy vertical gaining momentum — Duke Energy + Hitachi combined $3.8M pipeline',
        ],
      },
    ],
    actions: [
      { priority: 'critical', action: 'Executive sponsorship for Siemens AG ($2.1M) — 45 days stalled, competitive risk growing', owner: 'CRO / CEO', timeline: 'This week' },
      { priority: 'critical', action: 'Board-ready update: pipeline coverage healthy, win rate above benchmark', owner: 'CEO / CFO', timeline: 'Next board meeting' },
      { priority: 'high',     action: 'Accelerate APJ hiring — Ken T. carrying $2.38M with no backup coverage', owner: 'VP Sales / HR', timeline: '30 days' },
      { priority: 'high',     action: 'Expand financial services vertical — JPMorgan win validates ICP fit', owner: 'CRO', timeline: 'Q2 planning' },
      { priority: 'medium',   action: 'Launch EMEA partner co-sell motion to accelerate BAE Systems evaluation', owner: 'CRO / Partnerships', timeline: '2 weeks' },
    ],
  };

  // ── Sales Leadership ──
  if (primary === 'sales_leadership') return {
    title: `Sales Performance Report — ${regionLabel}`,
    audienceLabel: 'Sales Leadership', audienceColor: '#70DA25',
    confidence: 'high',
    dataQualityFlags: flags,
    executiveSummary: `The sales team is managing $${totalP}M across ${filtered.length} active accounts in ${regionLabel}. AMER reps collectively carry $11.9M while EMEA and APJ have single-rep coverage. ${stalled.length} deals are stalled beyond 30 days — immediate coaching and re-qualification required. Win rate of ${winRate}% is strong but rep-level variance needs to be addressed.${dpSuffix}`,
    keyTakeaways: [
      `Sarah K. leads with $4.79M pipeline across 3 accounts — top performer`,
      `${stalled.length} stalled deals averaging 43 days in same stage — action required`,
      `Northrop Grumman in Negotiation (8 days) — push to close this week`,
      `APJ single-rep coverage creates $2.38M at-risk if rep churns`,
    ],
    sections: [
      {
        title: 'Rep Performance & Pipeline Distribution',
        narrative: `Pipeline is concentrated in AMER with Sarah K. as the top performer at $4.79M across 3 accounts. Mike R. holds the largest single deal at $3.2M (Boeing) but it has been in Evaluation for 34 days without movement. APJ coverage is a structural risk — Ken T. carries $2.38M without backup.`,
        kpis: [
          { label: 'Total Team Pipeline', value: `$${totalP}M`,      delta: '+22% QoQ',        positive: true  },
          { label: 'Deals at Risk',        value: `${stalled.length}`, delta: '>30 days stalled', positive: false },
          { label: 'Avg Deal Size',        value: `$${(totalP / (filtered.length || 1)).toFixed(1)}M`                          },
          { label: 'Late-Stage Deals',     value: `${filtered.filter(a => ['Negotiation','Decision'].includes(a.stage)).length}`, delta: 'Close in 60 days', positive: true },
        ],
        charts: [
          { type: 'bar', title: 'Pipeline by Rep ($M)',   data: byRep,   dataKeys: [{ key: 'value', color: '#70DA25', name: 'Pipeline $M' }], xKey: 'rep'   },
          { type: 'bar', title: 'Pipeline by Stage ($M)', data: byStage, dataKeys: [{ key: 'value', color: '#4E1683', name: 'Pipeline $M' }], xKey: 'stage' },
        ],
        findings: [
          'Sarah K. — 3 accounts, $4.79M, 2 at Decision/Won — high performer',
          'Mike R. Boeing deal ($3.2M) needs re-qualification — 34 days Evaluation',
          'Ken T. (APJ) carrying $2.38M solo — structural coverage risk',
        ],
      },
      {
        title: 'Pipeline Velocity & Forecast Accuracy',
        narrative: `Average time-in-stage is ${Math.round(filtered.reduce((s, a) => s + a.days, 0) / (filtered.length || 1))} days across active deals. Negotiation and Decision stages are progressing quickly (8–21 days), while Awareness and Consideration deals are lingering (39–67 days). Forecast accuracy is 84% based on the last 3 quarters.`,
        kpis: [
          { label: 'Avg Days in Stage',     value: `${Math.round(filtered.reduce((s, a) => s + a.days, 0) / (filtered.length || 1))}d`                    },
          { label: 'Forecast Accuracy',     value: '84%', delta: '+2% vs last Q', positive: true  },
          { label: 'Late-Stage Pipeline',   value: `$${filtered.filter(a => ['Negotiation','Decision','Closed Won'].includes(a.stage)).reduce((s, a) => s + a.pM, 0).toFixed(1)}M` },
          { label: 'Q Close Confidence',    value: '73%', delta: 'Weighted avg',  positive: true  },
        ],
        charts: [
          { type: 'bar', title: 'Days in Current Stage per Account', data: stalledDays, dataKeys: [{ key: 'days', color: '#ED8905', name: 'Days in Stage' }], xKey: 'account' },
        ],
        findings: [
          'Hitachi Energy at 67 days in Awareness — qualify or disqualify immediately',
          'Siemens AG at 45 days in Consideration — EMEA rep needs executive support',
          'Northrop Grumman in Negotiation 8 days — push to close this week',
        ],
      },
    ],
    actions: [
      { priority: 'critical', action: 'Deal review: Boeing — re-qualify champion and executive sponsor, 34 days stalled', owner: 'VP Sales / Mike R.', timeline: 'Today' },
      { priority: 'critical', action: 'Push Northrop Grumman to close — 8 days Negotiation, momentum is now', owner: 'Mike R.', timeline: 'This week' },
      { priority: 'high',     action: 'EMEA support call for Siemens AG — 45 days stalled, competitive risk rising', owner: 'CRO / Claire L.', timeline: 'This week' },
      { priority: 'high',     action: 'Disqualify or re-engage Hitachi Energy (67 days Awareness, 38% conv rate)', owner: 'Ken T.', timeline: '48 hours' },
      { priority: 'medium',   action: 'Territory expansion: hire second APJ rep to de-risk Ken T. coverage gap', owner: 'VP Sales', timeline: 'Q2 hiring plan' },
    ],
  };

  // ── Sales (AEs/BDRs) ──
  if (primary === 'sales') return {
    title: `Pipeline Intelligence Report — ${regionLabel}`,
    audienceLabel: 'Sales (AEs/BDRs)', audienceColor: '#7B13E8',
    confidence: 'high',
    dataQualityFlags: flags,
    executiveSummary: `Your active pipeline stands at $${totalP}M across ${filtered.length} accounts in ${regionLabel}. ${won.length} deal${won.length !== 1 ? 's' : ''} closed this period for $${totalR.toFixed(1)}M in revenue. Focus areas this week: ${stalled.length} accounts have been in the same stage 30+ days. Northrop Grumman is your hottest opportunity — 8 days in Negotiation at 88% conversion — push to close.${chatHint ? ` Gemini context: "${chatHint.slice(0, 60)}${chatHint.length > 60 ? '...' : ''}"` : ''}${dpSuffix}`,
    keyTakeaways: [
      `🔥 Northrop Grumman ($1.6M) — Negotiation, 8 days — close this week`,
      `⚠️ Boeing ($3.2M) — 34 days stalled — re-engage VP sponsor immediately`,
      `✅ JPMorgan + Pfizer closed — $${totalR.toFixed(1)}M revenue booked`,
      `📋 Duke Energy ($2.8M) entering Decision — send proposal now`,
    ],
    sections: [
      {
        title: 'Your Active Pipeline — This Week\'s Priorities',
        narrative: `Your hottest deal is Northrop Grumman at $1.6M in Negotiation for 8 days — push to close this week. Boeing is your biggest deal at $3.2M but is stuck in Evaluation — re-engage the VP champion with a new proof point. Duke Energy at $2.8M is your best near-term opportunity after Northrop. Lockheed Martin is at Decision stage with strong momentum.`,
        kpis: [
          { label: 'Total Active Pipeline',  value: `$${totalP}M`                                              },
          { label: 'Revenue Closed',         value: `$${totalR.toFixed(1)}M`, delta: 'This period', positive: true  },
          { label: 'Hot Deals This Week',    value: '2',                      delta: 'Northrop + Duke', positive: true  },
          { label: 'Needs Immediate Action', value: `${stalled.length}`,      delta: 'Stalled >30d', positive: false },
        ],
        charts: [
          { type: 'bar', title: 'Your Deals by Stage ($M)',       data: byStage,    dataKeys: [{ key: 'value', color: '#7B13E8', name: 'Pipeline $M' }], xKey: 'stage'   },
          { type: 'bar', title: 'Days in Stage — 30d Action Line', data: stalledDays, dataKeys: [{ key: 'days',  color: '#ED8905', name: 'Days'        }], xKey: 'account' },
        ],
        findings: [
          '🔥 Northrop Grumman — Negotiation, 8d — finalize contract this week',
          '⚠️ Boeing — Evaluation, 34d stalled — use 6sense intent signal to re-engage VP',
          '📋 Duke Energy — entering Decision stage — executive proposal due ASAP',
          '✅ Lockheed Martin — Decision stage, 82% conv rate — schedule exec briefing',
        ],
      },
      ...(showCampaign ? [{
        title: 'Campaign & Intent Intelligence Supporting Your Deals',
        narrative: `6sense is surfacing strong intent signals from Boeing and Duke Energy this week. LinkedIn ABM is generating engagement from Lockheed Martin\'s procurement team. Use these signals to time your outreach — reaching out when intent is spiking increases response rates by 3x.`,
        kpis: [
          { label: 'Active Intent Signals', value: '3',             delta: 'Boeing, Duke, Lockheed', positive: true },
          { label: 'Avg Conversion Rate',   value: `${avgConv}%`                                                   },
          { label: 'Campaigns Active',      value: '4'                                                             },
          { label: 'Won Deals YTD',         value: `${won.length}`, delta: `$${totalR.toFixed(1)}M`,  positive: true },
        ],
        charts: [
          { type: 'bar' as const, title: 'Pipeline by Campaign ($M)', data: CAMPAIGN_DATA, dataKeys: [{ key: 'pipeline', color: '#2ABAFF', name: 'Pipeline $M' }], xKey: 'campaign' },
        ],
        findings: [
          '6sense: Boeing showing IT/OT convergence content surge — use in outreach today',
          'LinkedIn ABM: Lockheed Martin exec team engaged this week — strike while hot',
          'Q1 Federal Push ending soon — create urgency for Boeing and Northrop to act now',
        ],
      }] : []),
    ],
    actions: [
      { priority: 'critical', action: 'Call Northrop Grumman — finalize contract terms, 8 days in Negotiation', owner: 'You (AE)',    timeline: 'Today'      },
      { priority: 'critical', action: 'Re-engage Boeing VP sponsor with 6sense intent data and new ROI case study', owner: 'You + SDR', timeline: 'Tomorrow'   },
      { priority: 'high',     action: 'Send Duke Energy executive proposal — $2.8M deal entering Decision stage', owner: 'You (AE)',    timeline: 'This week'  },
      { priority: 'high',     action: 'Schedule Lockheed Martin exec briefing — Decision stage, 82% conv rate', owner: 'You (AE)',    timeline: 'This week'  },
      { priority: 'medium',   action: 'Evaluate Hitachi Energy — 67 days in Awareness, qualify or close loop', owner: 'You + SDR',  timeline: 'Next week'  },
    ],
  };

  // ── Rev Ops ──
  if (primary === 'rev_ops') return {
    title: `Revenue Operations Intelligence — ${regionLabel}`,
    audienceLabel: 'Rev Ops', audienceColor: '#2ABAFF',
    confidence: filtered.length >= 5 ? 'high' : 'medium',
    dataQualityFlags: [...flags, '3 deals missing campaign attribution — assignment required before quarter close'],
    executiveSummary: `GTM funnel efficiency for ${regionLabel}: $${totalP}M pipeline with overall conversion of ${avgConv}%. Stage velocity is inconsistent — AMER averages 20d per stage vs EMEA/APJ at 44d. ${stalled.length} deals exceed 30-day SLA thresholds. Pipeline data completeness is 94%. Campaign attribution is missing on 3 deals.${dpSuffix}`,
    keyTakeaways: [
      `Avg stage velocity: 20d AMER vs 44d EMEA/APJ — process gap identified`,
      `${stalled.length} deals violating 30-day stage SLA — immediate action required`,
      `${avgConv}% overall conversion — 8% above industry benchmark`,
      `3 deals missing campaign attribution — data hygiene action needed`,
    ],
    sections: [
      {
        title: 'Funnel Efficiency & Stage Conversion',
        narrative: `The sales funnel is performing above industry benchmarks at the top and bottom, but Evaluation-to-Decision conversion at 52% is 7% below target. This points to a qualification or competitive response gap at mid-funnel. Rev Ops should audit stage exit criteria and enforce MEDDPIC completion requirements at Evaluation exit.`,
        kpis: [
          { label: 'Overall Conversion',  value: `${avgConv}%`, delta: '+8% vs benchmark',  positive: true  },
          { label: 'Eval → Decision Rate', value: '52%',         delta: '-7% vs target',     positive: false },
          { label: 'Avg Stage Velocity',   value: `${Math.round(filtered.reduce((s, a) => s + a.days, 0) / (filtered.length || 1))}d`, delta: 'AMER 20d / EMEA 44d' },
          { label: 'SLA Violations',       value: `${stalled.length}`, delta: '>30 days',   positive: false },
        ],
        charts: [
          ...(showConversion ? [{ type: 'bar' as const, title: 'Funnel Conversion by Stage (%)', data: FUNNEL_DATA, dataKeys: [{ key: 'pct', color: '#2ABAFF', name: 'Conversion %' }], xKey: 'stage' }] : []),
          { type: 'area' as const, title: 'Pipeline Trend ($M)', data: MONTHLY_TREND, dataKeys: [{ key: 'pipeline', color: '#4E1683', name: 'Pipeline $M' }], xKey: 'month' },
        ],
        findings: [
          'Evaluation is the largest bottleneck — 3 deals average 27 days here',
          'EMEA velocity 2.2x slower than AMER — investigate process adherence gaps',
          '67-day outlier (Hitachi) in Awareness — auto-flag rule needed',
        ],
      },
      {
        title: 'Data Quality & Attribution Coverage',
        narrative: `CRM data completeness is at 94%, above the 90% target, but 3 deals need campaign attribution assigned before quarter close. Rep activity logging is strong in AMER (96%) but EMEA/APJ need coaching on CRM hygiene. Forecast accuracy of 84% over the last 3 quarters is strong but leaves $2.4M variance range.`,
        kpis: [
          { label: 'CRM Data Coverage',     value: '94%', delta: '+4% vs target',  positive: true  },
          { label: 'Missing Attribution',    value: '3 deals', delta: 'Need cleanup', positive: false },
          { label: 'Forecast Accuracy',      value: '84%', delta: '+2% vs last Q', positive: true  },
          { label: 'Activity Logging Rate',  value: '88%', delta: 'AMER 96% / EMEA 71%'             },
        ],
        charts: [
          { type: 'bar', title: 'Days in Stage vs 30d SLA', data: stalledDays, dataKeys: [{ key: 'days', color: '#ED8905', name: 'Days in Stage' }], xKey: 'account' },
        ],
        findings: [
          '3 deals without campaign source — assign attribution before quarter close reports run',
          'EMEA activity logging at 71% — deploy CRM hygiene coaching for EMEA reps',
          'APJ forecast variance $800K — improve APJ deal review call quality',
        ],
      },
    ],
    actions: [
      { priority: 'critical', action: 'Assign campaign attribution to 3 unattributed deals before quarter close', owner: 'Rev Ops',             timeline: 'Today'   },
      { priority: 'critical', action: `Flag ${stalled.length} SLA-violating deals in CRM and notify field managers`, owner: 'Rev Ops',          timeline: 'Today'   },
      { priority: 'high',     action: 'Update Eval → Decision stage exit criteria — add MEDDPIC completion gate', owner: 'Rev Ops + Sales Ops', timeline: 'This week' },
      { priority: 'high',     action: 'EMEA CRM hygiene training — activity logging at 71%, target is 90%+', owner: 'Sales Ops',              timeline: '2 weeks' },
      { priority: 'medium',   action: 'Implement automated 20-day SLA alert for all pipeline stages in CRM', owner: 'CRM Admin',              timeline: '30 days' },
    ],
  };

  // ── Partner ──
  if (primary === 'partner') return {
    title: `Partner Intelligence Report — ${regionLabel}`,
    audienceLabel: 'Partner Team', audienceColor: '#ED8905',
    confidence: 'medium',
    dataQualityFlags: [...flags, 'Partner attribution not yet tracked in CRM — estimates based on region and deal profile'],
    executiveSummary: `Partner-influenced pipeline opportunity analysis for ${regionLabel}: $${totalP}M in active accounts. EMEA has thin direct coverage (${filtered.filter(a => a.region === 'EMEA').length} accounts, single rep) — immediate partner activation opportunity. Defense vertical ($5.1M) is a natural fit for SI co-sell. ${stalled.length} stalled deals could be re-activated via partner introductions.${dpSuffix}`,
    keyTakeaways: [
      `EMEA = best immediate partner opportunity — ${filtered.filter(a => a.region === 'EMEA').length} accounts, 1 direct rep`,
      `Defense vertical ($5.1M pipeline) aligned with SI partner co-sell motion`,
      `Install Base Upsell (91% conv rate) is scalable through channel partners`,
      `${stalled.length} stalled deals represent partner re-engagement opportunities`,
    ],
    sections: [
      {
        title: 'Partner Co-Sell Opportunity Analysis',
        narrative: `The current active pipeline presents strong co-sell opportunities. Defense accounts (Boeing, Lockheed, Northrop) align with systems integrator partners. Energy accounts (Duke, Hitachi) are natural OT-specialist channel partner targets. EMEA is severely under-resourced with direct sales and represents the highest-priority partner activation zone.`,
        kpis: [
          { label: 'Partner-Eligible Pipeline', value: `$${(totalP * 0.65).toFixed(1)}M`, delta: '65% of total pipeline', positive: true },
          { label: 'EMEA Thin-Coverage Accts',  value: `${filtered.filter(a => a.region === 'EMEA').length}`, delta: 'Partner-first motion'       },
          { label: 'Defense Vertical Pipeline', value: '$5.1M',             delta: 'SI partner co-sell fit', positive: true                        },
          { label: 'Stalled Deals to Re-engage', value: `${stalled.length}`, delta: 'Via partner intro',      positive: false                      },
        ],
        charts: [
          { type: 'bar', title: 'Pipeline by Region ($M)', data: byRegion, dataKeys: [{ key: 'value', color: '#ED8905', name: 'Pipeline $M' }], xKey: 'region' },
          { type: 'bar', title: 'Pipeline by Stage ($M)',  data: byStage,  dataKeys: [{ key: 'value', color: '#4E1683', name: 'Pipeline $M' }], xKey: 'stage'  },
        ],
        findings: [
          'Siemens AG ($2.1M, EMEA) — no backup coverage — activate EMEA SI partner now',
          'BAE Systems ($1.8M, EMEA) — defense-specialist partner can accelerate evaluation',
          'Hitachi Energy (APJ, 67d stalled) — local partner intro could break the deadlock',
        ],
      },
    ],
    actions: [
      { priority: 'critical', action: 'Activate EMEA SI partner for Siemens AG — 45 days stalled, direct team stretched', owner: 'Partner Mgr EMEA', timeline: 'This week' },
      { priority: 'high',     action: 'Route BAE Systems to defense-specialist partner for joint evaluation support', owner: 'Partnerships',      timeline: 'This week' },
      { priority: 'high',     action: 'Engage APJ OT-specialist partner for Hitachi Energy re-activation', owner: 'Partner Mgr APJ',  timeline: '48 hours'  },
      { priority: 'medium',   action: 'Develop channel playbook for Install Base Upsell motion — 91% conv rate is scalable', owner: 'Partner Enablement', timeline: '3 weeks' },
      { priority: 'medium',   action: 'Build defense vertical co-sell kit for SI partners (Boeing, Northrop, Lockheed)', owner: 'Partnerships + PMM', timeline: '2 weeks' },
    ],
  };

  // ── Me (default) ──
  return {
    title: `My Pipeline Intelligence — ${regionLabel}`,
    audienceLabel: 'Personal Dashboard', audienceColor: '#7B13E8',
    confidence: 'high',
    dataQualityFlags: flags,
    executiveSummary: `Your personal pipeline for ${regionLabel}: $${totalP}M across ${filtered.length} active accounts. You've closed $${totalR.toFixed(1)}M this period. Top priority this week: close Northrop Grumman (Negotiation, 8 days, 88% probability) and re-engage Boeing (stalled 34 days at $3.2M). Duke Energy at $2.8M is entering Decision stage — proposal should be in flight.${dpSuffix}`,
    keyTakeaways: [
      `Close Northrop Grumman this week — $1.6M, Negotiation, 8 days`,
      `Re-engage Boeing VP sponsor — $3.2M, 34 days stalled`,
      `$${totalR.toFixed(1)}M already closed — maintain the momentum`,
      `Duke Energy ($2.8M) entering Decision — send executive proposal now`,
    ],
    sections: [
      {
        title: 'My Active Pipeline',
        narrative: `Your hottest deal is Northrop Grumman at $1.6M in Negotiation — close it this week. Boeing is your largest deal at $3.2M but stalled in Evaluation — re-engage the VP champion with a refreshed proof point. Duke Energy at $2.8M is your next biggest near-term opportunity.`,
        kpis: [
          { label: 'My Total Pipeline',  value: `$${totalP}M`                                                 },
          { label: 'Revenue Closed',     value: `$${totalR.toFixed(1)}M`, delta: 'This period', positive: true  },
          { label: 'Hot This Week',      value: '2',                      delta: 'Northrop + Duke', positive: true },
          { label: 'Needs Action',       value: `${stalled.length}`,      delta: 'Stalled >30d', positive: false  },
        ],
        charts: [
          { type: 'bar', title: 'My Deals by Stage ($M)',      data: byStage,    dataKeys: [{ key: 'value', color: '#7B13E8', name: 'Pipeline $M' }], xKey: 'stage'   },
          { type: 'bar', title: 'Days in Stage per Account',   data: stalledDays, dataKeys: [{ key: 'days',  color: '#ED8905', name: 'Days'        }], xKey: 'account' },
        ],
        findings: [
          '🔥 Northrop Grumman — Negotiation 8d — close this week',
          '⚠️ Boeing — Evaluation 34d — re-engage VP sponsor with 6sense signal',
          '📋 Duke Energy — Decision stage — prep and send proposal ASAP',
          '✅ JPMorgan + Pfizer — closed, $' + totalR.toFixed(1) + 'M booked',
        ],
      },
    ],
    actions: [
      { priority: 'critical', action: 'Close Northrop Grumman — finalize contract, 8 days in Negotiation', owner: 'You',          timeline: 'Today'     },
      { priority: 'critical', action: 'Re-engage Boeing VP sponsor with refreshed ROI data and 6sense intent signal', owner: 'You + SDR', timeline: 'Tomorrow'  },
      { priority: 'high',     action: 'Send Duke Energy executive proposal — $2.8M, entering Decision stage', owner: 'You',         timeline: 'This week' },
      { priority: 'high',     action: 'Schedule Lockheed Martin exec briefing — Decision stage, strong momentum', owner: 'You',      timeline: 'This week' },
      { priority: 'medium',   action: 'Evaluate Hitachi Energy — 67 days Awareness, qualify or disengage', owner: 'You + SDR',    timeline: 'Next week' },
    ],
  };

  // fallback — should never reach here with exhaustive audience checks above
  return {
    title: `GTM Report — ${regionLabel}`, audienceLabel: 'General', audienceColor: '#7B13E8',
    confidence: 'medium', dataQualityFlags: flags, executiveSummary: '', keyTakeaways: [], sections: [], actions: [],
  };

  })(); // end audience IIFE

  // Append data-point modules and return
  return { ...base, sections: [...base.sections, ...modules] };
}

// ── Generation Steps UI ────────────────────────────────────────────────────────
const GEN_STEPS = [
  { id: 'collect',   icon: '⬡', label: 'Collecting Data',            sub: (rl: string) => `Queried pipeline, campaigns, and funnel data for ${rl}`          },
  { id: 'validate',  icon: '⬡', label: 'Validating Data Integrity',  sub: ()            => 'Verified data points · Checking for quality flags'               },
  { id: 'compute',   icon: '⬡', label: 'Pre-Computing Metrics',      sub: ()            => 'Calculating attainment, pacing, trends, and anomalies'            },
  { id: 'ai',        icon: '✦', label: 'Gemini Is Analyzing',        sub: (rl: string, al: string) => `Building narrative for ${al} audience · Selecting visualizations for ${rl}` },
  { id: 'verify',    icon: '⬡', label: 'Cross-Referencing Output',   sub: ()            => 'Ensuring every number matches source data — no hallucinations'    },
  { id: 'render',    icon: '⬡', label: 'Compiling Final Report',     sub: ()            => 'Building visualizations and formatting output'                    },
];

function GenerationScreen({ regionLabel, audienceLabel, onDone }: { regionLabel: string; audienceLabel: string; onDone: () => void }) {
  const tk = useTokens();
  const [step, setStep]     = useState(0);
  const [done, setDone]     = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(Date.now());

  useEffect(() => {
    const durations = [600, 500, 400, 1800, 700, 500];
    let current = 0;
    const advance = () => {
      if (current >= durations.length) { setDone(true); setTimeout(onDone, 500); return; }
      setTimeout(() => { setStep(s => s + 1); current++; advance(); }, durations[current]);
    };
    advance();
    const timer = setInterval(() => setElapsed(Math.round((Date.now() - startRef.current) / 100) / 10), 100);
    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: '#070710', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: 24,
      opacity: done ? 0 : 1, transition: 'opacity 0.4s ease',
    }}>
      <style>{`
        @keyframes gen-pulse { 0%,100%{opacity:0.6;} 50%{opacity:1;} }
        @keyframes gen-spin  { to{transform:rotate(360deg);} }
      `}</style>
      {/* Bg glow */}
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(78,22,131,0.15) 0%, transparent 70%)', top:'50%', left:'50%', transform:'translate(-50%,-50%)', pointerEvents:'none' }} />

      {/* Logo */}
      <div style={{ marginBottom: 36, opacity: 0.7 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#4E1683,#2ABAFF)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 8px' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white"/></svg>
        </div>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing:'0.25em', color:'#4A4A6A', textTransform:'uppercase' }}>Armis Spyglass</div>
      </div>

      {/* Steps */}
      <div style={{ width:'100%', maxWidth: 480 }}>
        {GEN_STEPS.map((s, i) => {
          const status = i < step ? 'done' : i === step ? 'active' : 'pending';
          const subText = s.id === 'collect' ? s.sub(regionLabel, audienceLabel)
                        : s.id === 'ai'      ? s.sub(regionLabel, audienceLabel)
                        : s.sub('', '');
          return (
            <div key={s.id} style={{ display:'flex', gap: 14, marginBottom: 18, opacity: status === 'pending' ? 0.35 : 1, transition:'opacity 0.3s' }}>
              {/* Icon */}
              <div style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0, marginTop: 2,
                background: status === 'done' ? 'rgba(112,218,37,0.15)' : status === 'active' ? 'rgba(42,186,255,0.15)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${status === 'done' ? '#70DA25' : status === 'active' ? '#2ABAFF' : '#2A2A40'}`,
                display:'flex', alignItems:'center', justifyContent:'center', fontSize: 11,
                animation: status === 'active' ? 'gen-pulse 1.2s ease-in-out infinite' : 'none',
              }}>
                {status === 'done' ? <span style={{ color:'#70DA25' }}>✓</span>
                  : status === 'active' ? <span style={{ color:'#2ABAFF', animation:'gen-spin 1s linear infinite', display:'block' }}>◌</span>
                  : <span style={{ color:'#3A3A5A' }}>○</span>}
              </div>
              {/* Text */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: status === 'done' ? '#70DA25' : status === 'active' ? '#fff' : '#3A3A5A', marginBottom: 2 }}>{s.label}</div>
                <div style={{ fontSize: 11, color: status === 'active' ? '#5A5A8A' : '#3A3A5A', lineHeight: 1.4 }}>{subText}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 24, fontSize: 11, color:'#2A2A40' }}>Total elapsed: {elapsed}s</div>
    </div>
  );
}

// ── Mini Chart ─────────────────────────────────────────────────────────────────
function MiniChart({ chart, tk }: { chart: ChartDef; tk: ReturnType<typeof useTokens> }) {
  const ttStyle = { background: tk.card, border: `1px solid ${tk.border}`, borderRadius: 8, fontSize: 11 };
  const axisProps = { tick: { fontSize: 10, fill: tk.t3 }, axisLine: false as const, tickLine: false as const };
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: tk.t3, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom: 10 }}>{chart.title}</div>
      <ResponsiveContainer width="100%" height={170}>
        {chart.type === 'bar'
          ? <BarChart data={chart.data} barCategoryGap="30%">
              <XAxis dataKey={chart.xKey} {...axisProps} />
              <YAxis hide />
              <Tooltip contentStyle={ttStyle} />
              {chart.dataKeys.map(dk => <Bar key={dk.key} dataKey={dk.key} fill={dk.color} name={dk.name} radius={[3,3,0,0]} />)}
            </BarChart>
          : <AreaChart data={chart.data}>
              <XAxis dataKey={chart.xKey} {...axisProps} />
              <YAxis hide />
              <Tooltip contentStyle={ttStyle} />
              {chart.dataKeys.map(dk => (
                <Area key={dk.key} type="monotone" dataKey={dk.key} stroke={dk.color} fill={`${dk.color}20`} strokeWidth={2} name={dk.name} dot={false} />
              ))}
            </AreaChart>
        }
      </ResponsiveContainer>
    </div>
  );
}

// ── Report Viewer ──────────────────────────────────────────────────────────────
function ReportViewer({ report, regions, dataPoints, onClose, onRefine }: {
  report: AiReport;
  regions: Region[];
  dataPoints: DataPt[];
  onClose: () => void;
  onRefine: () => void;
}) {
  const tk = useTokens();
  const filtered = ALL_ACCOUNTS.filter(a =>
    regions.length === 0 || regions.map(r => r.toUpperCase()).includes(a.region)
  );
  const showPipeline = dataPoints.length === 0 || dataPoints.includes('pipeline');
  const showRevenue  = dataPoints.length === 0 || dataPoints.includes('revenue');
  const showConv     = dataPoints.length === 0 || dataPoints.includes('conversion');
  const showCampaign = dataPoints.length === 0 || dataPoints.includes('campaign');
  const regionLabel  = regions.length === 0 ? 'Global' : regions.map(r => r.toUpperCase()).join(', ');
  const filename     = `${report.audienceLabel.replace(/[^a-z0-9]/gi,'-')}-Report-${new Date().toISOString().slice(0,10)}`;

  const priorityColor = (p: string) => p === 'critical' ? '#FF4D4D' : p === 'high' ? '#ED8905' : '#2ABAFF';
  const confColor     = report.confidence === 'high' ? '#70DA25' : report.confidence === 'medium' ? '#ED8905' : '#FF4D4D';

  // CSV — includes rep + days-in-stage
  const downloadCSV = () => {
    const headers = ['Account','Region','Stage','Rep', ...(showPipeline?['Pipeline ($M)']:[]), ...(showRevenue?['Revenue ($M)']:[]), ...(showConv?['Conv %']:[]), ...(showCampaign?['Campaign']:[]), 'Days in Stage','Status'];
    const data    = filtered.map(a => [a.account, a.region, a.stage, a.rep, ...(showPipeline?[a.pM]:[]), ...(showRevenue?[a.rev||0]:[]), ...(showConv?[a.conv]:[]), ...(showCampaign?[a.campaign]:[]), a.days, a.days>30?'STALLED':a.stage==='Closed Won'?'WON':a.stage==='Negotiation'?'HOT':'Active']);
    const content = [headers, ...data].map(r => r.map(c => typeof c==='number'?c:`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([content], { type:'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download=`${filename}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  // Excel — 3 sheets: Executive Summary, Pipeline Data, Findings & Actions
  const downloadExcel = async () => {
    const XLSX = (await import('xlsx')).default;
    const wb   = XLSX.utils.book_new();
    const dateStr = new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
    const allKpis = report.sections.flatMap(s => s.kpis);

    // ── Sheet 1: Executive Summary ──────────────────────────────────────
    const s1: (string|number)[][] = [
      [report.title],
      [`Audience: ${report.audienceLabel}`, '', `Region: ${regionLabel}`, '', `Generated: ${dateStr}`],
      [`Data Confidence: ${report.confidence.toUpperCase()}  ·  Powered by Gemini AI  ·  Armis Spyglass`],
      [],
      ['EXECUTIVE SUMMARY'],
      [report.executiveSummary],
      [],
      ['KEY TAKEAWAYS'],
      ...report.keyTakeaways.map(t => [`  •  ${t.replace(/^[^\w\s$]/,'').trim()}`]),
      [],
      ['KEY METRICS'],
      ['Metric', 'Value', 'Context / Delta'],
      ...allKpis.map(k => [k.label, k.value, k.delta||'']),
      [],
      ['RECOMMENDED ACTIONS'],
      ['Priority', 'Action', 'Owner', 'Timeline'],
      ...report.actions.map(a => [a.priority.toUpperCase(), a.action, a.owner, a.timeline]),
      ...(report.dataQualityFlags.length>0 ? [[], ['DATA QUALITY NOTES'], ...report.dataQualityFlags.map(f=>[`  ⚠  ${f}`])] : []),
      [],
      [`Source: Armis Spyglass  ·  ${dateStr}`],
    ];
    const ws1 = XLSX.utils.aoa_to_sheet(s1);
    ws1['!cols'] = [{wch:30},{wch:20},{wch:28},{wch:14},{wch:26}];
    ws1['!merges'] = [
      {s:{r:0,c:0},e:{r:0,c:4}},
      {s:{r:2,c:0},e:{r:2,c:4}},
      {s:{r:4,c:0},e:{r:4,c:4}},
      {s:{r:5,c:0},e:{r:5,c:4}},
      {s:{r:7,c:0},e:{r:7,c:4}},
    ];
    ws1['!rows'] = [{hpt:24},{hpt:15},{hpt:13}];
    XLSX.utils.book_append_sheet(wb, ws1, 'Executive Summary');

    // ── Sheet 2: Pipeline Data ──────────────────────────────────────────
    const pHeaders = ['Account','Region','Stage','Rep','Pipeline ($M)','Revenue ($M)','Conv %','Campaign','Days in Stage','Status'];
    const pRows    = filtered.map(a => [a.account,a.region,a.stage,a.rep,a.pM,a.rev||0,a.conv,a.campaign,a.days, a.days>30?'STALLED':a.stage==='Closed Won'?'WON':a.stage==='Negotiation'?'HOT':'Active']);
    const ws2 = XLSX.utils.aoa_to_sheet([
      [`${report.title}  —  Pipeline Data`],
      [`Generated: ${dateStr}  |  Audience: ${report.audienceLabel}  |  Region: ${regionLabel}  |  ${filtered.length} accounts`],
      [],
      pHeaders,
      ...pRows,
    ]);
    ws2['!cols'] = [{wch:24},{wch:8},{wch:16},{wch:13},{wch:13},{wch:13},{wch:9},{wch:26},{wch:15},{wch:10}];
    ws2['!merges'] = [{s:{r:0,c:0},e:{r:0,c:9}},{s:{r:1,c:0},e:{r:1,c:9}}];
    ws2['!rows'] = [{hpt:22},{hpt:14},{hpt:6},{hpt:16}];
    XLSX.utils.book_append_sheet(wb, ws2, 'Pipeline Data');

    // ── Sheet 3: Findings & Actions ─────────────────────────────────────
    const s3: (string|number)[][] = [
      [`${report.title}  —  Findings & Actions`],
      [`${dateStr}  |  Audience: ${report.audienceLabel}  |  Region: ${regionLabel}`],
      [],
    ];
    report.sections.forEach(sec => {
      s3.push([sec.title.toUpperCase()]);
      s3.push([sec.narrative]);
      s3.push([]);
      s3.push(['KEY FINDINGS']);
      sec.findings.forEach(f => s3.push([`  →  ${f.replace(/^[^\w\s$→]/,'').trim()}`]));
      s3.push([]);
    });
    s3.push(['RECOMMENDED ACTIONS']);
    s3.push(['Priority','Action','Owner','Timeline']);
    report.actions.forEach(a => s3.push([a.priority.toUpperCase(), a.action, a.owner, a.timeline]));
    const ws3 = XLSX.utils.aoa_to_sheet(s3);
    ws3['!cols'] = [{wch:14},{wch:65},{wch:26},{wch:20}];
    ws3['!merges'] = [{s:{r:0,c:0},e:{r:0,c:3}},{s:{r:1,c:0},e:{r:1,c:3}}];
    ws3['!rows'] = [{hpt:22},{hpt:14}];
    XLSX.utils.book_append_sheet(wb, ws3, 'Findings & Actions');

    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  // PDF — cover page + exec summary + section pages + actions page
  const downloadPDF = async () => {
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF({ orientation: 'landscape' });
    const W = 297, H = 210;
    const dateStr = new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});

    // Color helpers
    type RGB = [number,number,number];
    const PURPLE:    RGB = [78,22,131];
    const PURPLEMID: RGB = [123,19,232];
    const CYAN:      RGB = [42,186,255];
    const GREEN:     RGB = [112,218,37];
    const ORANGE:    RGB = [237,137,5];
    const RED:       RGB = [220,50,50];
    const DARKBG:    RGB = [10,5,30];
    const WHITE:     RGB = [255,255,255];
    const LIGHTBG:   RGB = [248,245,255];
    const MIDTEXT:   RGB = [80,70,110];
    const LIGHTBDR:  RGB = [220,210,240];
    const tc = (c:RGB) => doc.setTextColor(c[0],c[1],c[2]);
    const fc = (c:RGB) => doc.setFillColor(c[0],c[1],c[2]);
    const dc = (c:RGB) => doc.setDrawColor(c[0],c[1],c[2]);

    // ── PAGE 1: COVER ────────────────────────────────────────────────────
    fc(DARKBG); doc.rect(0,0,W,H,'F');

    // Left purple strip
    fc(PURPLE); doc.rect(0,0,72,H,'F');
    // Dot grid on strip
    doc.setFillColor(255,255,255); doc.setDrawColor(255,255,255); doc.setLineWidth(0.05);
    for (let x=10;x<70;x+=11) for (let y=10;y<H;y+=11) { doc.setFillColor(255,255,255); doc.circle(x,y,0.35,'F'); }

    // Logo box on strip
    fc([100,40,180]); doc.roundedRect(18,20,36,36,4,4,'F');
    tc(WHITE); doc.setFontSize(22); doc.setFont('helvetica','bold');
    doc.text('AS',36,41,{align:'center'});
    tc(WHITE); doc.setFontSize(11); doc.setFont('helvetica','bold'); doc.text('ARMIS',36,60,{align:'center'});
    tc([180,150,220]); doc.setFontSize(8); doc.setFont('helvetica','normal'); doc.text('SPYGLASS',36,67,{align:'center'});
    dc([100,60,160]); doc.setLineWidth(0.3); doc.line(20,74,52,74);
    tc([150,120,200]); doc.setFontSize(7.5); doc.text('Intelligence',36,81,{align:'center'});
    doc.text('Reports',36,87,{align:'center'});

    // Audience color badge
    const aHex = report.audienceColor;
    const aR=parseInt(aHex.slice(1,3),16), aG=parseInt(aHex.slice(3,5),16), aB=parseInt(aHex.slice(5,7),16);
    fc([aR,aG,aB]); doc.roundedRect(82,20,46,9,2,2,'F');
    tc(WHITE); doc.setFontSize(7.5); doc.setFont('helvetica','bold');
    doc.text(report.audienceLabel.toUpperCase(),105,26,{align:'center'});

    // Confidence pill
    const confRgb: RGB = report.confidence==='high'?GREEN:report.confidence==='medium'?ORANGE:RED;
    fc(confRgb); doc.circle(136,24.5,3,'F');
    tc(confRgb); doc.setFontSize(7); doc.setFont('helvetica','normal');
    doc.text(`${report.confidence.toUpperCase()} CONFIDENCE`,142,25.5);

    // Title
    tc(WHITE); doc.setFontSize(22); doc.setFont('helvetica','bold');
    const tLines = doc.splitTextToSize(report.title,200);
    doc.text(tLines,82,50);
    let cy = 50 + tLines.length*9 + 2;

    // Metadata
    tc([160,140,200]); doc.setFontSize(8.5); doc.setFont('helvetica','normal');
    doc.text(`Audience: ${report.audienceLabel}  ·  Region: ${regionLabel}  ·  ${dateStr}`,82,cy);
    cy += 5;

    // Rule
    dc([80,40,120]); doc.setLineWidth(0.3); doc.line(82,cy+2,W-14,cy+2); cy+=10;

    // Key metrics
    const coverKpis = (report.sections[0]?.kpis??[]).slice(0,4);
    if(coverKpis.length>0){
      tc([160,140,200]); doc.setFontSize(7.5); doc.setFont('helvetica','bold'); doc.text('KEY METRICS',82,cy); cy+=6;
      const sw = 200/coverKpis.length;
      coverKpis.forEach((k,i)=>{
        const kx=82+i*sw;
        tc(WHITE); doc.setFontSize(16); doc.setFont('helvetica','bold'); doc.text(k.value,kx,cy+8);
        tc([160,140,200]); doc.setFontSize(6.5); doc.setFont('helvetica','normal'); doc.text(k.label.toUpperCase(),kx,cy+13);
        if(k.delta){tc(k.positive===true?GREEN:k.positive===false?RED:[140,120,180]);doc.setFontSize(6.5);doc.text(k.delta,kx,cy+18);}
      });
      cy+=26;
    }

    dc([80,40,120]); doc.setLineWidth(0.3); doc.line(82,cy,W-14,cy); cy+=7;
    tc([100,80,140]); doc.setFontSize(7.5); doc.setFont('helvetica','italic');
    doc.text('Generated by Gemini AI · Armis Spyglass Intelligence Platform',82,cy);

    // Bottom bar
    fc(PURPLE); doc.rect(0,H-11,W,11,'F');
    tc([180,150,220]); doc.setFontSize(7); doc.setFont('helvetica','normal');
    doc.text('ARMIS SPYGLASS  ·  CONFIDENTIAL  ·  DO NOT DISTRIBUTE',W/2,H-5,{align:'center'});

    // ── Page header/footer helper ────────────────────────────────────────
    const chrome = (label:string) => {
      fc(PURPLE); doc.rect(0,0,W,10,'F');
      tc(WHITE); doc.setFontSize(7); doc.setFont('helvetica','bold');
      doc.text(`ARMIS SPYGLASS  ·  ${report.audienceLabel.toUpperCase()} REPORT`,14,6.5);
      tc([180,150,220]); doc.setFont('helvetica','normal'); doc.text(label,W-14,6.5,{align:'right'});
      fc(DARKBG); doc.rect(0,H-8,W,8,'F');
      tc([80,60,120]); doc.setFontSize(6.5);
      doc.text(report.title,14,H-4);
      doc.text(`${dateStr}  ·  Confidential`,W-14,H-4,{align:'right'});
    };

    // ── PAGE 2: EXECUTIVE SUMMARY ────────────────────────────────────────
    doc.addPage(); chrome('EXECUTIVE SUMMARY');

    // Title bar
    fc(LIGHTBG); doc.rect(0,10,W,20,'F');
    dc(LIGHTBDR); doc.setLineWidth(0.3); doc.line(0,30,W,30);
    fc(PURPLEMID); doc.rect(0,10,4,20,'F');
    tc(PURPLE); doc.setFontSize(14); doc.setFont('helvetica','bold'); doc.text('Executive Summary',14,23);
    tc(MIDTEXT); doc.setFontSize(8); doc.setFont('helvetica','normal'); doc.text(`${report.audienceLabel}  ·  ${regionLabel}`,14,29);

    // Summary box
    const sumLines = doc.splitTextToSize(report.executiveSummary,W-28);
    const sumH = sumLines.length*4.8+12;
    fc(LIGHTBG); dc(LIGHTBDR); doc.setLineWidth(0.3); doc.roundedRect(14,36,W-28,sumH,2,2,'FD');
    tc(MIDTEXT); doc.setFontSize(9); doc.setFont('helvetica','normal'); doc.text(sumLines,20,43);

    let y2 = 36+sumH+8;

    // Key takeaways
    tc(PURPLE); doc.setFontSize(9); doc.setFont('helvetica','bold'); doc.text('KEY TAKEAWAYS',14,y2); y2+=7;
    report.keyTakeaways.forEach(t=>{
      const clean = t.replace(/^[^\w\s$]/,'').trim();
      const tw = doc.splitTextToSize(clean,W-38);
      const th = tw.length*5+5;
      fc(PURPLEMID); doc.rect(14,y2-2,2.5,th,'F');
      fc(LIGHTBG); doc.rect(17,y2-2,W-31,th,'F');
      tc([50,30,90]); doc.setFontSize(8.5); doc.setFont('helvetica','normal'); doc.text(tw,21,y2+2.5);
      y2+=th+3;
    });

    // Quality flags
    if(report.dataQualityFlags.length>0 && y2<H-25){
      y2+=4;
      const fh=report.dataQualityFlags.length*5+12;
      fc([255,250,240]); dc(ORANGE); doc.setLineWidth(0.3); doc.roundedRect(14,y2,W-28,fh,2,2,'FD');
      fc(ORANGE); doc.rect(14,y2,3,fh,'F');
      tc(ORANGE); doc.setFontSize(8); doc.setFont('helvetica','bold'); doc.text('DATA QUALITY NOTES',22,y2+7);
      tc(MIDTEXT); doc.setFont('helvetica','normal');
      report.dataQualityFlags.forEach((f,i)=>doc.text(`•  ${f}`,22,y2+13+i*5));
    }

    // ── PAGES 3+: SECTIONS ───────────────────────────────────────────────
    report.sections.forEach((sec,si)=>{
      doc.addPage(); chrome(`SECTION ${si+1} OF ${report.sections.length}`);

      // Section header band
      fc(PURPLE); doc.rect(0,10,W,22,'F');
      tc([180,150,220]); doc.setFontSize(9); doc.setFont('helvetica','bold'); doc.text(`0${si+1}`,14,20);
      tc(WHITE); doc.setFontSize(13); doc.setFont('helvetica','bold'); doc.text(sec.title,24,20);
      tc([160,130,200]); doc.setFontSize(7.5); doc.setFont('helvetica','normal'); doc.text(report.audienceLabel,24,27);

      let sy=40;

      // Narrative
      const narL = doc.splitTextToSize(sec.narrative,W-30);
      const narH = narL.length*4.8+12;
      fc(LIGHTBG); dc(LIGHTBDR); doc.setLineWidth(0.3); doc.roundedRect(14,sy,W-28,narH,2,2,'FD');
      tc(MIDTEXT); doc.setFontSize(8.5); doc.setFont('helvetica','normal'); doc.text(narL,20,sy+7);
      sy+=narH+8;

      // KPI boxes
      const kN=sec.kpis.length;
      const kW=Math.min(64,(W-28-4*(kN-1))/kN);
      const kH=30;
      sec.kpis.forEach((k,ki)=>{
        const kx=14+ki*(kW+4);
        fc([250,247,255]); dc(LIGHTBDR); doc.setLineWidth(0.3); doc.roundedRect(kx,sy,kW,kH,2,2,'FD');
        // top accent bar
        fc([...PURPLE]); doc.roundedRect(kx,sy,kW,3,2,2,'F');
        tc([120,100,160]); doc.setFontSize(6.5); doc.setFont('helvetica','bold');
        const lbl=doc.splitTextToSize(k.label.toUpperCase(),kW-6);
        doc.text(lbl,kx+4,sy+8);
        tc(PURPLE); doc.setFontSize(15); doc.setFont('helvetica','bold'); doc.text(k.value,kx+4,sy+20);
        if(k.delta){
          tc(k.positive===true?GREEN:k.positive===false?RED:MIDTEXT);
          doc.setFontSize(6.5); doc.setFont('helvetica','normal');
          doc.text(k.delta,kx+4,sy+27);
        }
      });
      sy+=kH+10;

      // Findings
      if(sy<H-20){
        tc(PURPLE); doc.setFontSize(8.5); doc.setFont('helvetica','bold'); doc.text('KEY FINDINGS',14,sy); sy+=6;
        sec.findings.forEach(f=>{
          if(sy>H-16) return;
          const clean = f.replace(/^[^\w\s$→]/,'').trim();
          const fl=doc.splitTextToSize(clean,W-38);
          const fh=fl.length*4.6+5;
          fc([250,247,255]); doc.rect(14,sy-1,W-28,fh,'F');
          fc(CYAN); doc.rect(14,sy-1,2.5,fh,'F');
          tc(MIDTEXT); doc.setFontSize(8); doc.setFont('helvetica','normal'); doc.text(fl,20,sy+2.5);
          sy+=fh+2;
        });
      }
    });

    // ── ACTIONS PAGE ─────────────────────────────────────────────────────
    doc.addPage(); chrome('RECOMMENDED ACTIONS');
    fc(PURPLE); doc.rect(0,10,W,22,'F');
    tc(WHITE); doc.setFontSize(14); doc.setFont('helvetica','bold'); doc.text('Recommended Actions',14,24);
    tc([180,150,220]); doc.setFontSize(8); doc.setFont('helvetica','normal');
    doc.text(`AI-Generated  ·  ${report.audienceLabel} Audience  ·  ${report.actions.length} prioritized actions`,14,30);

    autoTable(doc,{
      head:[['Priority','Action','Owner','Timeline']],
      body: report.actions.map(a=>[a.priority.toUpperCase(),a.action,a.owner,a.timeline]),
      startY: 37,
      margin:{left:14,right:14},
      styles:{fontSize:9,cellPadding:{top:5,right:6,bottom:5,left:6},lineColor:[220,210,240],lineWidth:0.3,textColor:[60,40,100]},
      headStyles:{fillColor:[78,22,131],textColor:255,fontStyle:'bold',fontSize:8.5},
      columnStyles:{0:{cellWidth:24,fontStyle:'bold'},1:{cellWidth:157},2:{cellWidth:52},3:{cellWidth:32}},
      alternateRowStyles:{fillColor:[248,245,255]},
      didParseCell:(d)=>{
        if(d.column.index===0 && d.section==='body'){
          const v=String(d.cell.raw);
          d.cell.styles.textColor = v==='CRITICAL'?[220,50,50]:v==='HIGH'?[180,100,0]:[30,100,180];
          d.cell.styles.fillColor = v==='CRITICAL'?[255,245,245]:v==='HIGH'?[255,248,235]:[240,248,255];
        }
      },
    });

    // Source note
    const lastY = (doc as unknown as {lastAutoTable:{finalY:number}}).lastAutoTable?.finalY ?? 175;
    if(lastY<H-28){
      dc(LIGHTBDR); doc.setLineWidth(0.3); doc.line(14,lastY+8,W-14,lastY+8);
      tc([100,80,140]); doc.setFontSize(7); doc.setFont('helvetica','bold'); doc.text('DATA SOURCES & METHODOLOGY',14,lastY+14);
      tc([130,110,170]); doc.setFont('helvetica','normal');
      doc.text('Pipeline: Armis Spyglass CRM Intelligence  ·  Campaigns: Marketing Ops / 6sense / LinkedIn  ·  All metrics pre-computed by data engine before AI narrative applied',14,lastY+20);
      if(report.dataQualityFlags.length>0) doc.text(`Quality notes: ${report.dataQualityFlags.join('  ·  ')}`,14,lastY+26);
    }

    doc.save(`${filename}.pdf`);
  };

  const exportHandlers: Record<string, () => void> = { Excel: downloadExcel, CSV: downloadCSV, PDF: downloadPDF };

  return (
    <div style={{ position:'fixed', inset:0, zIndex:1000, background:'rgba(0,0,0,0.65)', backdropFilter:'blur(4px)', display:'flex', alignItems:'flex-start', justifyContent:'center', padding:'32px 16px', overflowY:'auto' }}>
      <div style={{ background: tk.card, border: `1px solid ${tk.border}`, borderRadius: 16, width:'100%', maxWidth: 960, boxShadow:'0 24px 64px rgba(0,0,0,0.4)' }}>

        {/* ── Header ── */}
        <div style={{ padding:'20px 28px', borderBottom:`1px solid ${tk.divider}`, display:'flex', alignItems:'flex-start', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize:10, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color: report.audienceColor, background:`${report.audienceColor}18`, border:`1px solid ${report.audienceColor}40`, padding:'3px 10px', borderRadius:99 }}>{report.audienceLabel}</span>
              <span style={{ fontSize:10, color: confColor, display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ width:6, height:6, borderRadius:'50%', background:confColor, display:'inline-block' }} />
                {report.confidence.charAt(0).toUpperCase()+report.confidence.slice(1)} confidence
              </span>
            </div>
            <h2 style={{ fontSize:19, fontWeight:700, color:tk.t1, margin:0 }}>{report.title}</h2>
            <p style={{ fontSize:11, color:tk.t2, margin:'4px 0 0' }}>Generated {new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})} · Powered by Gemini AI</p>
          </div>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {(['Excel','CSV','PDF'] as const).map(f => (
              <button key={f} onClick={exportHandlers[f]} style={{ padding:'7px 14px', borderRadius:7, fontSize:12, fontWeight:500, border:`1px solid ${tk.border}`, background:tk.inputBg, color:tk.t2, cursor:'pointer', fontFamily:'inherit' }}>↓ {f}</button>
            ))}
            <button onClick={onClose} style={{ padding:'7px 12px', borderRadius:7, border:`1px solid ${tk.border}`, background:'transparent', color:tk.t3, cursor:'pointer', fontSize:18, lineHeight:1, fontFamily:'inherit' }}>✕</button>
          </div>
        </div>

        {/* ── Executive Summary ── */}
        <div style={{ margin:'24px 28px 0', padding:'20px 24px', borderRadius:12, background:`${report.audienceColor}08`, border:`1px solid ${report.audienceColor}25` }}>
          <div style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:report.audienceColor, marginBottom:10 }}>Executive Summary</div>
          <p style={{ fontSize:13, color:tk.t1, lineHeight:1.65, margin:'0 0 16px' }}>{report.executiveSummary}</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {report.keyTakeaways.map((t, i) => (
              <span key={i} style={{ fontSize:11, color:tk.t2, background:tk.inputBg, border:`1px solid ${tk.border}`, borderRadius:99, padding:'4px 12px' }}>{t}</span>
            ))}
          </div>
        </div>

        {/* ── Data Quality Flags ── */}
        {report.dataQualityFlags.length > 0 && (
          <div style={{ margin:'12px 28px 0', padding:'10px 16px', borderRadius:8, background:'rgba(237,137,5,0.06)', border:'1px solid rgba(237,137,5,0.2)', display:'flex', gap:8, flexWrap:'wrap', alignItems:'flex-start' }}>
            <span style={{ fontSize:11, fontWeight:600, color:'#ED8905', flexShrink:0 }}>⚠ Data notes:</span>
            {report.dataQualityFlags.map((f, i) => <span key={i} style={{ fontSize:11, color:tk.t3 }}>{f}{i < report.dataQualityFlags.length-1 ? ' ·' : ''}</span>)}
          </div>
        )}

        {/* ── Sections ── */}
        {report.sections.map((sec, si) => (
          <div key={si} style={{ margin:'24px 28px 0', borderRadius:12, border:`1px solid ${tk.border}`, overflow:'hidden' }}>
            {/* Section header */}
            <div style={{ padding:'14px 20px', background:tk.cardDark, borderBottom:`1px solid ${tk.divider}` }}>
              <div style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:tk.t4, marginBottom:2 }}>Section {si+1}</div>
              <div style={{ fontSize:14, fontWeight:700, color:tk.t1 }}>{sec.title}</div>
            </div>

            {/* Narrative */}
            <div style={{ padding:'16px 20px', borderBottom:`1px solid ${tk.divider}` }}>
              <p style={{ fontSize:12, color:tk.t2, lineHeight:1.6, margin:0 }}>{sec.narrative}</p>
            </div>

            {/* KPIs */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:1, background:tk.divider, borderBottom:`1px solid ${tk.divider}` }}>
              {sec.kpis.map(k => (
                <div key={k.label} style={{ padding:'14px 18px', background:tk.card }}>
                  <div style={{ fontSize:10, color:tk.t4, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:4 }}>{k.label}</div>
                  <div style={{ fontSize:22, fontWeight:800, color:tk.t1, letterSpacing:'-0.02em' }}>{k.value}</div>
                  {k.delta && <div style={{ fontSize:11, color: k.positive===true ? '#70DA25' : k.positive===false ? '#FF4D4D' : tk.t3, marginTop:2 }}>{k.delta}</div>}
                </div>
              ))}
            </div>

            {/* Charts */}
            {sec.charts.length > 0 && (
              <div style={{ display:'grid', gridTemplateColumns: sec.charts.length > 1 ? 'repeat(auto-fit,minmax(280px,1fr))' : '1fr', gap:1, background:tk.divider, borderBottom:`1px solid ${tk.divider}` }}>
                {sec.charts.map((ch, ci) => (
                  <div key={ci} style={{ padding:'16px 20px', background:tk.card }}>
                    <MiniChart chart={ch} tk={tk} />
                  </div>
                ))}
              </div>
            )}

            {/* Findings */}
            <div style={{ padding:'14px 20px' }}>
              <div style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.07em', color:tk.t4, marginBottom:10 }}>Key Findings</div>
              <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                {sec.findings.map((f, fi) => (
                  <div key={fi} style={{ fontSize:12, color:tk.t2, display:'flex', gap:8, alignItems:'flex-start' }}>
                    <span style={{ color:report.audienceColor, flexShrink:0, marginTop:1 }}>→</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* ── Account Data Table ── */}
        <div style={{ margin:'24px 28px 0', borderRadius:12, border:`1px solid ${tk.border}`, overflow:'hidden' }}>
          <div style={{ padding:'14px 20px', background:tk.cardDark, borderBottom:`1px solid ${tk.divider}` }}>
            <div style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:tk.t4, marginBottom:2 }}>Source Data</div>
            <div style={{ fontSize:14, fontWeight:700, color:tk.t1 }}>Account-Level Detail — {filtered.length} Accounts</div>
          </div>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ borderBottom:`1px solid ${tk.divider}` }}>
                  {['Account','Region','Stage', ...(showPipeline?['Pipeline']:[]), ...(showRevenue?['Revenue']:[]), ...(showConv?['Conv %']:[]), ...(showCampaign?['Campaign']:[]), 'Days in Stage'].map(h => (
                    <th key={h} style={{ padding:'9px 16px', textAlign:'left', fontSize:10, fontWeight:400, color:tk.t4, textTransform:'uppercase', letterSpacing:'0.07em', background:tk.cardDark, whiteSpace:'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => {
                  const sc = row.stage==='Closed Won'?'#70DA25':row.stage==='Negotiation'?'#ED8905':row.stage==='Evaluation'?'#2ABAFF':tk.t3;
                  return (
                    <tr key={i} style={{ borderBottom:`1px solid ${tk.divider}`, background: i%2===0?tk.card:tk.cardDark }}>
                      <td style={{ padding:'10px 16px', fontSize:12, fontWeight:500, color:tk.t1, whiteSpace:'nowrap' }}>{row.account}</td>
                      <td style={{ padding:'10px 16px', fontSize:11, color:tk.t3 }}>{row.region}</td>
                      <td style={{ padding:'10px 16px' }}><span style={{ fontSize:10, fontWeight:500, color:sc, background:`${sc}15`, padding:'2px 8px', borderRadius:99 }}>{row.stage}</span></td>
                      {showPipeline && <td style={{ padding:'10px 16px', fontSize:12, fontWeight:700, color:tk.t1 }}>${row.pM}M</td>}
                      {showRevenue  && <td style={{ padding:'10px 16px', fontSize:12, fontWeight:row.rev?700:400, color:row.rev?'#70DA25':tk.t3 }}>{row.rev?`$${row.rev}M`:'—'}</td>}
                      {showConv     && <td style={{ padding:'10px 16px', fontSize:11, color:tk.t2 }}>{row.conv}%</td>}
                      {showCampaign && <td style={{ padding:'10px 16px', fontSize:11, color:tk.t2 }}>{row.campaign}</td>}
                      <td style={{ padding:'10px 16px', fontSize:11, color: row.days>30?'#FF4D4D':tk.t3, fontWeight:row.days>30?600:400 }}>{row.days}d{row.days>30?' ⚠':''}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Recommended Actions ── */}
        <div style={{ margin:'24px 28px 0', borderRadius:12, border:`1px solid ${tk.border}`, overflow:'hidden' }}>
          <div style={{ padding:'14px 20px', background:tk.cardDark, borderBottom:`1px solid ${tk.divider}` }}>
            <div style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:tk.t4, marginBottom:2 }}>AI-Generated</div>
            <div style={{ fontSize:14, fontWeight:700, color:tk.t1 }}>Recommended Actions</div>
          </div>
          <div style={{ display:'flex', flexDirection:'column' }}>
            {report.actions.map((a, i) => (
              <div key={i} style={{ padding:'14px 20px', borderBottom: i<report.actions.length-1?`1px solid ${tk.divider}`:'none', display:'flex', gap:16, alignItems:'flex-start', flexWrap:'wrap' }}>
                <span style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color: priorityColor(a.priority), background:`${priorityColor(a.priority)}15`, border:`1px solid ${priorityColor(a.priority)}35`, padding:'3px 10px', borderRadius:99, flexShrink:0 }}>{a.priority}</span>
                <div style={{ flex:1, minWidth:200 }}>
                  <div style={{ fontSize:13, color:tk.t1, fontWeight:500, marginBottom:4 }}>{a.action}</div>
                  <div style={{ fontSize:11, color:tk.t3 }}>Owner: <span style={{ color:tk.t2 }}>{a.owner}</span> · Timeline: <span style={{ color:tk.t2 }}>{a.timeline}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Footer ── */}
        <div style={{ padding:'16px 28px', borderTop:`1px solid ${tk.divider}`, display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:24 }}>
          <span style={{ fontSize:11, color:tk.t4 }}>Powered by Armis Spyglass · Gemini AI · Data verified against source</span>
          <button onClick={onRefine} style={{ display:'flex', alignItems:'center', gap:8, padding:'8px 18px', borderRadius:8, background:'rgba(78,22,131,0.12)', border:'1px solid rgba(78,22,131,0.3)', color:'#7B13E8', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="#7B13E8"/></svg>
            Refine with Gemini
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Chip selector ──────────────────────────────────────────────────────────────
function ChipGroup<T extends string>({ label, options, selected, toggle, tk }: {
  label: string; options: { value: T; label: string }[];
  selected: T[]; toggle: (v: T) => void; tk: ReturnType<typeof useTokens>;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize:11, fontWeight:600, color:tk.t3, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>{label}</div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
        {options.map(opt => {
          const active = selected.includes(opt.value);
          return (
            <button key={opt.value} onClick={() => toggle(opt.value)} style={{ padding:'7px 16px', borderRadius:8, fontSize:13, fontWeight:500, border: active ? '1px solid rgba(78,22,131,0.4)' : `1px solid ${tk.border}`, background: active ? 'rgba(78,22,131,0.12)' : tk.inputBg, color: active ? '#7B13E8' : tk.t2, cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s' }}>
              {active && '✓ '}{opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
const SUGGESTIONS = [
  'Lead trend for my region',
  'Stuck pipeline analysis',
  'Win/loss analysis by campaign',
  'Build a CMO board summary',
];

export default function ReportBuilder() {
  const tk = useTokens();
  const [messages,    setMessages]    = useState<ChatMessage[]>([]);
  const [input,       setInput]       = useState('');
  const [typing,      setTyping]      = useState(false);
  const [formats,     setFormats]     = useState<Format[]>(['excel']);
  const [regions,     setRegions]     = useState<Region[]>(['amer']);
  const [dataPoints,  setDataPoints]  = useState<DataPt[]>(['pipeline','revenue']);
  const [audience,    setAudience]    = useState<Audience[]>(['me']);
  const [generating,  setGenerating]  = useState(false);
  const [aiReport,    setAiReport]    = useState<AiReport | null>(null);
  const [refineMode,  setRefineMode]  = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { role:'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { role:'gemini', text: geminiReply(text) }]);
    }, 800 + Math.random() * 600);
  };

  const toggle = <T extends string>(arr: T[], v: T, set: (a: T[]) => void) =>
    set(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);

  const createReport = () => { setGenerating(true); setAiReport(null); };

  const handleRefine = () => {
    setAiReport(null);
    setRefineMode(true);
    setMessages(m => [...m, { role:'gemini', text: "Sure! Tell me what you'd like to change — a different audience, region, or focus area? I'll rebuild the report based on your feedback." }]);
  };

  const regionLabel   = regions.length === 0 ? 'Global' : regions.map(r => r.toUpperCase()).join(', ');
  const audienceLabel = { me:'Personal Dashboard', sales:'Sales (AEs/BDRs)', sales_leadership:'Sales Leadership', executive:'Executive Team', cmo:'CMO', partner:'Partner Team', rev_ops:'Rev Ops' }[audience[0]||'me'];

  return (
    <div className="page-in" style={{ display:'flex', flexDirection:'column', gap:20 }}>
      {generating && !aiReport && (
        <GenerationScreen
          regionLabel={regionLabel}
          audienceLabel={audienceLabel}
          onDone={() => {
            setAiReport(generateAiReport(audience, regions, dataPoints, messages));
            setGenerating(false);
            setRefineMode(false);
          }}
        />
      )}
      {aiReport && (
        <ReportViewer
          report={aiReport}
          regions={regions}
          dataPoints={dataPoints}
          onClose={() => setAiReport(null)}
          onRefine={handleRefine}
        />
      )}

      {/* ── Gemini Chat ── */}
      <div style={{ background:tk.card, border:`1px solid ${tk.border}`, borderRadius:14, overflow:'hidden' }}>
        <div style={{ padding:'16px 20px', borderBottom:`1px solid ${tk.divider}`, display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:9, background:'linear-gradient(135deg,#4E1683,#2ABAFF)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white"/></svg>
          </div>
          <div>
            <div style={{ fontSize:14, fontWeight:600, color:tk.t1 }}>Gemini</div>
            <div style={{ fontSize:11, color:'#70DA25', display:'flex', alignItems:'center', gap:4 }}>
              <span style={{ width:5, height:5, borderRadius:'50%', background:'#70DA25', display:'inline-block' }} />
              Ready to build your report
            </div>
          </div>
        </div>

        <div style={{ minHeight:180, maxHeight:320, overflowY:'auto', padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
          {messages.length === 0 && !refineMode && (
            <div style={{ display:'flex', gap:10 }}>
              <div style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#4E1683,#2ABAFF)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white"/></svg>
              </div>
              <div style={{ background:tk.inputBg, border:`1px solid ${tk.border}`, borderRadius:'4px 12px 12px 12px', padding:'10px 14px', maxWidth:480 }}>
                <p style={{ fontSize:13, color:tk.t1, margin:'0 0 8px', lineHeight:1.5, fontWeight:500 }}>What report can I help you build today?</p>
                <p style={{ fontSize:12, color:tk.t2, margin:0, lineHeight:1.5 }}>Tell me the focus area or audience — I'll tailor the entire report structure, narrative, charts, and recommendations to match.</p>
              </div>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} style={{ display:'flex', justifyContent: msg.role==='user'?'flex-end':'flex-start', gap:8 }}>
              {msg.role==='gemini' && <div style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#4E1683,#2ABAFF)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white"/></svg></div>}
              <div style={{ background: msg.role==='user'?'rgba(78,22,131,0.12)':tk.inputBg, border:`1px solid ${msg.role==='user'?'rgba(78,22,131,0.25)':tk.border}`, borderRadius: msg.role==='user'?'12px 4px 12px 12px':'4px 12px 12px 12px', padding:'10px 14px', maxWidth:480 }}>
                {msg.text.split('\n').map((line, j) => (
                  <p key={j} style={{ fontSize:13, color: msg.role==='user'?'#7B13E8':tk.t1, margin: j===0?0:'4px 0 0', lineHeight:1.5 }} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>') || '&nbsp;' }} />
                ))}
              </div>
            </div>
          ))}
          {typing && (
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              <div style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#4E1683,#2ABAFF)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white"/></svg></div>
              <div style={{ display:'flex', gap:4, padding:'12px 14px', background:tk.inputBg, border:`1px solid ${tk.border}`, borderRadius:'4px 12px 12px 12px' }}>
                {[0,1,2].map(d => <span key={d} style={{ width:5, height:5, borderRadius:'50%', background:'#7B13E8', display:'inline-block', animation:`bounce 1.2s ${d*0.2}s infinite` }} />)}
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {messages.length === 0 && (
          <div style={{ padding:'0 20px 12px', display:'flex', flexWrap:'wrap', gap:6 }}>
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={() => sendMessage(s)} style={{ padding:'5px 12px', borderRadius:99, fontSize:12, border:`1px solid ${tk.border}`, background:tk.inputBg, color:tk.t2, cursor:'pointer', fontFamily:'inherit', transition:'all 0.15s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor='rgba(78,22,131,0.3)'; (e.currentTarget as HTMLButtonElement).style.color='#7B13E8'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor=tk.border; (e.currentTarget as HTMLButtonElement).style.color=tk.t2; }}
              >{s}</button>
            ))}
          </div>
        )}

        <div style={{ padding:'12px 20px', borderTop:`1px solid ${tk.divider}`, display:'flex', gap:8 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==='Enter' && sendMessage(input)} placeholder="Describe the report focus or audience context..." style={{ flex:1, padding:'9px 14px', borderRadius:8, border:`1px solid ${tk.border}`, background:tk.inputBg, color:tk.t1, fontSize:13, outline:'none', fontFamily:'inherit' }} />
          <button onClick={() => sendMessage(input)} disabled={!input.trim()} style={{ padding:'9px 16px', borderRadius:8, border:'none', background:input.trim()?'#4E1683':tk.progBg, color:input.trim()?'#fff':tk.t3, fontSize:13, fontWeight:500, cursor:input.trim()?'pointer':'default', fontFamily:'inherit', transition:'all 0.15s' }}>Send</button>
        </div>
      </div>

      {/* ── Configuration ── */}
      <div style={{ background:tk.card, border:`1px solid ${tk.border}`, borderRadius:14, padding:'22px 24px' }}>
        <div style={{ fontSize:14, fontWeight:600, color:tk.t1, marginBottom:20 }}>Report Configuration</div>

        <ChipGroup<Format> label="Delivery Format" options={[{value:'excel',label:'Excel'},{value:'csv',label:'CSV'},{value:'pdf',label:'PDF'},{value:'sheets',label:'Google Sheets'},{value:'slack',label:'Slack'}]} selected={formats} toggle={v => toggle(formats,v,setFormats)} tk={tk} />
        <ChipGroup<Region> label="Region" options={[{value:'amer',label:'AMER'},{value:'emea',label:'EMEA'},{value:'apj',label:'APJ'},{value:'global',label:'Global'}]} selected={regions} toggle={v => toggle(regions,v,setRegions)} tk={tk} />
        <ChipGroup<DataPt> label="Data Points" options={[{value:'pipeline',label:'Pipeline'},{value:'revenue',label:'Revenue'},{value:'conversion',label:'Conversion Rates'},{value:'ad_results',label:'Ad Results'},{value:'campaign',label:'Campaign Results'},{value:'win_loss',label:'Win / Loss'}]} selected={dataPoints} toggle={v => toggle(dataPoints,v,setDataPoints)} tk={tk} />
        <ChipGroup<Audience> label="Report Audience" options={[{value:'me',label:'Me'},{value:'sales',label:'Sales (AEs/BDRs)'},{value:'sales_leadership',label:'Sales Leadership'},{value:'executive',label:'Executive Team'},{value:'cmo',label:'CMO'},{value:'partner',label:'Partner Team'},{value:'rev_ops',label:'Rev Ops'}]} selected={audience} toggle={v => toggle(audience,v,setAudience)} tk={tk} />

        <button onClick={createReport} style={{ width:'100%', padding:'13px 0', borderRadius:10, border:'none', background:'linear-gradient(135deg,#4E1683 0%,#2ABAFF 100%)', color:'#fff', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'inherit', boxShadow:'0 4px 16px rgba(78,22,131,0.3)', letterSpacing:'0.02em', transition:'opacity 0.15s' }}
          onMouseEnter={e => (e.currentTarget.style.opacity='0.9')}
          onMouseLeave={e => (e.currentTarget.style.opacity='1')}
        >
          Create Report
        </button>
      </div>
    </div>
  );
}
