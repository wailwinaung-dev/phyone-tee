import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';

import { AppText } from '@/components/ui/AppText';
import { setAppLanguage } from '@/i18n';
import { useAppLanguage } from '@/i18n/useAppLanguage';
import { useWalletStore } from '@/stores/useWalletStore';
import { colors } from '@/theme/colors';
import { layout, spacing } from '@/theme/spacing';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'my', label: 'မြန်မာ' }
] as const;

export default function SettingsScreen() {
  const { t } = useTranslation();
  const language = useAppLanguage();
  const hidden = useWalletStore((state) => state.hidden);
  const toggleHidden = useWalletStore((state) => state.toggleHidden);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <AppText style={styles.grow}>
          {t('settings.hideAmounts')}
        </AppText>
        <Switch
          accessibilityLabel={t('settings.hideAmounts')}
          value={hidden}
          onValueChange={toggleHidden}
          trackColor={{ true: colors.primary }}
        />
      </View>

      <AppText variant="subtitle" style={styles.heading}>
        {t('settings.language')}
      </AppText>
      {languages.map(({ code, label }) => {
        const selected = language === code;
        return (
          <Pressable
            key={code}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={label}
            onPress={() => setAppLanguage(code)}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          >
            <AppText language={code} style={styles.grow}>{label}</AppText>
            <Ionicons
              name={selected ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={selected ? colors.primary : colors.textSecondary}
            />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: layout.screenPadding },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: spacing[48],
    gap: layout.itemGap
  },
  grow: { flex: 1 },
  heading: {
    marginTop: spacing[16],
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing[16],
    marginBottom: spacing[8]
  },
  pressed: { opacity: 0.6 }
});
