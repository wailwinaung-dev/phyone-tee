import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { BottomNavigation } from '@/components/navigation/BottomNavigation';
import { useAppLanguage } from '@/i18n/useAppLanguage';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';

export default function TabLayout() {
  const { t } = useTranslation();
  const language = useAppLanguage();

  return (
    <Tabs
      tabBar={(props) => <BottomNavigation {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontFamily: typography[language].title.fontFamily
        },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: colors.background }
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('tabs.home'), headerShown: false }} />
      <Tabs.Screen name="wallets" options={{ title: t('tabs.wallets') }} />
      <Tabs.Screen name="activity" options={{ title: t('tabs.activity') }} />
      <Tabs.Screen name="settings" options={{ title: t('tabs.settings') }} />
    </Tabs>
  );
}
