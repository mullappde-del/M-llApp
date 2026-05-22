import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../../src/constants/theme';
import { useAppStore } from '../../src/stores/appStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const setDisplayName = useAppStore((s) => s.setDisplayName);

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>MVP: Lokaler Demo-Login ohne Supabase-Verbindung.</Text>
      <TextInput
        style={styles.input}
        placeholder="E-Mail"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput style={styles.input} placeholder="Passwort" secureTextEntry />

      <Pressable
        style={styles.btn}
        onPress={() => {
          setDisplayName(email.split('@')[0] || 'Spieler');
          router.replace('/(tabs)');
        }}
      >
        <Text style={styles.btnText}>Anmelden</Text>
      </Pressable>

      <Link href="/(auth)/register" style={styles.link}>
        Noch kein Konto? Registrieren
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background, gap: 12 },
  hint: { color: colors.textMuted, fontSize: 13, marginBottom: 8 },
  input: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  btn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  link: { color: colors.primary, textAlign: 'center', marginTop: 16 },
});
