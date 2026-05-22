export type UserRole =
  | 'student'
  | 'parent'
  | 'teacher'
  | 'school_admin'
  | 'city_admin'
  | 'super_admin';

export type WasteCategorySlug =
  | 'paper'
  | 'packaging'
  | 'organic'
  | 'residual'
  | 'glass'
  | 'battery'
  | 'electronics'
  | 'hazardous'
  | 'special';

export interface WasteCategory {
  id: string;
  slug: WasteCategorySlug;
  name: string;
  german_name: string;
  color: string;
  bin_hint?: string;
  description?: string;
}

export interface WasteItem {
  id: string;
  name: string;
  image_url?: string;
  correct_category_id: string;
  explanation: string;
  difficulty_level: number;
}

export interface AiScanResult {
  detected_item: string;
  bin: string;
  category_slug: WasteCategorySlug;
  confidence: number;
  explanation: string;
  needs_user_check: boolean;
  user_message: string;
}

export interface CreditPackage {
  id: string;
  credits: number;
  priceEur: number;
  label: string;
}

export const POINTS = {
  quizCorrect: 10,
  streakBonus: 25,
  dailyTask: 50,
  aiFeedback: 5,
} as const;
