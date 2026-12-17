import { StyleSheet, View } from 'react-native';
import type { ViewProps } from 'react-native';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { layout } from '@/theme/spacing';

export function AppCard({ children, style, ...props }: ViewProps) {
  return (
    <View {...props} style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: componentRadius.card,
    padding: layout.cardPadding,
    borderWidth: 1,
    borderColor: colors.border
  }
});
