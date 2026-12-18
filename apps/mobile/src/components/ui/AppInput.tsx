import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  disabled?: boolean;
  language?: keyof typeof typography;
}

export function AppInput({
  label,
  error,
  disabled = false,
  language = 'en',
  onFocus,
  onBlur,
  style,
  ...props
}: AppInputProps) {
  const [isFocused, setIsFocused] = useState(false);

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
        readOnly={disabled ? true : props.readOnly}
        aria-disabled={disabled ? true : props['aria-disabled']}
        onFocus={(event) => {
          setIsFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          onBlur?.(event);
        }}
        style={[
          styles.input,
          typography[language].input,
          isFocused && !disabled && styles.focused,
          error ? styles.invalid : null,
          disabled && styles.disabled,
          style,
        ]}
      />

      {error ? (
        <AppText
          variant="caption"
          language={language}
          style={styles.errorMessage}
          accessibilityLiveRegion="polite"
        >
          {error}
        </AppText>
      ) : null}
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
    paddingVertical: spacing[8],
    minHeight: 56,
    color: colors.textPrimary,
  },
  focused: {
    borderColor: colors.primary,
  },
  disabled: {
    backgroundColor: colors.inputDisabledBackground,
    color: colors.textSecondary,
  },
  invalid: {
    borderColor: colors.error,
  },
  errorMessage: {
    color: colors.error,
  },
});
