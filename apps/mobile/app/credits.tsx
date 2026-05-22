import { CREDIT_PACKAGES } from '@muell/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../src/constants/theme';
import { useAppStore } from '../src/stores/appStore';

export default function CreditsScreen() {
  const { credits } = useAppStore();

  return (
    <View style={styles.container}>
      <Text style={styles.balance}>Aktuell: {credits} Kredite</Text>
      <Text style={styles.note}>
        Kredite = KI-Foto-Scans. Punkte sind separat und nicht kaufbar. Zahlung: Apple IAP /
        Google Play Billing + RevenueCat (MVP-Platzhalter).
      </Text>

      {CREDIT_PACKAGES.map((pkg) => (
        <Pressable key={pkg.id} style={styles.pkg} onPress={() => {}}>
          <Text style={styles.pkgLabel}>{pkg.label}</Text>
          <Text style={styles.price}>{pkg.priceEur.toFixed(2)} €</Text>
        </Pressable>
      ))}

      <Text style={styles.school}>
        Schul-Lizenzen & Sponsor-Modelle statt Kinder-Monetarisierung (setup.md §7).
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: colors.background, gap: 12 },
  balance: { fontSize: 22, fontWeight: '700', color: colors.primary },
  note: { color: colors.textMuted, fontSize: 13, lineHeight: 20 },
  pkg: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  pkgLabel: { fontSize: 16, fontWeight: '600' },
  price: { fontSize: 16, color: colors.primary, fontWeight: '700' },
  school: { marginTop: 16, fontSize: 12, color: colors.textMuted },
});
