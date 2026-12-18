import { StyleSheet, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface AppInputProps extends TextInputProps {
  label?: string;
  language?: keyof typeof typography;
}

export function AppInput({
  label,
  language = 'en',
  style,
  ...props
}: AppInputProps) {
  return (
    <View style={styles.container}>
      {label ? (
        <AppText variant="label" language={language}>
          {label}
        </AppText>
      ) : null}

      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.textSecondary}
        underlineColorAndroid="transparent"
        {...props}
        style={[styles.input, typography[language].input, style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[8],
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: componentRadius.input,
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[12],
    color: colors.textPrimary,
  },
});
