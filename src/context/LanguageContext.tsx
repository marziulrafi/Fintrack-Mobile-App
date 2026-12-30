import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { bn } from '../i18n/bn';
import { en, type StringKey } from '../i18n/en';
import { MONTHS } from '../i18n/months';
import type { Category, Lang } from '../types';
import { addDays, parseIsoDate, todayIso } from '../utils/dates';
import { toBanglaDigits } from '../utils/digits';
import { formatMoney } from '../utils/money';

type Params = Record<string, string | number>;

interface LanguageValue {
  lang: Lang;
  toggleLang: () => void;
  t: (key: StringKey, params?: Params) => string;
  money: (amount: number, signed?: boolean) => string;
  num: (value: number | string) => string;
  monthLabel: (month: string) => string;
  dayLabel: (iso: string) => string;
  categoryName: (category: Category) => string;
}

const STRINGS = { en, bn };
const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const num = useCallback(
    (value: number | string) => (lang === 'bn' ? toBanglaDigits(String(value)) : String(value)),
    [lang],
  );

  const t = useCallback(
    (key: StringKey, params: Params = {}) =>
      STRINGS[lang][key].replace(/\{(\w+)\}/g, (_, name: string) =>
        typeof params[name] === 'number' ? num(params[name]) : String(params[name] ?? ''),
      ),
    [lang, num],
  );

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      toggleLang: () => setLang((current) => (current === 'en' ? 'bn' : 'en')),
      t,
      num,
      money: (amount, signed) => formatMoney(amount, lang, signed),
      monthLabel: (month) => {
        const [year, monthNumber] = month.split('-').map(Number);
        return `${MONTHS[lang][monthNumber - 1]} ${num(year)}`;
      },
      dayLabel: (iso) => {
        const today = todayIso();
        if (iso === today) return t('today');
        if (iso === addDays(today, -1)) return t('yesterday');
        const date = parseIsoDate(iso);
        return `${num(date.getDate())} ${MONTHS[lang][date.getMonth()]}`;
      },
      categoryName: (category) => (lang === 'bn' ? category.nameBn : category.name),
    }),
    [lang, t, num],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
