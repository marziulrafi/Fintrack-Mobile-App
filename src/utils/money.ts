import type { Lang } from '../types';
import { toBanglaDigits } from './digits';

// Bangladeshi grouping: last three digits, then pairs. 1250000 -> 12,50,000
function groupDigits(whole: string): string {
  if (whole.length <= 3) return whole;
  const lastThree = whole.slice(-3);
  const rest = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${rest},${lastThree}`;
}

export function formatAmount(amount: number, lang: Lang): string {
  const [whole, fraction] = Math.abs(amount).toFixed(2).split('.');
  const text = fraction === '00' ? groupDigits(whole) : `${groupDigits(whole)}.${fraction}`;
  return lang === 'bn' ? toBanglaDigits(text) : text;
}

export function formatMoney(amount: number, lang: Lang, signed = false): string {
  const sign = amount < 0 ? '−' : signed ? '+' : '';
  return `${sign}৳${formatAmount(amount, lang)}`;
}
