import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { theme } from '../theme';
import { AppText } from './AppText';

interface Props extends TextInputProps {
  label?: string;
  error?: string;
  large?: boolean;
}

export function TextField({ label, error, large, multiline, style, onFocus, onBlur, ...rest }: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.wrap}>
      {label && (
        <AppText variant="label" color="textSecondary">
          {label}
        </AppText>
      )}
      <TextInput
        placeholderTextColor={theme.colors.textTertiary}
        selectionColor={theme.colors.accent}
        multiline={multiline}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          styles.input,
          large ? theme.typography.amount : theme.typography.body,
          multiline && styles.multiline,
          focused && styles.focused,
          error ? styles.error : null,
          style,
        ]}
        {...rest}
      />
      {error ? (
        <AppText variant="caption" color="danger">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: theme.spacing.xs },
  input: {
    minHeight: theme.sizes.inputHeight,
    borderRadius: theme.radius.md,
    borderWidth: theme.sizes.hairline,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    color: theme.colors.textPrimary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
  },
  multiline: { minHeight: theme.sizes.multilineInputHeight, textAlignVertical: 'top' },
  focused: { borderColor: theme.colors.accent, borderWidth: theme.sizes.focusBorder },
  error: { borderColor: theme.colors.danger },
});
