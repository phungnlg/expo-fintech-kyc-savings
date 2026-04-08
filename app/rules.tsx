import { View, Text, StyleSheet, Switch, FlatList } from 'react-native';
import { useSavingsStore } from '@/store/savingsStore';

export default function RulesScreen() {
  const rules = useSavingsStore((s) => s.smartRules);
  const toggleRule = useSavingsStore((s) => s.toggleRule);

  return (
    <View style={styles.container}>
      <Text style={styles.subtitle}>Automatic savings rules</Text>
      <FlatList
        data={rules}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => (
          <View style={styles.rule}>
            <View style={{ flex: 1 }}>
              <Text style={styles.ruleName}>{item.name}</Text>
              <Text style={styles.ruleDesc}>{item.description}</Text>
            </View>
            <Switch
              value={item.enabled}
              onValueChange={() => toggleRule(item.id)}
              trackColor={{ true: '#4CD080', false: '#2A3142' }}
              thumbColor="#FFFFFF"
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1116', padding: 20 },
  subtitle: { color: '#8A93A6', fontSize: 13, marginBottom: 16 },
  rule: {
    backgroundColor: '#1A1F2B',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ruleName: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  ruleDesc: { color: '#8A93A6', fontSize: 12, marginTop: 4 },
});
