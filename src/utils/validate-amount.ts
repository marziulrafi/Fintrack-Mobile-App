import type { StringKey } from '../i18n/en';
import { parseAmount } from './parse-amount';

// The backend stores money as numeric(12,2).
const MAX_AMOUNT = 9_999_999_999.99;

// Accepts Bangla (৫০০) or Latin (500) digits. Returns the error to show, if any.
export function amountError(text: string): StringKey | undefined {
  const amount = parseAmount(text);
  if (amount === null) return 'amountError';
  if (amount > MAX_AMOUNT) return 'amountTooLarge';
  return undefined;
}
