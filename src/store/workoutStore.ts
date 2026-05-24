// PhysiqueOS — Workout State Store
import { create } from 'zustand';
import { Exercise, WorkoutTemplate, getTodaysWorkout } from '../constants/workouts';

export interface SetLog {
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
  isPR: boolean;
  durationSeconds?: number;
}

export interface ExerciseLog {
  exerciseId: string;
  exerciseName: string;
  muscleGroup: string;
  sets: SetLog[];
  isCompleted: boolean;
  previousBest?: { weight: number; reps: number };
  autoTarget?: { weight: number; reps: number };
}

interface WorkoutState {
  // Active session
  activeSessionId: number | null;
  activeWorkout: WorkoutTemplate | null;
  exerciseLogs: ExerciseLog[];
  currentExerciseIndex: number;
  workoutStartTime: number | null;
  isResting: boolean;
  restTimeRemaining: number;
  restTimerDuration: number;
  
  // Actions
  startWorkout: (workout: WorkoutTemplate, sessionId: number) => void;
  endWorkout: () => void;
  setCurrentExercise: (index: number) => void;
  updateSet: (exerciseIndex: number, setIndex: number, data: Partial<SetLog>) => void;
  completeSet: (exerciseIndex: number, setIndex: number) => void;
  startRest: (duration?: number) => void;
  tickRest: () => void;
  stopRest: () => void;
  setExercisePreviousBest: (exerciseIndex: number, best: { weight: number; reps: number } | undefined) => void;
  setExerciseAutoTarget: (exerciseIndex: number, target: { weight: number; reps: number } | null) => void;
  
  // Computed
  getCompletionPercentage: () => number;
  getTotalVolume: () => number;
  getCompletedSets: () => number;
  getTotalSets: () => number;
  getElapsedMinutes: () => number;
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  activeSessionId: null,
  activeWorkout: null,
  exerciseLogs: [],
  currentExerciseIndex: 0,
  workoutStartTime: null,
  isResting: false,
  restTimeRemaining: 0,
  restTimerDuration: 90,
  
  startWorkout: (workout, sessionId) => {
    const logs: ExerciseLog[] = workout.exercises
      .filter(ex => !ex.isCardio)
      .map(ex => ({
        exerciseId: ex.id,
        exerciseName: ex.name,
        muscleGroup: ex.muscleGroup,
        sets: Array.from({ length: ex.sets }, (_, i) => ({
          setNumber: i + 1,
          weight: 0,
          reps: 0,
          completed: false,
          isPR: false,
        })),
        isCompleted: false,
      }));
    
    set({
      activeSessionId: sessionId,
      activeWorkout: workout,
      exerciseLogs: logs,
      currentExerciseIndex: 0,
      workoutStartTime: Date.now(),
      isResting: false,
      restTimeRemaining: 0,
    });
  },
  
  endWorkout: () => set({
    activeSessionId: null,
    activeWorkout: null,
    exerciseLogs: [],
    currentExerciseIndex: 0,
    workoutStartTime: null,
    isResting: false,
    restTimeRemaining: 0,
  }),
  
  setCurrentExercise: (index) => set({ currentExerciseIndex: index }),
  
  updateSet: (exerciseIndex, setIndex, data) => set((state) => {
    const logs = [...state.exerciseLogs];
    const sets = [...logs[exerciseIndex].sets];
    sets[setIndex] = { ...sets[setIndex], ...data };
    logs[exerciseIndex] = { ...logs[exerciseIndex], sets };
    return { exerciseLogs: logs };
  }),
  
  completeSet: (exerciseIndex, setIndex) => set((state) => {
    const logs = [...state.exerciseLogs];
    const sets = [...logs[exerciseIndex].sets];
    sets[setIndex] = { ...sets[setIndex], completed: true };
    logs[exerciseIndex] = {
      ...logs[exerciseIndex],
      sets,
      isCompleted: sets.every(s => s.completed),
    };
    return { exerciseLogs: logs };
  }),
  
  startRest: (duration = 90) => set({ isResting: true, restTimeRemaining: duration, restTimerDuration: duration }),
  tickRest: () => set((s) => ({
    restTimeRemaining: Math.max(0, s.restTimeRemaining - 1),
    isResting: s.restTimeRemaining > 1,
  })),
  stopRest: () => set({ isResting: false, restTimeRemaining: 0 }),
  
  setExercisePreviousBest: (exerciseIndex, best) => set((state) => {
    const logs = [...state.exerciseLogs];
    logs[exerciseIndex] = { ...logs[exerciseIndex], previousBest: best };
    return { exerciseLogs: logs };
  }),
  
  setExerciseAutoTarget: (exerciseIndex, target) => set((state) => {
    const logs = [...state.exerciseLogs];
    logs[exerciseIndex] = { ...logs[exerciseIndex], autoTarget: target || undefined };
    return { exerciseLogs: logs };
  }),
  
  getCompletionPercentage: () => {
    const { exerciseLogs } = get();
    if (exerciseLogs.length === 0) return 0;
    const total = exerciseLogs.reduce((sum, ex) => sum + ex.sets.length, 0);
    const completed = exerciseLogs.reduce((sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0);
    return Math.round((completed / total) * 100);
  },
  
  getTotalVolume: () => {
    const { exerciseLogs } = get();
    return exerciseLogs.reduce((sum, ex) =>
      sum + ex.sets.filter(s => s.completed).reduce((s, set) => s + set.weight * set.reps, 0), 0
    );
  },
  
  getCompletedSets: () => {
    const { exerciseLogs } = get();
    return exerciseLogs.reduce((sum, ex) => sum + ex.sets.filter(s => s.completed).length, 0);
  },
  
  getTotalSets: () => {
    const { exerciseLogs } = get();
    return exerciseLogs.reduce((sum, ex) => sum + ex.sets.length, 0);
  },
  
  getElapsedMinutes: () => {
    const { workoutStartTime } = get();
    if (!workoutStartTime) return 0;
    return Math.round((Date.now() - workoutStartTime) / 60000);
  },
}));
