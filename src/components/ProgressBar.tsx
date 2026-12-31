import { StyleSheet, View } from 'react-native';
import { BUDGET_WARNING_RATIO, theme } from '../theme';

interface Props {
  ratio: number; // 0..1, may exceed 1 when over budget
}

export function ProgressBar({ ratio }: Props) {
  const warning = ratio > BUDGET_WARNING_RATIO;
  const width = `${Math.min(Math.max(ratio, 0), 1) * 100}%` as const;
  return (
    <View
      style={styles.track}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(ratio * 100) }}
    >
      <View style={[styles.fill, { width }, warning && styles.warning]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: theme.sizes.progressBar,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceMuted,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: theme.radius.pill, backgroundColor: theme.colors.accent },
  warning: { backgroundColor: theme.colors.danger },
});
