'use client';

import { useState } from 'react';
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { useTokens, Tokens } from '@/app/context/useTokens';

type Granularity = 'annual' | 'quarterly' | 'monthly' | 'weekly';
type PacingStatus = 'ahead' | 'on-track' | 'behind';

// ─── Placeholder Data ───────────────────────────────────────────────────────

const chartData: Record<
  Granularity,
  Array<{ period: string; pTarget: number; pActual: number | null; rTarget: number; rActual: number | null }>
> = {
  annual: [
    { period: 'Q1', pTarget: 95, pActual: 98, rTarget: 38, rActual: 41 },
    { period: 'Q2', pTarget: 115, pActual: 108, rTarget: 42, rActual: 39 },
    { period: 'Q3', pTarget: 125, pActual: 106, rTarget: 48, rActual: 47 },
    { period: 'Q4', pTarget: 145, pActual: null, rTarget: 57, rActual: null },
  ],
  quarterly: [
    { period: 'Jul', pTarget: 40, pActual: 38, rTarget: 15, rActual: 16 },
    { period: 'Aug', pTarget: 42, pActual: 36, rTarget: 16, rActual: 15 },
    { period: 'Sep', pTarget: 43, pActual: 32, rTarget: 17, rActual: 16 },
  ],
  monthly: [
    { period: 'W35', pTarget: 10.5, pActual: 9.5, rTarget: 4.2, rActual: 4.8 },
    { period: 'W36', pTarget: 10.5, pActual: 8.8, rTarget: 4.2, rActual: 3.9 },
    { period: 'W37', pTarget: 10.5, pActual: 7.2, rTarget: 4.2, rActual: 3.6 },
    { period: 'W38', pTarget: 10.5, pActual: null, rTarget: 4.2, rActual: null },
  ],
  weekly: [
    { period: 'Mon', pTarget: 2.1, pActual: 1.8, rTarget: 0.84, rActual: 0.91 },
    { period: 'Tue', pTarget: 2.1, pActual: 2.4, rTarget: 0.84, rActual: 0.74 },
    { period: 'Wed', pTarget: 2.1, pActual: 1.6, rTarget: 0.84, rActual: 0.88 },
    { period: 'Thu', pTarget: 2.1, pActual: null, rTarget: 0.84, rActual: null },
    { period: 'Fri', pTarget: 2.1, pActual: null, rTarget: 0.84, rActual: null },
  ],
};

const granularityMeta: Record<Granularity, { label: string; subtitle: string }> = {
  annual: { label: 'Annual', subtitle: 'FY 2024 · By Quarter' },
  quarterly: { label: 'Quarterly', subtitle: 'Q3 2024 · By Month' },
  monthly: { label: 'Monthly', subtitle: 'September 2024 · By Week' },
  weekly: { label: 'Weekly', subtitle: 'Week 38 · By Day' },
};

