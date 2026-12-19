import { StyleSheet, View } from 'react-native';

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
      <AppText variant="title">Recent activity</AppText>
      {transactions.map((item) => (
        <TransactionItem key={item.id} item={item} hidden={hidden} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: spacing[16],
    gap: spacing[16]
  }
});
