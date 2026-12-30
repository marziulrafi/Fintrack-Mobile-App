import { toLatinDigits } from './digits';

// Accepts Bangla or Latin digits, up to 2 decimals. Returns null when not a valid positive amount.
export function parseAmount(text: string): number | null {
  const clean = toLatinDigits(text).replace(/[,\s৳]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(clean)) return null;
  const value = Number(clean);
  return value > 0 ? value : null;
}
