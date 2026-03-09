'use client';

const preSaleStages = [
  { label: 'Awareness', accounts: 4820 },
  { label: 'Consideration', accounts: 2140 },
  { label: 'Evaluation', accounts: 893 },
  { label: 'Decision', accounts: 312 },
];

const postSaleStages = [
  { label: 'Onboarding', accounts: 247 },
  { label: 'Adoption', accounts: 198 },
  { label: 'Expansion', accounts: 134 },
  { label: 'Advocacy', accounts: 67 },
];

export default function BowtieFunnel() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: '#FFFFFF' }}>
          Bowtie Funnel
        </h1>
        <p className="text-sm mt-1" style={{ color: '#3A3A5A' }}>
          Winning by Design · Account-level buying stage visibility
        </p>
      </div>

      <div
        className="rounded-xl p-8 flex flex-col gap-10"
        style={{ background: '#13131F', border: '1px solid #2A2A40' }}
      >
        {/* Coming Soon badge */}
        <div className="flex flex-col items-center gap-3 text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
            style={{ background: 'rgba(123,19,232,0.18)', color: '#AA56FD', letterSpacing: '0.08em' }}
          >
            MODULE 2 · COMING SOON
          </div>
          <h2 className="text-xl font-bold" style={{ color: '#FFFFFF' }}>
            Bowtie Funnel Visualization
          </h2>
          <p className="text-sm max-w-lg" style={{ color: '#5A5A7A' }}>
            Account-level visibility across all buying stages using the Winning by Design bowtie
            model. Pre-sale and post-sale funnel with stage-by-stage conversion metrics.
          </p>
        </div>

        {/* Bowtie diagram */}
        <div className="flex items-center justify-center gap-0 overflow-x-auto py-4">
          {/* Pre-sale — narrows toward center */}
          {preSaleStages.map((stage, i) => {
            const maxW = 130;
            const minW = 64;
            const w = maxW - i * ((maxW - minW) / (preSaleStages.length - 1));
            const topClip = 3 + i * 9;
            const botClip = 100 - topClip;
            const opacity = 0.25 + i * 0.2;
            return (
              <div
                key={stage.label}
                className="flex flex-col items-center justify-center relative flex-shrink-0"
                style={{
                  width: w,
                  height: 80,
                  background: `rgba(78,22,131,${opacity})`,
                  border: '1px solid rgba(123,19,232,0.25)',
                  clipPath: `polygon(0 ${topClip}%, 100% ${topClip + 6}%, 100% ${botClip - 6}%, 0 ${botClip}%)`,
                  marginRight: -1,
                }}
              >
                <span className="text-xs font-semibold text-center px-2 leading-tight" style={{ color: '#AA56FD' }}>
                  {stage.label}
                </span>
                <span className="text-xs mt-0.5" style={{ color: 'rgba(170,86,253,0.6)' }}>
                  {stage.accounts.toLocaleString()}
                </span>
              </div>
            );
          })}

          {/* Center: Closed Won */}
          <div
            className="flex flex-col items-center justify-center flex-shrink-0 z-10 relative"
            style={{
              width: 72,
              height: 80,
              background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)',
              borderRadius: 4,
              boxShadow: '0 0 20px rgba(42,186,255,0.25)',
            }}
          >
            <span className="text-xs font-bold text-white text-center leading-tight px-1">
              Closed
            </span>
            <span className="text-xs font-bold text-white">Won</span>
            <span className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
              234
            </span>
          </div>

          {/* Post-sale — widens from center */}
          {postSaleStages.map((stage, i) => {
            const minW = 64;
            const maxW = 130;
            const w = minW + i * ((maxW - minW) / (postSaleStages.length - 1));
            const topClip = 35 - i * 9;
            const botClip = 100 - topClip;
            const opacity = 0.8 - i * 0.15;
            return (
              <div
                key={stage.label}
                className="flex flex-col items-center justify-center relative flex-shrink-0"
                style={{
                  width: w,
                  height: 80,
                  background: `rgba(42,186,255,${opacity * 0.18})`,
                  border: '1px solid rgba(42,186,255,0.22)',
                  clipPath: `polygon(0 ${topClip + 6}%, 100% ${topClip}%, 100% ${botClip}%, 0 ${botClip - 6}%)`,
                  marginLeft: -1,
                }}
              >
                <span className="text-xs font-semibold text-center px-2 leading-tight" style={{ color: '#2ABAFF' }}>
                  {stage.label}
                </span>
                <span className="text-xs mt-0.5" style={{ color: 'rgba(42,186,255,0.5)' }}>
                  {stage.accounts}
                </span>
              </div>
            );
          })}
        </div>

        {/* Stage labels below */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#7B13E8' }}>
              Pre-Sale Stages
            </p>
            <div className="grid grid-cols-4 gap-2">
              {preSaleStages.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg p-3 text-center"
                  style={{ background: '#0F0F1C', border: '1px solid #1E1E32' }}
                >
                  <div className="text-lg font-bold" style={{ color: '#AA56FD' }}>
                    {s.accounts.toLocaleString()}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: '#5A5A7A' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#2ABAFF' }}>
              Post-Sale Stages
            </p>
            <div className="grid grid-cols-4 gap-2">
              {postSaleStages.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg p-3 text-center"
                  style={{ background: '#0F0F1C', border: '1px solid #1E1E32' }}
                >
                  <div className="text-lg font-bold" style={{ color: '#2ABAFF' }}>
                    {s.accounts}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: '#5A5A7A' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Config pills */}
        <div className="flex items-center gap-3 flex-wrap">
          {[
            { label: 'Data Source', value: 'SFDC + 6sense' },
            { label: 'Account Scope', value: 'All Accounts' },
            { label: 'Update Freq', value: 'Daily' },
            { label: 'Model', value: 'Winning by Design' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
              style={{ background: '#0F0F1C', border: '1px solid #1E1E32' }}
            >
              <span style={{ color: '#3A3A5A' }}>{item.label}:</span>
              <span style={{ color: '#8888AA', fontWeight: 600 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
