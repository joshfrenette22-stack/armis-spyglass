'use client';

import { useState, useRef, useEffect } from 'react';
import { useTokens } from '@/app/context/useTokens';

// ── Types ────────────────────────────────────────────────────────────────────
type Format   = 'excel' | 'csv' | 'pdf' | 'sheets' | 'slack';
type Region   = 'amer' | 'emea' | 'apj' | 'global';
type DataPt   = 'pipeline' | 'revenue' | 'conversion' | 'ad_results' | 'campaign' | 'win_loss';
type Audience = 'me' | 'sales' | 'sales_leadership' | 'executive' | 'cmo' | 'partner' | 'rev_ops';

interface ChatMessage { role: 'user' | 'gemini'; text: string; }

// ── Gemini response logic ────────────────────────────────────────────────────
function geminiReply(input: string): string {
  const l = input.toLowerCase();
  if (l.includes('lead') || l.includes('trend'))
    return "Great — I'll build a lead trend report for you. I recommend pulling Pipeline + Campaign Results data filtered to your selected region. Choose your delivery format and region below, then hit **Create Report**.";
  if (l.includes('stuck') || l.includes('stalled'))
    return "I'll put together a stuck pipeline analysis. This works best with Pipeline + Conversion Rates to identify deals that haven't moved in 30+ days. Configure your settings below and I'll generate it.";
  if (l.includes('stage'))
    return "A stage-based stall report is a great call. I'll include pipeline velocity, time-in-stage, and owner breakdown. Set your region and format preferences below.";
  if (l.includes('win') || l.includes('loss'))
    return "Win/loss analysis is ready to build. I'll cross-reference closed deals, decision stage accounts, and campaign attribution. Select your data points and region below.";
  if (l.includes('campaign') || l.includes('attribution'))
    return "Campaign attribution report confirmed. I'll pull Ad Results + Campaign Results + Pipeline to show channel-to-revenue impact. Configure delivery format and hit Create Report.";
  if (l.includes('expansion') || l.includes('upsell'))
    return "Expansion opportunity report ready. I'll surface install-base whitespace, renewal risk, and top upsell candidates by region. Set your preferences below.";
  return `Got it — building a custom report based on your request. I'll use the configuration options below to tailor it to your needs. Select your delivery format, region, and data points, then click **Create Report** to generate.`;
}

// ── Mock report data generator ───────────────────────────────────────────────
function generateReportData(formats: Format[], regions: Region[], dataPoints: DataPt[]) {
  const regionLabel = regions.length === 0 ? 'Global' : regions.map(r => r.toUpperCase()).join(', ');
  const rows: { account: string; region: string; stage: string; pipeline: string; revenue: string; convRate: string; campaign: string }[] = [
    { account: 'JPMorgan Chase',       region: 'AMER', stage: 'Closed Won',  pipeline: '$2.4M', revenue: '$2.4M', convRate: '94%', campaign: '6sense Surge'       },
    { account: 'Boeing',               region: 'AMER', stage: 'Evaluation',  pipeline: '$3.2M', revenue: '—',     convRate: '78%', campaign: 'Q1 Federal Push'     },
    { account: 'Lockheed Martin',      region: 'AMER', stage: 'Decision',    pipeline: '$1.6M', revenue: '—',     convRate: '82%', campaign: 'LinkedIn ABM'        },
    { account: 'Siemens AG',           region: 'EMEA', stage: 'Consideration',pipeline:'$2.1M', revenue: '—',     convRate: '61%', campaign: 'EMEA OT Campaign'    },
    { account: 'BAE Systems',          region: 'EMEA', stage: 'Evaluation',  pipeline: '$1.8M', revenue: '—',     convRate: '71%', campaign: 'Google Ads EMEA'     },
    { account: 'Hitachi Energy',       region: 'APJ',  stage: 'Awareness',   pipeline: '$1.4M', revenue: '—',     convRate: '38%', campaign: 'APJ OT Awareness'    },
    { account: 'Samsung Heavy Ind.',   region: 'APJ',  stage: 'Consideration',pipeline:'$980K', revenue: '—',     convRate: '52%', campaign: '6sense ABM APJ'      },
    { account: 'Northrop Grumman',     region: 'AMER', stage: 'Negotiation', pipeline: '$1.6M', revenue: '—',     convRate: '88%', campaign: 'Direct Outbound'     },
    { account: 'Pfizer (Expansion)',   region: 'AMER', stage: 'Closed Won',  pipeline: '$890K', revenue: '$890K', convRate: '91%', campaign: 'Install Base Upsell'  },
    { account: 'Duke Energy',          region: 'AMER', stage: 'Evaluation',  pipeline: '$2.8M', revenue: '—',     convRate: '74%', campaign: 'LinkedIn Sponsored'   },
  ].filter(r => regions.length === 0 || regions.includes(r.region.toLowerCase() as Region));

  return { regionLabel, rows, dataPoints, formats };
}

