import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { AppText } from '@/components/ui/AppText';
import { useWalletStore } from '@/stores/useWalletStore';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { sampleData } from '../mockData';
import { TransactionItem } from './TransactionItem';

export function RecentActivity() {
  const scope = useWalletStore((state) => state.scope);
  const hidden = useWalletStore((state) => state.hidden);
  const transactions = sampleData[scope].activity;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <AppText variant="title" style={styles.title}>Recent activity</AppText>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="See all activity"
          hitSlop={spacing[8]}
          onPress={() => router.navigate('/activity')}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <AppText variant="bodyMedium" style={styles.link}>See all</AppText>
        </Pressable>
      </View>
      {transactions.map((item) => (
        <TransactionItem key={item.id} item={item} hidden={hidden} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing[8] },
  title: { flex: 1 },
  link: { color: colors.primary, paddingVertical: spacing[4] },
  pressed: { opacity: 0.6 },
  section: {
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: spacing[16],
    gap: spacing[16]
  }
});
