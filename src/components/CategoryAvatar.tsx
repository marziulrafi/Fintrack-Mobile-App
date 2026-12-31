import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';
import type { Category } from '../types';

interface Props {
  category: Category;
  size?: 'regular' | 'large';
}

export function CategoryAvatar({ category, size = 'regular' }: Props) {
  const dimension = size === 'large' ? theme.sizes.avatarLarge : theme.sizes.avatar;
  const income = category.type === 'income';
  return (
    <View
      style={[
        styles.circle,
        { width: dimension, height: dimension },
        income ? styles.income : styles.expense,
      ]}
    >
      <Ionicons
        name={category.icon}
        size={size === 'large' ? theme.sizes.iconLarge : theme.sizes.icon}
        color={income ? theme.colors.accent : theme.colors.textPrimary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { borderRadius: theme.radius.pill, alignItems: 'center', justifyContent: 'center' },
  expense: { backgroundColor: theme.colors.surfaceMuted },
  income: { backgroundColor: theme.colors.accentSoft },
});
