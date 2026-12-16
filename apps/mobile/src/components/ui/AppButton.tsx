import { Pressable, StyleSheet } from 'react-native';
import type { ViewStyle, TextStyle } from 'react-native';
import { AppText } from './AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import type { typography } from '@/theme/typography';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';

interface AppButtonProps {
  title: string;
  language?: keyof typeof typography;
  variant?: ButtonVariant;
  onPress: () => void;
}

interface ButtonVariantStyle {
  container: ViewStyle;
  title: TextStyle;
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
  onPress
}: AppButtonProps) {
  const variantStyles = buttonVariants[variant];
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        variantStyles.container,
        pressed && styles.pressed
      ]}
      onPress={onPress}
    >
      <AppText
        variant="bodyMedium"
        language={language}
        style={[styles.title, variantStyles.title]}
      >
        {title}
      </AppText>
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
    justifyContent: 'center'
  },
  title: {
    textAlign: 'center'
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }]
  }
});
