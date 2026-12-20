import { Image, Pressable, StyleSheet, View } from 'react-native';
import { walletScopes } from '@phyonetee/shared';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { AmountText } from '@/components/ui/AmountText';
import { AppText } from '@/components/ui/AppText';
import { scopeLabels } from '@/features/wallets/scopeLabels';
import { useWalletStore } from '@/stores/useWalletStore';
import { colors } from '@/theme/colors';
import { componentRadius } from '@/theme/radius';
import { layout, spacing } from '@/theme/spacing';
import { sampleData } from '../mockData';

interface BalanceSectionProps {
  onLogoLongPress?: () => void;
}

export function BalanceSection({ onLogoLongPress }: BalanceSectionProps) {
  const scope = useWalletStore((state) => state.scope);
  const hidden = useWalletStore((state) => state.hidden);
  const setScope = useWalletStore((state) => state.setScope);
  const toggleHidden = useWalletStore((state) => state.toggleHidden);
  const balance = sampleData[scope].balance;

  return (
    <>
      <View style={styles.hero}>
        <View style={styles.row}>
          <Pressable
            disabled={!onLogoLongPress}
            accessible={!!onLogoLongPress}
            accessibilityRole="button"
            accessibilityLabel="Open developer playground"
            accessibilityHint="Long press to open"
            hitSlop={spacing[12]}
            onLongPress={onLogoLongPress}
          >
            <AppText language="en" variant="heading" style={styles.lime}>
              P
            </AppText>
          </Pressable>
          <AppText language="en" variant="heading" style={[styles.white, styles.grow]}>
            PhyoneTee
          </AppText>
          <View style={styles.avatar}>
            <Ionicons name="person" size={22} color={colors.primary} />
          </View>
        </View>

        <View style={[styles.row, styles.scopeRow]}>
          {walletScopes.map((name) => {
            const selected = scope === name;
            return (
              <Pressable
                key={name}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                hitSlop={{ top: spacing[4], bottom: spacing[4] }}
                onPress={() => setScope(name)}
                style={[styles.pill, selected && styles.selected]}
              >
                <Ionicons
                  name={name === 'family' ? 'people' : 'lock-closed-outline'}
                  color={selected ? colors.primary : colors.textOnPrimary}
                  size={16}
                />
                <AppText
                  variant="label"
                  style={!selected && styles.white}
                >
                  {scopeLabels[name]}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show amounts' : 'Hide amounts'}
            onPress={toggleHidden}
            style={styles.visibility}
          >
            <AppText style={styles.white}>{scopeLabels[scope]} balance</AppText>
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.textOnPrimary}
            />
          </Pressable>
          <AmountText amount={balance} variant="balance" hidden={hidden} />
          <AppText variant="label" style={styles.lime}>
            Sample data
          </AppText>
        </View>
      </View>
      <View style={styles.waveFrame}>
        <Image
          accessible={false}
          source={require('../../../../assets/dashboard-waves.png')}
          style={styles.waves}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing[12],
    gap: spacing[12]
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: layout.itemGap },
  grow: { flex: 1 },
  white: { color: colors.textOnPrimary },
  lime: { color: colors.accent },
  avatar: {
    width: spacing[48],
    height: spacing[48],
    borderRadius: componentRadius.avatar,
    backgroundColor: colors.selectedBackground,
    justifyContent: 'center',
    alignItems: 'center'
  },
  scopeRow: { minHeight: spacing[48] },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[12],
    minHeight: spacing[40],
    gap: layout.iconGap,
    borderRadius: componentRadius.button,
    flexShrink: 1
  },
  selected: { backgroundColor: colors.accent },
  visibility: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: spacing[48],
    gap: layout.iconGap
  },
  waveFrame: { width: '100%', aspectRatio: 4 },
  waves: { width: '100%', height: '100%', resizeMode: 'stretch' }
});
