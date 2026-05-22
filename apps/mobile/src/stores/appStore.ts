import { create } from 'zustand';
import { SIGNUP_FREE_CREDITS } from '@muell/shared';

interface AppState {
  onboardingDone: boolean;
  displayName: string;
  city: string;
  credits: number;
  points: number;
  quizStreak: number;
  setOnboardingDone: (v: boolean) => void;
  setDisplayName: (name: string) => void;
  setCity: (city: string) => void;
  addPoints: (n: number) => void;
  spendCredit: () => boolean;
  refundCredit: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  onboardingDone: false,
  displayName: '',
  city: 'Deutschland (allgemein)',
  credits: SIGNUP_FREE_CREDITS,
  points: 0,
  quizStreak: 0,
  setOnboardingDone: (v) => set({ onboardingDone: v }),
  setDisplayName: (name) => set({ displayName: name }),
  setCity: (city) => set({ city }),
  addPoints: (n) => set((s) => ({ points: s.points + n })),
  spendCredit: () => {
    const { credits } = get();
    if (credits < 1) return false;
    set({ credits: credits - 1 });
    return true;
  },
  refundCredit: () => set((s) => ({ credits: s.credits + 1 })),
}));
