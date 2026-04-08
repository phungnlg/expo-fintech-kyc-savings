import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { purchasePremium, restorePurchases } from '@/services/subscriptions';

export default function SubscriptionScreen() {
  const onPurchase = async () => {
    const res = await purchasePremium('premium_monthly');
    Alert.alert(res.ok ? 'Success' : 'Failed', res.ok ? 'Premium active.' : res.reason ?? '');
  };

  const onRestore = async () => {
    const res = await restorePurchases();
    Alert.alert(res.ok ? 'Restored' : 'Nothing to restore', res.message ?? '');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Premium</Text>
        <Text style={styles.price}>4.99 EUR / month</Text>
        <Text style={styles.feature}>• Unlimited smart rules</Text>
        <Text style={styles.feature}>• Priority savings transfers</Text>
        <Text style={styles.feature}>• Finance School V2 content</Text>
        <Text style={styles.feature}>• Advanced gamification rewards</Text>
        <Pressable style={styles.primary} onPress={onPurchase}>
          <Text style={styles.primaryText}>Subscribe</Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={onRestore}>
          <Text style={styles.secondaryText}>Restore purchases</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1116', padding: 20 },
  card: { backgroundColor: '#1A1F2B', padding: 24, borderRadius: 20 },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: '800' },
  price: { color: '#4CD080', fontSize: 18, fontWeight: '700', marginTop: 4, marginBottom: 16 },
  feature: { color: '#CFD6E5', fontSize: 14, marginVertical: 4 },
  primary: {
    backgroundColor: '#4CD080',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  primaryText: { color: '#0E1116', fontSize: 16, fontWeight: '700' },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2A3142',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
