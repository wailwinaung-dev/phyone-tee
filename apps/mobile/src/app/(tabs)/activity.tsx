import { ScrollView } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { TransactionItem } from '@/features/dashboard/components/TransactionItem';
import { sampleData } from '@/features/dashboard/mockData';
import { scopeLabels } from '@/features/wallets/scopeLabels';
import { useWalletStore } from '@/stores/useWalletStore';
import { layout, spacing } from '@/theme/spacing';

export default function ActivityScreen() {
  const scope = useWalletStore((state) => state.scope);
  const hidden = useWalletStore((state) => state.hidden);

  return (
    <ScrollView contentContainerStyle={{ padding: layout.screenPadding, gap: spacing[16] }}>
      <AppText variant="label">{scopeLabels[scope]} · Sample data</AppText>
      {sampleData[scope].activity.map((item) => (
        <TransactionItem key={item.id} item={item} hidden={hidden} />
      ))}
    </ScrollView>
  );
}
