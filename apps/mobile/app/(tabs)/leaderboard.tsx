import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/constants/theme';

const DEMO_BOARD = [
  { rank: 1, name: 'EcoFuchs', points: 420 },
  { rank: 2, name: 'Grünling42', points: 380 },
  { rank: 3, name: 'TonnenPro', points: 310 },
  { rank: 4, name: 'Du', points: 120 },
];

export default function LeaderboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Klassen-Rangliste (Woche)</Text>
      <Text style={styles.sub}>Nur Spitznamen — keine echten Namen (DSGVO)</Text>

      {DEMO_BOARD.map((row) => (
        <View key={row.rank} style={[styles.row, row.name === 'Du' && styles.you]}>
          <Text style={styles.rank}>#{row.rank}</Text>
          <Text style={styles.name}>{row.name}</Text>
          <Text style={styles.pts}>{row.points} P</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
  sub: { color: colors.textMuted, fontSize: 13, marginBottom: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  you: { borderWidth: 2, borderColor: colors.primary },
  rank: { width: 36, fontWeight: '700', color: colors.primary },
  name: { flex: 1, fontSize: 16 },
  pts: { fontWeight: '600' },
});
