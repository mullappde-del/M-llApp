import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../../src/constants/theme';
import { useAppStore } from '../../src/stores/appStore';

export default function RegisterScreen() {
  const [nickname, setNickname] = useState('');
  const [city, setCity] = useState('Berlin');
  const setDisplayName = useAppStore((s) => s.setDisplayName);
  const setCityStore = useAppStore((s) => s.setCity);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Takma ad / Spitzname (empfohlen für Kinder)</Text>
      <TextInput style={styles.input} placeholder="Spitzname" value={nickname} onChangeText={setNickname} />
      <Text style={styles.label}>Stadt / PLZ (später: Gemeinde-Regeln)</Text>
      <TextInput style={styles.input} placeholder="Stadt" value={city} onChangeText={setCity} />
      <TextInput style={styles.input} placeholder="E-Mail" autoCapitalize="none" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Passwort" secureTextEntry />

      <Pressable
        style={styles.btn}
        onPress={() => {
          setDisplayName(nickname || 'Spieler');
          setCityStore(city);
          router.replace('/(tabs)');
        }}
      >
        <Text style={styles.btnText}>Konto erstellen (10 Gratis-Kredite)</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background, gap: 8 },
  label: { fontSize: 13, color: colors.textMuted, marginTop: 8 },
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
    marginTop: 16,
  },
  btnText: { color: '#fff', fontWeight: '600' },
});
