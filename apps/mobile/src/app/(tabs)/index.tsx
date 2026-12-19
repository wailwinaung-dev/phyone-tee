import { useState } from 'react';
import { Button, Modal, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useIsFocused } from 'expo-router';

import { Playground } from '@/dev/Playground';
import { BalanceSection } from '@/features/dashboard/components/BalanceSection';
import { MonthPicker } from '@/features/dashboard/components/MonthPicker';
import { MonthlySummary } from '@/features/dashboard/components/MonthlySummary';
import { RecentActivity } from '@/features/dashboard/components/RecentActivity';
import { months, sampleData, type Month } from '@/features/dashboard/mockData';
import type { Scope } from '@/features/dashboard/types';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';

export default function HomeScreen() {
  const isFocused = useIsFocused();
  const [isPlaygroundOpen, setIsPlaygroundOpen] = useState(false);
  const [isMonthPickerOpen, setIsMonthPickerOpen] = useState(false);
  const [month, setMonth] = useState<Month>(months[0]);
  const [scope, setScope] = useState<Scope>('Family');
  const [hidden, setHidden] = useState(false);
  const data = sampleData[scope];
  const summary = data.monthly[month];

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      {isFocused && !isPlaygroundOpen && <StatusBar style="light" />}
      <ScrollView contentContainerStyle={styles.content}>
        <BalanceSection
          scope={scope}
          onScopeChange={setScope}
          balance={data.balance}
          hidden={hidden}
          onToggleHidden={() => setHidden((value) => !value)}
        />

        <View style={styles.sheet}>
          <MonthlySummary
            month={month}
            summary={summary}
            hidden={hidden}
            onMonthPress={() => setIsMonthPickerOpen(true)}
          />

          <RecentActivity transactions={data.activity} hidden={hidden} />

          {__DEV__ && (
            <Button
              title="Open Playground"
              color={colors.primary}
              onPress={() => setIsPlaygroundOpen(true)}
            />
          )}
        </View>
      </ScrollView>

      <MonthPicker
        visible={isMonthPickerOpen}
        months={months}
        month={month}
        onSelect={(option) => {
          setMonth(option);
          setIsMonthPickerOpen(false);
        }}
        onClose={() => setIsMonthPickerOpen(false)}
      />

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
  sheet: {
    flexGrow: 1,
    marginTop: -componentRadius.sheet,
    borderTopLeftRadius: componentRadius.sheet,
    borderTopRightRadius: componentRadius.sheet,
    backgroundColor: colors.background,
    padding: layout.screenPadding,
    gap: spacing[16]
  },
  modal: { flex: 1, backgroundColor: colors.background }
});
