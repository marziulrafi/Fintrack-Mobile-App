// Every visual value lives here. Screens and components read from `theme`, never hardcode.

export type ThemeName = 'light' | 'dark';

// Change to 'dark' (then reload the app) to compare the two designs.
export const ACTIVE_THEME = 'light' as ThemeName;

interface Palette {
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  accent: string;
  accentPressed: string;
  accentSoft: string;
  onAccent: string;
  income: string;
  expense: string;
  danger: string;
  dangerSoft: string;
  // Shades of the accent, strongest first: used for the category breakdown.
  chart: readonly string[];
  statusBar: 'dark' | 'light';
}

// "Quiet ledger": warm paper, ink text, one emerald accent.
const light: Palette = {
  background: '#F5F3EE',
  surface: '#FFFFFF',
  surfaceMuted: '#EEEBE4',
  border: '#E3DFD6',
  textPrimary: '#17191C',
  textSecondary: '#5D6168',
  textTertiary: '#8C9096',
  accent: '#0B7A5E',
  accentPressed: '#08604A',
  accentSoft: '#E0EFE9',
  onAccent: '#FFFFFF',
  income: '#0B7A5E',
  expense: '#17191C',
  danger: '#C33F2A',
  dangerSoft: '#F8E4DF',
  chart: ['#0B7A5E', '#3F9C82', '#74B9A5', '#A6D3C5', '#D2E8E0'],
  statusBar: 'dark',
};

// "Private banking": graphite surfaces, one champagne-gold accent.
const dark: Palette = {
  background: '#0C0D0F',
  surface: '#16181B',
  surfaceMuted: '#1F2125',
  border: '#2A2D32',
  textPrimary: '#F2EFE8',
  textSecondary: '#A6A8AD',
  textTertiary: '#73767C',
  accent: '#D8B26A',
  accentPressed: '#BF9A55',
  accentSoft: '#29231A',
  onAccent: '#15120C',
  income: '#D8B26A',
  expense: '#F2EFE8',
  danger: '#E5705B',
  dangerSoft: '#311C17',
  chart: ['#D8B26A', '#B49359', '#8F7648', '#6B5939', '#4A3F2C'],
  statusBar: 'light',
};

const palettes: Record<ThemeName, Palette> = { light, dark };

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

// Hind Siliguri covers both Bangla and Latin, so one family keeps both languages consistent.
export const fontFamily = {
  regular: 'HindSiliguri_400Regular',
  medium: 'HindSiliguri_500Medium',
  semibold: 'HindSiliguri_600SemiBold',
  bold: 'HindSiliguri_700Bold',
} as const;

// Bangla glyphs need taller lines than Latin, so line heights are generous.
export const typography = {
  caption: { fontSize: 12, lineHeight: 18, fontFamily: fontFamily.medium },
  label: { fontSize: 13, lineHeight: 20, fontFamily: fontFamily.semibold },
  body: { fontSize: 15, lineHeight: 23, fontFamily: fontFamily.regular },
  bodyStrong: { fontSize: 15, lineHeight: 23, fontFamily: fontFamily.semibold },
  bodyLarge: { fontSize: 17, lineHeight: 26, fontFamily: fontFamily.medium },
  title: { fontSize: 20, lineHeight: 30, fontFamily: fontFamily.semibold },
  heading: { fontSize: 26, lineHeight: 38, fontFamily: fontFamily.bold },
  amount: { fontSize: 22, lineHeight: 32, fontFamily: fontFamily.bold },
  display: { fontSize: 40, lineHeight: 54, fontFamily: fontFamily.bold },
} as const;

export type TypographyVariant = keyof typeof typography;

export const sizes = {
  touchTarget: 44,
  buttonHeight: 52,
  inputHeight: 52,
  iconSmall: 16,
  icon: 20,
  iconLarge: 24,
  avatar: 40,
  avatarLarge: 56,
  progressBar: 8,
  breakdownBar: 14,
  segmentGap: 2,
  swatch: 10,
  brandMark: 64,
  tabBarHeight: 64,
  hairline: 1,
  focusBorder: 1.5,
  multilineInputHeight: 96,
  // Placeholder bars shown while data loads.
  skeletonText: 12,
  skeletonTitle: 20,
  skeletonDisplay: 40,
  skeletonBar: 14,
  // Keeps the browser preview phone-shaped on a wide screen.
  maxContentWidth: 480,
} as const;

export const opacity = {
  pressed: 0.7,
  disabled: 0.45,
  skeletonLow: 0.4,
} as const;

export const motion = {
  skeletonPulseMs: 700,
} as const;

// Budgets turn red once this share of the limit is spent.
export const BUDGET_WARNING_RATIO = 0.8;

export const theme = {
  name: ACTIVE_THEME,
  colors: palettes[ACTIVE_THEME],
  spacing,
  radius,
  fontFamily,
  typography,
  sizes,
  opacity,
  motion,
} as const;

export type ThemeColor = keyof Omit<Palette, 'chart' | 'statusBar'>;
