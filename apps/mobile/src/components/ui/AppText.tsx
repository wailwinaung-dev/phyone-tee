import { Text } from 'react-native';
import type { TextProps } from 'react-native';

import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

interface AppTextProps extends TextProps {
  variant?: keyof typeof typography.en;
  language?: keyof typeof typography;
}

export function AppText({
  variant = 'body',
  language = 'en',
  children,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      {...props}
      style={[
        typography[language][variant],
        { color: colors.textPrimary },
        style,
      ]}
    >
      {children}
    </Text>
  );
}