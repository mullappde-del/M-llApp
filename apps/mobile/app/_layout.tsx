import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="credits" options={{ presentation: 'modal', headerShown: true, title: 'Kredite' }} />
        <Stack.Screen name="scan-result" options={{ headerShown: true, title: 'Ergebnis' }} />
        <Stack.Screen name="teacher" options={{ headerShown: true, title: 'Lehrerbereich' }} />
      </Stack>
    </QueryClientProvider>
  );
}
