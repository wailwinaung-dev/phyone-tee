import { StyleSheet, Text, View } from 'react-native';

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
    backgroundColor: '#F5F7F5',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#123D30'
  }
});
