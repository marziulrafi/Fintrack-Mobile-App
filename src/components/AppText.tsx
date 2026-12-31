import { Text, type TextProps } from 'react-native';
import { theme, type ThemeColor, type TypographyVariant } from '../theme';

interface Props extends TextProps {
  variant?: TypographyVariant;
  color?: ThemeColor;
  align?: 'left' | 'center' | 'right';
}

export function AppText({ variant = 'body', color = 'textPrimary', align, style, ...rest }: Props) {
  return (
    <Text
      style={[theme.typography[variant], { color: theme.colors[color], textAlign: align }, style]}
      {...rest}
    />
  );
}
