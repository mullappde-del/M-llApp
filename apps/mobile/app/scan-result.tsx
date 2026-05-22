import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../src/constants/theme';

export default function ScanResultScreen() {
  const { message, item, confidence, slug, error } = useLocalSearchParams<{
    message?: string;
    item?: string;
    confidence?: string;
    slug?: string;
    error?: string;
  }>();

  const pct = Math.round(Number(confidence || 0) * 100);

  return (
    <View style={styles.container}>
      {error ? (
        <Text style={styles.error}>⚠️ Fehler beim Scan</Text>
      ) : (
        <Text style={styles.likely}>Erkannt: {item}</Text>
      )}

      <View style={styles.box}>
        <Text style={styles.message}>{message}</Text>
      </View>

      {!error && (
        <>
          <Text style={styles.meta}>Kategorie: {slug}</Text>
          <Text style={styles.meta}>Sicherheit: {pct}%</Text>
          <Text style={styles.disclaimer}>
            Hinweis: „wahrscheinlich“ — prüfe lokal (Gemeinde kann abweichen). Foto wird nicht
            dauerhaft gespeichert (MVP).
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background },
  likely: { fontSize: 14, color: colors.textMuted, marginBottom: 8 },
  error: { fontSize: 18, color: colors.error, fontWeight: '600', marginBottom: 12 },
  box: {
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  message: { fontSize: 17, lineHeight: 26 },
  meta: { marginTop: 12, color: colors.textMuted },
  disclaimer: { marginTop: 20, fontSize: 12, color: colors.textMuted, lineHeight: 18 },
});
