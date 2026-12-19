import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import type { ActivityItem } from '../types';
import { TransactionItem } from './TransactionItem';

interface RecentActivityProps {
  transactions: readonly ActivityItem[];
  hidden: boolean;
}

export function RecentActivity({ transactions, hidden }: RecentActivityProps) {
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
