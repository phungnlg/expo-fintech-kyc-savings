import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useKycStore } from '@/store/kycStore';
import { verifyLiveness, uploadIdDocument, pollKycStatus } from '@/services/kyc';

export default function KycScreen() {
  const router = useRouter();
  const status = useKycStore((s) => s.status);
  const setStatus = useKycStore((s) => s.setStatus);

  const runKyc = async () => {
    try {
      setStatus('running');
      const liveness = await verifyLiveness();
      if (!liveness.ok) {
        setStatus('failed');
        Alert.alert('Liveness failed', liveness.reason ?? 'Try again in good lighting');
        return;
      }
      const doc = await uploadIdDocument();
      if (!doc.ok) {
        setStatus('failed');
        Alert.alert('Document upload failed', doc.reason ?? 'Try again');
        return;
      }
      const final = await pollKycStatus(doc.checkId);
      setStatus(final);
      if (final === 'approved') {
        Alert.alert('Verified', 'Your identity has been verified.');
        router.back();
      }
    } catch (e) {
      setStatus('failed');
      Alert.alert('KYC error', (e as Error).message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify your identity</Text>
      <Text style={styles.body}>
        We use an Onfido-style flow: capture a short liveness video, then scan your ID document
        (passport or national ID). The check runs server-side and usually completes in under a
        minute.
      </Text>
      <View style={styles.status}>
        <Text style={styles.statusLabel}>Status</Text>
        <Text style={styles.statusValue}>{status}</Text>
      </View>
      <Pressable style={styles.btn} onPress={runKyc} disabled={status === 'running'}>
        <Text style={styles.btnText}>
          {status === 'running' ? 'Verifying...' : 'Start verification'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1116', padding: 20, gap: 16 },
  title: { color: '#FFFFFF', fontSize: 24, fontWeight: '700' },
  body: { color: '#8A93A6', fontSize: 15, lineHeight: 22 },
  status: {
    backgroundColor: '#1A1F2B',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusLabel: { color: '#8A93A6', fontSize: 14 },
  statusValue: { color: '#FFFFFF', fontSize: 14, fontWeight: '600', textTransform: 'uppercase' },
  btn: {
    backgroundColor: '#4CD080',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: { color: '#0E1116', fontSize: 16, fontWeight: '700' },
});
