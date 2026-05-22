import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../src/constants/theme';
import { useAppStore } from '../src/stores/appStore';

const STEPS = [
  'Lerne Mülltrennung spielerisch — wie Duolingo für Abfall.',
  'Quiz: Bild ansehen, richtige Tonne wählen, Punkte sammeln.',
  'Kamera: Foto machen, KI schlägt die passende Tonne vor — mit „wahrscheinlich“-Hinweis.',
  'Datenschutz: Nur Müll-Fotos, Takmanamen, keine dauerhafte Bildspeicherung.',
];

export default function OnboardingScreen() {
  const setOnboardingDone = useAppStore((s) => s.setOnboardingDone);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>♻️ MüllApp</Text>
      <Text style={styles.title}>Müll richtig trennen</Text>
      <Text style={styles.subtitle}>Für Schule, Familie und Deutschland</Text>

      {STEPS.map((step, i) => (
        <View key={step} style={styles.step}>
          <Text style={styles.stepNum}>{i + 1}</Text>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}

      <Pressable
        style={styles.btn}
        onPress={() => {
          setOnboardingDone(true);
          router.replace('/(auth)/login');
        }}
      >
        <Text style={styles.btnText}>Los geht&apos;s</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 64 },
  logo: { fontSize: 48, textAlign: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: colors.primary, textAlign: 'center', marginTop: 8 },
  subtitle: { fontSize: 16, color: colors.textMuted, textAlign: 'center', marginBottom: 24 },
  step: { flexDirection: 'row', gap: 12, marginBottom: 16, alignItems: 'flex-start' },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: '700',
  },
  stepText: { flex: 1, fontSize: 15, color: colors.text, lineHeight: 22 },
  btn: {
    marginTop: 'auto',
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});
