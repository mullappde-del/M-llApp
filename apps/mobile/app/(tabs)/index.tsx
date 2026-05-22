import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/constants/theme';
import { useAppStore } from '../../src/stores/appStore';

export default function HomeScreen() {
  const { displayName, points, credits, city } = useAppStore();

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Hallo, {displayName || 'Spieler'}! 👋</Text>
      <Text style={styles.city}>📍 {city}</Text>

      <View style={styles.row}>
        <View style={styles.stat}>
          <Text style={styles.statVal}>{points}</Text>
          <Text style={styles.statLabel}>Punkte</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statVal}>{credits}</Text>
          <Text style={styles.statLabel}>Kredite (KI)</Text>
        </View>
      </View>

      <Link href="/(tabs)/quiz" asChild>
        <Pressable style={[styles.card, { borderLeftColor: colors.primary }]}>
          <Text style={styles.cardTitle}>🎮 Quiz-Modus</Text>
          <Text style={styles.cardDesc}>Bild ansehen, richtige Tonne wählen, +10 Punkte</Text>
        </Pressable>
      </Link>

      <Link href="/(tabs)/camera" asChild>
        <Pressable style={[styles.card, { borderLeftColor: colors.packaging }]}>
          <Text style={styles.cardTitle}>📷 Kamera-KI</Text>
          <Text style={styles.cardDesc}>Foto machen — 1 Kredit pro Scan</Text>
        </Pressable>
      </Link>

      <Link href="/teacher" asChild>
        <Pressable style={[styles.card, { borderLeftColor: colors.paper }]}>
          <Text style={styles.cardTitle}>👩‍🏫 Lehrerbereich</Text>
          <Text style={styles.cardDesc}>Klasse, Aufgaben, Fehleranalyse (MVP)</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background, gap: 12 },
  greeting: { fontSize: 24, fontWeight: '700', color: colors.text },
  city: { color: colors.textMuted, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 12 },
  stat: {
    flex: 1,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statVal: { fontSize: 28, fontWeight: '700', color: colors.primary },
  statLabel: { color: colors.textMuted, fontSize: 13 },
  card: {
    backgroundColor: colors.card,
    padding: 18,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  cardDesc: { color: colors.textMuted, fontSize: 14 },
});
