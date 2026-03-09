'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type DatePreset = '7d' | '30d' | '90d' | '1y' | 'custom';

export interface DateRange {
  preset: DatePreset;
  label: string;
  from: Date;
  to: Date;
}

function makeRange(preset: DatePreset): DateRange {
  const to = new Date();
  const from = new Date();
  switch (preset) {
    case '7d':
      from.setDate(to.getDate() - 7);
      return { preset, label: 'Last 7 days', from, to };
    case '30d':
      from.setDate(to.getDate() - 30);
      return { preset, label: 'Last 30 days', from, to };
    case '90d':
      from.setDate(to.getDate() - 90);
      return { preset, label: 'Last quarter', from, to };
    case '1y':
      from.setFullYear(to.getFullYear() - 1);
      return { preset, label: 'Last 12 months', from, to };
    default:
      from.setDate(to.getDate() - 30);
      return { preset: '30d', label: 'Last 30 days', from, to };
  }
}

interface DateFilterContextValue {
  range: DateRange;
  setPreset: (p: DatePreset) => void;
  setCustomRange: (from: Date, to: Date) => void;
}

const DateFilterContext = createContext<DateFilterContextValue>({
  range: makeRange('30d'),
  setPreset: () => {},
  setCustomRange: () => {},
});

export function DateFilterProvider({ children }: { children: ReactNode }) {
  const [range, setRange] = useState<DateRange>(makeRange('30d'));

  const setPreset = (p: DatePreset) => {
    if (p !== 'custom') setRange(makeRange(p));
  };

  const setCustomRange = (from: Date, to: Date) => {
    const fmt = (d: Date) =>
      d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    setRange({ preset: 'custom', label: `${fmt(from)} – ${fmt(to)}`, from, to });
  };

  return (
    <DateFilterContext.Provider value={{ range, setPreset, setCustomRange }}>
      {children}
    </DateFilterContext.Provider>
  );
}

export const useDateFilter = () => useContext(DateFilterContext);
