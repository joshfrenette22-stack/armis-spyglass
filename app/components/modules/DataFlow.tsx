'use client';

import { useEffect, useState } from 'react';
import { useTokens } from '@/app/context/useTokens';

function SrcIcon({ id, color }: { id: string; color: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (id === '6sense') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill={color} stroke="none"/></svg>;
  if (id === 'salesforce') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M18 10a4 4 0 0 0-4-4 4 4 0 0 0-7.5 1.4A3.5 3.5 0 0 0 7 14h11a3 3 0 0 0 0-4z"/></svg>;
  if (id === 'google-ads') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>;
  if (id === 'google-search') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
  if (id === 'marketo') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
  return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
}

function StepIcon({ id, color }: { id: string; color: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (id === 'ingest') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
  if (id === 'validate') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>;
  if (id === 'normalize') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>;
  if (id === 'unify') return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>;
  return <svg width="22" height="22" viewBox="0 0 24 24" {...p}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>;
}

function ModuleIcon({ label, color }: { label: string; color: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (label === 'Dashboard') return <svg width="18" height="18" viewBox="0 0 24 24" {...p}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>;
  if (label === 'Bowtie Funnel') return <svg width="18" height="18" viewBox="0 0 24 24" {...p}><path d="M2 3l10 9L2 21"/><path d="M22 3l-10 9 10 9"/></svg>;
  if (label === 'Goals & Attainment') return <svg width="18" height="18" viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill={color} stroke="none"/></svg>;
  if (label === 'Paid Media') return <svg width="18" height="18" viewBox="0 0 24 24" {...p}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>;
  if (label === 'Cross Sell') return <svg width="18" height="18" viewBox="0 0 24 24" {...p}><path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/></svg>;
  return <svg width="18" height="18" viewBox="0 0 24 24" {...p}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>;
}

const sources = [
  { id: '6sense', label: '6sense', sub: 'Intent & ABM', color: '#AA56FD', records: '48K', status: 'Live' },
  { id: 'salesforce', label: 'Salesforce', sub: 'CRM · Opps, Contacts', color: '#2ABAFF', records: '214K', status: 'Live' },
  { id: 'google-ads', label: 'Google Ads', sub: 'Paid Search Campaigns', color: '#70DA25', records: '18K', status: 'Live' },
  { id: 'google-search', label: 'Google Search', sub: 'Organic + GSC Data', color: '#ED8905', records: '9K', status: 'Live' },
  { id: 'marketo', label: 'Marketo', sub: 'Marketing Automation', color: '#EF2146', records: '127K', status: 'Live' },
  { id: 'website', label: 'Website Traffic', sub: 'GA4 + Pixel Events', color: '#2ABAFF', records: '341K', status: 'Live' },
];

const processingSteps = [
  { id: 'ingest', label: 'Ingest', desc: 'API connectors & webhooks pull raw data from all sources in real time', color: '#AA56FD' },
  { id: 'validate', label: 'Validate', desc: 'Schema checks, deduplication, null handling, and anomaly detection', color: '#2ABAFF' },
  { id: 'normalize', label: 'Normalize', desc: 'Field mapping, currency standardization, UTM parsing, ID resolution', color: '#70DA25' },
  { id: 'unify', label: 'Unify', desc: 'Cross-source entity resolution — accounts, contacts, and campaign touchpoints merged', color: '#ED8905' },
  { id: 'enrich', label: 'Enrich & Score', desc: 'AI scoring, intent weighting, funnel stage assignment, opportunity attribution', color: '#EF2146' },
];

const outputModules = [
  { label: 'Dashboard', color: '#AA56FD' },
  { label: 'Bowtie Funnel', color: '#2ABAFF' },
  { label: 'Goals & Attainment', color: '#70DA25' },
  { label: 'Paid Media', color: '#ED8905' },
  { label: 'Cross Sell', color: '#EF2146' },
  { label: 'AI Insights', color: '#AA56FD' },
];

function useAnimatedParticles(active: boolean) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => setTick((t) => t + 1), 120);
    return () => clearInterval(interval);
  }, [active]);
  return tick;
}

function FlowDot({ color, delay }: { color: string; delay: number }) {
  return (
    <span
      className="inline-block rounded-full flex-shrink-0"
      style={{
        width: 6,
        height: 6,
        background: color,
        animation: `flowPulse 2s ${delay}s infinite`,
        boxShadow: `0 0 6px ${color}`,
      }}
    />
  );
}

function AnimatedConnector({ color, vertical }: { color: string; vertical?: boolean }) {
  return (
    <div
      className="relative flex items-center justify-center overflow-hidden"
      style={vertical ? { width: 2, height: 48, background: `${color}22`, margin: '0 auto' } : { height: 2, flex: 1, background: `${color}22` }}
    >
      <div
        style={{
          position: 'absolute',
          [vertical ? 'top' : 'left']: 0,
          [vertical ? 'width' : 'height']: '100%',
          [vertical ? 'height' : 'width']: '40%',
          background: `linear-gradient(${vertical ? '180deg' : '90deg'}, transparent, ${color}, transparent)`,
          animation: `${vertical ? 'flowDown' : 'flowRight'} 1.8s linear infinite`,
        }}
      />
    </div>
  );
}

