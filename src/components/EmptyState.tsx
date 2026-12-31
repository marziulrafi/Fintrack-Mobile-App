import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';
import type { IconName } from '../types';
import { AppText } from './AppText';

export function EmptyState({ icon, message }: { icon: IconName; message: string }) {
  return (
    <View style={styles.wrap}>
      <Ionicons name={icon} size={theme.sizes.iconLarge} color={theme.colors.textTertiary} />
      <AppText color="textSecondary" align="center">
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: theme.spacing.sm, paddingVertical: theme.spacing.huge },
});
