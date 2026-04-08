import { View, Text, StyleSheet, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { listAvailableBanks, connectBank, type Bank } from '@/services/openBanking';
import { useSavingsStore } from '@/store/savingsStore';

export default function BankConnectScreen() {
  const router = useRouter();
  const [banks, setBanks] = useState<Bank[] | null>(null);
  const [connecting, setConnecting] = useState<string | null>(null);
  const addLinkedAccount = useSavingsStore((s) => s.addLinkedAccount);

  useEffect(() => {
    listAvailableBanks().then(setBanks);
  }, []);

  const onConnect = async (bank: Bank) => {
    setConnecting(bank.id);
    const account = await connectBank(bank);
    setConnecting(null);
    if (account) {
      addLinkedAccount(account);
      router.back();
    }
  };

  if (!banks) return <ActivityIndicator style={{ flex: 1, backgroundColor: '#0E1116' }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>DSP2 read-only aggregation via Powens-style provider</Text>
      <FlatList
        data={banks}
        keyExtractor={(b) => b.id}
        renderItem={({ item }) => (
          <Pressable style={styles.bank} onPress={() => onConnect(item)}>
            <View style={{ flex: 1 }}>
              <Text style={styles.bankName}>{item.name}</Text>
              <Text style={styles.bankCountry}>{item.country}</Text>
            </View>
            {connecting === item.id ? (
              <ActivityIndicator color="#4CD080" />
            ) : (
              <Text style={styles.connect}>Connect</Text>
            )}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1116', padding: 20 },
  subtitle: { color: '#8A93A6', fontSize: 13, marginBottom: 16 },
  bank: {
    backgroundColor: '#1A1F2B',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankName: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  bankCountry: { color: '#8A93A6', fontSize: 12, marginTop: 2 },
  connect: { color: '#4CD080', fontSize: 14, fontWeight: '700' },
});
