import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AmountText } from '@/components/ui/AmountText';
import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';
import type { ActivityItem } from '../types';

interface TransactionItemProps {
  item: ActivityItem;
  hidden: boolean;
}

export function TransactionItem({ item, hidden }: TransactionItemProps) {
  return (
    <View style={styles.row}>
      <View style={[styles.category, item.amount > 0 ? styles.mint : styles.peach]}>
        <Ionicons name={item.icon} size={24} color={colors.primary} />
      </View>
      <View style={styles.description}>
        <AppText variant="bodyMedium">{item.title}</AppText>
        <AppText variant="label" style={styles.muted}>
          {item.detail}
        </AppText>
      </View>
      <AmountText amount={item.amount} variant="transaction" hidden={hidden} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.itemGap },
  description: { flex: 1 },
  muted: { color: colors.textSecondary },
  mint: { backgroundColor: colors.incomeBackground },
  peach: { backgroundColor: colors.expenseBackground },
  category: {
    width: spacing[48],
    height: spacing[48],
    borderRadius: componentRadius.category,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
