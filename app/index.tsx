import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { useSavingsStore } from '@/store/savingsStore';
import { useGamificationStore } from '@/store/gamificationStore';

export default function DashboardScreen() {
  const balance = useSavingsStore((s) => s.balance);
  const rulesActive = useSavingsStore((s) => s.smartRules.filter((r) => r.enabled).length);
  const points = useGamificationStore((s) => s.points);
  const streak = useGamificationStore((s) => s.streakDays);
  const level = useGamificationStore((s) => s.level);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Total saved</Text>
        <Text style={styles.balance}>{balance.toFixed(2)} EUR</Text>
        <Text style={styles.balanceSub}>{rulesActive} smart rules active</Text>
      </View>

      <View style={styles.statRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{points}</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{streak}</Text>
          <Text style={styles.statLabel}>Day streak</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{level}</Text>
          <Text style={styles.statLabel}>Level</Text>
        </View>
      </View>

      <Link href="/kyc" asChild>
        <Pressable style={styles.primary}>
          <Text style={styles.primaryText}>Verify identity (KYC)</Text>
        </Pressable>
      </Link>
      <Link href="/bank-connect" asChild>
        <Pressable style={styles.primary}>
          <Text style={styles.primaryText}>Connect bank (DSP2)</Text>
        </Pressable>
      </Link>
      <Link href="/rules" asChild>
        <Pressable style={styles.secondary}>
          <Text style={styles.secondaryText}>Manage smart rules</Text>
        </Pressable>
      </Link>
      <Link href="/gamification" asChild>
        <Pressable style={styles.secondary}>
          <Text style={styles.secondaryText}>My progress, badges, streaks</Text>
        </Pressable>
      </Link>
      <Link href="/subscription" asChild>
        <Pressable style={styles.secondary}>
          <Text style={styles.secondaryText}>Upgrade to Premium</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1116' },
  content: { padding: 20, gap: 12 },
  balanceCard: {
    backgroundColor: '#1A1F2B',
    borderRadius: 20,
    padding: 24,
    marginBottom: 4,
  },
  balanceLabel: { color: '#8A93A6', fontSize: 14 },
  balance: { color: '#FFFFFF', fontSize: 42, fontWeight: '700', marginTop: 6 },
  balanceSub: { color: '#4CD080', fontSize: 13, marginTop: 6 },
  statRow: { flexDirection: 'row', gap: 10, marginVertical: 12 },
  statCard: {
    flex: 1,
    backgroundColor: '#1A1F2B',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  statValue: { color: '#FFFFFF', fontSize: 22, fontWeight: '700' },
  statLabel: { color: '#8A93A6', fontSize: 12, marginTop: 4 },
  primary: {
    backgroundColor: '#4CD080',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: { color: '#0E1116', fontSize: 16, fontWeight: '700' },
  secondary: {
    backgroundColor: '#1A1F2B',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A3142',
  },
  secondaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
