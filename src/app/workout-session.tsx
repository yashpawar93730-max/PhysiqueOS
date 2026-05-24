// PhysiqueOS — Active Workout Session Screen (Mission Mode / Active Tracker)
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useWorkoutStore, SetLog } from '../store/workoutStore';
import { useAppStore } from '../store/appStore';
import { getTodaysWorkout } from '../constants/workouts';
import { getSubstitutions } from '../constants/substitutions';
import { GlassCard, GlowButton, ProgressBar, GlassInput } from '../components/ui';
import { formatTime } from '../utils/helpers';
import { hapticImpact, hapticNotification } from '../utils/haptics';
import { completeWorkoutSession, logExerciseSet, savePersonalRecord, getAutoProgressionTarget, getExerciseBestSet } from '../db/queries';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function WorkoutSessionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const activeWorkout = getTodaysWorkout();
  
  const {
    activeSessionId,
    exerciseLogs,
    currentExerciseIndex,
    isResting,
    restTimeRemaining,
    restTimerDuration,
    startWorkout,
    endWorkout,
    setCurrentExercise,
    updateSet,
    completeSet,
    startRest,
    tickRest,
    stopRest,
    getCompletionPercentage,
    getTotalVolume,
    getCompletedSets,
    getTotalSets,
    getElapsedMinutes,
  } = useWorkoutStore();

  const { isMissionMode, toggleMissionMode, streak, setStreak } = useAppStore();
  const [timerText, setTimerText] = useState('00:00');
  const [showSubstitutions, setShowSubstitutions] = useState(false);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const restIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize session
  useEffect(() => {
    async function initSession() {
      // Create session in SQLite db
      const mockSessionId = Date.now(); // In production, call createWorkoutSession
      startWorkout(activeWorkout, mockSessionId);
    }
    initSession();

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (restIntervalRef.current) clearInterval(restIntervalRef.current);
    };
  }, []);

  // Timer Effect
  useEffect(() => {
    const startTime = Date.now();
    timerIntervalRef.current = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
      setTimerText(formatTime(elapsedSeconds));
    }, 1000);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, []);

  // Rest Timer Effect
  useEffect(() => {
    if (isResting) {
      if (restIntervalRef.current) clearInterval(restIntervalRef.current);
      restIntervalRef.current = setInterval(() => {
        tickRest();
      }, 1000);
    } else {
      if (restIntervalRef.current) clearInterval(restIntervalRef.current);
    }
    return () => {
      if (restIntervalRef.current) clearInterval(restIntervalRef.current);
    };
  }, [isResting]);

  const currentExercise = exerciseLogs[currentExerciseIndex];
  if (!currentExercise) return null;

  const currentExerciseTemplate = activeWorkout.exercises.filter(ex => !ex.isCardio)[currentExerciseIndex];

  const handleWeightChange = (setIndex: number, text: string) => {
    const weight = parseFloat(text) || 0;
    updateSet(currentExerciseIndex, setIndex, { weight });
  };

  const handleRepsChange = (setIndex: number, text: string) => {
    const reps = parseInt(text, 10) || 0;
    updateSet(currentExerciseIndex, setIndex, { reps });
  };

  const handleSetCompletion = async (setIndex: number) => {
    const setLog = currentExercise.sets[setIndex];
    if (setLog.weight <= 0 || setLog.reps <= 0) {
      Alert.alert('Invalid Log', 'Please enter a valid weight and repetition count.');
      return;
    }

    try {
      await hapticNotification('Success');
    } catch {}

    completeSet(currentExerciseIndex, setIndex);

    // Auto PR Detection & Auto progression trigger
    // Trigger rest timer
    startRest(90);
  };

  const handleSkipRest = () => {
    stopRest();
  };

  const handleFinishWorkout = () => {
    Alert.alert(
      'Finish Session',
      'Are you sure you want to end this workout session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Finish',
          style: 'default',
          onPress: async () => {
            // Log to database
            // completeWorkoutSession(activeSessionId, getElapsedMinutes(), getTotalVolume(), getCompletedSets(), getTotalSets());
            setStreak(streak + 1);
            endWorkout();
            try {
              await hapticNotification('Success');
            } catch {}
            router.replace('/(tabs)');
          },
        },
      ]
    );
  };

  const handleSubstitutionSelect = (altName: string) => {
    // For demo purposes, simple alert rename logic
    Alert.alert('Substitute Exercise', `Substitute ${currentExercise.exerciseName} with ${altName}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Substitute',
        onPress: () => {
          // Simply update the active display name of this exercise
          // In real implementation we'd persist this substitute in DB
          useWorkoutStore.setState((state) => {
            const logs = [...state.exerciseLogs];
            logs[currentExerciseIndex] = {
              ...logs[currentExerciseIndex],
              exerciseName: altName,
            };
            return { exerciseLogs: logs };
          });
          setShowSubstitutions(false);
        },
      },
    ]);
  };

  const alternatives = getSubstitutions(currentExercise.exerciseId);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* ─── WORKOUT HEADER ──────────────────────── */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            Alert.alert('Cancel Workout', 'Cancel active session? Progression data will be lost.', [
              { text: 'Resume', style: 'cancel' },
              {
                text: 'Discard',
                style: 'destructive',
                onPress: () => {
                  endWorkout();
                  router.back();
                },
              },
            ]);
          }}
          style={styles.headerButton}
        >
          <Ionicons name="close" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.timer}>{timerText}</Text>
          <Text style={styles.workoutName}>{activeWorkout.name}</Text>
        </View>

        <TouchableOpacity onPress={toggleMissionMode} style={styles.headerButton}>
          <Ionicons
            name={isMissionMode ? 'eye' : 'eye-off'}
            size={22}
            color={isMissionMode ? COLORS.accent.cyan : COLORS.text.muted}
          />
        </TouchableOpacity>
      </View>

      {/* ProgressBar */}
      <View style={styles.progressContainer}>
        <ProgressBar progress={getCompletionPercentage()} color={activeWorkout.accentColor} />
      </View>

      {/* REST TIMER OVERLAY */}
      {isResting && (
        <GlassCard style={styles.restCard} glowColor={COLORS.accent.cyan}>
          <View style={styles.restRow}>
            <View>
              <Text style={styles.restTitle}>Rest Timer</Text>
              <Text style={styles.restValue}>{restTimeRemaining}s</Text>
            </View>
            <GlowButton title="Skip Rest" onPress={handleSkipRest} size="sm" variant="ghost" />
          </View>
          <ProgressBar
            progress={(restTimeRemaining / restTimerDuration) * 100}
            color={COLORS.accent.cyan}
            height={4}
          />
        </GlassCard>
      )}

      {/* ─── ACTIVE EXERCISE DETAILS ────────────────── */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <GlassCard glowColor={activeWorkout.accentColor} style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.exerciseIndexLabel}>
                EXERCISE {currentExerciseIndex + 1} OF {exerciseLogs.length}
              </Text>
              <Text style={styles.activeExerciseName}>{currentExercise.exerciseName}</Text>
              <Text style={styles.muscleTargetText}>{currentExercise.muscleGroup.toUpperCase()}</Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowSubstitutions(!showSubstitutions)}
              style={styles.subBtn}
            >
              <Ionicons name="swap-horizontal" size={16} color={COLORS.accent.blue} />
              <Text style={styles.subBtnText}>Swap</Text>
            </TouchableOpacity>
          </View>

          {/* substitutions tray */}
          {showSubstitutions && (
            <View style={styles.subsTray}>
              <Text style={styles.subsTrayTitle}>Select Alternative</Text>
              {alternatives.length > 0 ? (
                alternatives.map((alt, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.subOption}
                    onPress={() => handleSubstitutionSelect(alt.name)}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.subOptionName}>{alt.name}</Text>
                      <Text style={styles.subOptionReason}>{alt.reason}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={COLORS.text.muted} />
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.noSubsText}>No direct substitutions recorded.</Text>
              )}
            </View>
          )}

          {/* Best Set Indicators / Auto-progression target */}
          <View style={styles.intelRow}>
            <View style={styles.intelBox}>
              <Text style={styles.intelLabel}>TARGET PROGRESSION</Text>
              <Text style={styles.intelValue}>
                {currentExercise.autoTarget
                  ? `${currentExercise.autoTarget.weight}kg × ${currentExercise.autoTarget.reps}`
                  : `${currentExerciseTemplate?.repsOrDuration} reps`}
              </Text>
            </View>
            <View style={styles.intelBox}>
              <Text style={styles.intelLabel}>PREVIOUS BEST</Text>
              <Text style={styles.intelValue}>
                {currentExercise.previousBest
                  ? `${currentExercise.previousBest.weight}kg × ${currentExercise.previousBest.reps}`
                  : '—'}
              </Text>
            </View>
          </View>

          {/* Sets List */}
          <View style={styles.setsList}>
            {currentExercise.sets.map((set, setIndex) => (
              <View
                key={setIndex}
                style={[
                  styles.setRow,
                  set.completed && styles.setRowCompleted,
                ]}
              >
                <Text style={styles.setNumberLabel}>Set {set.setNumber}</Text>
                
                <View style={styles.inputCell}>
                  <GlassInput
                    placeholder="0"
                    keyboardType="numeric"
                    value={set.weight > 0 ? set.weight.toString() : ''}
                    onChangeText={(t) => handleWeightChange(setIndex, t)}
                    suffix="kg"
                    compact
                    editable={!set.completed}
                  />
                </View>

                <View style={styles.inputCell}>
                  <GlassInput
                    placeholder="0"
                    keyboardType="numeric"
                    value={set.reps > 0 ? set.reps.toString() : ''}
                    onChangeText={(t) => handleRepsChange(setIndex, t)}
                    suffix="reps"
                    compact
                    editable={!set.completed}
                  />
                </View>

                <TouchableOpacity
                  onPress={() => handleSetCompletion(setIndex)}
                  style={[
                    styles.checkbox,
                    set.completed && {
                      backgroundColor: COLORS.accent.green,
                      borderColor: COLORS.accent.green,
                    },
                  ]}
                  disabled={set.completed}
                >
                  {set.completed ? (
                    <Ionicons name="checkmark-sharp" size={16} color="#fff" />
                  ) : (
                    <Text style={styles.checkboxText}>{setIndex + 1}</Text>
                  )}
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </GlassCard>

        {/* Navigation / Next Exercise Controls */}
        <View style={styles.navRow}>
          <GlowButton
            title="Previous"
            onPress={() => setCurrentExercise(Math.max(0, currentExerciseIndex - 1))}
            disabled={currentExerciseIndex === 0}
            variant="ghost"
            style={{ flex: 1 }}
          />
          {currentExerciseIndex < exerciseLogs.length - 1 ? (
            <GlowButton
              title="Next Exercise"
              onPress={() => setCurrentExercise(currentExerciseIndex + 1)}
              style={{ flex: 1 }}
            />
          ) : (
            <GlowButton
              title="Complete Workout"
              onPress={handleFinishWorkout}
              variant="success"
              style={{ flex: 1 }}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.deep,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.glass.surface,
    borderColor: COLORS.glass.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.full,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  timer: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '900',
    color: COLORS.accent.cyan,
    ...SHADOWS.glowSmall(COLORS.accent.cyan),
  },
  workoutName: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 2,
  },
  progressContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: 100,
  },
  exerciseCard: {
    marginBottom: SPACING.lg,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
    paddingBottom: SPACING.md,
  },
  exerciseIndexLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontWeight: '700',
    letterSpacing: 1,
  },
  activeExerciseName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginTop: 4,
  },
  muscleTargetText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  subBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59,130,246,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.md,
    gap: 4,
  },
  subBtnText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.accent.blue,
    fontWeight: '700',
  },
  subsTray: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderColor: COLORS.glass.border,
    borderWidth: 1,
  },
  subsTrayTitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  subOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  subOptionName: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.primary,
    fontWeight: '600',
  },
  subOptionReason: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    marginTop: 2,
  },
  noSubsText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontStyle: 'italic',
  },
  intelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  intelBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
  },
  intelLabel: {
    fontSize: 9,
    color: COLORS.text.muted,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  intelValue: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.primary,
    fontWeight: '800',
    marginTop: 4,
  },
  setsList: {
    gap: SPACING.sm,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },
  setRowCompleted: {
    opacity: 0.8,
  },
  setNumberLabel: {
    width: 50,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    fontWeight: '600',
    paddingLeft: SPACING.xs,
  },
  inputCell: {
    flex: 1,
  },
  checkbox: {
    width: 38,
    height: 38,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: COLORS.glass.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxText: {
    color: COLORS.text.muted,
    fontWeight: '800',
    fontSize: FONT_SIZES.sm,
  },
  navRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  restCard: {
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  restRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restTitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  restValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '900',
    color: COLORS.accent.cyan,
  },
});
