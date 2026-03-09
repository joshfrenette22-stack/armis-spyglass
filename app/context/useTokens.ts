'use client';

import { useTheme } from './ThemeContext';

export interface Tokens {
  isLight: boolean;
  card: string;
  cardDark: string;
  border: string;
  borderMed: string;
  divider: string;
  dividerMed: string;
  t1: string;
  t2: string;
  t3: string;
  t4: string;
  tooltipBg: string;
  tooltipBdr: string;
  progBg: string;
  tabBg: string;
  tabBdr: string;
  inputBg: string;
  hoverBg: string;
}

export function useTokens(): Tokens {
  const { theme } = useTheme();
  const L = theme === 'light';
  return {
    isLight:    L,
    card:       L ? '#FFFFFF'               : '#13131F',
    cardDark:   L ? '#F5F5FA'               : '#0F0F1C',
    border:     L ? 'rgba(0,0,0,0.07)'      : 'rgba(255,255,255,0.06)',
    borderMed:  L ? 'rgba(0,0,0,0.12)'      : '#2A2A40',
    divider:    L ? 'rgba(0,0,0,0.05)'      : 'rgba(255,255,255,0.04)',
    dividerMed: L ? 'rgba(0,0,0,0.08)'      : '#1A1A2C',
    t1:         L ? '#0D0D17'               : 'rgba(255,255,255,0.9)',
    t2:         L ? 'rgba(0,0,0,0.55)'      : 'rgba(255,255,255,0.45)',
    t3:         L ? 'rgba(0,0,0,0.38)'      : '#5A5A7A',
    t4:         L ? 'rgba(0,0,0,0.22)'      : '#3A3A5A',
    tooltipBg:  L ? '#FFFFFF'               : '#1C1C2E',
    tooltipBdr: L ? 'rgba(0,0,0,0.12)'      : '#2A2A40',
    progBg:     L ? 'rgba(0,0,0,0.07)'      : '#1E1E32',
    tabBg:      L ? '#F0F0F8'               : '#13131F',
    tabBdr:     L ? 'rgba(0,0,0,0.08)'      : '#2A2A40',
    inputBg:    L ? '#F8F8FC'               : 'rgba(255,255,255,0.04)',
    hoverBg:    L ? 'rgba(0,0,0,0.03)'      : 'rgba(255,255,255,0.03)',
  };
}
