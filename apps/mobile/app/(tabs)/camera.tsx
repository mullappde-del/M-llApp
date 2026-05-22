import { router } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../src/constants/theme';
import { scanWasteImage } from '../../src/services/aiScan';
import { useAppStore } from '../../src/stores/appStore';

export default function CameraScreen() {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [loading, setLoading] = useState(false);
  const { credits, city, spendCredit, refundCredit } = useAppStore();

  if (!permission) {
    return <View style={styles.center}><ActivityIndicator /></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.msg}>Kamera-Zugriff für Müll-Fotos nötig.</Text>
        <Pressable style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Erlauben</Text>
        </Pressable>
      </View>
    );
  }

  const takePhoto = async () => {
    if (credits < 1) {
      router.push('/credits');
      return;
    }
    if (!spendCredit()) return;

    setLoading(true);
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.7 });
      if (!photo?.uri) throw new Error('Kein Foto');

      const useMock = !process.env.EXPO_PUBLIC_AI_API_URL;
      const result = await scanWasteImage(photo.uri, { mock: useMock, city });

      router.push({
        pathname: '/scan-result',
        params: {
          message: result.user_message,
          item: result.detected_item,
          confidence: String(result.confidence),
          slug: result.category_slug,
        },
      });
    } catch {
      refundCredit();
      router.push({
        pathname: '/scan-result',
        params: {
          message: 'Scan fehlgeschlagen — Kredit wurde zurückerstattet.',
          item: '—',
          confidence: '0',
          slug: 'residual',
          error: '1',
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      <View style={styles.overlay}>
        <Text style={styles.credits}>Kredite: {credits} · 1 pro Scan</Text>
        <Text style={styles.hint}>Nur Müll fotografieren — keine Personen</Text>
        <Pressable style={styles.shutter} onPress={takePhoto} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.shutterText}>📷</Text>}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1 },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  credits: { color: '#fff', marginBottom: 4 },
  hint: { color: '#ddd', fontSize: 12, marginBottom: 16 },
  shutter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterText: { fontSize: 32 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16 },
  msg: { textAlign: 'center', fontSize: 16 },
  btn: { backgroundColor: colors.primary, padding: 14, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: '600' },
});
