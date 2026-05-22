import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../src/constants/theme';

export default function TeacherScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lehrer-Dashboard (MVP)</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Klasse 5B · 24 Schüler</Text>
        <Text>Einladungscode: MUELL-5B-2026</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Häufige Fehler diese Woche</Text>
        <Text>• Verpackung vs. Restmüll (12×)</Text>
        <Text>• Pizza-Karton fettig (8×)</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Wöchentliche Aufgabe</Text>
        <Text>20 Quiz-Fragen + 2 Kamera-Scans</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background, gap: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  card: { backgroundColor: colors.card, padding: 16, borderRadius: 12, gap: 6 },
  cardTitle: { fontWeight: '600', marginBottom: 4 },
});
