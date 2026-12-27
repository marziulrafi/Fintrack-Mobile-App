import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES } from '../data/categories';
import type { Category, IconName, TxType } from '../types';

interface CategoryFromApi {
  id: string;
  name: string;
  type: TxType;
  icon: string | null;
}

const FALLBACK_ICON: IconName = 'pricetag-outline';

const DEFAULTS = new Map(CATEGORIES.map((category) => [`${category.type}:${category.name}`, category]));

function isIcon(name: string): name is IconName {
  return name in Ionicons.glyphMap;
}

function toIcon(name: string | null): IconName {
  if (!name) return FALLBACK_ICON;
  const outline = `${name}-outline`;
  if (isIcon(outline)) return outline;
  return isIcon(name) ? name : FALLBACK_ICON;
}

export function toCategory(source: CategoryFromApi): Category {
  const known = DEFAULTS.get(`${source.type}:${source.name}`);
  return {
    id: source.id,
    name: source.name,
     nameBn: known?.nameBn ?? source.name,
    type: source.type,
    icon: known?.icon ?? toIcon(source.icon),
  };
}

export const OTHER_EXPENSE: Category = CATEGORIES.find(
  (category) => category.type === 'expense' && category.name === 'Other',
) as Category;
