'use client';

import { useState } from 'react';
import { useTokens } from '@/app/context/useTokens';

function KpiIcon({ type, color }: { type: string; color: string }) {
  if (type === 'risk') return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
  if (type === 'ai') return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
      <path d="M9 8h6M9 12h4" />
    </svg>
  );
  if (type === 'check') return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  );
  // revenue
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6" />
    </svg>
  );
}

function InsightIcon({ type, color }: { type: string; color: string }) {
  if (type === 'pipeline') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
  if (type === 'campaign') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" /><polyline points="8 21 12 17 16 21" />
    </svg>
  );
  if (type === 'competitive') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" fill={color} stroke="none" />
    </svg>
  );
  // expansion
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

const criticalAlerts = [
  {
    id: 1,
    severity: 'CRITICAL',
    color: '#EF2146',
    bg: 'rgba(239,33,70,0.08)',
    border: 'rgba(239,33,70,0.22)',
    title: 'Raytheon Technologies — $2.1M Opp Gone Dark 67 Days',
    body: 'Your $2.1M opportunity with Raytheon Technologies has had zero activity for 67 days. The deal was in Propose stage. Last contact was VP of IT (Diane Morrison). Their 6sense intent score has re-surged to 74 this week, suggesting renewed internal interest. Immediate executive outreach recommended.',
    actions: ['Schedule exec call with Diane Morrison', 'Send personalized OT security briefing', 'Loop in field sales for in-person meeting'],
    module: 'Bowtie Funnel → Decision Stage',
    eta: 'Respond within 48h',
  },
  {
    id: 2,
    severity: 'CRITICAL',
    color: '#EF2146',
    bg: 'rgba(239,33,70,0.08)',
    border: 'rgba(239,33,70,0.22)',
    title: 'Q4 Revenue Attainment at 34% with 6 Weeks Remaining',
    body: 'Current Q4 revenue closed is $48M against a $142M quarterly target — 34% attainment with 6 weeks left. Historically, Armis has closed 60%+ of Q4 revenue in the final 3 weeks. The 312 accounts in Decision stage represent up to $89M potential. Pipeline acceleration strategy needed now.',
    actions: ['Identify top 20 Decision-stage accounts for deal acceleration', 'Run Q4 SPIFF for enterprise closings', 'Executive sponsor program for top 5 deals'],
    module: 'Goals & Attainment → Q4 View',
    eta: 'Respond within 24h',
  },
  {
    id: 3,
    severity: 'HIGH',
    color: '#ED8905',
    bg: 'rgba(237,137,5,0.08)',
    border: 'rgba(237,137,5,0.22)',
    title: 'LinkedIn Campaign CPL 65% Above Benchmark — Budget Reallocation Needed',
    body: 'Your LinkedIn Manufacturing ABM campaign is generating leads at $234 CPL vs an industry benchmark of $142. Meanwhile, 6sense is performing 31% above target with a $173 CPL. Recommend reallocating $40K from LinkedIn to 6sense this week to maximize ROI before quarter end.',
    actions: ['Pause LinkedIn Manufacturing campaign', 'Reallocate $40K to 6sense ABM program', 'A/B test new LinkedIn creative for Q2'],
    module: 'Paid Media → LinkedIn',
    eta: 'Respond within 1 week',
  },
  {
    id: 4,
    severity: 'HIGH',
    color: '#ED8905',
    bg: 'rgba(237,137,5,0.08)',
    border: 'rgba(237,137,5,0.22)',
    title: 'Merck Health Score Dropped to 76 — Renewal Risk in Jun 2025',
    body: 'Merck\'s account health score has declined from 88 to 76 over the past 60 days. Product adoption in OT Monitoring is at 41% — significantly below the 70% benchmark for healthy renewals. Their $2.9M renewal is due June 2025. A QBR with executive sponsorship is needed in the next 30 days.',
    actions: ['Schedule QBR with Merck\'s CISO and IT leadership', 'Assign CSM to run OT Monitoring adoption workshop', 'Develop renewal risk playbook with CS team'],
    module: 'Cross Sell → Install Base',
    eta: 'Respond within 2 weeks',
  },
];

