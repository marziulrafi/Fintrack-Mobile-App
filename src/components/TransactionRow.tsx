import { Pressable, StyleSheet, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { theme } from '../theme';
import type { TransactionItem } from '../types';
import { AppText } from './AppText';
import { CategoryAvatar } from './CategoryAvatar';

interface Props {
  transaction: TransactionItem;
  showDate?: boolean;
  onLongPress?: (transaction: TransactionItem) => void;
}

export function TransactionRow({ transaction, showDate, onLongPress }: Props) {
  const { categoryName, money, dayLabel, t } = useLanguage();
  const { category } = transaction;
  const income = transaction.type === 'income';
  const details = [
    categoryName(category),
    showDate ? dayLabel(transaction.date) : null,
    transaction.source === 'ai' ? t('aiEntry') : null,
  ].filter(Boolean);

  return (
    <Pressable
      disabled={!onLongPress}
      onLongPress={() => onLongPress?.(transaction)}
      accessibilityHint={onLongPress ? t('deleteHint') : undefined}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <CategoryAvatar category={category} />
      <View style={styles.text}>
        <AppText variant="bodyStrong" numberOfLines={1}>
          {transaction.note || categoryName(category)}
        </AppText>
        <AppText variant="caption" color="textTertiary" numberOfLines={1}>
          {details.join('  ·  ')}
        </AppText>
      </View>
      <AppText variant="bodyStrong" color={income ? 'income' : 'expense'}>
        {money(income ? transaction.amount : -transaction.amount, income)}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minHeight: theme.sizes.touchTarget + theme.spacing.md,
  },
  pressed: { opacity: theme.opacity.pressed },
  text: { flex: 1, gap: theme.spacing.xxs },
});
