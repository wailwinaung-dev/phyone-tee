import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';
import { layout } from '@/theme/spacing';

export default function WalletsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Wallets</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: layout.screenPadding
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary
  }
});
