import type { Transaction } from '../types';

export interface MonthTotals {
  income: number;
  expense: number;
  balance: number;
}

export interface DayGroup<T extends Transaction = Transaction> {
  date: string;
  total: number;
  data: T[];
}

const round = (value: number) => Math.round(value * 100) / 100;

// Keeps the given order (the API already sends newest first).
// Day total is signed: income adds, expense subtracts.
export function groupByDay<T extends Transaction>(transactions: T[]): DayGroup<T>[] {
  const groups = new Map<string, T[]>();
  for (const t of transactions) groups.set(t.date, [...(groups.get(t.date) ?? []), t]);
  return [...groups.entries()].map(([date, data]) => ({
    date,
    data,
    total: round(data.reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0)),
  }));
}
