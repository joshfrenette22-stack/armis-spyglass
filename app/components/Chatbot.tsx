'use client';

import { useState, useRef, useEffect } from 'react';
import { useTokens } from '@/app/context/useTokens';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

function getTime() {
  return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

const RULES: { keywords: string[]; response: string }[] = [
  {
    keywords: ['pipeline', 'attainment', 'revenue target', 'goals', 'quota'],
    response: `Based on current Spyglass data, here's the pipeline summary:\n\n• **Pipeline Generated:** $312M vs $480M target (65% attainment)\n• **Revenue Closed:** $127M vs $185M target (69% attainment)\n• **Deals Won:** 847 vs 1,200 target\n• **Win Rate:** 24.3% vs 28% target\n\nQ4 is the highest-risk quarter — currently at 34% attainment with 6 weeks remaining. I recommend an immediate deal acceleration push on the 312 Decision-stage accounts, which represent ~$89M in potential pipeline.`,
  },
  {
    keywords: ['bowtie', 'funnel', 'stage', 'awareness', 'consideration', 'evaluation', 'decision'],
    response: `Here's the current bowtie funnel breakdown:\n\n**Pre-Sale:**\n• Awareness: 4,820 accounts\n• Consideration: 2,140 accounts\n• Evaluation: 893 accounts\n• Decision: 312 accounts\n\n**Post-Sale:**\n• Onboarding: 247 accounts\n• Adoption: 198 accounts\n• Expansion: 134 accounts\n• Advocacy: 67 accounts\n\nTop signal: Boeing has a 91 intent score and active POC in Evaluation. JPMorgan Chase is in legal review — closest to close at $2.4M ARR.`,
  },
  {
    keywords: ['dark', 'gone dark', 'stalled', 'no response', 'silent'],
    response: `5 accounts have gone dark, representing **$7.4M in at-risk pipeline**:\n\n1. **Raytheon Technologies** — $2.1M · 67 days dark (CRITICAL)\n2. **Ford Motor Company** — $1.8M · 54 days dark\n3. **Exelon Corporation** — $1.4M · 48 days dark\n4. **Dominion Energy** — $1.1M · 38 days dark\n5. **SAIC** — $890K · 43 days dark\n\nGood news: Raytheon's 6sense intent score re-surged to 74 this week — I recommend reaching out to VP of IT Diane Morrison immediately. Would you like me to draft a re-engagement email?`,
  },
  {
    keywords: ['campaign', 'media', 'linkedin', '6sense', 'demandbase', 'google ads', 'paid', 'budget'],
    response: `Current paid media performance this quarter:\n\n| Channel | Spend | Leads | CPL | Trend |\n|---------|-------|-------|-----|-------|\n| LinkedIn | $142K | 847 | $168 | +12% |\n| Google Ads | $98K | 612 | $160 | +6% |\n| 6sense | $215K | 1,240 | $173 | **+31%** |\n| Demandbase | $88K | 394 | $223 | -4% |\n| Direct Mail | $34K | 89 | $382 | +2% |\n\n**AI Recommendation:** Reallocate $40K from LinkedIn to 6sense. 6sense is outperforming all channels and has 34 Utilities accounts currently in high-intent surge.`,
  },
  {
    keywords: ['expansion', 'upsell', 'cross sell', 'whitespace', 'install base', 'renewal'],
    response: `Expansion intelligence across your install base:\n\n**Highest expansion opportunity accounts:**\n• Pfizer — 33% product coverage → $820K whitespace in Compliance Manager\n• Johnson & Johnson — OT Monitoring gap → $640K opportunity\n• Abbott Laboratories — Network Intelligence gap → $480K opportunity\n\n**At-risk renewal:**\n• Merck & Co — Health score dropped to 76 (was 88). $2.9M renewal in June 2025. Adoption at 41% — below 70% benchmark. QBR needed ASAP.\n\nTotal install base whitespace TAM: **$3.1M net-new ARR** from upsell alone.`,
  },
  {
    keywords: ['raytheon', 'boeing', 'jpmorgan', 'lockheed', 'pfizer', 'duke energy', 'exxon', 'chevron', 'at&t', 'verizon'],
    response: `Here's what I know about that account from Spyglass:\n\n**Boeing** — Evaluation Stage\n• ARR Potential: $3.2M · Intent Score: 91 · Days in Stage: 28\n• Active POC underway · Owner: Sarah Chen\n• 3 contacts engaged via "Q1 Federal Defense Push" campaign this week\n• AI Recommendation: Accelerate POC timeline — high competitor risk from Claroty in Evaluation\n\n**Tip:** Visit the Bowtie Funnel tab and click "Evaluation" to see all Boeing contacts and activity.`,
  },
  {
    keywords: ['recommend', 'action', 'what should', 'next step', 'priority', 'top priority'],
    response: `Based on current data, here are your top 5 priorities:\n\n1. **TODAY** — Call Diane Morrison at Raytheon (67-day dark opp, $2.1M)\n2. **TODAY** — Q4 deal acceleration review with sales leadership\n3. **THIS WEEK** — Reallocate $40K from LinkedIn to 6sense\n4. **THIS WEEK** — Deploy Claroty battlecard to Ford Motor evaluation\n5. **THIS WEEK** — Pfizer expansion conversation (device overage + Compliance Mgr gap)\n\nVisit the **Recommended Actions** tab for the full AI-ranked list of 8 action items with owner assignments.`,
  },
  {
    keywords: ['help', 'what can you do', 'capabilities', 'what do you know', 'how do you work'],
    response: `I'm the Gemini assistant — I have full context across all your GTM data sources:\n\n**Goals & Attainment** — Pipeline, revenue, win rates, quota attainment\n**Bowtie Funnel** — Account stage visibility across Fortune 500 targets\n**Recommended Actions** — AI-ranked next steps and critical alerts\n**Paid Media** — Campaign performance, CPL, budget optimization\n**Cross Sell / Expansion** — Install base health, whitespace, upsell opps\n\nJust ask me anything like:\n• "What's our pipeline attainment?"\n• "Which accounts have gone dark?"\n• "Where should we reallocate budget?"\n• "What's the Boeing account status?"`,
  },
];

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((k) => lower.includes(k))) {
      return rule.response;
    }
  }
  return `I've analyzed your query against current Spyglass data. Here's a summary of the most relevant intelligence:\n\n• **Pipeline Status:** $312M generated (65% of $480M target)\n• **Top Alert:** Raytheon Technologies $2.1M opp dark for 67 days\n• **Campaign Winner:** 6sense leading with +31% performance\n• **Expansion Opportunity:** $3.1M in install base whitespace\n\nFor more specific insights, try asking about pipeline attainment, gone dark accounts, campaign performance, expansion opportunities, or specific account names like "Boeing" or "JPMorgan".`;
}

