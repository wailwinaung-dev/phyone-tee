import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AmountText } from '@/components/ui/AmountText';
import { AppMonthPicker } from '@/components/ui/AppMonthPicker';
import { AppText } from '@/components/ui/AppText';
import { useWalletStore } from '@/stores/useWalletStore';
import { colors } from '@/theme/colors';
import { radius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';
import { getCurrentMonth, monthKey, monthName } from '@/utils/date';
import { sampleData } from '../mockData';

export function MonthlySummary() {
  const scope = useWalletStore((state) => state.scope);
  const hidden = useWalletStore((state) => state.hidden);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth);
  const [isMonthPickerOpen, setIsMonthPickerOpen] = useState(false);
  const { month, year } = selectedMonth;
  const summary = sampleData[scope].monthly[monthKey(selectedMonth)];

  return (
    <>
      <View style={[styles.row, styles.header]}>
        <AppText variant="title">Monthly Summary</AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Select summary month, ${monthName(month)} ${year}`}
          hitSlop={{ top: spacing[8], bottom: spacing[8] }}
          onPress={() => setIsMonthPickerOpen(true)}
          style={({ pressed }) => [styles.monthTrigger, pressed && styles.pressed]}
        >
          <AppText variant="label" style={styles.monthLabel}>
            {monthName(month, 'short')} {year}
          </AppText>
          <Ionicons name="chevron-down" size={16} color={colors.primary} />
        </Pressable>
      </View>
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
                {summary ? (
                  <AmountText amount={summary[key]} variant="summary" hidden={hidden} />
                ) : (
                  <AppText variant="subtitle">—</AppText>
                )}
              </View>
            </View>
          );
        })}
      </View>
      {!summary && (
        <AppText variant="label" style={styles.muted}>
          No sample data for this month.
        </AppText>
      )}

      <AppMonthPicker
        visible={isMonthPickerOpen}
        value={selectedMonth}
        minYear={2025}
        onChange={setSelectedMonth}
        onClose={() => setIsMonthPickerOpen(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.itemGap },
  grow: { flex: 1 },
  muted: { color: colors.textSecondary },
  header: { justifyContent: 'space-between', flexWrap: 'wrap', minHeight: spacing[48] },
  monthTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: layout.iconGap,
    minHeight: spacing[32],
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.full
  },
  monthLabel: { color: colors.primary },
  pressed: { backgroundColor: colors.selectedBackground },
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
