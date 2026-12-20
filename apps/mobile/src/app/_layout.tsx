import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { restoreLanguage } from '@/i18n';
import { useWalletStore } from '@/stores/useWalletStore';
import { fonts } from '@/theme/fonts';
import { colors } from '@/theme/colors';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fonts);

  const [preferencesReady, setPreferencesReady] = useState(false);

  useEffect(() => {
    async function restorePreferences() {
      await Promise.allSettled([
        useWalletStore.persist.rehydrate(),
        restoreLanguage()
      ]);
      setPreferencesReady(true);
    }

    void restorePreferences();
  }, []);

  if (fontError) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          Failed to load fonts.
        </Text>
      </View>
    );
  }

  if (!fontsLoaded || !preferencesReady) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="new-entry"
        options={{ presentation: 'fullScreenModal', headerShown: false }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: colors.textOnPrimary,
  },
});