const quarterlyBreakdown = [
  { q: 'Q1 2024', pTarget: 95, pActual: 98, rTarget: 38, rActual: 41, complete: true },
  { q: 'Q2 2024', pTarget: 115, pActual: 108, rTarget: 42, rActual: 39, complete: true },
  { q: 'Q3 2024', pTarget: 125, pActual: 106, rTarget: 48, rActual: 47, complete: true },
  { q: 'Q4 2024', pTarget: 145, pActual: null, rTarget: 57, rActual: null, complete: false },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getPacing(attainPct: number, timeElapsedPct: number): PacingStatus {
  const ratio = attainPct / timeElapsedPct;
  if (ratio >= 0.97) return 'ahead';
  if (ratio >= 0.88) return 'on-track';
  return 'behind';
}

function attPct(actual: number, target: number) {
  return (actual / target) * 100;
}

function fmtM(val: number | null) {
  if (val === null) return '—';
  return `$${val}M`;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PacingBadge({ status }: { status: PacingStatus }) {
  const cfg = {
    ahead: { bg: 'rgba(112,218,37,0.12)', color: '#70DA25', label: '↑ Ahead' },
    'on-track': { bg: 'rgba(42,186,255,0.12)', color: '#2ABAFF', label: '→ On Track' },
    behind: { bg: 'rgba(239,33,70,0.12)', color: '#EF2146', label: '↓ Behind' },
  }[status];
  return (
    <span
      className="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
      style={{ background: cfg.bg, color: cfg.color }}
    >
      {cfg.label}
    </span>
  );
}

interface KPICardProps {
  label: string;
  actual: string;
  target: string;
  pct: number;
  pacing: PacingStatus;
  tk: Tokens;
}

function KPICard({ label, actual, target, pct, pacing, tk }: KPICardProps) {
  const barColor =
    pct >= 100 ? '#70DA25' : pct >= 85 ? '#2ABAFF' : '#EF2146';
  const clampedPct = Math.min(pct, 100);

  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-4"
      style={{ background: tk.card, border: `1px solid ${tk.border}` }}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: tk.t3 }}>
          {label}
        </span>
        <PacingBadge status={pacing} />
      </div>

      <div>
        <div className="text-3xl font-bold tracking-tight" style={{ color: tk.t1 }}>
          {actual}
        </div>
        <div className="text-sm mt-1" style={{ color: tk.t4 }}>
          vs {target} target
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs mb-1.5">
          <span style={{ color: tk.t4 }}>Attainment</span>
          <span style={{ color: barColor, fontWeight: 700 }}>{pct.toFixed(1)}%</span>
        </div>
        <div className="w-full rounded-full h-1" style={{ background: tk.progBg }}>
          <div
            className="h-1 rounded-full"
            style={{
              width: `${clampedPct}%`,
              background: barColor,
              transition: 'width 0.6s ease',
              boxShadow: `0 0 6px ${barColor}66`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ChartTooltip({ active, payload, label, tk }: any) {
  if (!active || !payload?.length) return null;

  const target = payload.find((p: { name: string }) => p.name === 'Target');
  const actual = payload.find((p: { name: string }) => p.name === 'Actual');
  const attainment =
    target?.value && actual?.value
      ? ((actual.value / target.value) * 100).toFixed(1)
      : null;

  return (
    <div
      style={{
        background: tk.tooltipBg,
        border: `1px solid ${tk.tooltipBdr}`,
        borderRadius: 8,
        padding: '10px 14px',
        fontSize: 13,
        minWidth: 140,
      }}
    >
      <p style={{ color: tk.t2, marginBottom: 8, fontWeight: 600, fontSize: 12 }}>{label}</p>
      {target && (
        <div style={{ color: tk.t3, marginBottom: 4 }}>
          Target:{' '}
          <span style={{ color: tk.t1, fontWeight: 600 }}>
            {target.value !== null ? `$${target.value}M` : '—'}
          </span>
        </div>
      )}
      {actual && (
        <div style={{ color: tk.t3, marginBottom: 4 }}>
          Actual:{' '}
          <span style={{ color: '#2ABAFF', fontWeight: 600 }}>
            {actual.value !== null ? `$${actual.value}M` : '—'}
          </span>
        </div>
      )}
      {attainment && (
        <div
          style={{
            borderTop: `1px solid ${tk.tooltipBdr}`,
            marginTop: 8,
            paddingTop: 8,
            color: tk.t3,
          }}
        >
          Attainment:{' '}
          <span
            style={{
              color: parseFloat(attainment) >= 100 ? '#70DA25' : parseFloat(attainment) >= 85 ? '#2ABAFF' : '#EF2146',
              fontWeight: 700,
            }}
          >
            {attainment}%
          </span>
        </div>
      )}
    </div>
  );
}

interface AttainmentChartProps {
  data: Array<{ period: string; pTarget: number; pActual: number | null; rTarget: number; rActual: number | null }>;
  title: string;
  targetKey: 'pTarget' | 'rTarget';
  actualKey: 'pActual' | 'rActual';
  tk: Tokens;
}

function AttainmentChart({ data, title, targetKey, actualKey, tk }: AttainmentChartProps) {
  return (
    <div
      className="rounded-xl p-5 flex flex-col gap-4"
      style={{ background: tk.card, border: `1px solid ${tk.border}` }}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold" style={{ color: tk.t1 }}>
          {title}
        </h3>
        <div className="flex items-center gap-4 text-xs" style={{ color: tk.t4 }}>
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block w-3 h-3 rounded-sm"
              style={{ background: 'rgba(78,22,131,0.5)' }}
            />
            Target
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm" style={{ background: '#2ABAFF' }} />
            Actual
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke={tk.dividerMed} vertical={false} />
          <XAxis
            dataKey="period"
            tick={{ fill: tk.t3, fontSize: 12, fontFamily: 'Archivo, Arial' }}
            axisLine={{ stroke: tk.dividerMed }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: tk.t3, fontSize: 11, fontFamily: 'Archivo, Arial' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v}M`}
          />
          <Tooltip content={(props) => <ChartTooltip {...props} tk={tk} />} cursor={{ fill: tk.hoverBg }} />
          <ReferenceLine
            y={0}
            stroke={tk.borderMed}
          />
          <Bar
            dataKey={targetKey}
            name="Target"
            fill="rgba(78,22,131,0.45)"
            radius={[3, 3, 0, 0]}
            maxBarSize={48}
          />
          <Bar
            dataKey={actualKey}
            name="Actual"
            fill="#2ABAFF"
            radius={[3, 3, 0, 0]}
            maxBarSize={48}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Status badge for table ───────────────────────────────────────────────────

function StatusPill({ complete, pAtt, rAtt }: { complete: boolean; pAtt: number | null; rAtt: number | null }) {
  if (!complete) {
    return (
      <span
        className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
        style={{ background: 'rgba(42,186,255,0.1)', color: '#2ABAFF' }}
      >
        In Progress
      </span>
    );
  }
  const isGood = (pAtt ?? 0) >= 85 && (rAtt ?? 0) >= 85;
  return (
    <span
      className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
      style={
        isGood
          ? { background: 'rgba(112,218,37,0.1)', color: '#70DA25' }
          : { background: 'rgba(239,33,70,0.1)', color: '#EF2146' }
      }
    >
      {isGood ? 'On Track' : 'Miss'}
    </span>
  );
}

function AttPctCell({ pct, tk }: { pct: number | null; tk: Tokens }) {
  if (pct === null) return <span style={{ color: tk.t4 }}>—</span>;
  const color = pct >= 100 ? '#70DA25' : pct >= 85 ? '#2ABAFF' : '#EF2146';
  return (
    <span style={{ color, fontWeight: 700 }}>{pct.toFixed(1)}%</span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const TIME_ELAPSED_PCT = 79; // 79% of FY 2024 elapsed as of Oct 15

export default function GoalsAttainment() {
  const tk = useTokens();
  const [granularity, setGranularity] = useState<Granularity>('annual');
  const data = chartData[granularity];

  const pPct = attPct(312, 480);
  const rPct = attPct(127, 185);
  const dPct = attPct(847, 1200);
  const wPct = attPct(24.3, 28.0);

  return (
    <div className="page-in flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-start justify-between wrap-mobile">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: tk.t1 }}>
            Goals &amp; Attainment
          </h1>
          <p className="text-sm mt-1" style={{ color: tk.t2 }}>
            FY 2024&nbsp;&nbsp;·&nbsp;&nbsp;YTD as of Oct 15
            &nbsp;&nbsp;·&nbsp;&nbsp;{TIME_ELAPSED_PCT}% of year elapsed
          </p>
        </div>

        {/* Granularity selector */}
        <div
          className="flex items-center gap-1 p-1 rounded-lg flex-shrink-0"
          style={{ background: tk.tabBg, border: `1px solid ${tk.tabBdr}`, overflowX: 'auto', maxWidth: '100%' }}
        >
          {(Object.keys(granularityMeta) as Granularity[]).map((g) => (
            <button
              key={g}
              onClick={() => setGranularity(g)}
              className="px-4 py-1.5 rounded-md text-sm font-medium transition-all"
              style={{
                background: granularity === g ? '#4E1683' : 'transparent',
                color: granularity === g ? tk.t1 : tk.t3,
              }}
            >
              {granularityMeta[g].label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <KPICard
          label="Pipeline Generated"
          actual="$312M"
          target="$480M"
          pct={pPct}
          pacing={getPacing(pPct, TIME_ELAPSED_PCT)}
          tk={tk}
        />
        <KPICard
          label="Revenue Closed"
          actual="$127M"
          target="$185M"
          pct={rPct}
          pacing={getPacing(rPct, TIME_ELAPSED_PCT)}
          tk={tk}
        />
        <KPICard
          label="Deals Won"
          actual="847"
          target="1,200"
          pct={dPct}
          pacing={getPacing(dPct, TIME_ELAPSED_PCT)}
          tk={tk}
        />
        <KPICard
          label="Avg Win Rate"
          actual="24.3%"
          target="28.0%"
          pct={wPct}
          pacing={getPacing(wPct, TIME_ELAPSED_PCT)}
          tk={tk}
        />
      </div>

      {/* Charts */}
      <div>
        <p className="text-xs font-medium mb-3" style={{ color: tk.t4 }}>
          {granularityMeta[granularity].subtitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AttainmentChart
            data={data}
            title="Pipeline Generated vs Target"
            targetKey="pTarget"
            actualKey="pActual"
            tk={tk}
          />
          <AttainmentChart
            data={data}
            title="Revenue Closed vs Target"
            targetKey="rTarget"
            actualKey="rActual"
            tk={tk}
          />
        </div>
      </div>

      {/* Quarterly Breakdown Table */}
      <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${tk.border}` }}>
        <div
          className="px-5 py-3 flex items-center justify-between"
          style={{ background: tk.card, borderBottom: `1px solid ${tk.divider}` }}
        >
          <h3 className="text-sm font-semibold" style={{ color: tk.t1 }}>
            Quarterly Breakdown
          </h3>
          <span className="text-xs" style={{ color: tk.t4 }}>
            FY 2024
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="w-full text-sm" style={{ background: tk.cardDark }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${tk.divider}` }}>
                {[
                  'Period',
                  'Pipeline Target',
                  'Pipeline Actual',
                  'Pipeline Att%',
                  'Rev Target',
                  'Rev Actual',
                  'Rev Att%',
                  'Status',
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left font-semibold text-xs uppercase tracking-wider"
                    style={{ color: tk.t4, whiteSpace: 'nowrap' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {quarterlyBreakdown.map((row, i) => {
                const pA = row.pActual !== null ? attPct(row.pActual, row.pTarget) : null;
                const rA = row.rActual !== null ? attPct(row.rActual, row.rTarget) : null;

                return (
                  <tr
                    key={i}
                    style={{
                      borderBottom: `1px solid ${tk.divider}`,
                      background: i % 2 === 0 ? tk.cardDark : tk.card,
                    }}
                  >
                    <td className="px-4 py-3 font-semibold" style={{ color: tk.t1 }}>
                      {row.q}
                    </td>
                    <td className="px-4 py-3" style={{ color: tk.t3 }}>
                      {fmtM(row.pTarget)}
                    </td>
                    <td className="px-4 py-3" style={{ color: tk.t1 }}>
                      {fmtM(row.pActual)}
                    </td>
                    <td className="px-4 py-3">
                      <AttPctCell pct={pA} tk={tk} />
                    </td>
                    <td className="px-4 py-3" style={{ color: tk.t3 }}>
                      {fmtM(row.rTarget)}
                    </td>
                    <td className="px-4 py-3" style={{ color: tk.t1 }}>
                      {fmtM(row.rActual)}
                    </td>
                    <td className="px-4 py-3">
                      <AttPctCell pct={rA} tk={tk} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill complete={row.complete} pAtt={pA} rAtt={rA} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
