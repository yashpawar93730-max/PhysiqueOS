// PhysiqueOS — Complete 6-Day Push/Pull/Legs Workout System
// Personalized workout data

export type WorkoutDay = 
  | 'Push A' 
  | 'Pull A' 
  | 'Legs A + Abs' 
  | 'Push B' 
  | 'Pull B' 
  | 'Legs B + Abs' 
  | 'Rest + Walking';

export type MuscleGroup = 
  | 'Chest' 
  | 'Shoulders' 
  | 'Triceps' 
  | 'Back' 
  | 'Biceps' 
  | 'Quads' 
  | 'Hamstrings' 
  | 'Glutes' 
  | 'Calves' 
  | 'Abs' 
  | 'Core' 
  | 'Forearms' 
  | 'Traps' 
  | 'Cardio';

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  repsOrDuration: string; // e.g. "8-10" or "30 sec" or "15-20 min"
  muscleGroup: MuscleGroup;
  isCardio?: boolean;
  isIsometric?: boolean;
  notes?: string;
}

export interface WorkoutTemplate {
  id: string;
  name: WorkoutDay;
  dayOfWeek: number; // 0=Sunday
  emoji: string;
  category: 'Push' | 'Pull' | 'Legs' | 'Rest';
  accentColor: string;
  exercises: Exercise[];
}

export const WEEKLY_SCHEDULE: Record<number, WorkoutDay> = {
  1: 'Push A',       // Monday
  2: 'Pull A',       // Tuesday
  3: 'Legs A + Abs', // Wednesday
  4: 'Push B',       // Thursday
  5: 'Pull B',       // Friday
  6: 'Legs B + Abs', // Saturday
  0: 'Rest + Walking', // Sunday
};

