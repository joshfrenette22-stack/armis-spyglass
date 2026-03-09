'use client';

const sources = [
  {
    name: '6sense',
    type: 'Intent & Account Data',
    abbr: '6s',
    color: '#FF6B35',
    status: 'Ready',
    records: '48K',
    lastSync: '—',
  },
  {
    name: 'Salesforce',
    type: 'CRM · Opps, Contacts, Accounts',
    abbr: 'SF',
    color: '#00A1E0',
    status: 'Ready',
    records: '214K',
    lastSync: '—',
  },
  {
    name: 'Domo',
    type: 'Marketing Analytics',
    abbr: 'Do',
    color: '#EF2146',
    status: 'Ready',
    records: '92K',
    lastSync: '—',
  },
];

const pipelineSteps = [
  {
    num: '01',
    label: 'Ingestion',
    desc: 'API connectors & webhook endpoints for all data sources',
    color: '#4E1683',
  },
  {
    num: '02',
    label: 'Validation',
    desc: 'Schema checks, deduplication, null handling, type coercion',
    color: '#7B13E8',
  },
  {
    num: '03',
    label: 'Normalization',
    desc: 'Field mapping, currency standardization, date formats',
    color: '#531C98',
  },
  {
    num: '04',
    label: 'Unification',
    desc: 'Cross-source entity resolution, account merging, ID stitching',
    color: '#2ABAFF',
  },
];

export default function DataImport() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: '#FFFFFF' }}>
          Data Import &amp; Normalization
        </h1>
        <p className="text-sm mt-1" style={{ color: '#3A3A5A' }}>
          6sense · Salesforce · Domo — ingestion, cleaning &amp; unification
        </p>
      </div>

      <div
        className="rounded-xl p-8 flex flex-col gap-8"
        style={{ background: '#13131F', border: '1px solid #2A2A40' }}
      >
        {/* Badge */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
            style={{ background: 'rgba(42,186,255,0.12)', color: '#2ABAFF', letterSpacing: '0.08em' }}
          >
            MODULE 4 · COMING SOON
          </div>
          <h2 className="text-xl font-bold" style={{ color: '#FFFFFF' }}>
            GTM Data Ingestion Pipeline
          </h2>
          <p className="text-sm max-w-lg" style={{ color: '#5A5A7A' }}>
            Automated ingestion, cleaning, and normalization of data from 6sense, Salesforce, and
            Domo into a unified GTM data layer powering all Spyglass modules.
          </p>
        </div>

        {/* Source → Spyglass pipeline diagram */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {sources.map((src, i) => (
            <div key={src.name} className="flex items-center gap-4">
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: src.color }}
                >
                  {src.abbr}
                </div>
                <span className="text-xs font-semibold" style={{ color: '#FFFFFF' }}>
                  {src.name}
                </span>
                <span className="text-xs text-center max-w-[80px] leading-tight" style={{ color: '#5A5A7A' }}>
                  {src.type}
                </span>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: 'rgba(112,218,37,0.1)', color: '#70DA25' }}
                >
                  {src.status}
                </span>
              </div>

              {/* Arrow */}
              <svg width="36" height="14" viewBox="0 0 36 14" fill="none">
                <path
                  d="M0 7 H28 M22 1 L34 7 L22 13"
                  stroke="rgba(42,186,255,0.35)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Normalization step badge */}
              <div
                className="text-xs text-center px-2 py-1 rounded"
                style={{ background: '#0F0F1C', border: '1px solid #1E1E32', color: '#3A3A5A', maxWidth: 64 }}
              >
                {i === 0 ? 'Validate' : i === 1 ? 'Normalize' : 'Unify'}
              </div>

              <svg width="36" height="14" viewBox="0 0 36 14" fill="none">
                <path
                  d="M0 7 H28 M22 1 L34 7 L22 13"
                  stroke="rgba(42,186,255,0.35)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ))}

          {/* Spyglass output */}
          <div className="flex flex-col items-center gap-2">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)' }}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2" />
                <path d="m21 21-4-4" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <circle cx="11" cy="11" r="3" fill="rgba(255,255,255,0.3)" stroke="none" />
              </svg>
            </div>
            <span className="text-xs font-semibold" style={{ color: '#FFFFFF' }}>
              Spyglass
            </span>
            <span className="text-xs" style={{ color: '#5A5A7A' }}>
              Unified Layer
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ background: 'rgba(42,186,255,0.12)', color: '#2ABAFF' }}
            >
              Building
            </span>
          </div>
        </div>

        {/* Pipeline Steps */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#3A3A5A' }}>
            Transformation Pipeline
          </p>
          <div className="grid grid-cols-4 gap-3">
            {pipelineSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-lg p-4"
                style={{
                  background: '#0D0D17',
                  border: '1px solid #1E1E32',
                  borderLeft: `2px solid ${step.color}`,
                }}
              >
                <div className="text-xs font-bold mb-1.5" style={{ color: step.color }}>
                  STEP {step.num}
                </div>
                <div className="text-sm font-semibold mb-1" style={{ color: '#FFFFFF' }}>
                  {step.label}
                </div>
                <div className="text-xs leading-relaxed" style={{ color: '#5A5A7A' }}>
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source detail table */}
        <div className="rounded-lg overflow-hidden" style={{ border: '1px solid #1E1E32' }}>
          <table className="w-full text-sm" style={{ background: '#0F0F1C' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #1A1A2C' }}>
                {['Source', 'Type', 'Records', 'Status', 'Last Sync'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                    style={{ color: '#3A3A5A' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sources.map((src, i) => (
                <tr
                  key={src.name}
                  style={{
                    borderBottom: i < sources.length - 1 ? '1px solid #1A1A2C' : 'none',
                  }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded text-xs font-bold text-white flex items-center justify-center flex-shrink-0"
                        style={{ background: src.color }}
                      >
                        {src.abbr}
                      </div>
                      <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{src.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: '#5A5A7A' }}>
                    {src.type}
                  </td>
                  <td className="px-4 py-3 font-semibold" style={{ color: '#2ABAFF' }}>
                    {src.records}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(112,218,37,0.1)', color: '#70DA25' }}
                    >
                      {src.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: '#3A3A5A' }}>
                    {src.lastSync}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
