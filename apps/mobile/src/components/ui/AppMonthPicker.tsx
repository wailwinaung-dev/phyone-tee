import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';
import type { YearMonth } from '@/types/date';
import { getCurrentMonth, isSelectableMonth, monthName } from '@/utils/date';

const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

interface AppMonthPickerProps {
  visible: boolean;
  value: YearMonth;
  minYear: number;
  onChange: (value: YearMonth) => void;
  onClose: () => void;
}

export function AppMonthPicker({ visible, ...props }: AppMonthPickerProps) {
  // Unmount on close so browsing a different year never changes the selection.
  return visible ? <MonthSheet {...props} /> : null;
}

function MonthSheet({
  value,
  minYear,
  onChange,
  onClose
}: Omit<AppMonthPickerProps, 'visible'>) {
  const current = getCurrentMonth();
  const [year, setYear] = useState(value.year);
  const atStart = year <= minYear;
  const atEnd = year >= current.year;

  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          accessibilityRole="button"
          accessibilityLabel="Close month picker"
          onPress={onClose}
        />
        <SafeAreaView edges={['bottom']} style={styles.sheet}>
          <View style={styles.row}>
            <AppText variant="title">Select month</AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close"
              onPress={onClose}
              style={styles.button}
            >
              <Ionicons name="close" color={colors.primary} size={24} />
            </Pressable>
          </View>
          <View style={styles.row}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Previous year"
              accessibilityState={{ disabled: atStart }}
              disabled={atStart}
              onPress={() => setYear(year - 1)}
              style={[styles.button, atStart && styles.disabled]}
            >
              <Ionicons name="chevron-back" color={colors.primary} size={22} />
            </Pressable>
            <AppText variant="subtitle" accessibilityLiveRegion="polite">
              {year}
            </AppText>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Next year"
              accessibilityState={{ disabled: atEnd }}
              disabled={atEnd}
              onPress={() => setYear(year + 1)}
              style={[styles.button, atEnd && styles.disabled]}
            >
              <Ionicons name="chevron-forward" color={colors.primary} size={22} />
            </Pressable>
          </View>
          <ScrollView
            key={year}
            style={styles.list}
            contentContainerStyle={styles.grid}
          >
            {months.map((month) => {
              const selected = value.year === year && value.month === month;
              const disabled = !isSelectableMonth({ year, month }, minYear, current);
              return (
                <Pressable
                  key={month}
                  accessibilityRole="button"
                  accessibilityLabel={`${monthName(month)} ${year}`}
                  accessibilityState={{ selected, disabled }}
                  disabled={disabled}
                  onPress={() => {
                    onChange({ year, month });
                    onClose();
                  }}
                  style={({ pressed }) => [
                    styles.option,
                    pressed && styles.pressed,
                    selected && styles.selected,
                    disabled && styles.disabled
                  ]}
                >
                  <AppText variant="bodyMedium">{monthName(month, 'short')}</AppText>
                </Pressable>
              );
            })}
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.4)'
  },
  sheet: {
    maxHeight: '85%',
    backgroundColor: colors.background,
    borderTopLeftRadius: componentRadius.sheet,
    borderTopRightRadius: componentRadius.sheet,
    padding: layout.screenPadding,
    gap: spacing[8]
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: spacing[48]
  },
  button: {
    width: spacing[48],
    height: spacing[48],
    alignItems: 'center',
    justifyContent: 'center'
  },
  list: { flexGrow: 0, flexShrink: 1 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing[4]
  },
  option: {
    width: '33.33%',
    minHeight: spacing[48],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: componentRadius.button
  },
  pressed: { backgroundColor: colors.selectedBackground },
  selected: { backgroundColor: colors.accent },
  disabled: { opacity: 0.4 }
});
