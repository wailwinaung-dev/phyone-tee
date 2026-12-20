import { Text } from 'react-native';
import type { TextProps } from 'react-native';

import { useAppLanguage } from '@/i18n/useAppLanguage';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

interface AppTextProps extends TextProps {
  variant?: keyof typeof typography.en;
  language?: keyof typeof typography;
}

export function AppText({
  variant = 'body',
  language,
  children,
  style,
  ...props
}: AppTextProps) {
  const appLanguage = useAppLanguage();
  const fontLanguage = language ?? appLanguage;

  return (
    <Text
      {...props}
      style={[
        typography[fontLanguage][variant],
        { color: colors.textPrimary },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
