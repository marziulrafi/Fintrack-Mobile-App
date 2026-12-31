import { StyleSheet, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { theme } from '../theme';
import { currentMonth, shiftMonth } from '../utils/dates';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

interface Props {
  month: string;
  onChange: (month: string) => void;
}

export function MonthSwitcher({ month, onChange }: Props) {
  const { monthLabel, t } = useLanguage();
  const isCurrent = month >= currentMonth();
  return (
    <View style={styles.row}>
      <IconButton icon="chevron-back" label={t('previousMonth')} onPress={() => onChange(shiftMonth(month, -1))} bordered />
      <AppText variant="bodyLarge" align="center" style={styles.label}>
        {monthLabel(month)}
      </AppText>
      {isCurrent ? (
        <View style={styles.placeholder} />
      ) : (
        <IconButton icon="chevron-forward" label={t('nextMonth')} onPress={() => onChange(shiftMonth(month, 1))} bordered />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  label: { flex: 1 },
  placeholder: { width: theme.sizes.touchTarget },
});
