import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';

interface Props {
  values: readonly number[];
}

export function BreakdownBar({ values }: Props) {
  const { chart } = theme.colors;
  return (
    <View style={styles.bar}>
      {values.map((value, index) => (
        <View
          key={index}
          style={{ flex: value, backgroundColor: chart[Math.min(index, chart.length - 1)] }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    height: theme.sizes.breakdownBar,
    borderRadius: theme.radius.pill,
    overflow: 'hidden',
    gap: theme.sizes.segmentGap,
    backgroundColor: theme.colors.surfaceMuted,
  },
});
