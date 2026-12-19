import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';
import type { Month } from '../mockData';

interface MonthPickerProps {
  visible: boolean;
  months: readonly Month[];
  month: Month;
  onSelect: (month: Month) => void;
  onClose: () => void;
}

export function MonthPicker({
  visible,
  months,
  month,
  onSelect,
  onClose
}: MonthPickerProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.picker}>
        <Pressable
          style={StyleSheet.absoluteFill}
          accessibilityRole="button"
          accessibilityLabel="Close month picker"
          onPress={onClose}
        />
        <SafeAreaView edges={['bottom']} style={styles.pickerSheet}>
          <AppText variant="title">Select month</AppText>
          {months.map((option) => (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: option === month }}
              style={styles.monthOption}
              onPress={() => onSelect(option)}
            >
              <AppText variant="bodyMedium">{option}</AppText>
              {option === month && (
                <Ionicons name="checkmark" color={colors.primary} size={22} />
              )}
            </Pressable>
          ))}
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  picker: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.4)'
  },
  pickerSheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: componentRadius.sheet,
    borderTopRightRadius: componentRadius.sheet,
    padding: layout.screenPadding,
    gap: spacing[8]
  },
  monthOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: spacing[48]
  }
});