const aiInsights = [
  {
    id: 1,
    type: 'Pipeline Intelligence',
    iconType: 'pipeline',
    color: '#AA56FD',
    insight: 'Your average deal velocity has slowed by 18 days vs Q3. 23 opportunities have been in Evaluate stage for more than 60 days. Historically, deals stalled at this stage have a 31% higher churn rate. Focus deal acceleration on JPMorgan Chase, Boeing, and Duke Energy — your 3 largest Decision-adjacent deals.',
    confidence: 94,
    impact: 'High',
    dataSource: 'SFDC + Historical Win/Loss',
  },
  {
    id: 2,
    type: 'Campaign Performance',
    iconType: 'campaign',
    color: '#2ABAFF',
    insight: '6sense ABM is outperforming all other channels by 2.4x on pipeline attribution. Accounts targeted by 6sense in Q3 closed 22% faster and at 14% higher ACV. Consider expanding 6sense budget by $50K and targeting Utilities vertical — 34 utility accounts currently in high-intent surge.',
    confidence: 87,
    impact: 'High',
    dataSource: '6sense + SFDC Attribution',
  },
  {
    id: 3,
    type: 'Competitive Intelligence',
    iconType: 'competitive',
    color: '#ED8905',
    insight: 'Competitor mentions detected in 3 active evaluations: Ford Motor (Claroty), SAIC (Forescout), and Exelon (Nozomi). Ford is the highest risk — Claroty demo was mentioned in Gong call on Feb 14. Recommend deploying competitive battlecard and scheduling a head-to-head technical workshop.',
    confidence: 78,
    impact: 'Medium',
    dataSource: 'Gong + 6sense Bombora',
  },
  {
    id: 4,
    type: 'Expansion Opportunity',
    iconType: 'expansion',
    color: '#70DA25',
    insight: 'Pfizer\'s OT environment has grown by 34% in device count since initial deployment per our telemetry data. They are now monitoring 2,400 devices but licensed for 2,000 — creating an immediate upsell opportunity. Additionally, their Compliance Manager whitespace represents $820K in net-new ARR.',
    confidence: 92,
    impact: 'High',
    dataSource: 'Armis Platform Telemetry + SFDC',
  },
];

const nextSteps = [
  { priority: 1, urgency: 'TODAY', color: '#EF2146', task: 'Call Diane Morrison at Raytheon Technologies — re-engage $2.1M dark opp', owner: 'Tom Bradley', category: 'Deal Acceleration' },
  { priority: 2, urgency: 'TODAY', color: '#EF2146', task: 'Q4 deal acceleration review — identify Top 20 Decision accounts for push', owner: 'Sales Leadership', category: 'Revenue' },
  { priority: 3, urgency: 'THIS WEEK', color: '#ED8905', task: 'Reallocate $40K from LinkedIn to 6sense campaign budget', owner: 'Demand Gen', category: 'Campaign Optimization' },
  { priority: 4, urgency: 'THIS WEEK', color: '#ED8905', task: 'Deploy Claroty battlecard to Ford Motor evaluation team', owner: 'David Kim', category: 'Competitive' },
  { priority: 5, urgency: 'THIS WEEK', color: '#ED8905', task: 'Schedule Pfizer expansion conversation — device count overage + Compliance Mgr', owner: 'Jennifer Wu', category: 'Expansion' },
  { priority: 6, urgency: 'THIS WEEK', color: '#ED8905', task: 'Launch Utilities ABM surge list in 6sense — 34 accounts in intent spike', owner: 'Demand Gen', category: 'Campaign' },
  { priority: 7, urgency: 'THIS MONTH', color: '#2ABAFF', task: 'Schedule Merck QBR — health score at 76, renewal at risk in June 2025', owner: 'Rachel Adams', category: 'Customer Success' },
  { priority: 8, urgency: 'THIS MONTH', color: '#2ABAFF', task: 'Submit Pfizer case study request to Customer Marketing', owner: 'Sarah Chen', category: 'Advocacy' },
];