export default function DataFlow() {
  const [activeSource, setActiveSource] = useState<string | null>(null);
  const [highlightStep, setHighlightStep] = useState<number | null>(null);
  const tick = useAnimatedParticles(true);
  const tk = useTokens();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold" style={{ color: tk.t1 }}>
          Data Flow
        </h1>
        <p className="text-sm mt-1" style={{ color: tk.t4 }}>
          Martech architecture · Real-time data ingestion, normalization, and unification pipeline
        </p>
      </div>

      {/* Live Status Bar */}
      <div
        className="rounded-xl p-4 flex items-center gap-6 flex-wrap"
        style={{ background: tk.card, border: `1px solid ${tk.border}` }}
      >
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-sm font-bold" style={{ color: '#70DA25' }}><span className="inline-block rounded-full" style={{ width: 7, height: 7, background: '#70DA25' }} /> LIVE</span>
          <span className="text-xs" style={{ color: tk.t4 }}>Pipeline running</span>
        </div>
        {[
          { label: 'Total Records', value: '757K' },
          { label: 'Sources Connected', value: '6 / 6' },
          { label: 'Last Sync', value: '2 min ago' },
          { label: 'Avg Latency', value: '1.2s' },
          { label: 'Data Quality', value: '98.4%' },
        ].map((s) => (
          <div key={s.label} className="flex flex-col">
            <span className="text-sm font-bold" style={{ color: tk.t1 }}>{s.value}</span>
            <span className="text-xs" style={{ color: tk.t4 }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Main Flow Diagram */}
      <div
        className="rounded-xl p-8 flex flex-col gap-0"
        style={{ background: tk.card, border: `1px solid ${tk.border}`, position: 'relative', overflow: 'hidden' }}
      >
        {/* Background grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(circle, ${tk.borderMed} 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
            opacity: 0.3,
          }}
        />

        {/* Sources Row */}
        <div className="relative z-10">
          <p className="text-xs font-bold tracking-wider mb-4 text-center" style={{ color: tk.t4, letterSpacing: '0.12em' }}>
            DATA SOURCES
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {sources.map((src) => (
              <button
                key={src.id}
                onClick={() => setActiveSource(activeSource === src.id ? null : src.id)}
                className="rounded-xl p-4 flex flex-col items-center gap-2 transition-all hover:scale-105 cursor-pointer"
                style={{
                  background: activeSource === src.id ? `${src.color}18` : tk.cardDark,
                  border: `1px solid ${activeSource === src.id ? src.color : tk.borderMed}`,
                  boxShadow: activeSource === src.id ? `0 0 16px ${src.color}30` : 'none',
                }}
              >
                <SrcIcon id={src.id} color={src.color} />
                <span className="text-xs font-bold text-center leading-tight" style={{ color: tk.t1 }}>
                  {src.label}
                </span>
                <span className="text-xs text-center leading-tight" style={{ color: tk.t3 }}>
                  {src.sub}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#70DA25', animation: `flowPulse 2s ${Math.random()}s infinite` }} />
                  <span className="text-xs font-bold" style={{ color: src.color }}>{src.records}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Connector: Sources → Processor */}
        <div className="relative z-10 py-6 flex flex-col items-center gap-2">
          <div className="flex items-center justify-center gap-2">
            {sources.map((src, i) => (
              <FlowDot key={src.id} color={src.color} delay={i * 0.3} />
            ))}
          </div>
          <AnimatedConnector color="#4E1683" vertical />
          <div
            className="text-xs px-3 py-1 rounded-full font-semibold"
            style={{ background: 'rgba(78,22,131,0.2)', color: '#AA56FD', border: '1px solid rgba(78,22,131,0.4)' }}
          >
            {Math.floor(tick * 0.7) % 9999 + 500} records / min
          </div>
          <AnimatedConnector color="#4E1683" vertical />
        </div>

        {/* Processing Pipeline */}
        <div className="relative z-10">
          <p className="text-xs font-bold tracking-wider mb-4 text-center" style={{ color: tk.t4, letterSpacing: '0.12em' }}>
            RATIONALIZATION & CONTEXTUALIZATION PIPELINE
          </p>
          <div className="flex items-stretch gap-0" style={{ overflowX: 'auto' }}>
            {processingSteps.map((step, i) => (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  onMouseEnter={() => setHighlightStep(i)}
                  onMouseLeave={() => setHighlightStep(null)}
                  onClick={() => setHighlightStep(highlightStep === i ? null : i)}
                  className="flex-1 rounded-xl p-4 flex flex-col items-center gap-2 transition-all"
                  style={{
                    background: highlightStep === i ? `${step.color}18` : tk.cardDark,
                    border: `1px solid ${highlightStep === i ? step.color : tk.borderMed}`,
                    boxShadow: highlightStep === i ? `0 0 20px ${step.color}28` : 'none',
                    minHeight: 120,
                  }}
                >
                  <StepIcon id={step.id} color={step.color} />
                  <span className="text-xs font-bold" style={{ color: step.color }}>
                    STEP {i + 1}
                  </span>
                  <span className="text-sm font-bold" style={{ color: tk.t1 }}>
                    {step.label}
                  </span>
                  {highlightStep === i && (
                    <span className="text-xs text-center leading-tight mt-1" style={{ color: tk.t2 }}>
                      {step.desc}
                    </span>
                  )}
                </button>
                {i < processingSteps.length - 1 && (
                  <div className="flex flex-col items-center px-2" style={{ flexShrink: 0 }}>
                    <AnimatedConnector color={step.color} />
                    <FlowDot color={step.color} delay={i * 0.4} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Connector: Processor → Spyglass */}
        <div className="relative z-10 py-6 flex flex-col items-center gap-2">
          <AnimatedConnector color="#2ABAFF" vertical />
          <div
            className="rounded-xl px-6 py-3 flex items-center gap-3"
            style={{
              background: 'linear-gradient(135deg, rgba(83,28,152,0.4) 0%, rgba(42,186,255,0.15) 100%)',
              border: '1px solid rgba(42,186,255,0.35)',
              boxShadow: '0 0 32px rgba(42,186,255,0.15)',
            }}
          >
            <div
              className="flex items-center justify-center rounded-lg"
              style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2" />
                <path d="m21 21-4-4" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold" style={{ color: tk.t1 }}>Spyglass Unified Data Layer</div>
              <div className="text-xs" style={{ color: tk.t3 }}>All sources normalized · Account graph resolved · AI-ready</div>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <span className="w-2 h-2 rounded-full" style={{ background: '#70DA25', boxShadow: '0 0 8px #70DA25' }} />
              <span className="text-xs font-semibold" style={{ color: '#70DA25' }}>LIVE</span>
            </div>
          </div>
          <AnimatedConnector color="#2ABAFF" vertical />
        </div>

        {/* Output Modules */}
        <div className="relative z-10">
          <p className="text-xs font-bold tracking-wider mb-4 text-center" style={{ color: tk.t4, letterSpacing: '0.12em' }}>
            SPYGLASS DASHBOARD MODULES
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {outputModules.map((mod) => (
              <div
                key={mod.label}
                className="rounded-xl p-3 flex flex-col items-center gap-2 text-center"
                style={{
                  background: `${mod.color}10`,
                  border: `1px solid ${mod.color}28`,
                }}
              >
                <ModuleIcon label={mod.label} color={mod.color} />
                <span className="text-xs font-semibold leading-tight" style={{ color: mod.color }}>
                  {mod.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Source Detail Table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ border: `1px solid ${tk.border}` }}
      >
        <div className="px-5 py-3" style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.border}` }}>
          <span className="text-sm font-bold" style={{ color: tk.t1 }}>Source Connection Details</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ background: tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}>
              {['Source', 'Type', 'Records Synced', 'Status', 'Last Sync', 'Latency', 'Data Quality'].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold" style={{ color: tk.t4, letterSpacing: '0.06em' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { ...sources[0], type: 'Intent · ABM · Account Signals', latency: '0.8s', quality: '99.1%', lastSync: '1 min ago' },
              { ...sources[1], type: 'CRM · Opps · Contacts · Accounts', latency: '1.2s', quality: '98.7%', lastSync: '2 min ago' },
              { ...sources[2], type: 'Paid Search · Campaign Performance', latency: '0.9s', quality: '97.8%', lastSync: '5 min ago' },
              { ...sources[3], type: 'Organic · GSC · Keyword Data', latency: '1.1s', quality: '98.2%', lastSync: '5 min ago' },
              { ...sources[4], type: 'Email · Nurture · Lead Scoring', latency: '1.4s', quality: '99.0%', lastSync: '3 min ago' },
              { ...sources[5], type: 'GA4 · Pixel Events · Session Data', latency: '0.6s', quality: '98.9%', lastSync: '1 min ago' },
            ].map((src, i) => (
              <tr key={src.id} style={{ background: i % 2 === 0 ? tk.card : tk.cardDark, borderBottom: `1px solid ${tk.divider}` }}>
                <td className="px-5 py-3 font-semibold" style={{ color: tk.t1 }}>
                  <span className="mr-2 inline-flex items-center"><SrcIcon id={src.id} color={src.color} /></span>{src.label}
                </td>
                <td className="px-5 py-3 text-xs" style={{ color: tk.t3 }}>{src.type}</td>
                <td className="px-5 py-3 font-bold text-xs" style={{ color: src.color }}>{src.records}</td>
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: '#70DA25' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#70DA25' }} />
                    {src.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-xs" style={{ color: tk.t2 }}>{src.lastSync}</td>
                <td className="px-5 py-3 text-xs" style={{ color: tk.t2 }}>{src.latency}</td>
                <td className="px-5 py-3 text-xs font-semibold" style={{ color: '#70DA25' }}>{src.quality}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

      <style>{`
        @keyframes flowRight {
          from { transform: translateX(-100%); }
          to { transform: translateX(250%); }
        }
        @keyframes flowDown {
          from { transform: translateY(-100%); }
          to { transform: translateY(250%); }
        }
        @keyframes flowPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }
      `}</style>
    </div>
  );
}
