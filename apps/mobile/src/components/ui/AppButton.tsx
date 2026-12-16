import { Pressable, StyleSheet } from 'react-native';

import { AppText } from './AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';
import type { typography } from '@/theme/typography';

interface AppButtonProps {
  title: string;
  language?: keyof typeof typography;
  onPress: () => void;
}

export function AppButton({ title, language = 'en', onPress }: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      onPress={onPress}
    >
      <AppText variant="bodyMedium" language={language} style={styles.title}>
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
    backgroundColor: colors.buttonPrimary,
    borderRadius: componentRadius.button,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    color: colors.textOnPrimary,
    textAlign: 'center'
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }]
  }
});
