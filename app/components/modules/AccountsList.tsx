'use client';

import React, { useState, useMemo } from 'react';
import { AccountRecord, accounts, STAGE_CONFIG } from '@/app/data/accounts';
import { useTheme } from '@/app/context/ThemeContext';
import { Module } from '@/app/types';

interface AccountsListProps {
  onSelectAccount: (id: string) => void;
}

type FilterPill = 'All' | 'SURGE' | 'HOT' | 'WARM' | 'COLD' | 'Closed Won';

const HEAT_COLORS: Record<string, string> = {
  SURGE: '#EF2146',
  HOT: '#ED8905',
  WARM: '#2ABAFF',
  COLD: 'rgba(255,255,255,0.3)',
};

function getIntentColor(score: number): string {
  if (score >= 80) return '#EF2146';
  if (score >= 60) return '#ED8905';
  if (score >= 40) return '#2ABAFF';
  return 'rgba(255,255,255,0.3)';
}

function formatPipeline(totalM: number): string {
  return `$${totalM.toFixed(1)}M`;
}

export default function AccountsList({ onSelectAccount }: AccountsListProps) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterPill>('All');

  // Design tokens
  const card = isLight ? '#FFFFFF' : '#13131F';
  const cardBorder = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)';
  const divider = isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)';
  const t1 = isLight ? '#0D0D17' : 'rgba(255,255,255,0.92)';
  const t2 = isLight ? 'rgba(0,0,0,0.50)' : 'rgba(255,255,255,0.50)';
  const t3 = isLight ? 'rgba(0,0,0,0.30)' : 'rgba(255,255,255,0.28)';
  const progBg = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.07)';
  const bg = isLight ? '#F5F5FA' : '#09090F';

  // Summary stats
  const totalAccounts = accounts.length;
  const hotSurgeCount = accounts.filter(a => a.heat === 'SURGE' || a.heat === 'HOT').length;
  const totalPipeline = accounts.reduce((sum, a) => sum + a.pipelineRaw, 0);
  const avgIntent = Math.round(accounts.reduce((sum, a) => sum + a.intentScore, 0) / accounts.length);

  // Filtered accounts
  const filtered = useMemo(() => {
    let list = accounts;
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(a => a.name.toLowerCase().includes(q) || a.industry.toLowerCase().includes(q));
    }
    if (activeFilter !== 'All') {
      if (activeFilter === 'Closed Won') {
        list = list.filter(a => a.stage === 'Closed Won');
      } else {
        list = list.filter(a => a.heat === activeFilter);
      }
    }
    return list;
  }, [search, activeFilter]);

  const pills: FilterPill[] = ['All', 'SURGE', 'HOT', 'WARM', 'COLD', 'Closed Won'];

  const statCards = [
    { label: 'Total Accounts', value: String(totalAccounts) },
    { label: 'Hot / Surge', value: String(hotSurgeCount) },
    { label: 'Total Pipeline', value: formatPipeline(totalPipeline) },
    { label: 'Avg Intent Score', value: String(avgIntent) },
  ];

  return (
    <div style={{ background: bg, minHeight: '100%', padding: '24px', fontFamily: 'inherit' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: t1, lineHeight: 1.2 }}>Target Accounts</div>
          <div style={{ fontSize: 13, color: t2, marginTop: 2 }}>Fortune 25 — OT/IoT Security Targets</div>
        </div>
        <div style={{
          marginLeft: 8,
          padding: '3px 10px',
          borderRadius: 20,
          background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)',
          fontSize: 12,
          fontWeight: 600,
          color: t2,
          border: `1px solid ${cardBorder}`,
        }}>
          25 accounts
        </div>
      </div>

      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {statCards.map(card_ => (
          <div key={card_.label} style={{
            background: card,
            border: `1px solid ${cardBorder}`,
            borderRadius: 12,
            padding: '14px 18px',
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: t2, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
              {card_.label}
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: t1 }}>
              {card_.value}
            </div>
          </div>
        ))}
      </div>

      {/* Search + filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search accounts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            background: card,
            border: `1px solid ${cardBorder}`,
            borderRadius: 8,
            padding: '8px 14px',
            fontSize: 13,
            color: t1,
            outline: 'none',
            width: 220,
          }}
        />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {pills.map(pill => {
            const isActive = activeFilter === pill;
            return (
              <button
                key={pill}
                onClick={() => setActiveFilter(pill)}
                style={{
                  padding: '5px 13px',
                  borderRadius: 20,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: isActive
                    ? isLight ? 'rgba(42,186,255,0.12)' : 'rgba(42,186,255,0.12)'
                    : isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)',
                  border: isActive ? '1.5px solid #2ABAFF' : `1px solid ${cardBorder}`,
                  color: isActive ? '#2ABAFF' : t2,
                  transition: 'all 0.15s',
                }}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: card,
        border: `1px solid ${cardBorder}`,
        borderRadius: 14,
        overflow: 'hidden',
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
            <thead>
              <tr style={{
                background: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                position: 'sticky',
                top: 0,
                zIndex: 1,
              }}>
                {['#', 'ACCOUNT', 'HEAT', 'INTENT', 'STAGE', 'PIPELINE $', 'CONTACTS', 'OWNER', 'LAST TOUCH', ''].map((col, i) => (
                  <th key={i} style={{
                    padding: '10px 14px',
                    textAlign: i === 5 ? 'right' : 'left',
                    fontSize: 10,
                    fontWeight: 700,
                    color: t3,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    borderBottom: `1px solid ${divider}`,
                    whiteSpace: 'nowrap',
                  }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((account, idx) => {
                const isSurge = account.heat === 'SURGE';
                const isClosedWon = account.stage === 'Closed Won';
                const stageConf = STAGE_CONFIG[account.stage] ?? { color: t2, bg: 'transparent' };
                const intentColor = getIntentColor(account.intentScore);
                const heatColor = HEAT_COLORS[account.heat] ?? t2;
                const heatTextColor = account.heat === 'COLD'
                  ? (isLight ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.35)')
                  : '#FFFFFF';

                return (
                  <tr
                    key={account.id}
                    onClick={() => onSelectAccount(account.id)}
                    style={{
                      cursor: 'pointer',
                      borderLeft: isSurge ? '3px solid #EF2146' : '3px solid transparent',
                      background: isSurge
                        ? isLight ? 'rgba(239,33,70,0.03)' : 'rgba(239,33,70,0.04)'
                        : 'transparent',
                      transition: 'background 0.12s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLTableRowElement).style.background = isSurge
                        ? isLight ? 'rgba(239,33,70,0.07)' : 'rgba(239,33,70,0.08)'
                        : isLight ? 'rgba(0,0,0,0.025)' : 'rgba(255,255,255,0.03)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLTableRowElement).style.background = isSurge
                        ? isLight ? 'rgba(239,33,70,0.03)' : 'rgba(239,33,70,0.04)'
                        : 'transparent';
                    }}
                  >
                    {/* Rank */}
                    <td style={{ padding: '12px 14px', fontSize: 11, color: t3, fontWeight: 600, borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      {account.rank}
                    </td>

                    {/* Account */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 36,
                          height: 36,
                          borderRadius: 9,
                          background: `linear-gradient(135deg, ${account.avatarGradient[0]}, ${account.avatarGradient[1]})`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 12,
                          fontWeight: 700,
                          color: '#FFFFFF',
                          flexShrink: 0,
                        }}>
                          {account.avatar}
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: t1 }}>{account.name}</div>
                          <div style={{ fontSize: 11, color: t2, marginTop: 1 }}>{account.industry}</div>
                        </div>
                      </div>
                    </td>

                    {/* Heat */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '3px 9px',
                        borderRadius: 20,
                        fontSize: 11,
                        fontWeight: 700,
                        background: account.heat === 'COLD'
                          ? isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.07)'
                          : `${heatColor}22`,
                        color: account.heat === 'COLD'
                          ? isLight ? 'rgba(0,0,0,0.40)' : 'rgba(255,255,255,0.40)'
                          : heatColor,
                        border: `1px solid ${account.heat === 'COLD' ? (isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)') : `${heatColor}44`}`,
                      }}>
                        {account.heat}
                      </span>
                    </td>

                    {/* Intent */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap', minWidth: 90 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: intentColor, marginBottom: 4 }}>
                        {account.intentScore}
                      </div>
                      <div style={{ height: 3, borderRadius: 2, background: progBg, width: 64 }}>
                        <div style={{
                          height: '100%',
                          borderRadius: 2,
                          width: `${account.intentScore}%`,
                          background: intentColor,
                        }} />
                      </div>
                    </td>

                    {/* Stage */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '3px 9px',
                        borderRadius: 20,
                        fontSize: 11,
                        fontWeight: 600,
                        background: stageConf.bg,
                        color: stageConf.color,
                        border: `1px solid ${stageConf.color}33`,
                      }}>
                        {isClosedWon && <span style={{ fontSize: 11 }}>✓</span>}
                        {account.stage}
                      </span>
                    </td>

                    {/* Pipeline */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: t1 }}>{account.pipeline}</span>
                    </td>

                    {/* Contacts */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      <span style={{ fontSize: 13, color: t1 }}>{account.contacts}</span>
                    </td>

                    {/* Owner */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      <span style={{ fontSize: 13, color: t1 }}>{account.owner}</span>
                    </td>

                    {/* Last Touch */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      <span style={{ fontSize: 12, color: t2 }}>{account.lastTouch}</span>
                    </td>

                    {/* Chevron */}
                    <td style={{ padding: '12px 14px', borderBottom: `1px solid ${divider}`, whiteSpace: 'nowrap' }}>
                      <span style={{ color: t3, fontSize: 14 }}>›</span>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} style={{ padding: '40px', textAlign: 'center', color: t2, fontSize: 14 }}>
                    No accounts match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