const kpiMetrics = [
  { label: 'Pipeline at Risk', value: '$7.4M', trend: '-12%', trendColor: '#EF2146', sub: 'Gone dark accounts', iconType: 'risk' },
  { label: 'AI Confidence Score', value: '91%', trend: '+4%', trendColor: '#70DA25', sub: 'Forecast accuracy', iconType: 'ai' },
  { label: 'Actions Completed', value: '23/31', trend: '74%', trendColor: '#ED8905', sub: 'This week', iconType: 'check' },
  { label: 'Revenue Impact', value: '$12.6M', trend: 'Addressable', trendColor: '#2ABAFF', sub: 'From recommendations', iconType: 'revenue' },
];

export default function RecommendedActions() {
  const tk = useTokens();
  const [expandedAlert, setExpandedAlert] = useState<number | null>(1);
  const [dismissedInsights, setDismissedInsights] = useState<number[]>([]);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-start justify-between wrap-mobile">
        <div>
          <div className="flex items-center gap-3 mb-1 flex-wrap">
            <h1 className="text-2xl font-bold" style={{ color: tk.t1 }}>
              AI Recommended Actions
            </h1>
            <span
              className="px-2 py-0.5 rounded text-xs font-bold"
              style={{ background: 'rgba(170,86,253,0.15)', color: '#AA56FD', letterSpacing: '0.08em' }}
            >
              AI POWERED
            </span>
          </div>
          <p className="text-sm" style={{ color: tk.t4 }}>
            Fully contextualized intelligence across pipeline, campaigns, install base, and competitive signals
          </p>
        </div>
        <div
          className="px-3 py-2 rounded-lg text-xs"
          style={{ background: tk.card, border: `1px solid ${tk.border}`, color: tk.t3, flexShrink: 0 }}
        >
          Last updated: 9:14 AM today
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {kpiMetrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl p-4"
            style={{ background: tk.card, border: `1px solid ${tk.border}` }}
          >
            <div className="flex items-start justify-between mb-2">
              <KpiIcon type={m.iconType} color={m.trendColor} />
              <span className="text-xs font-bold" style={{ color: m.trendColor }}>
                {m.trend}
              </span>
            </div>
            <div className="text-2xl font-bold" style={{ color: tk.t1 }}>
              {m.value}
            </div>
            <div className="text-xs mt-1" style={{ color: tk.t1 }}>{m.label}</div>
            <div className="text-xs" style={{ color: tk.t4 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Critical Alerts */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold tracking-wider flex items-center gap-1.5" style={{ color: '#EF2146' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EF2146" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
            CRITICAL ALERTS
          </span>
          <span
            className="px-2 py-0.5 rounded-full text-xs font-bold"
            style={{ background: 'rgba(239,33,70,0.15)', color: '#EF2146' }}
          >
            {criticalAlerts.length} active
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {criticalAlerts.map((alert) => (
            <div
              key={alert.id}
              className="rounded-xl overflow-hidden"
              style={{ background: alert.bg, border: `1px solid ${alert.border}` }}
            >
              <button
                className="w-full flex items-center gap-3 p-4 text-left"
                onClick={() => setExpandedAlert(expandedAlert === alert.id ? null : alert.id)}
              >
                <span
                  className="px-2 py-0.5 rounded text-xs font-bold flex-shrink-0"
                  style={{ background: `${alert.color}22`, color: alert.color, letterSpacing: '0.08em' }}
                >
                  {alert.severity}
                </span>
                <span className="flex-1 text-sm font-semibold" style={{ color: tk.t1 }}>
                  {alert.title}
                </span>
                <span className="text-xs flex-shrink-0" style={{ color: alert.color }}>
                  {alert.eta}
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={tk.t3}
                  strokeWidth="2"
                  style={{ transform: expandedAlert === alert.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {expandedAlert === alert.id && (
                <div className="px-4 pb-4 flex flex-col gap-4">
                  <p className="text-sm" style={{ color: tk.t2, lineHeight: 1.6 }}>
                    {alert.body}
                  </p>
                  <div>
                    <p className="text-xs font-bold mb-2" style={{ color: tk.t1 }}>
                      Recommended Actions:
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {alert.actions.map((action, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs" style={{ color: tk.t2 }}>
                          <span className="font-bold flex-shrink-0" style={{ color: alert.color }}>
                            {i + 1}.
                          </span>
                          {action}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs" style={{ color: tk.t4 }}>
                      Source: {alert.module}
                    </span>
                    <button
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                      style={{ background: `${alert.color}22`, color: alert.color, border: `1px solid ${alert.color}44` }}
                    >
                      Mark as Actioned →
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold tracking-wider flex items-center gap-1.5" style={{ color: '#AA56FD' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#AA56FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="M9 8h6M9 12h4" /></svg>
            AI INSIGHTS
          </span>
          <span className="text-xs" style={{ color: tk.t4 }}>
            Synthesized from SFDC · 6sense · Gong · Platform Telemetry
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {aiInsights
            .filter((i) => !dismissedInsights.includes(i.id))
            .map((insight) => (
              <div
                key={insight.id}
                className="rounded-xl p-5 flex flex-col gap-3"
                style={{ background: tk.card, border: `1px solid ${tk.border}` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <InsightIcon type={insight.iconType} color={insight.color} />
                    <span className="text-xs font-bold" style={{ color: insight.color }}>
                      {insight.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: tk.t4 }}>
                      Impact:{' '}
                      <span style={{ color: insight.impact === 'High' ? '#70DA25' : '#ED8905' }}>
                        {insight.impact}
                      </span>
                    </span>
                    <button
                      onClick={() => setDismissedInsights([...dismissedInsights, insight.id])}
                      className="flex items-center justify-center"
                      style={{ color: tk.t4 }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={tk.t4} strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
                    </button>
                  </div>
                </div>
                <p className="text-xs" style={{ color: tk.t2, lineHeight: 1.6 }}>
                  {insight.insight}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: tk.t4 }}>Confidence:</span>
                    <div className="flex items-center gap-1.5">
                      <div className="rounded-full overflow-hidden" style={{ background: tk.progBg, height: 4, width: 48 }}>
                        <div style={{ width: `${insight.confidence}%`, height: '100%', background: insight.color, borderRadius: 9999 }} />
                      </div>
                      <span className="text-xs font-bold" style={{ color: insight.color }}>
                        {insight.confidence}%
                      </span>
                    </div>
                  </div>
                  <span className="text-xs" style={{ color: tk.t4 }}>
                    {insight.dataSource}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Next Steps */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold tracking-wider flex items-center gap-1.5" style={{ color: '#2ABAFF' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2ABAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
            PRIORITIZED NEXT STEPS
          </span>
          <span className="text-xs" style={{ color: tk.t4 }}>
            {nextSteps.length} actions · AI-ranked by revenue impact
          </span>
        </div>
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: `1px solid ${tk.border}`, overflowX: 'auto' }}
        >
          {nextSteps.map((step, i) => (
            <div
              key={step.priority}
              className="flex items-center gap-4 px-5 py-3.5 flex-wrap"
              style={{
                background: i % 2 === 0 ? tk.card : tk.cardDark,
                borderBottom: i < nextSteps.length - 1 ? `1px solid ${tk.divider}` : 'none',
              }}
            >
              <span
                className="text-xs font-bold w-5 flex-shrink-0"
                style={{ color: tk.t4 }}
              >
                #{step.priority}
              </span>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded flex-shrink-0"
                style={{
                  background: `${step.color}15`,
                  color: step.color,
                  letterSpacing: '0.06em',
                  minWidth: 76,
                  textAlign: 'center',
                }}
              >
                {step.urgency}
              </span>
              <span className="flex-1 text-sm" style={{ color: tk.t1 }}>
                {step.task}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded flex-shrink-0"
                style={{ background: tk.cardDark, color: tk.t3, border: `1px solid ${tk.divider}` }}
              >
                {step.category}
              </span>
              <span className="text-xs flex-shrink-0" style={{ color: tk.t4 }}>
                {step.owner}
              </span>
              <button
                className="text-xs font-semibold px-2 py-1 rounded flex-shrink-0 transition-opacity hover:opacity-80"
                style={{ background: 'rgba(42,186,255,0.1)', color: '#2ABAFF', border: '1px solid rgba(42,186,255,0.2)' }}
              >
                Done
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
