'use client';

import { useState } from 'react';
import { useTokens } from '@/app/context/useTokens';

interface StageAccount {
  name: string;
  industry: string;
  arrPotential: number;
  intentScore: number;
  status: string;
  entryDate: string;
  owner: string;
}

const stageAccounts: Record<string, StageAccount[]> = {
  Awareness: [
    { name: 'General Motors', industry: 'Automotive Manufacturing', arrPotential: 2400000, intentScore: 42, status: 'Researching', entryDate: 'Aug 12', owner: 'David Kim' },
    { name: 'Ford Motor Company', industry: 'Automotive Manufacturing', arrPotential: 2100000, intentScore: 38, status: 'Researching', entryDate: 'Sep 1', owner: 'David Kim' },
    { name: 'Caterpillar', industry: 'Heavy Equipment Manufacturing', arrPotential: 1800000, intentScore: 45, status: 'Content Engaged', entryDate: 'Jul 28', owner: 'Jennifer Wu' },
    { name: 'Honeywell International', industry: 'Industrial Manufacturing', arrPotential: 2200000, intentScore: 51, status: 'Content Engaged', entryDate: 'Aug 5', owner: 'Mike Torres' },
    { name: 'Emerson Electric', industry: 'Industrial Automation', arrPotential: 1600000, intentScore: 39, status: 'Researching', entryDate: 'Sep 15', owner: 'Sarah Chen' },
    { name: 'Parker Hannifin', industry: 'Motion & Control', arrPotential: 1400000, intentScore: 33, status: 'Researching', entryDate: 'Oct 2', owner: 'Tom Bradley' },
    { name: 'Eaton Corporation', industry: 'Power Management', arrPotential: 1700000, intentScore: 47, status: 'Content Engaged', entryDate: 'Aug 20', owner: 'Rachel Adams' },
    { name: 'Illinois Tool Works', industry: 'Industrial Manufacturing', arrPotential: 1500000, intentScore: 36, status: 'Researching', entryDate: 'Sep 8', owner: 'Jennifer Wu' },
    { name: 'Deere & Company', industry: 'Agricultural Equipment', arrPotential: 1900000, intentScore: 44, status: 'Content Engaged', entryDate: 'Aug 18', owner: 'David Kim' },
    { name: '3M Company', industry: 'Industrial Manufacturing', arrPotential: 2000000, intentScore: 48, status: 'Content Engaged', entryDate: 'Jul 15', owner: 'Lisa Park' },
    { name: 'Rockwell Automation', industry: 'Industrial Automation', arrPotential: 1300000, intentScore: 55, status: 'Ad Engaged', entryDate: 'Sep 22', owner: 'Mike Torres' },
    { name: 'Textron', industry: 'Aerospace & Manufacturing', arrPotential: 1100000, intentScore: 31, status: 'Researching', entryDate: 'Oct 10', owner: 'Tom Bradley' },
    { name: 'Cummins Inc', industry: 'Engine Manufacturing', arrPotential: 1200000, intentScore: 40, status: 'Researching', entryDate: 'Sep 30', owner: 'Sarah Chen' },
    { name: 'Roper Technologies', industry: 'Diversified Industrial', arrPotential: 980000, intentScore: 28, status: 'Researching', entryDate: 'Oct 18', owner: 'Rachel Adams' },
    { name: 'Dover Corporation', industry: 'Industrial Manufacturing', arrPotential: 850000, intentScore: 32, status: 'Researching', entryDate: 'Nov 1', owner: 'Jennifer Wu' },
  ],
  Consideration: [
    { name: 'Duke Energy', industry: 'Electric Utilities', arrPotential: 2800000, intentScore: 68, status: 'Webinar Attended', entryDate: 'Jul 10', owner: 'Lisa Park' },
    { name: 'NextEra Energy', industry: 'Electric Utilities', arrPotential: 2400000, intentScore: 62, status: 'Asset Downloaded', entryDate: 'Jul 22', owner: 'Mike Torres' },
    { name: 'Dominion Energy', industry: 'Electric Utilities', arrPotential: 1900000, intentScore: 57, status: 'Demo Request', entryDate: 'Aug 3', owner: 'Tom Bradley' },
    { name: 'Southern Company', industry: 'Electric Utilities', arrPotential: 1700000, intentScore: 60, status: 'Webinar Attended', entryDate: 'Aug 14', owner: 'Lisa Park' },
    { name: 'American Electric Power', industry: 'Electric Utilities', arrPotential: 1500000, intentScore: 53, status: 'Asset Downloaded', entryDate: 'Sep 5', owner: 'Rachel Adams' },
    { name: 'Consolidated Edison', industry: 'Electric Utilities', arrPotential: 1300000, intentScore: 58, status: 'Webinar Attended', entryDate: 'Aug 28', owner: 'Jennifer Wu' },
    { name: 'Exelon Corporation', industry: 'Nuclear & Electric Utilities', arrPotential: 2100000, intentScore: 65, status: 'Demo Request', entryDate: 'Jul 30', owner: 'David Kim' },
    { name: 'Sempra Energy', industry: 'Electric Utilities', arrPotential: 1400000, intentScore: 52, status: 'Asset Downloaded', entryDate: 'Sep 12', owner: 'Sarah Chen' },
    { name: 'Entergy Corporation', industry: 'Electric Utilities', arrPotential: 1100000, intentScore: 49, status: 'Researching', entryDate: 'Sep 25', owner: 'Tom Bradley' },
    { name: 'Evergy', industry: 'Electric Utilities', arrPotential: 900000, intentScore: 44, status: 'Webinar Attended', entryDate: 'Oct 5', owner: 'Mike Torres' },
    { name: 'NiSource', industry: 'Gas & Electric Utilities', arrPotential: 850000, intentScore: 41, status: 'Asset Downloaded', entryDate: 'Oct 15', owner: 'Rachel Adams' },
    { name: 'Ameren Corporation', industry: 'Electric & Gas Utilities', arrPotential: 980000, intentScore: 46, status: 'Webinar Attended', entryDate: 'Oct 8', owner: 'Lisa Park' },
  ],
  Evaluation: [
    { name: 'Boeing', industry: 'Aerospace & Defense', arrPotential: 3200000, intentScore: 91, status: 'Active POC', entryDate: 'Feb 9', owner: 'Sarah Chen' },
    { name: 'Lockheed Martin', industry: 'Aerospace & Defense', arrPotential: 1200000, intentScore: 77, status: 'Technical Review', entryDate: 'Jan 28', owner: 'David Kim' },
    { name: 'Northrop Grumman', industry: 'Aerospace & Defense', arrPotential: 1600000, intentScore: 82, status: 'Active POC', entryDate: 'Feb 18', owner: 'Sarah Chen' },
    { name: 'General Dynamics', industry: 'Defense Systems', arrPotential: 1400000, intentScore: 76, status: 'Technical Review', entryDate: 'Jan 15', owner: 'Tom Bradley' },
    { name: 'L3Harris Technologies', industry: 'Defense Electronics', arrPotential: 980000, intentScore: 74, status: 'Active POC', entryDate: 'Feb 22', owner: 'Mike Torres' },
    { name: 'Leidos Holdings', industry: 'Defense IT Services', arrPotential: 870000, intentScore: 71, status: 'Technical Review', entryDate: 'Mar 1', owner: 'Jennifer Wu' },
    { name: 'SAIC', industry: 'Gov. IT Services', arrPotential: 890000, intentScore: 68, status: 'Proposal Reviewing', entryDate: 'Jan 20', owner: 'Jennifer Wu' },
    { name: 'Booz Allen Hamilton', industry: 'Defense Consulting', arrPotential: 760000, intentScore: 65, status: 'Technical Review', entryDate: 'Feb 5', owner: 'Rachel Adams' },
    { name: 'CACI International', industry: 'IT & Network Solutions', arrPotential: 620000, intentScore: 61, status: 'Technical Review', entryDate: 'Mar 5', owner: 'Tom Bradley' },
    { name: 'Ford Motor Company', industry: 'Automotive Manufacturing', arrPotential: 1800000, intentScore: 59, status: 'Gone Dark', entryDate: 'Jan 10', owner: 'David Kim' },
  ],
  Decision: [
    { name: 'JPMorgan Chase', industry: 'Financial Services', arrPotential: 2400000, intentScore: 97, status: 'In Legal Review', entryDate: 'Mar 1', owner: 'Sarah Chen' },
    { name: 'Bank of America', industry: 'Financial Services', arrPotential: 2100000, intentScore: 89, status: 'Exec Alignment', entryDate: 'Feb 20', owner: 'Lisa Park' },
    { name: 'Wells Fargo', industry: 'Financial Services', arrPotential: 1800000, intentScore: 84, status: 'Procurement Review', entryDate: 'Feb 15', owner: 'Mike Torres' },
    { name: 'Citigroup', industry: 'Financial Services', arrPotential: 1600000, intentScore: 81, status: 'Procurement Review', entryDate: 'Feb 22', owner: 'Rachel Adams' },
    { name: 'Goldman Sachs', industry: 'Investment Banking', arrPotential: 1400000, intentScore: 79, status: 'Final Approval', entryDate: 'Mar 3', owner: 'Tom Bradley' },
    { name: 'Morgan Stanley', industry: 'Financial Services', arrPotential: 1200000, intentScore: 76, status: 'Exec Alignment', entryDate: 'Feb 28', owner: 'Jennifer Wu' },
    { name: 'US Bancorp', industry: 'Financial Services', arrPotential: 980000, intentScore: 73, status: 'Procurement Review', entryDate: 'Feb 18', owner: 'David Kim' },
    { name: 'PNC Financial Services', industry: 'Financial Services', arrPotential: 860000, intentScore: 70, status: 'Final Approval', entryDate: 'Mar 5', owner: 'Sarah Chen' },
  ],
  'Closed Won': [
    { name: 'Pfizer', industry: 'Pharmaceuticals', arrPotential: 4200000, intentScore: 99, status: 'Active Customer', entryDate: 'Sep 15', owner: 'Jennifer Wu' },
    { name: 'Johnson & Johnson', industry: 'Healthcare', arrPotential: 3800000, intentScore: 99, status: 'Active Customer', entryDate: 'Aug 22', owner: 'Sarah Chen' },
    { name: 'Merck & Co', industry: 'Pharmaceuticals', arrPotential: 2900000, intentScore: 99, status: 'Active Customer', entryDate: 'Oct 5', owner: 'Rachel Adams' },
    { name: 'Abbott Laboratories', industry: 'Medical Devices', arrPotential: 2100000, intentScore: 99, status: 'Active Customer', entryDate: 'Nov 12', owner: 'David Kim' },
    { name: 'Medtronic', industry: 'Medical Devices', arrPotential: 1800000, intentScore: 99, status: 'Active Customer', entryDate: 'Oct 30', owner: 'Mike Torres' },
    { name: 'Becton Dickinson', industry: 'Medical Devices & Diagnostics', arrPotential: 1200000, intentScore: 99, status: 'Active Customer', entryDate: 'Dec 3', owner: 'Lisa Park' },
  ],
  Onboarding: [
    { name: 'ExxonMobil', industry: 'Oil & Gas', arrPotential: 1800000, intentScore: 99, status: 'Implementation', entryDate: 'Jan 15', owner: 'Tom Bradley' },
    { name: 'Chevron Corporation', industry: 'Oil & Gas', arrPotential: 1600000, intentScore: 99, status: 'Kickoff Complete', entryDate: 'Feb 3', owner: 'Jennifer Wu' },
    { name: 'ConocoPhillips', industry: 'Oil & Gas', arrPotential: 1200000, intentScore: 99, status: 'Implementation', entryDate: 'Jan 28', owner: 'Rachel Adams' },
    { name: 'Marathon Petroleum', industry: 'Oil Refining', arrPotential: 980000, intentScore: 99, status: 'Deployment', entryDate: 'Feb 18', owner: 'David Kim' },
    { name: 'Valero Energy', industry: 'Oil Refining', arrPotential: 860000, intentScore: 99, status: 'Kickoff Complete', entryDate: 'Mar 1', owner: 'Lisa Park' },
    { name: 'Phillips 66', industry: 'Oil Refining & Marketing', arrPotential: 740000, intentScore: 99, status: 'Implementation', entryDate: 'Mar 5', owner: 'Mike Torres' },
  ],
  Adoption: [
    { name: 'AT&T', industry: 'Telecommunications', arrPotential: 1700000, intentScore: 99, status: '78% adoption', entryDate: 'Oct 12', owner: 'Tom Bradley' },
    { name: 'Verizon Communications', industry: 'Telecommunications', arrPotential: 1400000, intentScore: 99, status: '82% adoption', entryDate: 'Sep 25', owner: 'Jennifer Wu' },
    { name: 'T-Mobile US', industry: 'Telecommunications', arrPotential: 1100000, intentScore: 99, status: '91% adoption', entryDate: 'Aug 30', owner: 'Rachel Adams' },
    { name: 'Comcast', industry: 'Cable & Media', arrPotential: 980000, intentScore: 99, status: '68% adoption', entryDate: 'Nov 5', owner: 'David Kim' },
    { name: 'Charter Communications', industry: 'Cable & Broadband', arrPotential: 820000, intentScore: 99, status: '74% adoption', entryDate: 'Oct 20', owner: 'Sarah Chen' },
    { name: 'Lumen Technologies', industry: 'Enterprise Networking', arrPotential: 640000, intentScore: 99, status: '63% adoption', entryDate: 'Dec 1', owner: 'Lisa Park' },
  ],
  Expansion: [
    { name: 'Microsoft', industry: 'Enterprise Technology', arrPotential: 4800000, intentScore: 99, status: 'Expansion Approved', entryDate: 'Jan 10', owner: 'Sarah Chen' },
    { name: 'Amazon (AWS)', industry: 'Cloud & Technology', arrPotential: 3600000, intentScore: 99, status: 'Upsell in Progress', entryDate: 'Feb 5', owner: 'David Kim' },
    { name: 'Alphabet (Google)', industry: 'Technology', arrPotential: 3200000, intentScore: 99, status: 'Cross-sell Active', entryDate: 'Jan 22', owner: 'Mike Torres' },
    { name: 'Apple', industry: 'Consumer Electronics', arrPotential: 2800000, intentScore: 99, status: 'Expansion Approved', entryDate: 'Feb 14', owner: 'Jennifer Wu' },
    { name: 'IBM', industry: 'Enterprise Technology', arrPotential: 1900000, intentScore: 99, status: 'Upsell in Progress', entryDate: 'Mar 2', owner: 'Tom Bradley' },
  ],
  Advocacy: [
    { name: 'UnitedHealth Group', industry: 'Health Insurance', arrPotential: 3400000, intentScore: 99, status: 'Reference Customer', entryDate: 'Jul 5', owner: 'Sarah Chen' },
    { name: 'CVS Health (Aetna)', industry: 'Pharmacy & Health', arrPotential: 2600000, intentScore: 99, status: 'Case Study Published', entryDate: 'Aug 15', owner: 'Rachel Adams' },
    { name: 'Cigna', industry: 'Health Insurance', arrPotential: 1800000, intentScore: 99, status: 'Reference Customer', entryDate: 'Sep 10', owner: 'Lisa Park' },
    { name: 'Elevance Health', industry: 'Health Insurance', arrPotential: 1400000, intentScore: 99, status: 'Speaking at Event', entryDate: 'Oct 3', owner: 'Mike Torres' },
  ],
};

