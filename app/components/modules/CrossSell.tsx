'use client';

import { useState } from 'react';
import { useTokens } from '@/app/context/useTokens';

type SubTab = 'topops' | 'dark' | 'top100' | 'installbase' | 'whitespace';

const topOps = [
  { account: 'Boeing', industry: 'Aerospace & Defense', stage: 'Evaluation', arr: 3200000, owner: 'Sarah Chen', closeDate: 'Apr 30', nextStep: 'Technical POC review', daysInStage: 28, intent: 91 },
  { account: 'Duke Energy', industry: 'Utilities', stage: 'Evaluation', arr: 2800000, owner: 'Lisa Park', closeDate: 'May 15', nextStep: 'Exec business review', daysInStage: 22, intent: 84 },
  { account: 'JPMorgan Chase', industry: 'Financial Services', stage: 'Negotiate', arr: 2400000, owner: 'Sarah Chen', closeDate: 'Mar 31', nextStep: 'Legal redline review', daysInStage: 14, intent: 97 },
  { account: 'General Motors', industry: 'Automotive Manufacturing', stage: 'Evaluation', arr: 2100000, owner: 'David Kim', closeDate: 'May 30', nextStep: 'OT assessment workshop', daysInStage: 35, intent: 78 },
  { account: 'Raytheon Technologies', industry: 'Defense Manufacturing', stage: 'Propose', arr: 2100000, owner: 'Tom Bradley', closeDate: 'Apr 15', nextStep: 'Re-engage champion', daysInStage: 67, intent: 62 },
  { account: 'Chevron Corporation', industry: 'Oil & Gas', stage: 'Qualify', arr: 1900000, owner: 'Jennifer Wu', closeDate: 'Jun 30', nextStep: 'Discovery call scheduled', daysInStage: 11, intent: 73 },
  { account: 'AT&T', industry: 'Telecommunications', stage: 'Negotiate', arr: 1700000, owner: 'Tom Bradley', closeDate: 'Apr 10', nextStep: 'Final pricing approval', daysInStage: 8, intent: 88 },
  { account: 'Northrop Grumman', industry: 'Aerospace & Defense', stage: 'Evaluation', arr: 1600000, owner: 'Sarah Chen', closeDate: 'May 20', nextStep: 'Security clearance review', daysInStage: 19, intent: 82 },
  { account: 'ExxonMobil', industry: 'Oil & Gas', stage: 'Propose', arr: 1400000, owner: 'Rachel Adams', closeDate: 'Apr 28', nextStep: 'Send revised proposal', daysInStage: 31, intent: 69 },
  { account: 'Verizon Communications', industry: 'Telecommunications', stage: 'Qualify', arr: 1300000, owner: 'Mike Torres', closeDate: 'Jul 15', nextStep: 'Needs analysis meeting', daysInStage: 7, intent: 65 },
];

const goneDark = [
  { account: 'Raytheon Technologies', industry: 'Defense', stage: 'Propose', arr: 2100000, lastActivity: 'Feb 1', daysDark: 67, owner: 'Tom Bradley', lastContact: 'VP of IT (Diane Morrison)', reason: 'Unknown — went silent after proposal' },
  { account: 'Ford Motor Company', industry: 'Automotive', stage: 'Evaluation', arr: 1800000, lastActivity: 'Feb 14', daysDark: 54, owner: 'David Kim', lastContact: 'CISO (James Whitfield)', reason: 'Budget freeze Q1 — re-evaluate in Q2' },
  { account: 'Exelon Corporation', industry: 'Utilities', stage: 'Evaluation', arr: 1400000, lastActivity: 'Feb 19', daysDark: 48, owner: 'Lisa Park', lastContact: 'OT Security Director (Karen Lee)', reason: 'Competing with legacy vendor renewal' },
  { account: 'SAIC', industry: 'Gov. IT Services', stage: 'Qualify', arr: 890000, lastActivity: 'Feb 25', daysDark: 43, owner: 'Jennifer Wu', lastContact: 'Procurement (Scott Davis)', reason: 'RFP process — awaiting procurement decision' },
  { account: 'Dominion Energy', industry: 'Utilities', stage: 'Propose', arr: 1100000, lastActivity: 'Feb 28', daysDark: 38, owner: 'Mike Torres', lastContact: 'VP Infrastructure (Linda Torres)', reason: 'Internal stakeholder alignment in progress' },
];

