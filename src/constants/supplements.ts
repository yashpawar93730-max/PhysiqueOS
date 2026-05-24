// PhysiqueOS — Supplement Tracking Constants

export interface Supplement {
  id: string;
  name: string;
  emoji: string;
  dosage: string;
  timing: string;
  color: string;
  description: string;
}

export const SUPPLEMENTS: Supplement[] = [
  {
    id: 'whey',
    name: 'Whey Protein',
    emoji: '🥤',
    dosage: '30g (1 scoop)',
    timing: 'Post-Workout',
    color: '#3B82F6',
    description: 'Muscle recovery & protein synthesis',
  },
  {
    id: 'creatine',
    name: 'Creatine Monohydrate',
    emoji: '⚡',
    dosage: '5g',
    timing: 'Daily',
    color: '#22D3EE',
    description: 'Strength & muscle hydration',
  },
  {
    id: 'fish-oil',
    name: 'Fish Oil (Omega-3)',
    emoji: '🐟',
    dosage: '1000mg',
    timing: 'Morning',
    color: '#F59E0B',
    description: 'Joint health & anti-inflammatory',
  },
  {
    id: 'multivitamin',
    name: 'Multivitamin',
    emoji: '💊',
    dosage: '1 tablet',
    timing: 'Morning',
    color: '#10B981',
    description: 'Daily micronutrient support',
  },
];

export const WATER_QUICK_ADD = [
  { amount: 250, label: '+250ml', emoji: '💧' },
  { amount: 500, label: '+500ml', emoji: '💦' },
  { amount: 1000, label: '+1L', emoji: '🌊' },
];

export const DAILY_WATER_GOAL = 3000; // 3 liters in ml
export const DAILY_PROTEIN_GOAL = 150; // grams
export const DAILY_CALORIES_GOAL = 2200; // kcal
export const DAILY_STEPS_GOAL = 10000;
