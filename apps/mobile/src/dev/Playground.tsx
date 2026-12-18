import { ScrollView, StyleSheet, View, Alert, Switch } from 'react-native';
import { AppButton } from '@/components/ui/AppButton';
import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { spacing, layout } from '@/theme/spacing';
import { useState } from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { AppCard } from '@/components/ui/AppCard';
import { AppInput } from '@/components/ui/AppInput';

export function Playground() {
  const [isDisabled, setIsDisabled] = useState(false);
  const [inputsDisabled, setInputsDisabled] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [walletName, setWalletName] = useState('');
  const [walletNameTouched, setWalletNameTouched] = useState(false);
  const [description, setDescription] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const walletNameError =
    walletNameTouched && walletName.trim() === ''
      ? 'Enter a wallet name.'
      : undefined;

  async function handleSave() {
    try {
      setIsSaving(true);

      await new Promise((resolve) => {
        setTimeout(resolve, 3000);
      });

      Alert.alert('Success', 'Expense saved successfully');
    } catch {
      Alert.alert('Error', 'Failed to save expense');
    } finally {
      setIsSaving(false);
    }
  }
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.group}>
        <AppText variant="title">Input Preview</AppText>

        <View style={styles.switchRow}>
          <AppText variant="bodyMedium">Disable Inputs</AppText>
          <Switch
            accessibilityLabel="Disable Inputs"
            value={inputsDisabled}
            onValueChange={setInputsDisabled}
          />
        </View>

        <AppInput
          label="Wallet Name"
          disabled={inputsDisabled}
          placeholder="Enter wallet name"
          value={walletName}
          onChangeText={setWalletName}
          onBlur={() => setWalletNameTouched(true)}
          error={walletNameError}
          renderLeftIcon={(props) => <Ionicons name="wallet-outline" {...props} />}
          rightAction={
            walletName.length > 0
              ? {
                  accessibilityLabel: 'Clear wallet name',
                  renderIcon: (props) => <Ionicons name="close-circle" {...props} />,
                  onPress: () => setWalletName(''),
                }
              : undefined
          }
        />

        <AppInput
          label="မှတ်ချက်"
          disabled={inputsDisabled}
          language="my"
          placeholder="မှတ်ချက် ရေးပါ"
          value={description}
          onChangeText={setDescription}
        />

        <AppInput
          label="Password preview"
          placeholder="Enter sample text"
          disabled={inputsDisabled}
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry={!showPassword}
          rightAction={{
            accessibilityLabel: showPassword ? 'Hide password' : 'Show password',
            renderIcon: (props) => (
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} {...props} />
            ),
            onPress: () => setShowPassword((visible) => !visible),
          }}
        />
      </View>

      <View style={styles.group}>
        <AppText variant="title">Card Preview</AppText>

        <AppCard
          style={styles.walletCard}
          onPress={() => Alert.alert('Family Wallet Detail')}
        >
          <AppText variant="bodyMedium">Family Wallet</AppText>

          <AppText variant="heading">1,250,000 Ks</AppText>

          <AppText variant="caption" style={styles.secondaryText}>
            Last updated just now
          </AppText>
        </AppCard>

        <AppCard variant="brand" style={styles.brandCard}>
          <AppText variant="bodyMedium" language="my" style={styles.whiteText}>
            မိသားစု လက်ကျန်ငွေ
          </AppText>

          <AppText variant="heading" style={styles.whiteText}>
            1,250,000 Ks
          </AppText>

          <AppButton
            title="Add Expense"
            variant="secondary"
            onPress={() => Alert.alert('Add Expense')}
          />
        </AppCard>
        <AppCard
          variant="outlined"
          style={styles.walletCard}
          onPress={() => Alert.alert('Personal Wallet Detail')}
        >
          <AppText variant="bodyMedium">Personal Wallet</AppText>

          <AppText variant="heading">850,000 Ks</AppText>

          <AppText variant="caption" style={styles.secondaryText}>
            Only visible to you
          </AppText>
        </AppCard>
      </View>

      <View style={styles.switchRow}>
        <AppText variant="bodyMedium">Disable Buttons</AppText>

        <Switch value={isDisabled} onValueChange={setIsDisabled} />
      </View>
      <View style={styles.group}>
        <AppText variant="title">Button Variants</AppText>

        <AppButton
          title="Save Expense"
          disabled={isDisabled}
          loading={isSaving}
          onPress={handleSave}
          renderIcon={({ color, size }) => (
            <Ionicons name="checkmark" color={color} size={size} />
          )}
        />

        <AppButton
          title="Add Wallet"
          variant="secondary"
          onPress={() => Alert.alert('Secondary')}
          disabled={isDisabled}
          renderIcon={({ color, size }) => (
            <Ionicons name="add" color={color} size={size} />
          )}
        />

        <AppButton
          title="Cancel"
          variant="outline"
          onPress={() => Alert.alert('Outline')}
          disabled={isDisabled}
          renderIcon={({ color, size }) => (
            <Ionicons name="close" color={color} size={size} />
          )}
        />

        <AppButton
          title="Delete Transaction"
          variant="danger"
          onPress={() => Alert.alert('Danger')}
          disabled={isDisabled}
          renderIcon={({ color, size }) => (
            <Ionicons name="trash-outline" color={color} size={size} />
          )}
        />

        <AppButton
          title="သိမ်းဆည်းမည်"
          language="my"
          onPress={() => Alert.alert('သိမ်းဆည်းပြီးပါပြီ')}
        />
      </View>
      <View style={styles.group}>
        <AppText variant="heading">Family Balance</AppText>

        <AppText variant="heading" language="my">
          မိသားစု လက်ကျန်ငွေ
        </AppText>
      </View>

      <View style={styles.group}>
        <AppText variant="title">Monthly Summary</AppText>

        <AppText variant="title" language="my">
          လစဉ် ငွေစာရင်းအနှစ်ချုပ်
        </AppText>
      </View>

      <View style={styles.group}>
        <AppText>This is default text.</AppText>

        <AppText language="my">မိသားစု၏ ဝင်ငွေနှင့် အသုံးစရိတ်များ</AppText>
      </View>

      <View style={styles.group}>
        <AppText variant="title" style={styles.income}>
          Income
        </AppText>

        <AppText variant="title" style={styles.expense}>
          Expenses
        </AppText>
      </View>

      <AppText language="my" numberOfLines={1} selectable>
        မိသားစု၏ လစဉ်ဝင်ငွေနှင့် အသုံးစရိတ်စာရင်းများကို တစ်နေရာတည်းတွင်
        စီမံခန့်ခွဲနိုင်ပါသည်။
      </AppText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    paddingHorizontal: layout.screenPadding,
    paddingVertical: layout.sectionGap,
    gap: layout.sectionGap
  },
  group: {
    gap: spacing[8]
  },
  income: {
    color: colors.income
  },
  expense: {
    color: colors.expense
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  walletCard: {
    gap: spacing[8]
  },
  secondaryText: {
    color: colors.textSecondary
  },
  brandCard: {
    gap: spacing[16]
  },
  whiteText: {
    color: colors.textOnPrimary
  }
});
