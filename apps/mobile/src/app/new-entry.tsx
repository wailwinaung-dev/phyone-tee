import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { scopeLabels } from '@/features/wallets/scopeLabels';
import { useWalletStore } from '@/stores/useWalletStore';
import { colors } from '@/theme/colors';
import { layout, spacing } from '@/theme/spacing';

const types = ['Expense', 'Income', 'Transfer'] as const;

export default function NewEntryScreen() {
  const scope = useWalletStore((state) => state.scope);
  const [type, setType] = useState<(typeof types)[number]>('Expense');
  const [amount, setAmount] = useState('');

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.row}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            style={styles.close}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
          >
            <Ionicons name="close" size={24} color={colors.primary} />
          </Pressable>
          <AppText variant="title">New entry</AppText>
          <AppText variant="label">{scopeLabels[scope]}</AppText>
        </View>
        <View style={styles.row}>
          {types.map((name) => (
            <Pressable
              key={name}
              accessibilityRole="tab"
              accessibilityState={{ selected: name === type }}
              style={[styles.type, name === type && styles.selected]}
              onPress={() => setType(name)}
            >
              <AppText variant="bodyMedium">{name}</AppText>
            </Pressable>
          ))}
        </View>
        <AppInput
          label="Amount (Ks)"
          placeholder="0.00"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />
        <AppText variant="label">Preview only. Entries are not saved.</AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: layout.screenPadding, gap: spacing[16] },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  close: { width: spacing[48], height: spacing[48], justifyContent: 'center' },
  type: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: spacing[48] },
  selected: { borderBottomWidth: 2, borderBottomColor: colors.primary }
});
