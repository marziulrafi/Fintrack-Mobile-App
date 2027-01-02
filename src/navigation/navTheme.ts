import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';
import { theme } from '../theme';

const base = theme.name === 'dark' ? DarkTheme : DefaultTheme;

export const navTheme: Theme = {
  ...base,
  colors: {
    ...base.colors,
    primary: theme.colors.accent,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.textPrimary,
    border: theme.colors.border,
    notification: theme.colors.danger,
  },
  fonts: {
    regular: { fontFamily: theme.fontFamily.regular, fontWeight: 'normal' },
    medium: { fontFamily: theme.fontFamily.medium, fontWeight: 'normal' },
    bold: { fontFamily: theme.fontFamily.semibold, fontWeight: 'normal' },
    heavy: { fontFamily: theme.fontFamily.bold, fontWeight: 'normal' },
  },
};
