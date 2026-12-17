import { StyleSheet, View, Pressable } from 'react-native';
import type { ViewProps, ViewStyle } from 'react-native';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { layout } from '@/theme/spacing';

type CardVariant = 'default' | 'brand' | 'outlined';

interface AppCardProps extends ViewProps {
  variant?: CardVariant;
  onPress?: () => void;
}

const cardVariants = {
  default: {
    backgroundColor: colors.surface,
    borderColor: colors.border
  },

  brand: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },

  outlined: {
    backgroundColor: 'transparent',
    borderColor: colors.border
  }
} as const satisfies Record<CardVariant, ViewStyle>;

export function AppCard({
  children,
  style,
  variant = 'default',
  onPress,
  ...props
}: AppCardProps) {
  const cardStyle = [styles.card, cardVariants[variant], style];
  if (onPress) {
    return (
      <Pressable
        {...props}
        onPress={onPress}
        style={({ pressed }) => [cardStyle, pressed && styles.pressed]}
        accessibilityRole="button"
      >
        {children}
      </Pressable>
    );
  }
  return (
    <View {...props} style={cardStyle}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: componentRadius.card,
    padding: layout.cardPadding,
    borderWidth: 1
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }, { translateY: 2 }]
  }
});