const top100InStage = [
  { account: 'Boeing', stage: 'Evaluation', industry: 'Aerospace', arr: 3200000, intent: 91, daysInStage: 28 },
  { account: 'Duke Energy', stage: 'Evaluation', industry: 'Utilities', arr: 2800000, intent: 84, daysInStage: 22 },
  { account: 'JPMorgan Chase', stage: 'Negotiate', industry: 'Financial', arr: 2400000, intent: 97, daysInStage: 14 },
  { account: 'General Motors', stage: 'Evaluation', industry: 'Automotive', arr: 2100000, intent: 78, daysInStage: 35 },
  { account: 'Chevron', stage: 'Qualify', industry: 'Energy', arr: 1900000, intent: 73, daysInStage: 11 },
  { account: 'AT&T', stage: 'Negotiate', industry: 'Telecom', arr: 1700000, intent: 88, daysInStage: 8 },
  { account: 'Northrop Grumman', stage: 'Evaluation', industry: 'Defense', arr: 1600000, intent: 82, daysInStage: 19 },
  { account: 'ExxonMobil', stage: 'Propose', industry: 'Energy', arr: 1400000, intent: 69, daysInStage: 31 },
  { account: 'Verizon Communications', stage: 'Qualify', industry: 'Telecom', arr: 1300000, intent: 65, daysInStage: 7 },
  { account: 'Lockheed Martin', stage: 'Evaluate', industry: 'Defense', arr: 1200000, intent: 77, daysInStage: 24 },
  { account: 'NextEra Energy', stage: 'Qualify', industry: 'Utilities', arr: 1100000, intent: 71, daysInStage: 13 },
  { account: 'L3Harris Technologies', stage: 'Evaluation', industry: 'Defense', arr: 980000, intent: 74, daysInStage: 41 },
  { account: 'American Electric Power', stage: 'Qualify', industry: 'Utilities', arr: 950000, intent: 68, daysInStage: 16 },
  { account: 'Honeywell', stage: 'Propose', industry: 'Manufacturing', arr: 920000, intent: 80, daysInStage: 20 },
  { account: 'Caterpillar', stage: 'Qualify', industry: 'Manufacturing', arr: 880000, intent: 63, daysInStage: 9 },
];

const installBase = [
  { account: 'Pfizer', products: ['Device Security', 'OT Monitoring', 'Threat Detection'], arr: 4200000, contractEnd: 'Dec 2025', health: 92, nps: 72, expansionOpp: 'Compliance Manager', expansionArr: 820000 },
  { account: 'Johnson & Johnson', products: ['Device Security', 'Medical IoT'], arr: 3800000, contractEnd: 'Mar 2026', health: 88, nps: 68, expansionOpp: 'OT Monitoring', expansionArr: 640000 },
  { account: 'Merck & Co', products: ['OT Monitoring', 'Threat Detection'], arr: 2900000, contractEnd: 'Jun 2025', health: 76, nps: 55, expansionOpp: 'At risk — low adoption', expansionArr: 0 },
  { account: 'Abbott Laboratories', products: ['Device Security'], arr: 2100000, contractEnd: 'Sep 2025', health: 94, nps: 74, expansionOpp: 'Network Intelligence', expansionArr: 480000 },
  { account: 'Medtronic', products: ['Device Security', 'Medical IoT'], arr: 1800000, contractEnd: 'Jan 2026', health: 85, nps: 62, expansionOpp: 'OT Monitoring', expansionArr: 390000 },
  { account: 'Becton Dickinson', products: ['Device Security'], arr: 1200000, contractEnd: 'Apr 2026', health: 91, nps: 69, expansionOpp: 'Compliance Manager', expansionArr: 280000 },
];