const STARTER_MESSAGES: Message[] = [
  {
    role: 'assistant',
    content: `Hi! I'm Gemini, your GTM AI assistant. I have full context across your Spyglass data — pipeline, bowtie funnel, campaigns, install base, and competitive signals.\n\nWhat would you like to know?`,
    timestamp: getTime(),
  },
];

const SUGGESTED_QUESTIONS = [
  "What's our Q4 pipeline status?",
  "Which accounts have gone dark?",
  "Where should we reallocate campaign budget?",
  "What are my top priorities today?",
];

function renderContent(text: string, t1: string, t2: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    const bold = line.replace(/\*\*(.*?)\*\*/g, `<strong style="color:${t1}">$1</strong>`);
    if (line.startsWith('•') || line.startsWith('-')) {
      return (
        <div key={i} className="flex gap-2" style={{ color: t2 }}>
          <span style={{ color: '#4E1683', flexShrink: 0 }}>•</span>
          <span dangerouslySetInnerHTML={{ __html: bold.replace(/^[•\-]\s*/, '') }} />
        </div>
      );
    }
    if (line.startsWith('#')) {
      return <div key={i} className="font-bold text-xs mt-1" style={{ color: t1 }} dangerouslySetInnerHTML={{ __html: bold.replace(/^#+\s*/, '') }} />;
    }
    if (line.trim() === '') return <div key={i} style={{ height: 6 }} />;
    return <div key={i} dangerouslySetInnerHTML={{ __html: bold }} style={{ color: t2 }} />;
  });
}

interface ChatbotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function Chatbot({ open, onOpenChange }: ChatbotProps) {
  const tk = useTokens();
  const setOpen = onOpenChange;
  const [messages, setMessages] = useState<Message[]>(STARTER_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [messages, open]);

  function send(text?: string) {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput('');
    const userMsg: Message = { role: 'user', content: msg, timestamp: getTime() };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);
    setTimeout(() => {
      const response = getResponse(msg);
      setMessages((prev) => [...prev, { role: 'assistant', content: response, timestamp: getTime() }]);
      setTyping(false);
    }, 900 + Math.random() * 600);
  }

  return (
    <>
      {/* Chat Panel */}
      {open && (
        <div
          className="fixed flex flex-col rounded-2xl overflow-hidden shadow-2xl"
          style={{
            bottom: 88,
            right: 24,
            width: 400,
            height: 580,
            background: tk.card,
            border: `1px solid ${tk.border}`,
            zIndex: 9999,
          }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
            style={{
              background: tk.isLight
                ? 'linear-gradient(135deg, #f0e8ff 0%, #ffffff 100%)'
                : 'linear-gradient(135deg, #1A0835 0%, #13131F 100%)',
              borderBottom: `1px solid ${tk.border}`,
            }}
          >
            <div
              className="flex items-center justify-center rounded-lg flex-shrink-0"
              style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-bold" style={{ color: tk.t1 }}>Gemini</div>
              <div className="flex items-center gap-1 text-xs" style={{ color: '#70DA25' }}>
                <span className="inline-block rounded-full flex-shrink-0" style={{ width: 7, height: 7, background: '#70DA25' }} />
                Online · GTM Intelligence
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-6 h-6 flex items-center justify-center rounded-lg"
              style={{ background: tk.cardDark }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={tk.t3} strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mr-2 mt-0.5"
                    style={{ background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)', flexShrink: 0 }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                    </svg>
                  </div>
                )}
                <div
                  className="rounded-xl px-3 py-2.5 text-xs flex flex-col gap-0.5"
                  style={{
                    maxWidth: '80%',
                    background: msg.role === 'user' ? 'rgba(78,22,131,0.45)' : tk.cardDark,
                    border: msg.role === 'user' ? '1px solid rgba(123,19,232,0.4)' : `1px solid ${tk.dividerMed}`,
                    color: msg.role === 'user' ? '#FFFFFF' : tk.t2,
                    lineHeight: 1.5,
                  }}
                >
                  {msg.role === 'assistant' ? renderContent(msg.content, tk.t1, tk.t2) : msg.content}
                  <span className="text-right text-xs mt-1" style={{ color: tk.t4, fontSize: 10 }}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center mr-2 mt-0.5 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)' }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                  </svg>
                </div>
                <div
                  className="rounded-xl px-4 py-3 flex items-center gap-1.5"
                  style={{ background: tk.cardDark, border: `1px solid ${tk.dividerMed}` }}
                >
                  {[0, 1, 2].map((j) => (
                    <span
                      key={j}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: '#4E1683',
                        animation: `bounce 1.2s ${j * 0.15}s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length <= 2 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs px-2.5 py-1.5 rounded-lg transition-opacity hover:opacity-80"
                  style={{ background: 'rgba(78,22,131,0.2)', color: '#AA56FD', border: '1px solid rgba(123,19,232,0.25)' }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div
            className="flex items-center gap-2 px-3 py-3 flex-shrink-0"
            style={{ borderTop: `1px solid ${tk.dividerMed}` }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask about pipeline, accounts, campaigns..."
              className="flex-1 text-xs px-3 py-2 rounded-lg outline-none"
              style={{
                background: tk.inputBg,
                border: `1px solid ${tk.border}`,
                color: tk.t1,
              }}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || typing}
              className="flex items-center justify-center w-8 h-8 rounded-lg transition-opacity disabled:opacity-40"
              style={{ background: 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)', flexShrink: 0 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* FAB Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed flex items-center gap-2 px-4 py-3 rounded-2xl shadow-2xl transition-all hover:scale-105"
        style={{
          bottom: 24,
          right: 24,
          background: open ? tk.card : 'linear-gradient(135deg, #531C98 0%, #2ABAFF 100%)',
          border: open ? `1px solid ${tk.border}` : 'none',
          zIndex: 9999,
        }}
      >
        {open ? (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={tk.t3} strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
            <span className="text-xs font-semibold" style={{ color: tk.t3 }}>Close</span>
          </>
        ) : (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="white" />
            </svg>
            <span className="text-xs font-bold text-white">Gemini</span>
          </>
        )}
      </button>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
      `}</style>
    </>
  );
}
