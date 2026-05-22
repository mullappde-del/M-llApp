/** Offline demo until Supabase seed is loaded */
export const DEMO_CATEGORIES = [
  { id: 'paper', slug: 'paper', name: 'Papier', german_name: 'Papier / Pappe', color: '#1565C0' },
  { id: 'packaging', slug: 'packaging', name: 'Verpackung', german_name: 'Gelber Sack', color: '#F9A825' },
  { id: 'organic', slug: 'organic', name: 'Bio', german_name: 'Bioabfall', color: '#6D4C41' },
  { id: 'residual', slug: 'residual', name: 'Restmüll', german_name: 'Restmüll', color: '#424242' },
  { id: 'glass', slug: 'glass', name: 'Glas', german_name: 'Glascontainer', color: '#2E7D32' },
  { id: 'battery', slug: 'battery', name: 'Batterie', german_name: 'Batterien', color: '#EF6C00' },
] as const;

export const DEMO_ITEMS = [
  {
    id: '1',
    name: 'Zeitung',
    correctCategoryId: 'paper',
    explanation: 'Saubere Zeitungen gehören in die blaue Papiertonne.',
  },
  {
    id: '2',
    name: 'Joghurtbecher',
    correctCategoryId: 'packaging',
    explanation: 'Leer ausspülen, Deckel ab — dann in den Gelben Sack.',
  },
  {
    id: '3',
    name: 'Apfelkern',
    correctCategoryId: 'organic',
    explanation: 'Obstreste gehören in den Bioabfall.',
  },
  {
    id: '4',
    name: 'Windel',
    correctCategoryId: 'residual',
    explanation: 'Hygieneartikel sind Restmüll.',
  },
  {
    id: '5',
    name: 'Weinflasche',
    correctCategoryId: 'glass',
    explanation: 'Glasflaschen in den Glascontainer (Farbe je nach Gemeinde).',
  },
  {
    id: '6',
    name: 'AA-Batterie',
    correctCategoryId: 'battery',
    explanation: 'Batterien nie in den Hausmüll — Sammelbox im Handel.',
  },
];
