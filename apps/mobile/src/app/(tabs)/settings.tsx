import { Switch, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { useWalletStore } from '@/stores/useWalletStore';
import { colors } from '@/theme/colors';
import { layout } from '@/theme/spacing';

export default function SettingsScreen() {
  const hidden = useWalletStore((state) => state.hidden);
  const toggleHidden = useWalletStore((state) => state.toggleHidden);

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: layout.screenPadding }}>
      <AppText style={{ flex: 1 }}>Hide amounts</AppText>
      <Switch
        accessibilityLabel="Hide amounts"
        value={hidden}
        onValueChange={toggleHidden}
        trackColor={{ true: colors.primary }}
      />
    </View>
  );
}
