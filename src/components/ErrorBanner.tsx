import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';
import { AppText } from './AppText';
import { Button } from './Button';
import { Card } from './Card';

interface Props {
  message: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ErrorBanner({ message, detail, actionLabel, onAction }: Props) {
  return (
    <Card tone="danger" style={styles.card}>
      <View style={styles.row} accessibilityRole="alert">
        <Ionicons name="alert-circle-outline" size={theme.sizes.icon} color={theme.colors.danger} />
        <AppText style={styles.text}>{message}</AppText>
      </View>
      {detail ? (
        <AppText variant="caption" color="textSecondary">
          {detail}
        </AppText>
      ) : null}
      {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} variant="secondary" /> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: theme.spacing.lg, gap: theme.spacing.sm },
  row: { flexDirection: 'row', gap: theme.spacing.sm },
  text: { flex: 1 },
});
