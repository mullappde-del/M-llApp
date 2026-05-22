import type { CreditPackage } from './types';

/** MVP: general Germany rules; municipality override later (setup.md §6) */
export const DEFAULT_CITY = 'Deutschland (allgemein)';

export const CREDIT_PACKAGES: CreditPackage[] = [
  { id: 'credits_10', credits: 10, priceEur: 0.99, label: '10 Kredite' },
  { id: 'credits_50', credits: 50, priceEur: 3.99, label: '50 Kredite' },
  { id: 'credits_100', credits: 100, priceEur: 6.99, label: '100 Kredite' },
  { id: 'credits_500', credits: 500, priceEur: 24.99, label: '500 Kredite' },
];

export const SIGNUP_FREE_CREDITS = 10;
export const AI_SCAN_CREDIT_COST = 1;
