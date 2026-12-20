import '@/i18n';
import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useWalletStore } from '@/stores/useWalletStore';
import { fonts } from '@/theme/fonts';
import { colors } from '@/theme/colors';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fonts);

  const [walletReady, setWalletReady] = useState(false);

  useEffect(() => {
    async function restoreWallet() {
      await useWalletStore.persist.rehydrate();
      setWalletReady(true);
    }

    void restoreWallet();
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

  if (!fontsLoaded || !walletReady) {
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
