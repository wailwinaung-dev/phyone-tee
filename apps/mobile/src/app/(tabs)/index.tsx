import { useState } from 'react';
import {
  Button,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useIsFocused } from 'expo-router';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AmountText } from '@/components/ui/AmountText';
import { AppText } from '@/components/ui/AppText';
import { Playground } from '@/dev/Playground';
import { colors } from '@/theme/colors';
import { componentRadius, radius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';

const months = ['December 2026', 'November 2026', 'October 2026'] as const;

const sampleData = {
  Family: {
    balance: 1250000,
    monthly: {
      'December 2026': { income: 1800000, expenses: 550000 },
      'November 2026': { income: 1650000, expenses: 820000 },
      'October 2026': { income: 1500000, expenses: 710000 }
    },
    activity: [
      {
        title: 'Groceries',
        detail: 'May · Cash',
        icon: 'basket-outline',
        amount: -32000
      },
      {
        title: 'Taxi',
        detail: 'Wai · KBZPay',
        icon: 'car-outline',
        amount: -6000
      }
    ]
  },
  Personal: {
    balance: 420000,
    monthly: {
      'December 2026': { income: 600000, expenses: 180000 },
      'November 2026': { income: 550000, expenses: 220000 },
      'October 2026': { income: 520000, expenses: 165000 }
    },
    activity: [
      {
        title: 'Lunch',
        detail: 'Cash',
        icon: 'restaurant-outline',
        amount: -4500
      },
      {
        title: 'Salary',
        detail: 'KBZPay',
        icon: 'briefcase-outline',
        amount: 600000
      }
    ]
  }
} as const;

export default function HomeScreen() {
  const isFocused = useIsFocused();
  const [isPlaygroundOpen, setIsPlaygroundOpen] = useState(false);
  const [isMonthPickerOpen, setIsMonthPickerOpen] = useState(false);
  const [month, setMonth] = useState<(typeof months)[number]>(months[0]);
  const [scope, setScope] = useState<keyof typeof sampleData>('Family');
  const [hidden, setHidden] = useState(false);
  const data = sampleData[scope];
  const summary = data.monthly[month];

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      {isFocused && !isPlaygroundOpen && <StatusBar style="light" />}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.row}>
            <AppText variant="heading" style={styles.lime}>
              P
            </AppText>
            <AppText variant="heading" style={[styles.white, styles.grow]}>
              PhyoneTee
            </AppText>
            <View style={styles.avatar}>
              <Ionicons name="person" size={22} color={colors.primary} />
            </View>
          </View>

          <View style={[styles.row, styles.scopeRow]}>
            {(['Personal', 'Family'] as const).map((name) => {
              const selected = scope === name;
              return (
                <Pressable
                  key={name}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  hitSlop={{ top: spacing[4], bottom: spacing[4] }}
                  onPress={() => setScope(name)}
                  style={[styles.pill, selected && styles.selected]}
                >
                  <Ionicons
                    name={name === 'Family' ? 'people' : 'lock-closed-outline'}
                    color={selected ? colors.primary : colors.textOnPrimary}
                    size={16}
                  />
                  <AppText
                    variant="label"
                    style={!selected && styles.white}
                  >
                    {name}
                  </AppText>
                </Pressable>
              );
            })}
          </View>

          <View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={hidden ? 'Show amounts' : 'Hide amounts'}
              onPress={() => setHidden((value) => !value)}
              style={styles.visibility}
            >
              <AppText style={styles.white}>{scope} balance</AppText>
              <Ionicons
                name={hidden ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={colors.textOnPrimary}
              />
            </Pressable>
            <AmountText amount={data.balance} variant="balance" hidden={hidden} />
            <AppText variant="label" style={styles.lime}>
              Sample data
            </AppText>
          </View>
        </View>
        <View style={styles.waveFrame}>
          <Image
            accessible={false}
            source={require('../../../assets/dashboard-waves.png')}
            style={styles.waves}
          />
        </View>

        <View style={styles.sheet}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Select summary month, ${month}`}
            onPress={() => setIsMonthPickerOpen(true)}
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

          <View style={styles.section}>
            <AppText variant="title">Recent activity</AppText>
          </View>
          {data.activity.map((item) => (
            <View key={item.title} style={styles.row}>
              <View
                style={[
                  styles.category,
                  item.amount > 0 ? styles.mint : styles.peach
                ]}
              >
                <Ionicons name={item.icon} size={24} color={colors.primary} />
              </View>
              <View style={styles.grow}>
                <AppText variant="bodyMedium">{item.title}</AppText>
                <AppText variant="label" style={styles.muted}>
                  {item.detail}
                </AppText>
              </View>
              <AmountText amount={item.amount} variant="transaction" hidden={hidden} />
            </View>
          ))}

          {__DEV__ && (
            <Button
              title="Open Playground"
              color={colors.primary}
              onPress={() => setIsPlaygroundOpen(true)}
            />
          )}
        </View>
      </ScrollView>

      <Modal
        visible={isMonthPickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsMonthPickerOpen(false)}
      >
        <View style={styles.picker}>
          <Pressable
            style={StyleSheet.absoluteFill}
            accessibilityRole="button"
            accessibilityLabel="Close month picker"
            onPress={() => setIsMonthPickerOpen(false)}
          />
          <SafeAreaView edges={['bottom']} style={styles.pickerSheet}>
            <AppText variant="title">Select month</AppText>
            {months.map((option) => (
              <Pressable
                key={option}
                accessibilityRole="button"
                accessibilityState={{ selected: option === month }}
                style={styles.monthOption}
                onPress={() => {
                  setMonth(option);
                  setIsMonthPickerOpen(false);
                }}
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

      {__DEV__ && (
        <Modal
          visible={isPlaygroundOpen}
          animationType="slide"
          onRequestClose={() => setIsPlaygroundOpen(false)}
        >
          <SafeAreaView style={styles.modal}>
            <Button title="Close" onPress={() => setIsPlaygroundOpen(false)} />
            <Playground />
          </SafeAreaView>
        </Modal>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  content: { flexGrow: 1 },
  hero: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[12],
    gap: spacing[12]
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.itemGap },
  grow: { flex: 1 },
  white: { color: colors.textOnPrimary },
  lime: { color: colors.accent },
  muted: { color: colors.textSecondary },
  avatar: {
    width: spacing[48],
    height: spacing[48],
    borderRadius: componentRadius.avatar,
    backgroundColor: colors.selectedBackground,
    justifyContent: 'center',
    alignItems: 'center'
  },
  scopeRow: { minHeight: spacing[48] },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[12],
    minHeight: spacing[40],
    gap: layout.iconGap,
    borderRadius: componentRadius.button,
    flexShrink: 1
  },
  selected: { backgroundColor: colors.accent },
  monthTrigger: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: layout.iconGap,
    minHeight: spacing[48]
  },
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
  },
  visibility: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: spacing[48],
    gap: layout.iconGap
  },
  waveFrame: { width: '100%', aspectRatio: 4 },
  waves: { width: '100%', height: '100%', resizeMode: 'stretch' },
  sheet: {
    flexGrow: 1,
    marginTop: -componentRadius.sheet,
    borderTopLeftRadius: componentRadius.sheet,
    borderTopRightRadius: componentRadius.sheet,
    backgroundColor: colors.background,
    padding: layout.screenPadding,
    gap: spacing[16]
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
  arrow: { transform: [{ rotate: '45deg' }] },
  section: {
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: spacing[16]
  },
  category: {
    width: spacing[48],
    height: spacing[48],
    borderRadius: componentRadius.category,
    justifyContent: 'center',
    alignItems: 'center'
  },
  modal: { flex: 1, backgroundColor: colors.background }
});
