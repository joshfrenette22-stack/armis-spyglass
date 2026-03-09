'use client';

import { useTokens } from '@/app/context/useTokens';

const channels = [
  {
    name: 'LinkedIn Ads',
    abbr: 'Li',
    color: '#0077B5',
    spend: '$142K',
    impressions: '2.4M',
    leads: 847,
    cpl: '$168',
    trend: '+12%',
    surge: false,
  },
  {
    name: 'Google Ads',
    abbr: 'G',
    color: '#4285F4',
    spend: '$98K',
    impressions: '1.8M',
    leads: 612,
    cpl: '$160',
    trend: '+6%',
    surge: false,
  },
  {
    name: '6sense',
    abbr: '6s',
    color: '#FF6B35',
    spend: '$215K',
    impressions: '4.1M',
    leads: 1240,
    cpl: '$173',
    trend: '+31%',
    surge: true,
  },
  {
    name: 'Demandbase',
    abbr: 'DB',
    color: '#00A0DC',
    spend: '$88K',
    impressions: '1.1M',
    leads: 394,
    cpl: '$223',
    trend: '-4%',
    surge: false,
  },
  {
    name: 'Direct Mail',
    abbr: 'DM',
    color: '#268A55',
    spend: '$34K',
    impressions: '12K',
    leads: 89,
    cpl: '$382',
    trend: '+2%',
    surge: false,
  },
];

export default function PaidMedia() {
  const tk = useTokens();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: tk.t1 }}>
          Paid Media &amp; Campaigns
        </h1>
        <p className="text-sm mt-1" style={{ color: tk.t4 }}>
          Multi-channel performance · Surge indicators · Trend analysis
        </p>
      </div>

      <div
        className="rounded-xl p-8 flex flex-col gap-8"
        style={{ background: tk.card, border: `1px solid ${tk.border}` }}
      >
        {/* Badge */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
            style={{ background: 'rgba(237,137,5,0.15)', color: '#ED8905', letterSpacing: '0.08em' }}
          >
            MODULE 3 · COMING SOON
          </div>
          <h2 className="text-xl font-bold" style={{ color: tk.t1 }}>
            Multi-Channel Campaign Intelligence
          </h2>
          <p className="text-sm max-w-lg" style={{ color: tk.t3 }}>
            Unified view of paid media performance across all channels with AI-powered surge
            detection, budget pacing, and optimization recommendations.
          </p>
        </div>

        {/* Channel preview cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {channels.map((ch) => (
            <div
              key={ch.name}
              className="rounded-xl p-4 flex flex-col gap-3"
              style={{
                background: tk.cardDark,
                border: ch.surge ? '1px solid rgba(237,137,5,0.4)' : `1px solid ${tk.dividerMed}`,
                opacity: 0.75,
                position: 'relative',
              }}
            >
              {ch.surge && (
                <div
                  className="absolute top-2 right-2 text-xs font-bold px-1.5 py-0.5 rounded"
                  style={{ background: 'rgba(237,137,5,0.2)', color: '#ED8905', fontSize: 10 }}
                >
                  SURGE
                </div>
              )}

              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: ch.color }}
                >
                  {ch.abbr}
                </div>
                <span className="text-xs font-semibold leading-tight" style={{ color: tk.t2 }}>
                  {ch.name}
                </span>
              </div>

              <div>
                <div className="text-xl font-bold" style={{ color: tk.t1 }}>
                  {ch.spend}
                </div>
                <div className="text-xs" style={{ color: tk.t4 }}>
                  Spend
                </div>
              </div>

              <div className="flex flex-col gap-1">
                {[
                  { label: 'Impressions', val: ch.impressions },
                  { label: 'Leads', val: ch.leads.toLocaleString() },
                  { label: 'CPL', val: ch.cpl },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-xs">
                    <span style={{ color: tk.t4 }}>{row.label}</span>
                    <span style={{ color: tk.t2 }}>{row.val}</span>
                  </div>
                ))}
              </div>

              <div
                className="text-xs font-semibold"
                style={{
                  color: ch.trend.startsWith('+') ? '#70DA25' : '#EF2146',
                }}
              >
                {ch.trend} WoW
              </div>
            </div>
          ))}
        </div>

        {/* Planned features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ABAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
              ),
              title: 'Trend Analysis',
              desc: 'Week-over-week and MoM performance curves per channel',
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#AA56FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
              ),
              title: 'Surge Detection',
              desc: 'AI-flagged anomalies in spend efficiency and lead velocity',
            },
            {
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#70DA25" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" fill="#70DA25" stroke="none" /></svg>
              ),
              title: 'Budget Pacing',
              desc: 'Real-time spend tracking vs monthly and quarterly allocations',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-lg p-4"
              style={{ background: tk.cardDark, border: `1px solid ${tk.dividerMed}` }}
            >
              <div className="mb-2">{f.icon}</div>
              <div className="text-sm font-semibold mb-1" style={{ color: tk.t1 }}>
                {f.title}
              </div>
              <div className="text-xs" style={{ color: tk.t3 }}>
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