export const WORKOUT_TEMPLATES: WorkoutTemplate[] = [
  // ─── PUSH A (Monday) ──────────────────────────────────
  {
    id: 'push-a',
    name: 'Push A',
    dayOfWeek: 1,
    emoji: '🔥',
    category: 'Push',
    accentColor: '#3B82F6',
    exercises: [
      { id: 'pa-1', name: 'Incline Dumbbell Press', sets: 4, repsOrDuration: '8-10', muscleGroup: 'Chest' },
      { id: 'pa-2', name: 'Flat Machine/Barbell Press', sets: 3, repsOrDuration: '8-10', muscleGroup: 'Chest' },
      { id: 'pa-3', name: 'Cable Fly', sets: 3, repsOrDuration: '12-15', muscleGroup: 'Chest' },
      { id: 'pa-4', name: 'Dumbbell Lateral Raise', sets: 5, repsOrDuration: '12-15', muscleGroup: 'Shoulders' },
      { id: 'pa-5', name: 'Rope Pushdown', sets: 3, repsOrDuration: '10-12', muscleGroup: 'Triceps' },
      { id: 'pa-6', name: 'Overhead Dumbbell Extension', sets: 3, repsOrDuration: '10-12', muscleGroup: 'Triceps' },
      { id: 'pa-7', name: 'Cable Crunch', sets: 3, repsOrDuration: '12-15', muscleGroup: 'Abs' },
      { id: 'pa-8', name: 'Hanging Knee Raises', sets: 3, repsOrDuration: '12', muscleGroup: 'Abs' },
      { id: 'pa-9', name: 'Incline Walk Cardio', sets: 1, repsOrDuration: '15-20 min', muscleGroup: 'Cardio', isCardio: true },
    ],
  },

  // ─── PULL A (Tuesday) ─────────────────────────────────
  {
    id: 'pull-a',
    name: 'Pull A',
    dayOfWeek: 2,
    emoji: '💪',
    category: 'Pull',
    accentColor: '#22D3EE',
    exercises: [
      { id: 'pla-1', name: 'Assisted Pull-ups / Lat Pulldown', sets: 4, repsOrDuration: '8-12', muscleGroup: 'Back' },
      { id: 'pla-2', name: 'Wide Grip Lat Pulldown', sets: 3, repsOrDuration: '10-12', muscleGroup: 'Back' },
      { id: 'pla-3', name: 'Single Arm Dumbbell Row', sets: 3, repsOrDuration: '10', muscleGroup: 'Back' },
      { id: 'pla-4', name: 'Face Pulls', sets: 3, repsOrDuration: '15', muscleGroup: 'Shoulders' },
      { id: 'pla-5', name: 'Incline Dumbbell Curl', sets: 3, repsOrDuration: '10-12', muscleGroup: 'Biceps' },
      { id: 'pla-6', name: 'Hammer Curl', sets: 3, repsOrDuration: '10-12', muscleGroup: 'Biceps' },
      { id: 'pla-7', name: 'Dead Hang', sets: 3, repsOrDuration: '30 sec', muscleGroup: 'Forearms', isIsometric: true },
      { id: 'pla-8', name: 'Negative Pull-ups', sets: 1, repsOrDuration: '3', muscleGroup: 'Back', notes: '3 slow negatives' },
      { id: 'pla-9', name: 'Walking Cardio', sets: 1, repsOrDuration: '15-20 min', muscleGroup: 'Cardio', isCardio: true },
    ],
  },

  // ─── LEGS A + ABS (Wednesday) ─────────────────────────
  {
    id: 'legs-a',
    name: 'Legs A + Abs',
    dayOfWeek: 3,
    emoji: '🦵',
    category: 'Legs',
    accentColor: '#8B5CF6',
    exercises: [
      { id: 'la-1', name: 'Barbell Squat', sets: 4, repsOrDuration: '6-8', muscleGroup: 'Quads' },
      { id: 'la-2', name: 'Leg Press', sets: 3, repsOrDuration: '10-12', muscleGroup: 'Quads' },
      { id: 'la-3', name: 'Bulgarian Split Squat', sets: 3, repsOrDuration: '10', muscleGroup: 'Quads' },
      { id: 'la-4', name: 'Leg Extension', sets: 3, repsOrDuration: '12-15', muscleGroup: 'Quads' },
      { id: 'la-5', name: 'Standing Calf Raise', sets: 4, repsOrDuration: '15', muscleGroup: 'Calves' },
      { id: 'la-6', name: 'Decline Sit-ups', sets: 3, repsOrDuration: '12-15', muscleGroup: 'Abs' },
      { id: 'la-7', name: 'Plank', sets: 3, repsOrDuration: '45-60 sec', muscleGroup: 'Core', isIsometric: true },
      { id: 'la-8', name: 'Incline Walk Cardio', sets: 1, repsOrDuration: '15-20 min', muscleGroup: 'Cardio', isCardio: true },
    ],
  },

  // ─── PUSH B (Thursday) ────────────────────────────────
  {
    id: 'push-b',
    name: 'Push B',
    dayOfWeek: 4,
    emoji: '⚡',
    category: 'Push',
    accentColor: '#F59E0B',
    exercises: [
      { id: 'pb-1', name: 'Seated Dumbbell Shoulder Press', sets: 4, repsOrDuration: '8-10', muscleGroup: 'Shoulders' },
      { id: 'pb-2', name: 'Dumbbell Lateral Raise', sets: 5, repsOrDuration: '15', muscleGroup: 'Shoulders' },
      { id: 'pb-3', name: 'Cable Lateral Raise', sets: 3, repsOrDuration: '15', muscleGroup: 'Shoulders' },
      { id: 'pb-4', name: 'Incline Machine Press', sets: 3, repsOrDuration: '10', muscleGroup: 'Chest' },
      { id: 'pb-5', name: 'Pushups', sets: 3, repsOrDuration: 'Max', muscleGroup: 'Chest' },
      { id: 'pb-6', name: 'Skull Crushers', sets: 3, repsOrDuration: '10', muscleGroup: 'Triceps' },
      { id: 'pb-7', name: 'Rope Pushdown', sets: 3, repsOrDuration: '12', muscleGroup: 'Triceps' },
      { id: 'pb-8', name: 'Cable Crunch', sets: 3, repsOrDuration: '15', muscleGroup: 'Abs' },
      { id: 'pb-9', name: 'Incline Walk Cardio', sets: 1, repsOrDuration: '15-20 min', muscleGroup: 'Cardio', isCardio: true },
    ],
  },

  // ─── PULL B (Friday) ──────────────────────────────────
  {
    id: 'pull-b',
    name: 'Pull B',
    dayOfWeek: 5,
    emoji: '🔱',
    category: 'Pull',
    accentColor: '#10B981',
    exercises: [
      { id: 'plb-1', name: 'Barbell Row', sets: 4, repsOrDuration: '8-10', muscleGroup: 'Back' },
      { id: 'plb-2', name: 'Chest Supported Row', sets: 3, repsOrDuration: '10', muscleGroup: 'Back' },
      { id: 'plb-3', name: 'Seated Cable Row', sets: 3, repsOrDuration: '10-12', muscleGroup: 'Back' },
      { id: 'plb-4', name: 'Reverse Pec Deck', sets: 4, repsOrDuration: '15', muscleGroup: 'Shoulders' },
      { id: 'plb-5', name: 'EZ Bar Curl', sets: 3, repsOrDuration: '10', muscleGroup: 'Biceps' },
      { id: 'plb-6', name: 'Preacher Curl', sets: 3, repsOrDuration: '12', muscleGroup: 'Biceps' },
      { id: 'plb-7', name: 'Dumbbell Shrugs', sets: 3, repsOrDuration: '12', muscleGroup: 'Traps' },
      { id: 'plb-8', name: 'Assisted Pull-up Hold', sets: 3, repsOrDuration: '20 sec', muscleGroup: 'Back', isIsometric: true },
      { id: 'plb-9', name: 'Walking Cardio', sets: 1, repsOrDuration: '15-20 min', muscleGroup: 'Cardio', isCardio: true },
    ],
  },

  // ─── LEGS B + ABS (Saturday) ──────────────────────────
  {
    id: 'legs-b',
    name: 'Legs B + Abs',
    dayOfWeek: 6,
    emoji: '🔥',
    category: 'Legs',
    accentColor: '#EC4899',
    exercises: [
      { id: 'lb-1', name: 'Romanian Deadlift', sets: 4, repsOrDuration: '8', muscleGroup: 'Hamstrings' },
      { id: 'lb-2', name: 'Seated Leg Curl', sets: 4, repsOrDuration: '12', muscleGroup: 'Hamstrings' },
      { id: 'lb-3', name: 'Walking Lunges', sets: 3, repsOrDuration: '12', muscleGroup: 'Quads' },
      { id: 'lb-4', name: 'Goblet Squat', sets: 3, repsOrDuration: '12', muscleGroup: 'Quads' },
      { id: 'lb-5', name: 'Seated Calf Raise', sets: 4, repsOrDuration: '15', muscleGroup: 'Calves' },
      { id: 'lb-6', name: 'Hanging Leg Raises', sets: 3, repsOrDuration: '10-15', muscleGroup: 'Abs' },
      { id: 'lb-7', name: 'Russian Twists', sets: 3, repsOrDuration: '20', muscleGroup: 'Core' },
      { id: 'lb-8', name: 'Vacuum Holds', sets: 3, repsOrDuration: '20-30 sec', muscleGroup: 'Core', isIsometric: true },
      { id: 'lb-9', name: 'Incline Walk Cardio', sets: 1, repsOrDuration: '15-20 min', muscleGroup: 'Cardio', isCardio: true },
    ],
  },

  // ─── REST + WALKING (Sunday) ──────────────────────────
  {
    id: 'rest',
    name: 'Rest + Walking',
    dayOfWeek: 0,
    emoji: '🧘',
    category: 'Rest',
    accentColor: '#64748B',
    exercises: [
      { id: 'r-1', name: 'Light Walking', sets: 1, repsOrDuration: '30-45 min', muscleGroup: 'Cardio', isCardio: true },
    ],
  },
];

// Helper to get today's workout
export function getTodaysWorkout(): WorkoutTemplate {
  const dayOfWeek = new Date().getDay();
  return WORKOUT_TEMPLATES.find(w => w.dayOfWeek === dayOfWeek)!;
}

// Helper to get workout by ID
export function getWorkoutById(id: string): WorkoutTemplate | undefined {
  return WORKOUT_TEMPLATES.find(w => w.id === id);
}

// Get total sets for a workout
export function getTotalSets(workout: WorkoutTemplate): number {
  return workout.exercises.reduce((sum, ex) => sum + (ex.isCardio ? 0 : ex.sets), 0);
}

// Get total exercises count (excluding cardio)
export function getLiftingExerciseCount(workout: WorkoutTemplate): number {
  return workout.exercises.filter(ex => !ex.isCardio).length;
}

// Category colors
export const CATEGORY_COLORS = {
  Push: '#3B82F6',
  Pull: '#22D3EE',
  Legs: '#8B5CF6',
  Rest: '#64748B',
} as const;

// Days of week labels
export const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const DAY_LABELS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
