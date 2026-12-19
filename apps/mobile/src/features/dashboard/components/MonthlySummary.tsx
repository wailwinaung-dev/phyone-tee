import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AmountText } from '@/components/ui/AmountText';
import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';
import type { MonthlySummary as SummaryData } from '../types';

interface MonthlySummaryProps {
  month: string;
  summary: SummaryData;
  hidden: boolean;
  onMonthPress: () => void;
}

export function MonthlySummary({
  month,
  summary,
  hidden,
  onMonthPress
}: MonthlySummaryProps) {
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Select summary month, ${month}`}
        onPress={onMonthPress}
        style={styles.monthTrigger}
      >
        <AppText variant="heading">{month}</AppText>
        <Ionicons name="chevron-down" size={20} color={colors.primary} />
      </Pressable>
      <View style={styles.row}>
        {(['income', 'expenses'] as const).map((key) => {
          const income = key === 'income';
          return (
            <View
              key={key}
              style={[styles.total, !income && styles.divider]}
            >
              <View
                style={[styles.badge, income ? styles.mint : styles.peach]}
              >
                <Ionicons
                  name={income ? 'arrow-up-outline' : 'arrow-down-outline'}
                  size={18}
                  color={income ? colors.income : colors.expense}
                  style={styles.arrow}
                />
              </View>
              <View style={styles.grow}>
                <AppText variant="label" style={styles.muted}>
                  {income ? 'Income' : 'Expenses'}
                </AppText>
                <AmountText amount={summary[key]} variant="summary" hidden={hidden} />
              </View>
            </View>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.itemGap },
  grow: { flex: 1 },
  muted: { color: colors.textSecondary },
  monthTrigger: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: layout.iconGap,
    minHeight: spacing[48]
  },
  total: { flex: 1, flexDirection: 'row', gap: layout.iconGap },
  divider: {
    borderLeftWidth: 1,
    borderColor: colors.border,
    paddingLeft: spacing[12]
  },
  badge: {
    width: spacing[24],
    height: spacing[24],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full
  },
  mint: { backgroundColor: colors.incomeBackground },
  peach: { backgroundColor: colors.expenseBackground },
  arrow: { transform: [{ rotate: '45deg' }] }
});