const whitespaceProducts = ['Device Security', 'OT Monitoring', 'Threat Detection', 'Medical IoT', 'Network Intelligence', 'Compliance Mgr'];
const whitespaceAccounts = [
  { name: 'Pfizer', coverage: [true, true, true, false, false, false] },
  { name: 'Johnson & Johnson', coverage: [true, false, false, true, false, false] },
  { name: 'Merck & Co', coverage: [false, true, true, false, false, false] },
  { name: 'Abbott Laboratories', coverage: [true, false, false, false, false, false] },
  { name: 'Medtronic', coverage: [true, false, false, true, false, false] },
  { name: 'Becton Dickinson', coverage: [true, false, false, false, false, false] },
  { name: 'ExxonMobil', coverage: [false, false, false, false, true, false] },
  { name: 'Chevron Corp', coverage: [false, false, false, false, true, false] },
  { name: 'AT&T', coverage: [false, false, true, false, false, false] },
  { name: 'Verizon', coverage: [false, false, false, false, true, false] },
];

const subTabs: { id: SubTab; label: string }[] = [
  { id: 'topops', label: 'Top Opps > $1M' },
  { id: 'dark', label: 'Gone Dark' },
  { id: 'top100', label: 'Top 100 in Stage' },
  { id: 'installbase', label: 'Install Base' },
  { id: 'whitespace', label: 'Whitespace Report' },
];

