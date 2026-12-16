import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PhyoneTee</Text>
      <Text style={styles.subtitle}>Family Finance Tracker</Text>

      <Button title="View Wallets" onPress={() => router.push('/wallets')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#123D30',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#C8F169'
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 8
  }
});
