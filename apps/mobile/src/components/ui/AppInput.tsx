import { useState } from 'react';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useAppLanguage } from '@/i18n/useAppLanguage';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

type RenderIcon = (props: { color: string; size: number }) => ReactNode;

interface AppInputProps extends TextInputProps {
  renderLeftIcon?: RenderIcon;
  rightAction?: {
    renderIcon: RenderIcon;
    accessibilityLabel: string;
    onPress: () => void;
  };
  label?: string;
  error?: string;
  disabled?: boolean;
  language?: keyof typeof typography;
}

export function AppInput({
  renderLeftIcon,
  rightAction,
  label,
  error,
  disabled = false,
  language,
  onFocus,
  onBlur,
  style,
  ...props
}: AppInputProps) {
  const appLanguage = useAppLanguage();
  const fontLanguage = language ?? appLanguage;

  const [isFocused, setIsFocused] = useState(false);
  const iconProps = { color: colors.textSecondary, size: 20 };

  return (
    <View style={styles.container}>
      {label ? (
        <AppText variant="label" language={fontLanguage}>
          {label}
        </AppText>
      ) : null}

      <View
        style={[
          styles.field,
          isFocused && !disabled && styles.focused,
          error ? styles.invalid : null,
          disabled && styles.disabled,
        ]}
      >
        {renderLeftIcon && <View aria-hidden>{renderLeftIcon(iconProps)}</View>}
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
            typography[fontLanguage].input,
            disabled && styles.disabledText,
            style,
          ]}
        />
        {rightAction && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightAction.accessibilityLabel}
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={rightAction.onPress}
            style={({ pressed }) => [
              styles.rightAction,
              (pressed || disabled) && styles.dimmed,
            ]}
          >
            {rightAction.renderIcon(iconProps)}
          </Pressable>
        )}
      </View>

      {error ? (
        <AppText
          variant="caption"
          language={fontLanguage}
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
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    paddingHorizontal: spacing[16],
    minHeight: 56,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: componentRadius.input,
  },
  input: {
    flex: 1,
    alignSelf: 'stretch',
    paddingHorizontal: 0,
    paddingVertical: spacing[8],
    color: colors.textPrimary,
  },
  rightAction: {
    // Let the touch target extend into the field padding and gap.
    marginHorizontal: -spacing[12],
    width: spacing[48],
    height: spacing[48],
    alignItems: 'center',
    justifyContent: 'center',
  },
  dimmed: {
    opacity: 0.5,
  },
  focused: {
    borderColor: colors.primary,
  },
  disabled: {
    backgroundColor: colors.inputDisabledBackground,
  },
  disabledText: {
    color: colors.textSecondary,
  },
  invalid: {
    borderColor: colors.error,
  },
  errorMessage: {
    color: colors.error,
  },
});
