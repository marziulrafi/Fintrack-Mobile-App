import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';
import { SkeletonBlock } from './Skeleton';

export function TransactionRowSkeleton() {
  return (
    <View style={styles.row}>
      <SkeletonBlock height={theme.sizes.avatar} round />
      <View style={styles.text}>
        <SkeletonBlock width="60%" />
        <SkeletonBlock width="35%" />
      </View>
      <SkeletonBlock width="18%" />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minHeight: theme.sizes.touchTarget + theme.spacing.md,
  },
  text: { flex: 1, gap: theme.spacing.sm },
});
