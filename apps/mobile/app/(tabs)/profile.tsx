import { Link, router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/constants/theme';
import { useAppStore } from '../../src/stores/appStore';

export default function ProfileScreen() {
  const { displayName, city, points, credits, setOnboardingDone } = useAppStore();

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{(displayName[0] || '?').toUpperCase()}</Text>
      </View>
      <Text style={styles.name}>{displayName || 'Spieler'}</Text>
      <Text style={styles.meta}>{city} · Rolle: Schüler</Text>

      <View style={styles.stats}>
        <Text>Punkte (Spiel): {points}</Text>
        <Text>Kredite (KI): {credits}</Text>
      </View>

      <Link href="/credits" asChild>
        <Pressable style={styles.linkBtn}>
          <Text style={styles.linkText}>Kredite kaufen</Text>
        </Pressable>
      </Link>

      <Pressable
        style={styles.danger}
        onPress={() => {
          setOnboardingDone(false);
          router.replace('/onboarding');
        }}
      >
        <Text style={styles.dangerText}>Abmelden / Onboarding zurücksetzen</Text>
      </Pressable>

      <Text style={styles.gdpr}>
        DSGVO: Konto löschen, Daten exportieren — über Supabase + Admin (MVP vorbereitet).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background, alignItems: 'center' },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: '700' },
  name: { fontSize: 22, fontWeight: '700', marginTop: 12 },
  meta: { color: colors.textMuted, marginBottom: 16 },
  stats: { gap: 8, marginBottom: 24, alignSelf: 'stretch', backgroundColor: colors.card, padding: 16, borderRadius: 12 },
  linkBtn: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    alignSelf: 'stretch',
    alignItems: 'center',
    marginBottom: 12,
  },
  linkText: { color: '#fff', fontWeight: '600' },
  danger: { padding: 12 },
  dangerText: { color: colors.error },
  gdpr: { marginTop: 24, fontSize: 12, color: colors.textMuted, textAlign: 'center' },
});
