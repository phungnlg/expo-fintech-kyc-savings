import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useGamificationStore } from '@/store/gamificationStore';

export default function GamificationScreen() {
  const points = useGamificationStore((s) => s.points);
  const level = useGamificationStore((s) => s.level);
  const streak = useGamificationStore((s) => s.streakDays);
  const badges = useGamificationStore((s) => s.badges);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.levelLabel}>Level {level}</Text>
        <Text style={styles.pointsText}>{points} points</Text>
        <Text style={styles.streakText}>{streak} day streak</Text>
      </View>
      <Text style={styles.sectionTitle}>Badges</Text>
      <View style={styles.badgeGrid}>
        {badges.map((b) => (
          <View key={b.id} style={[styles.badge, !b.unlocked && styles.badgeLocked]}>
            <Text style={styles.badgeEmoji}>{b.emoji}</Text>
            <Text style={styles.badgeName}>{b.name}</Text>
            <Text style={styles.badgeDesc}>{b.description}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1116' },
  content: { padding: 20 },
  header: {
    backgroundColor: '#1A1F2B',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  levelLabel: { color: '#4CD080', fontSize: 14, fontWeight: '700' },
  pointsText: { color: '#FFFFFF', fontSize: 36, fontWeight: '800', marginTop: 6 },
  streakText: { color: '#8A93A6', fontSize: 14, marginTop: 4 },
  sectionTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginBottom: 12 },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badge: {
    backgroundColor: '#1A1F2B',
    width: '48%',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  badgeLocked: { opacity: 0.35 },
  badgeEmoji: { fontSize: 32 },
  badgeName: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginTop: 8 },
  badgeDesc: { color: '#8A93A6', fontSize: 11, textAlign: 'center', marginTop: 4 },
});
