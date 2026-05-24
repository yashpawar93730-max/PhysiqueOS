// PhysiqueOS — Exercise Substitution System
// Suggests alternatives when equipment is unavailable

export interface SubstitutionEntry {
  exerciseId: string;
  alternatives: { name: string; reason: string }[];
}

export const EXERCISE_SUBSTITUTIONS: SubstitutionEntry[] = [
  {
    exerciseId: 'pa-1',
    alternatives: [
      { name: 'Incline Barbell Press', reason: 'Similar upper chest activation' },
      { name: 'Incline Smith Machine Press', reason: 'Guided movement, good for isolation' },
    ],
  },
  {
    exerciseId: 'pa-2',
    alternatives: [
      { name: 'Dumbbell Bench Press', reason: 'Greater range of motion' },
      { name: 'Chest Press Machine', reason: 'Safer for heavy loads' },
    ],
  },
  {
    exerciseId: 'pa-3',
    alternatives: [
      { name: 'Dumbbell Fly', reason: 'Free weight alternative' },
      { name: 'Pec Deck Machine', reason: 'Consistent tension' },
    ],
  },
  {
    exerciseId: 'pla-1',
    alternatives: [
      { name: 'Lat Pulldown (close grip)', reason: 'Similar back activation' },
      { name: 'Band-Assisted Pull-ups', reason: 'Progressive overload toward bodyweight' },
    ],
  },
  {
    exerciseId: 'pla-3',
    alternatives: [
      { name: 'Cable Row (single arm)', reason: 'Constant tension alternative' },
      { name: 'Landmine Row', reason: 'Different angle, same muscles' },
    ],
  },
  {
    exerciseId: 'la-1',
    alternatives: [
      { name: 'Hack Squat', reason: 'Machine-guided squat pattern' },
      { name: 'Smith Machine Squat', reason: 'Safer for solo training' },
    ],
  },
  {
    exerciseId: 'la-3',
    alternatives: [
      { name: 'Reverse Lunge', reason: 'Similar unilateral leg work' },
      { name: 'Step-ups', reason: 'Functional unilateral alternative' },
    ],
  },
  {
    exerciseId: 'pb-6',
    alternatives: [
      { name: 'Close-Grip Bench Press', reason: 'Compound triceps builder' },
      { name: 'Dips (tricep focus)', reason: 'Bodyweight alternative' },
    ],
  },
  {
    exerciseId: 'plb-1',
    alternatives: [
      { name: 'Pendlay Row', reason: 'Explosive pulling variation' },
      { name: 'T-Bar Row', reason: 'Similar movement with chest support option' },
    ],
  },
  {
    exerciseId: 'lb-1',
    alternatives: [
      { name: 'Dumbbell RDL', reason: 'Easier grip, similar hamstring activation' },
      { name: 'Good Mornings', reason: 'Alternative hip hinge pattern' },
    ],
  },
];

export function getSubstitutions(exerciseId: string): { name: string; reason: string }[] {
  const entry = EXERCISE_SUBSTITUTIONS.find(e => e.exerciseId === exerciseId);
  return entry?.alternatives ?? [];
}
