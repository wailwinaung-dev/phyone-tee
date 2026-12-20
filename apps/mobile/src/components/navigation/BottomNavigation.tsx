import { Fragment } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import type { IoniconsIconName } from '@react-native-vector-icons/ionicons';

import { AppText } from '@/components/ui/AppText';
import { useAppLanguage } from '@/i18n/useAppLanguage';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { radius } from '@/theme/radius';
import { spacing } from '@/theme/spacing';

const icons: Record<string, [IoniconsIconName, IoniconsIconName]> = {
  index: ['home-outline', 'home'],
  wallets: ['wallet-outline', 'wallet'],
  activity: ['bar-chart-outline', 'bar-chart'],
  settings: ['settings-outline', 'settings']
};

export function BottomNavigation({
  state, descriptors, emitter, navigateToTab, insets
}: BottomTabBarProps) {
  const { t } = useTranslation();
  const language = useAppLanguage();

  return (
    <View style={[styles.bar, {
      paddingBottom: insets.bottom + spacing[8],
      paddingHorizontal: Math.max(insets.left, insets.right)
    }]}>
      {state.routes.map((route, index) => {
        const selected = index === state.index;
        const color = selected ? colors.tabActive : colors.tabInactive;
        const label = descriptors[route.key].options.title ?? route.name;
        const [outline, filled] = icons[route.name] ?? ['ellipse-outline', 'ellipse'];

        function selectTab() {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true
          });
          if (!selected && !event.defaultPrevented) navigateToTab(route.key);
        }

        return (
          <Fragment key={route.key}>
            {route.name === 'activity' && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('tabs.newEntry')}
                onPress={() => router.navigate('/new-entry')}
                style={styles.slot}
              >
                {({ pressed }) => (
                  <View style={[styles.add, pressed && styles.pressed]}>
                    <Ionicons name="add" size={32} color={colors.primary} />
                  </View>
                )}
              </Pressable>
            )}
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={label}
              onPress={selectTab}
              onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
              style={({ pressed }) => [styles.slot, pressed && styles.pressed]}
            >
              <Ionicons name={selected ? filled : outline} size={24} color={color} />
              <AppText
                variant="caption"
                style={[{ color }, selected && { fontFamily: typography[language].title.fontFamily }]}
              >
                {label}
              </AppText>
            </Pressable>
          </Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    paddingTop: spacing[8],
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    borderTopWidth: 1
  },
  slot: {
    flex: 1,
    minHeight: spacing[48],
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[4]
  },
  add: {
    width: spacing[48],
    height: spacing[48],
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    elevation: 3,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5
  },
  pressed: { opacity: 0.65 }
});
