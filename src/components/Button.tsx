import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { theme, type ThemeColor } from '../theme';
import type { IconName } from '../types';
import { AppText } from './AppText';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
}

const TEXT_COLOR: Record<NonNullable<Props['variant']>, ThemeColor> = {
  primary: 'onAccent',
  secondary: 'textPrimary',
  ghost: 'accent',
};

export function Button({ label, onPress, variant = 'primary', icon, disabled, loading }: Props) {
  const color = TEXT_COLOR[variant];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && variant === 'primary' && styles.primaryPressed,
        pressed && variant !== 'primary' && styles.pressed,
        (disabled || loading) && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors[color]} />
      ) : (
        icon && <Ionicons name={icon} size={theme.sizes.icon} color={theme.colors[color]} />
      )}
      <AppText variant="bodyStrong" color={color}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: theme.sizes.buttonHeight,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
  primary: { backgroundColor: theme.colors.accent },
  primaryPressed: { backgroundColor: theme.colors.accentPressed },
  secondary: {
    backgroundColor: theme.colors.surface,
    borderWidth: theme.sizes.hairline,
    borderColor: theme.colors.border,
  },
  ghost: { backgroundColor: 'transparent' },
  pressed: { opacity: theme.opacity.pressed },
  disabled: { opacity: theme.opacity.disabled },
});
