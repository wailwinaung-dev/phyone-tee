import { Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';
import { AppText } from './AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { spacing, layout } from '@/theme/spacing';
import type { typography } from '@/theme/typography';
import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';

interface AppButtonProps {
  title: string;
  language?: keyof typeof typography;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  renderIcon?: (props: ButtonIconProps) => ReactNode;
  onPress: () => void;
}

interface ButtonVariantStyle {
  container: ViewStyle;
  title: TextStyle;
}

interface ButtonIconProps {
  color: string;
  size: number;
}

const buttonVariants = {
  primary: {
    container: {
      backgroundColor: colors.buttonPrimary
    },
    title: {
      color: colors.textOnPrimary
    }
  },

  secondary: {
    container: {
      backgroundColor: colors.buttonSecondary
    },
    title: {
      color: colors.textPrimary
    }
  },

  outline: {
    container: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.buttonOutline
    },
    title: {
      color: colors.buttonOutline
    }
  },

  danger: {
    container: {
      backgroundColor: colors.buttonDanger
    },
    title: {
      color: colors.textOnDanger
    }
  }
} as const satisfies Record<ButtonVariant, ButtonVariantStyle>;

export function AppButton({
  title,
  language = 'en',
  variant = 'primary',
  disabled = false,
  loading = false,
  renderIcon,
  onPress
}: AppButtonProps) {
  const variantStyles = buttonVariants[variant];
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessibilityLabel={title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        variantStyles.container,
        pressed && !isDisabled && styles.pressed,
        disabled && !loading && styles.disabled
      ]}
      onPress={onPress}
      disabled={isDisabled}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variantStyles.title.color} />
      ) : (
        <>
          {renderIcon?.({
            color: variantStyles.title.color,
            size: 20
          })}

          <AppText
            variant="bodyMedium"
            language={language}
            style={[styles.title, variantStyles.title]}
          >
            {title}
          </AppText>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    paddingHorizontal: spacing[24],
    paddingVertical: spacing[12],
    borderRadius: componentRadius.button,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: layout.iconGap
  },
  title: {
    textAlign: 'center',
    flexShrink: 1
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }]
  },
  disabled: {
    opacity: 0.5
  }
});
