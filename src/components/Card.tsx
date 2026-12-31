import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { theme } from '../theme';

interface Props {
  children: ReactNode;
  tone?: 'default' | 'accent' | 'danger';
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, tone = 'default', style }: Props) {
  return <View style={[styles.card, styles[tone], style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radius.xl,
    padding: theme.spacing.xl,
    borderWidth: theme.sizes.hairline,
    gap: theme.spacing.md,
  },
  default: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
  accent: { backgroundColor: theme.colors.accentSoft, borderColor: theme.colors.accentSoft },
  danger: { backgroundColor: theme.colors.dangerSoft, borderColor: theme.colors.dangerSoft },
});