function fmtArr(n: number) {
  return n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`;
}

function IntentBadge({ score }: { score: number }) {
  const color = score >= 85 ? '#EF2146' : score >= 70 ? '#ED8905' : '#2ABAFF';
  return (
    <span
      className="px-2 py-0.5 rounded text-xs font-bold"
      style={{ background: `${color}18`, color }}
    >
      {score}
    </span>
  );
}

function HealthBar({ score, progBg }: { score: number; progBg: string }) {
  const color = score >= 85 ? '#70DA25' : score >= 70 ? '#ED8905' : '#EF2146';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 rounded-full overflow-hidden" style={{ background: progBg, height: 4, width: 60 }}>
        <div style={{ width: `${score}%`, height: '100%', background: color, borderRadius: 9999 }} />
      </div>
      <span className="text-xs font-semibold" style={{ color }}>{score}</span>
    </div>
  );
}

export default function CrossSell() {
  const tk = useTokens();
  const [activeTab, setActiveTab] = useState<SubTab>('topops');
  const [stageFilter, setStageFilter] = useState<string>('All');

  const stages = ['All', 'Qualify', 'Evaluation', 'Propose', 'Negotiate', 'Evaluate'];
  const filtered100 = stageFilter === 'All' ? top100InStage : top100InStage.filter(o => o.stage === stageFilter);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: tk.t1 }}>
          Cross Sell · Upsell · Expansion
        </h1>
        <p className="text-sm mt-1" style={{ color: tk.t4 }}>
          Install base growth · Pipeline visibility · Whitespace analysis
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Opps > $1M', value: '10', color: '#2ABAFF' },
          { label: 'Gone Dark', value: '5', color: '#EF2146' },
          { label: 'Active in Stage', value: '15', color: '#ED8905' },
          { label: 'Install Base ARR', value: '$16.0M', color: '#70DA25' },
          { label: 'Whitespace TAM', value: '$42.3M', color: '#AA56FD' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl p-4 text-center"
            style={{ background: tk.card, border: `1px solid ${tk.border}` }}
          >
            <div className="text-xl font-bold" style={{ color: kpi.color }}>
              {kpi.value}
            </div>
            <div className="text-xs mt-1" style={{ color: tk.t3 }}>
              {kpi.label}
            </div>
          </div>
        ))}
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: tk.cardDark, border: `1px solid ${tk.dividerMed}`, overflowX: 'auto' }}>
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: activeTab === tab.id ? '#4E1683' : 'transparent',
              color: activeTab === tab.id ? '#FFFFFF' : tk.t3,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Top Ops > $1M */}
      {activeTab === 'topops' && (
        <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.border}` }}>
          <div style={{ overflowX: 'auto' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.border}` }}>
                {['Account', 'Industry', 'Stage', 'ARR', 'Intent', 'Days in Stage', 'Close Date', 'Owner', 'Next Step'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.06em' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topOps.map((op, i) => (
                <tr
                  key={op.account}
                  style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}
                >
                  <td className="px-4 py-3 font-semibold" style={{ color: tk.t1 }}>{op.account}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: tk.t3 }}>{op.industry}</td>
                  <td className="px-4 py-3">
                    <span
                      className="px-2 py-0.5 rounded text-xs font-semibold"
                      style={{
                        background: op.stage === 'Negotiate' ? 'rgba(112,218,37,0.12)' : op.stage === 'Evaluation' || op.stage === 'Evaluate' ? 'rgba(42,186,255,0.1)' : 'rgba(237,137,5,0.12)',
                        color: op.stage === 'Negotiate' ? '#70DA25' : op.stage === 'Evaluation' || op.stage === 'Evaluate' ? '#2ABAFF' : '#ED8905',
                      }}
                    >
                      {op.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-bold" style={{ color: '#70DA25' }}>{fmtArr(op.arr)}</td>
                  <td className="px-4 py-3"><IntentBadge score={op.intent} /></td>
                  <td className="px-4 py-3 text-xs" style={{ color: op.daysInStage > 45 ? '#EF2146' : op.daysInStage > 30 ? '#ED8905' : tk.t3 }}>
                    {op.daysInStage}d
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: tk.t2 }}>{op.closeDate}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: tk.t3 }}>{op.owner}</td>
                  <td className="px-4 py-3 text-xs max-w-xs" style={{ color: tk.t2 }}>{op.nextStep}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {/* Gone Dark */}
      {activeTab === 'dark' && (
        <div className="flex flex-col gap-4">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm"
            style={{ background: 'rgba(239,33,70,0.08)', border: '1px solid rgba(239,33,70,0.2)', color: '#EF2146' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF2146" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
            5 accounts have gone dark — representing $7.4M in pipeline at risk. AI recommends immediate re-engagement.
          </div>
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.border}` }}>
            <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.border}` }}>
                  {['Account', 'Industry', 'Stage', 'ARR at Risk', 'Last Activity', 'Days Dark', 'Last Contact', 'Owner', 'Notes'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.06em' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {goneDark.map((op, i) => (
                  <tr key={op.account} style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}>
                    <td className="px-4 py-3 font-semibold" style={{ color: tk.t1 }}>{op.account}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: tk.t3 }}>{op.industry}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded text-xs" style={{ background: 'rgba(42,186,255,0.1)', color: '#2ABAFF' }}>
                        {op.stage}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-bold" style={{ color: '#EF2146' }}>{fmtArr(op.arr)}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: tk.t3 }}>{op.lastActivity}</td>
                    <td className="px-4 py-3">
                      <span
                        className="px-2 py-0.5 rounded text-xs font-bold"
                        style={{ background: op.daysDark > 60 ? 'rgba(239,33,70,0.15)' : 'rgba(237,137,5,0.12)', color: op.daysDark > 60 ? '#EF2146' : '#ED8905' }}
                      >
                        {op.daysDark}d
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: tk.t2 }}>{op.lastContact}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: tk.t3 }}>{op.owner}</td>
                    <td className="px-4 py-3 text-xs max-w-xs" style={{ color: tk.t3 }}>{op.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}

      {/* Top 100 in Stage */}
      {activeTab === 'top100' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold" style={{ color: tk.t3 }}>Filter by stage:</span>
            {stages.map((s) => (
              <button
                key={s}
                onClick={() => setStageFilter(s)}
                className="px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: stageFilter === s ? '#4E1683' : tk.card,
                  color: stageFilter === s ? '#FFFFFF' : tk.t3,
                  border: `1px solid ${stageFilter === s ? '#7B13E8' : tk.border}`,
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.border}` }}>
            <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.border}` }}>
                  {['Rank', 'Account', 'Industry', 'Stage', 'Est. ARR', 'Intent Score', 'Days in Stage'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.06em' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered100.map((op, i) => (
                  <tr key={op.account} style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}>
                    <td className="px-4 py-3 text-xs font-bold" style={{ color: tk.t4 }}>#{i + 1}</td>
                    <td className="px-4 py-3 font-semibold" style={{ color: tk.t1 }}>{op.account}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: tk.t3 }}>{op.industry}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded text-xs" style={{ background: 'rgba(42,186,255,0.1)', color: '#2ABAFF' }}>
                        {op.stage}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-bold" style={{ color: '#70DA25' }}>{fmtArr(op.arr)}</td>
                    <td className="px-4 py-3"><IntentBadge score={op.intent} /></td>
                    <td className="px-4 py-3 text-xs" style={{ color: op.daysInStage > 45 ? '#EF2146' : tk.t3 }}>
                      {op.daysInStage}d
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}

      {/* Install Base */}
      {activeTab === 'installbase' && (
        <div className="flex flex-col gap-4">
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.border}` }}>
            <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.border}` }}>
                  {['Account', 'Active Products', 'ARR', 'Contract End', 'Health Score', 'NPS', 'Expansion Opportunity', 'Exp. ARR'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.06em' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {installBase.map((acct, i) => (
                  <tr key={acct.account} style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}>
                    <td className="px-4 py-3 font-semibold" style={{ color: tk.t1 }}>{acct.account}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {acct.products.map((p) => (
                          <span key={p} className="px-1.5 py-0.5 rounded text-xs" style={{ background: 'rgba(42,186,255,0.1)', color: '#2ABAFF', border: '1px solid rgba(42,186,255,0.18)' }}>
                            {p}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-bold" style={{ color: '#70DA25' }}>{fmtArr(acct.arr)}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: tk.t2 }}>{acct.contractEnd}</td>
                    <td className="px-4 py-3"><HealthBar score={acct.health} progBg={tk.progBg} /></td>
                    <td className="px-4 py-3 text-xs" style={{ color: tk.t2 }}>{acct.nps}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: acct.expansionArr === 0 ? '#EF2146' : '#ED8905' }}>
                      {acct.expansionOpp}
                    </td>
                    <td className="px-4 py-3 font-semibold text-xs" style={{ color: acct.expansionArr > 0 ? '#AA56FD' : tk.t4 }}>
                      {acct.expansionArr > 0 ? fmtArr(acct.expansionArr) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}

      {/* Whitespace Report */}
      {activeTab === 'whitespace' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm" style={{ color: tk.t3 }}>
              Coverage matrix — green = deployed · dark = whitespace opportunity
            </p>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5" style={{ color: tk.t1 }}><span className="w-3 h-3 rounded-sm inline-block" style={{ background: '#70DA25' }} /> Deployed</span>
              <span className="flex items-center gap-1.5" style={{ color: tk.t3 }}><span className="w-3 h-3 rounded-sm inline-block" style={{ background: tk.progBg }} /> Whitespace</span>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.border}` }}>
            <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.border}` }}>
                  <th className="px-4 py-3 text-left text-xs font-semibold" style={{ color: tk.t4 }}>Account</th>
                  {whitespaceProducts.map((p) => (
                    <th key={p} className="px-3 py-3 text-center text-xs font-semibold" style={{ color: tk.t4, minWidth: 90 }}>
                      {p}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-center text-xs font-semibold" style={{ color: tk.t4 }}>Coverage</th>
                </tr>
              </thead>
              <tbody>
                {whitespaceAccounts.map((acct, i) => {
                  const covered = acct.coverage.filter(Boolean).length;
                  const pct = Math.round((covered / whitespaceProducts.length) * 100);
                  return (
                    <tr key={acct.name} style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}>
                      <td className="px-4 py-3 font-semibold" style={{ color: tk.t1 }}>{acct.name}</td>
                      {acct.coverage.map((has, j) => (
                        <td key={j} className="px-3 py-3 text-center">
                          {has ? (
                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg" style={{ background: 'rgba(112,218,37,0.15)' }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#70DA25" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg" style={{ background: tk.cardDark, border: `1px dashed ${tk.border}` }}>
                              <span className="w-1 h-1 rounded-full" style={{ background: tk.t4 }} />
                            </span>
                          )}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-center">
                        <span className="text-xs font-bold" style={{ color: pct >= 50 ? '#70DA25' : pct >= 25 ? '#ED8905' : '#EF2146' }}>
                          {pct}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </div>
          <div
            className="rounded-xl p-4"
            style={{ background: 'rgba(170,86,253,0.06)', border: '1px solid rgba(170,86,253,0.18)' }}
          >
            <p className="text-sm font-semibold flex items-center gap-1.5" style={{ color: '#AA56FD' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#AA56FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              AI Whitespace Insight
            </p>
            <p className="text-xs mt-1" style={{ color: tk.t2 }}>
              6 of your install base accounts have less than 33% product coverage — representing an estimated $3.1M in net-new ARR from upsell alone. Pfizer and J&J are your highest-value expansion targets with strong health scores (92, 88) and confirmed whitespace in Compliance Manager and OT Monitoring.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