// ── Report modal ─────────────────────────────────────────────────────────────
function ReportModal({ config, onClose, onRefine }: {
  config: ReturnType<typeof generateReportData>;
  onClose: () => void;
  onRefine: () => void;
}) {
  const tk = useTokens();
  const { regionLabel, rows, dataPoints } = config;
  const showPipeline   = dataPoints.length === 0 || dataPoints.includes('pipeline');
  const showRevenue    = dataPoints.length === 0 || dataPoints.includes('revenue');
  const showConv       = dataPoints.length === 0 || dataPoints.includes('conversion');
  const showCampaign   = dataPoints.length === 0 || dataPoints.includes('campaign');

  const totalPipeline = rows.reduce((s, r) => {
    const n = parseFloat(r.pipeline.replace(/[$MK]/g, '')) * (r.pipeline.includes('M') ? 1 : 0.001);
    return s + n;
  }, 0);

  const filename = `GTM-Report-${regionLabel}-${new Date().toISOString().slice(0, 10)}`;

  const buildRows = () => {
    const headers = [
      'Account', 'Region', 'Stage',
      ...(showPipeline ? ['Pipeline'] : []),
      ...(showRevenue  ? ['Revenue']  : []),
      ...(showConv     ? ['Conv. Rate'] : []),
      ...(showCampaign ? ['Campaign'] : []),
    ];
    const data = rows.map(r => [
      r.account, r.region, r.stage,
      ...(showPipeline ? [r.pipeline] : []),
      ...(showRevenue  ? [r.revenue]  : []),
      ...(showConv     ? [r.convRate] : []),
      ...(showCampaign ? [r.campaign] : []),
    ]);
    return { headers, data };
  };

  const downloadCSV = () => {
    const { headers, data } = buildRows();
    const content = [headers, ...data]
      .map(row => row.map(c => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${filename}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const downloadExcel = async () => {
    const XLSX = (await import('xlsx')).default;
    const { headers, data } = buildRows();
    const ws = XLSX.utils.aoa_to_sheet([headers, ...data]);
    // Bold header row
    headers.forEach((_, ci) => {
      const cell = XLSX.utils.encode_cell({ r: 0, c: ci });
      if (ws[cell]) ws[cell].s = { font: { bold: true } };
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'GTM Report');
    XLSX.writeFile(wb, `${filename}.xlsx`);
  };

  const downloadPDF = async () => {
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');
    const doc = new jsPDF({ orientation: 'landscape' });

    // Title block
    doc.setFillColor(78, 22, 131);
    doc.rect(0, 0, 297, 18, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold');
    doc.text(`GTM Intelligence Report — ${regionLabel}`, 14, 12);
    doc.setFontSize(9); doc.setFont('helvetica', 'normal');
    doc.text(`Generated ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} · ${rows.length} accounts`, 200, 12);

    // KPI summary row
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(10); doc.setFont('helvetica', 'bold');
    const avgConv = Math.round(rows.reduce((s, r) => s + parseFloat(r.convRate), 0) / rows.length);
    const won = rows.filter(r => r.stage === 'Closed Won').length;
    doc.text(`Total Pipeline: $${totalPipeline.toFixed(1)}M`, 14, 28);
    doc.text(`Accounts Won: ${won}`, 110, 28);
    doc.text(`Avg Conversion: ${avgConv}%`, 200, 28);

    const { headers, data } = buildRows();
    autoTable(doc, {
      head: [headers],
      body: data,
      startY: 34,
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [78, 22, 131], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [245, 240, 252] },
    });

    doc.save(`${filename}.pdf`);
  };

  const exportHandlers: Record<string, () => void> = {
    Excel: downloadExcel,
    CSV:   downloadCSV,
    PDF:   downloadPDF,
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
      padding: '40px 24px', overflowY: 'auto',
    }}>
      <div style={{
        background: tk.card, border: `1px solid ${tk.border}`,
        borderRadius: 16, width: '100%', maxWidth: 900,
        boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 28px', borderBottom: `1px solid ${tk.divider}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: tk.t3, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Generated Report</div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: tk.t1, margin: 0 }}>GTM Intelligence Report — {regionLabel}</h2>
            <p style={{ fontSize: 12, color: tk.t2, margin: '4px 0 0' }}>
              Generated {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} · {rows.length} accounts
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {/* Export buttons */}
            {(['Excel', 'CSV', 'PDF'] as const).map(f => (
              <button key={f} onClick={exportHandlers[f]} style={{
                padding: '7px 14px', borderRadius: 7, fontSize: 12, fontWeight: 500,
                border: `1px solid ${tk.border}`, background: tk.inputBg,
                color: tk.t2, cursor: 'pointer', fontFamily: 'inherit',
              }}>
                ↓ {f}
              </button>
            ))}
            <button onClick={onClose} style={{
              padding: '7px 12px', borderRadius: 7, border: `1px solid ${tk.border}`,
              background: 'transparent', color: tk.t3, cursor: 'pointer', fontSize: 18, lineHeight: 1,
              fontFamily: 'inherit',
            }}>✕</button>
          </div>
        </div>

        {/* KPI summary */}
        <div className="grid-3col" style={{ gap: 1, borderBottom: `1px solid ${tk.divider}`, background: tk.divider }}>
          {[
            { label: 'Total Pipeline', value: `$${totalPipeline.toFixed(1)}M`, sub: `${rows.length} accounts` },
            { label: 'Accounts Won', value: rows.filter(r => r.stage === 'Closed Won').length.toString(), sub: 'in selected range' },
            { label: 'Avg Conversion', value: `${Math.round(rows.reduce((s, r) => s + parseFloat(r.convRate), 0) / rows.length)}%`, sub: 'across pipeline' },
          ].map(k => (
            <div key={k.label} style={{ padding: '18px 24px', background: tk.card }}>
              <div style={{ fontSize: 11, color: tk.t3, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{k.label}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: tk.t1, letterSpacing: '-0.02em' }}>{k.value}</div>
              <div style={{ fontSize: 11, color: tk.t2, marginTop: 2 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Data table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${tk.divider}` }}>
                {['Account', 'Region', 'Stage', showPipeline && 'Pipeline', showRevenue && 'Revenue', showConv && 'Conv. Rate', showCampaign && 'Campaign'].filter(Boolean).map(h => (
                  <th key={String(h)} style={{ padding: '10px 20px', textAlign: 'left', fontSize: 10, fontWeight: 400, color: tk.t4, textTransform: 'uppercase', letterSpacing: '0.07em', background: tk.cardDark, whiteSpace: 'nowrap' }}>{String(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const stageColor = row.stage === 'Closed Won' ? '#70DA25' : row.stage === 'Negotiation' ? '#ED8905' : row.stage === 'Evaluation' ? '#2ABAFF' : tk.t3;
                return (
                  <tr key={i} style={{ borderBottom: `1px solid ${tk.divider}`, background: i % 2 === 0 ? tk.card : tk.cardDark }}>
                    <td style={{ padding: '12px 20px', fontSize: 13, fontWeight: 500, color: tk.t1 }}>{row.account}</td>
                    <td style={{ padding: '12px 20px', fontSize: 12, color: tk.t2 }}>{row.region}</td>
                    <td style={{ padding: '12px 20px' }}>
                      <span style={{ fontSize: 11, fontWeight: 500, color: stageColor, background: `${stageColor}15`, padding: '3px 8px', borderRadius: 99 }}>{row.stage}</span>
                    </td>
                    {showPipeline   && <td style={{ padding: '12px 20px', fontSize: 13, fontWeight: 700, color: tk.t1 }}>{row.pipeline}</td>}
                    {showRevenue    && <td style={{ padding: '12px 20px', fontSize: 13, fontWeight: row.revenue !== '—' ? 700 : 400, color: row.revenue !== '—' ? '#70DA25' : tk.t3 }}>{row.revenue}</td>}
                    {showConv       && <td style={{ padding: '12px 20px', fontSize: 12, color: tk.t2 }}>{row.convRate}</td>}
                    {showCampaign   && <td style={{ padding: '12px 20px', fontSize: 12, color: tk.t2 }}>{row.campaign}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 28px', borderTop: `1px solid ${tk.divider}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, color: tk.t3 }}>Powered by Armis Spyglass · Gemini AI</span>
          <button
            onClick={onRefine}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 18px', borderRadius: 8,
              background: 'rgba(78,22,131,0.12)',
              border: '1px solid rgba(78,22,131,0.3)',
              color: '#7B13E8', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="#7B13E8" />
            </svg>
            Refine with Gemini
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Chip selector ─────────────────────────────────────────────────────────────
function ChipGroup<T extends string>({
  label, options, selected, toggle, tk,
}: {
  label: string;
  options: { value: T; label: string }[];
  selected: T[];
  toggle: (v: T) => void;
  tk: ReturnType<typeof useTokens>;
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: tk.t3, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {options.map(opt => {
          const active = selected.includes(opt.value);
          return (
            <button
              key={opt.value}
              onClick={() => toggle(opt.value)}
              style={{
                padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
                border: active ? '1px solid rgba(78,22,131,0.4)' : `1px solid ${tk.border}`,
                background: active ? 'rgba(78,22,131,0.12)' : tk.inputBg,
                color: active ? '#7B13E8' : tk.t2,
                cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
              }}
            >
              {active && '✓ '}{opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
const SUGGESTIONS = [
  'Lead trend for my region',
  'Stuck pipeline for my region',
  'Stalled deals in a specific stage',
  'Win/loss analysis by campaign',
];

export default function ReportBuilder() {
  const tk = useTokens();
  const [messages,    setMessages]    = useState<ChatMessage[]>([]);
  const [input,       setInput]       = useState('');
  const [typing,      setTyping]      = useState(false);
  const [formats,     setFormats]     = useState<Format[]>(['excel']);
  const [regions,     setRegions]     = useState<Region[]>(['amer']);
  const [dataPoints,  setDataPoints]  = useState<DataPt[]>(['pipeline', 'revenue']);
  const [audience,    setAudience]    = useState<Audience[]>(['me']);
  const [reportData,  setReportData]  = useState<ReturnType<typeof generateReportData> | null>(null);
  const [refineMode,  setRefineMode]  = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { role: 'gemini', text: geminiReply(text) }]);
    }, 800 + Math.random() * 600);
  };

  const toggle = <T extends string>(arr: T[], v: T, set: (a: T[]) => void) => {
    set(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);
  };

  const createReport = () => {
    setReportData(generateReportData(formats, regions, dataPoints));
    setRefineMode(false);
  };

  const handleRefine = () => {
    setReportData(null);
    setRefineMode(true);
    setMessages(m => [...m, {
      role: 'gemini',
      text: "Sure! Tell me what you'd like to change — a different region, different data points, or a new focus area? I'll regenerate the report based on your feedback.",
    }]);
  };

  return (
    <div className="page-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {reportData && <ReportModal config={reportData} onClose={() => setReportData(null)} onRefine={handleRefine} />}

      {/* ── Gemini Chat ── */}
      <div style={{ background: tk.card, border: `1px solid ${tk.border}`, borderRadius: 14, overflow: 'hidden' }}>
        {/* Chat header */}
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${tk.divider}`, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg, #4E1683, #2ABAFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: tk.t1 }}>Gemini</div>
            <div style={{ fontSize: 11, color: '#70DA25', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#70DA25', display: 'inline-block' }} />
              Ready to build your report
            </div>
          </div>
        </div>

        {/* Messages */}
        <div style={{ minHeight: 180, maxHeight: 320, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Welcome message */}
          {messages.length === 0 && !refineMode && (
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg, #4E1683, #2ABAFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white" /></svg>
              </div>
              <div style={{ background: tk.inputBg, border: `1px solid ${tk.border}`, borderRadius: '4px 12px 12px 12px', padding: '10px 14px', maxWidth: 480 }}>
                <p style={{ fontSize: 13, color: tk.t1, margin: '0 0 8px', lineHeight: 1.5, fontWeight: 500 }}>
                  What report can I help you build today?
                </p>
                <p style={{ fontSize: 12, color: tk.t2, margin: 0, lineHeight: 1.5 }}>
                  I can build pipeline reports, lead trend analysis, stuck deal summaries, campaign attribution reports, and more — just ask.
                </p>
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: 8 }}>
              {msg.role === 'gemini' && (
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg, #4E1683, #2ABAFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white" /></svg>
                </div>
              )}
              <div style={{
                background: msg.role === 'user' ? 'rgba(78,22,131,0.12)' : tk.inputBg,
                border: `1px solid ${msg.role === 'user' ? 'rgba(78,22,131,0.25)' : tk.border}`,
                borderRadius: msg.role === 'user' ? '12px 4px 12px 12px' : '4px 12px 12px 12px',
                padding: '10px 14px', maxWidth: 480,
              }}>
                {msg.text.split('\n').map((line, j) => {
                  const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                  return <p key={j} style={{ fontSize: 13, color: msg.role === 'user' ? '#7B13E8' : tk.t1, margin: j === 0 ? 0 : '4px 0 0', lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: bold || '&nbsp;' }} />;
                })}
              </div>
            </div>
          ))}

          {typing && (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'linear-gradient(135deg, #4E1683, #2ABAFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white" /></svg>
              </div>
              <div style={{ display: 'flex', gap: 4, padding: '12px 14px', background: tk.inputBg, border: `1px solid ${tk.border}`, borderRadius: '4px 12px 12px 12px' }}>
                {[0, 1, 2].map(d => (
                  <span key={d} style={{ width: 5, height: 5, borderRadius: '50%', background: '#7B13E8', display: 'inline-block', animation: `bounce 1.2s ${d * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggestion chips */}
        {messages.length === 0 && (
          <div style={{ padding: '0 20px 12px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {SUGGESTIONS.map(s => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                style={{
                  padding: '5px 12px', borderRadius: 99, fontSize: 12,
                  border: `1px solid ${tk.border}`, background: tk.inputBg,
                  color: tk.t2, cursor: 'pointer', fontFamily: 'inherit',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(78,22,131,0.3)'; (e.currentTarget as HTMLButtonElement).style.color = '#7B13E8'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = tk.border; (e.currentTarget as HTMLButtonElement).style.color = tk.t2; }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{ padding: '12px 20px', borderTop: `1px solid ${tk.divider}`, display: 'flex', gap: 8 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            placeholder="Describe the report you need..."
            style={{
              flex: 1, padding: '9px 14px', borderRadius: 8,
              border: `1px solid ${tk.border}`, background: tk.inputBg,
              color: tk.t1, fontSize: 13, outline: 'none', fontFamily: 'inherit',
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            style={{
              padding: '9px 16px', borderRadius: 8, border: 'none',
              background: input.trim() ? '#4E1683' : tk.progBg,
              color: input.trim() ? '#fff' : tk.t3,
              fontSize: 13, fontWeight: 500, cursor: input.trim() ? 'pointer' : 'default',
              fontFamily: 'inherit', transition: 'all 0.15s',
            }}
          >
            Send
          </button>
        </div>
      </div>

      {/* ── Report Configuration ── */}
      <div style={{ background: tk.card, border: `1px solid ${tk.border}`, borderRadius: 14, padding: '22px 24px' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: tk.t1, marginBottom: 20 }}>Report Configuration</div>

        <ChipGroup<Format>
          label="Delivery Format"
          options={[
            { value: 'excel',  label: 'Excel'          },
            { value: 'csv',    label: 'CSV'             },
            { value: 'pdf',    label: 'PDF'             },
            { value: 'sheets', label: 'Google Sheets'   },
            { value: 'slack',  label: 'Slack'           },
          ]}
          selected={formats}
          toggle={v => toggle(formats, v, setFormats)}
          tk={tk}
        />

        <ChipGroup<Region>
          label="Region"
          options={[
            { value: 'amer',   label: 'AMER'   },
            { value: 'emea',   label: 'EMEA'   },
            { value: 'apj',    label: 'APJ'    },
            { value: 'global', label: 'Global' },
          ]}
          selected={regions}
          toggle={v => toggle(regions, v, setRegions)}
          tk={tk}
        />

        <ChipGroup<DataPt>
          label="Data Points"
          options={[
            { value: 'pipeline',   label: 'Pipeline'          },
            { value: 'revenue',    label: 'Revenue'           },
            { value: 'conversion', label: 'Conversion Rates'  },
            { value: 'ad_results', label: 'Ad Results'        },
            { value: 'campaign',   label: 'Campaign Results'  },
            { value: 'win_loss',   label: 'Win / Loss'        },
          ]}
          selected={dataPoints}
          toggle={v => toggle(dataPoints, v, setDataPoints)}
          tk={tk}
        />

        <ChipGroup<Audience>
          label="Report Audience"
          options={[
            { value: 'me',               label: 'Me'                  },
            { value: 'sales',            label: 'Sales (AEs/BDRs)'    },
            { value: 'sales_leadership', label: 'Sales Leadership'     },
            { value: 'executive',        label: 'Executive Team'       },
            { value: 'cmo',              label: 'CMO'                  },
            { value: 'partner',          label: 'Partner Team'         },
            { value: 'rev_ops',          label: 'Rev Ops'              },
          ]}
          selected={audience}
          toggle={v => toggle(audience, v, setAudience)}
          tk={tk}
        />

        {/* Create button */}
        <button
          onClick={createReport}
          style={{
            width: '100%', padding: '13px 0', borderRadius: 10, border: 'none',
            background: 'linear-gradient(135deg, #4E1683 0%, #2ABAFF 100%)',
            color: '#fff', fontSize: 14, fontWeight: 700,
            cursor: 'pointer', fontFamily: 'inherit',
            boxShadow: '0 4px 16px rgba(78,22,131,0.3)',
            letterSpacing: '0.02em', transition: 'opacity 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          Create Report
        </button>
      </div>
    </div>
  );
}
