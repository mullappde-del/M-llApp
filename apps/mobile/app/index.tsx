import { Redirect } from 'expo-router';
import { useAppStore } from '../src/stores/appStore';

export default function Index() {
  const onboardingDone = useAppStore((s) => s.onboardingDone);

  if (!onboardingDone) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(tabs)" />;
}