const preSaleStages = [
  { label: 'Awareness', accounts: 4820, color: '#4E1683', textColor: '#AA56FD' },
  { label: 'Consideration', accounts: 2140, color: '#5A1898', textColor: '#B56AFE' },
  { label: 'Evaluation', accounts: 893, color: '#6820AD', textColor: '#C07EFF' },
  { label: 'Decision', accounts: 312, color: '#7626C2', textColor: '#CA90FF' },
];

const postSaleStages = [
  { label: 'Onboarding', accounts: 247, color: '#0A5F8A', textColor: '#2ABAFF' },
  { label: 'Adoption', accounts: 198, color: '#0A4F74', textColor: '#2ABAFF' },
  { label: 'Expansion', accounts: 134, color: '#0A3F5E', textColor: '#2ABAFF' },
  { label: 'Advocacy', accounts: 67, color: '#0A3050', textColor: '#2ABAFF' },
];

function fmtArr(n: number) {
  return n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : `$${(n / 1000).toFixed(0)}K`;
}

export default function BowtieFunnel() {
  const tk = useTokens();
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const accounts = selectedStage ? stageAccounts[selectedStage] || [] : [];

  return (
    <div className="page-in flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: tk.t1 }}>
          Bowtie Funnel
        </h1>
        <p className="text-sm mt-1" style={{ color: tk.t2 }}>
          Winning by Design · Click any stage to explore accounts · Fortune 500 &amp; F2000 targets
        </p>
      </div>

      <div
        className="rounded-xl p-8 flex flex-col gap-8"
        style={{ background: tk.card, border: `1px solid ${tk.border}` }}
      >
        {/* Summary KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Tracked Accounts', value: (4820 + 2140 + 893 + 312 + 234 + 247 + 198 + 134 + 67).toLocaleString() },
            { label: 'Pre-Sale Pipeline', value: '8,165 accounts' },
            { label: 'Post-Sale Install Base', value: '646 accounts' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-4 text-center" style={{ background: tk.cardDark, border: `1px solid ${tk.borderMed}` }}>
              <div className="text-xl font-bold" style={{ color: tk.t1 }}>{kpi.value}</div>
              <div className="text-xs mt-1" style={{ color: tk.t3 }}>{kpi.label}</div>
            </div>
          ))}
        </div>

        {/* Bowtie diagram */}
        <div>
          <p className="text-xs font-semibold mb-4 text-center" style={{ color: tk.t4, letterSpacing: '0.1em' }}>
            CLICK ANY STAGE TO EXPLORE ACCOUNTS
          </p>
          <div className="flex items-center justify-center gap-0 overflow-x-auto py-4">
            {/* Pre-sale */}
            {preSaleStages.map((stage, i) => {
              const maxW = 140;
              const minW = 68;
              const w = maxW - i * ((maxW - minW) / (preSaleStages.length - 1));
              const topClip = 3 + i * 9;
              const botClip = 100 - topClip;
              const isSelected = selectedStage === stage.label;
              return (
                <button
                  key={stage.label}
                  onClick={() => setSelectedStage(selectedStage === stage.label ? null : stage.label)}
                  className="flex flex-col items-center justify-center relative flex-shrink-0 transition-all hover:brightness-125 cursor-pointer"
                  style={{
                    width: w,
                    height: 90,
                    background: isSelected ? `rgba(123,19,232,0.5)` : `rgba(78,22,131,${0.25 + i * 0.15})`,
                    border: isSelected ? '1px solid #AA56FD' : '1px solid rgba(123,19,232,0.25)',
                    clipPath: `polygon(0 ${topClip}%, 100% ${topClip + 6}%, 100% ${botClip - 6}%, 0 ${botClip}%)`,
                    marginRight: -1,
                    boxShadow: isSelected ? '0 0 16px rgba(170,86,253,0.35)' : 'none',
                  }}
                >
                  <span className="text-xs font-semibold text-center px-2 leading-tight" style={{ color: stage.textColor }}>
                    {stage.label}
                  </span>
                  <span className="text-xs mt-0.5 font-bold" style={{ color: isSelected ? tk.t1 : `rgba(170,86,253,0.6)` }}>
                    {stage.accounts.toLocaleString()}
                  </span>
                </button>
              );
            })}

            {/* Center: Closed Won */}
            <button
              onClick={() => setSelectedStage(selectedStage === 'Closed Won' ? null : 'Closed Won')}
              className="flex flex-col items-center justify-center flex-shrink-0 z-10 relative transition-all hover:brightness-110 cursor-pointer"
              style={{
                width: 78,
                height: 90,
                background: selectedStage === 'Closed Won'
                  ? 'linear-gradient(135deg, #7B13E8 0%, #5AE0FF 100%)'
                  : 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)',
                borderRadius: 4,
                boxShadow: selectedStage === 'Closed Won'
                  ? '0 0 28px rgba(42,186,255,0.45)'
                  : '0 0 20px rgba(42,186,255,0.25)',
              }}
            >
              <span className="text-xs font-bold text-white text-center leading-tight px-1">Closed</span>
              <span className="text-xs font-bold text-white">Won</span>
              <span className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.75)' }}>234</span>
            </button>

            {/* Post-sale */}
            {postSaleStages.map((stage, i) => {
              const minW = 68;
              const maxW = 140;
              const w = minW + i * ((maxW - minW) / (postSaleStages.length - 1));
              const topClip = 35 - i * 9;
              const botClip = 100 - topClip;
              const isSelected = selectedStage === stage.label;
              return (
                <button
                  key={stage.label}
                  onClick={() => setSelectedStage(selectedStage === stage.label ? null : stage.label)}
                  className="flex flex-col items-center justify-center relative flex-shrink-0 transition-all hover:brightness-125 cursor-pointer"
                  style={{
                    width: w,
                    height: 90,
                    background: isSelected ? `rgba(42,186,255,0.25)` : `rgba(42,186,255,${(0.8 - i * 0.15) * 0.18})`,
                    border: isSelected ? '1px solid #2ABAFF' : '1px solid rgba(42,186,255,0.22)',
                    clipPath: `polygon(0 ${topClip + 6}%, 100% ${topClip}%, 100% ${botClip}%, 0 ${botClip - 6}%)`,
                    marginLeft: -1,
                    boxShadow: isSelected ? '0 0 16px rgba(42,186,255,0.3)' : 'none',
                  }}
                >
                  <span className="text-xs font-semibold text-center px-2 leading-tight" style={{ color: stage.textColor }}>
                    {stage.label}
                  </span>
                  <span className="text-xs mt-0.5 font-bold" style={{ color: isSelected ? tk.t1 : `rgba(42,186,255,0.5)` }}>
                    {stage.accounts}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Drill-Down Panel */}
        {selectedStage && (
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: `1px solid ${tk.border}`, animation: 'fadeIn 0.2s ease' }}
          >
            <div
              className="flex items-center justify-between px-5 py-3"
              style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.border}` }}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold" style={{ color: tk.t1 }}>
                  {selectedStage} — Account List
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(42,186,255,0.1)', color: '#2ABAFF' }}
                >
                  {accounts.length} shown · {
                    selectedStage === 'Awareness' ? '4,820' :
                    selectedStage === 'Consideration' ? '2,140' :
                    selectedStage === 'Evaluation' ? '893' :
                    selectedStage === 'Decision' ? '312' : accounts.length
                  } total
                </span>
              </div>
              <button
                onClick={() => setSelectedStage(null)}
                className="text-xs px-2 py-1 rounded"
                style={{ color: tk.t3, background: tk.hoverBg }}
              >
                Close <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ display: 'inline', verticalAlign: 'middle' }}><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div style={{ overflowX: 'auto' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}>
                  {['Account', 'Industry', 'Est. ARR Potential', 'Intent Score', 'Status', 'Stage Entry', 'Owner'].map((h) => (
                    <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.06em' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {accounts.map((acct, i) => (
                  <tr
                    key={acct.name}
                    style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}
                  >
                    <td className="px-4 py-2.5 font-semibold" style={{ color: tk.t1 }}>{acct.name}</td>
                    <td className="px-4 py-2.5 text-xs" style={{ color: tk.t3 }}>{acct.industry}</td>
                    <td className="px-4 py-2.5 font-bold text-xs" style={{ color: '#70DA25' }}>{fmtArr(acct.arrPotential)}</td>
                    <td className="px-4 py-2.5">
                      <span
                        className="px-2 py-0.5 rounded text-xs font-bold"
                        style={{
                          background: acct.intentScore >= 85 ? 'rgba(239,33,70,0.15)' : acct.intentScore >= 65 ? 'rgba(237,137,5,0.12)' : 'rgba(42,186,255,0.1)',
                          color: acct.intentScore >= 85 ? '#EF2146' : acct.intentScore >= 65 ? '#ED8905' : '#2ABAFF',
                        }}
                      >
                        {acct.intentScore}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className="px-2 py-0.5 rounded text-xs"
                        style={{
                          background: acct.status === 'Gone Dark' ? 'rgba(239,33,70,0.12)' : acct.status.includes('Active') || acct.status.includes('Approved') ? 'rgba(112,218,37,0.1)' : 'rgba(42,186,255,0.08)',
                          color: acct.status === 'Gone Dark' ? '#EF2146' : acct.status.includes('Active') || acct.status.includes('Approved') ? '#70DA25' : '#2ABAFF',
                        }}
                      >
                        {acct.status}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-xs" style={{ color: tk.t3 }}>{acct.entryDate}</td>
                    <td className="px-4 py-2.5 text-xs" style={{ color: tk.t3 }}>{acct.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {/* Config pills */}
        <div className="flex items-center gap-3 flex-wrap">
          {[
            { label: 'Data Source', value: 'SFDC + 6sense' },
            { label: 'Account Scope', value: 'Fortune 500 + F2000' },
            { label: 'Update Freq', value: 'Daily' },
            { label: 'Model', value: 'Winning by Design' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
              style={{ background: tk.cardDark, border: `1px solid ${tk.borderMed}` }}
            >
              <span style={{ color: tk.t4 }}>{item.label}:</span>
              <span style={{ color: tk.t2, fontWeight: 600 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
