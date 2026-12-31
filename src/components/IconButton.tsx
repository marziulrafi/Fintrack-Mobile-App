import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';
import { theme, type ThemeColor } from '../theme';
import type { IconName } from '../types';

interface Props {
  icon: IconName;
  onPress: () => void;
  label: string;
  color?: ThemeColor;
  bordered?: boolean;
}

// Square 44px tap area even when the icon itself is small.
export function IconButton({ icon, onPress, label, color = 'textPrimary', bordered }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={theme.spacing.xs}
      style={({ pressed }) => [styles.base, bordered && styles.bordered, pressed && styles.pressed]}
    >
      <Ionicons name={icon} size={theme.sizes.icon} color={theme.colors[color]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: theme.sizes.touchTarget,
    height: theme.sizes.touchTarget,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bordered: {
    backgroundColor: theme.colors.surface,
    borderWidth: theme.sizes.hairline,
    borderColor: theme.colors.border,
  },
  pressed: { opacity: theme.opacity.pressed },
});
