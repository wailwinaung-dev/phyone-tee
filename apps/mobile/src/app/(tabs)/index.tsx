import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing, layout } from '@/theme/spacing';

export default function HomeScreen() {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PhyoneTee</Text>
      <Text style={styles.subtitle}>Family Finance Tracker</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: layout.screenPadding
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.accent
  },
  subtitle: {
    fontSize: 16,
    color: colors.textOnPrimary,
    marginTop: spacing[8]
  }
});
