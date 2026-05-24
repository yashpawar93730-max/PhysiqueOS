// PhysiqueOS — Workout Tab Screen
// Browse workout templates, see history, start sessions
import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { WORKOUT_TEMPLATES, DAY_LABELS, getTotalSets, getLiftingExerciseCount, WorkoutTemplate } from '../../constants/workouts';
import { GlassCard, GlowButton, ProgressBar } from '../../components/ui';

export default function WorkoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());

  const todayWorkout = WORKOUT_TEMPLATES.find(w => w.dayOfWeek === selectedDay);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.screenTitle}>Workouts</Text>
      <Text style={styles.screenSubtitle}>Push / Pull / Legs System</Text>

      {/* Day Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.daySelector}
        contentContainerStyle={styles.daySelectorContent}
      >
        {DAY_LABELS.map((day, i) => {
          const workout = WORKOUT_TEMPLATES.find(w => w.dayOfWeek === i);
          const isSelected = selectedDay === i;
          const isToday = new Date().getDay() === i;
          return (
            <TouchableOpacity
              key={i}
              onPress={() => setSelectedDay(i)}
              activeOpacity={0.7}
              style={[
                styles.dayButton,
                isSelected && {
                  backgroundColor: `${workout?.accentColor || COLORS.accent.blue}20`,
                  borderColor: `${workout?.accentColor || COLORS.accent.blue}50`,
                },
              ]}
            >
              <Text style={[
                styles.dayButtonLabel,
                isSelected && { color: workout?.accentColor || COLORS.accent.blue },
              ]}>
                {day}
              </Text>
              {isToday && <View style={[styles.todayDot, { backgroundColor: COLORS.accent.blue }]} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Selected Workout Detail */}
      {todayWorkout && (
        <GlassCard style={styles.workoutDetail} glowColor={todayWorkout.accentColor}>
          <View style={styles.workoutDetailHeader}>
            <View>
              <View style={styles.workoutBadgeRow}>
                <View style={[styles.categoryPill, { backgroundColor: `${todayWorkout.accentColor}25` }]}>
                  <Text style={[styles.categoryPillText, { color: todayWorkout.accentColor }]}>
                    {todayWorkout.category}
                  </Text>
                </View>
                <Text style={styles.workoutEmoji}>{todayWorkout.emoji}</Text>
              </View>
              <Text style={styles.workoutName}>{todayWorkout.name}</Text>
              <Text style={styles.workoutMeta}>
                {getLiftingExerciseCount(todayWorkout)} exercises · {getTotalSets(todayWorkout)} sets
              </Text>
            </View>
          </View>

          {/* Exercise List Preview */}
          <View style={styles.exerciseList}>
            {todayWorkout.exercises.map((ex, i) => (
              <View key={ex.id} style={styles.exerciseRow}>
                <View style={styles.exerciseNumber}>
                  <Text style={[styles.exerciseNumberText, { color: todayWorkout.accentColor }]}>
                    {i + 1}
                  </Text>
                </View>
                <View style={styles.exerciseInfo}>
                  <Text style={styles.exerciseName}>{ex.name}</Text>
                  <Text style={styles.exerciseDetail}>
                    {ex.isCardio
                      ? ex.repsOrDuration
                      : `${ex.sets} × ${ex.repsOrDuration}`}
                    {ex.isIsometric ? ' (hold)' : ''}
                  </Text>
                </View>
                <View style={[styles.muscleTag, { backgroundColor: `${todayWorkout.accentColor}15` }]}>
                  <Text style={[styles.muscleTagText, { color: todayWorkout.accentColor }]}>
                    {ex.muscleGroup}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <GlowButton
            title="Start This Workout"
            onPress={() => router.push('/workout-session')}
            fullWidth
            icon={<Ionicons name="flash" size={18} color="#fff" />}
          />
        </GlassCard>
      )}

      {/* All Workouts Grid */}
      <Text style={styles.sectionTitle}>All Templates</Text>
      <View style={styles.templateGrid}>
        {WORKOUT_TEMPLATES.filter(w => w.category !== 'Rest').map((workout) => (
          <TouchableOpacity
            key={workout.id}
            activeOpacity={0.7}
            onPress={() => setSelectedDay(workout.dayOfWeek)}
            style={[
              styles.templateCard,
              { borderColor: `${workout.accentColor}25` },
              SHADOWS.glowSmall(workout.accentColor),
            ]}
          >
            <Text style={styles.templateEmoji}>{workout.emoji}</Text>
            <Text style={styles.templateName}>{workout.name}</Text>
            <Text style={[styles.templateCategory, { color: workout.accentColor }]}>
              {workout.category}
            </Text>
            <Text style={styles.templateMeta}>
              {getLiftingExerciseCount(workout)} ex · {getTotalSets(workout)} sets
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background.deep },
  content: { paddingHorizontal: SPACING.lg },
  screenTitle: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: '900',
    color: COLORS.text.primary,
    marginTop: SPACING.lg,
    letterSpacing: -0.5,
  },
  screenSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.muted,
    fontWeight: '500',
    marginTop: 4,
    marginBottom: SPACING.lg,
  },
  // Day selector
  daySelector: { marginBottom: SPACING.lg },
  daySelectorContent: { gap: 8 },
  dayButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    alignItems: 'center',
  },
  dayButtonLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.secondary,
  },
  todayDot: {
    width: 4, height: 4, borderRadius: 2, marginTop: 4,
  },
  // Workout detail
  workoutDetail: { marginBottom: SPACING.xl },
  workoutDetailHeader: { marginBottom: SPACING.lg },
  workoutBadgeRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8,
  },
  categoryPill: {
    paddingHorizontal: 10, paddingVertical: 3, borderRadius: BORDER_RADIUS.full,
  },
  categoryPillText: {
    fontSize: FONT_SIZES.xs, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase',
  },
  workoutEmoji: { fontSize: 20 },
  workoutName: {
    fontSize: FONT_SIZES['2xl'], fontWeight: '900', color: COLORS.text.primary, letterSpacing: -0.3,
  },
  workoutMeta: {
    fontSize: FONT_SIZES.sm, color: COLORS.text.muted, fontWeight: '500', marginTop: 4,
  },
  // Exercise list
  exerciseList: { marginBottom: SPACING.lg },
  exerciseRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  exerciseNumber: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  exerciseNumberText: { fontSize: FONT_SIZES.xs, fontWeight: '800' },
  exerciseInfo: { flex: 1 },
  exerciseName: {
    fontSize: FONT_SIZES.sm, fontWeight: '600', color: COLORS.text.primary,
  },
  exerciseDetail: {
    fontSize: FONT_SIZES.xs, color: COLORS.text.muted, fontWeight: '500', marginTop: 2,
  },
  muscleTag: {
    paddingHorizontal: 8, paddingVertical: 2, borderRadius: BORDER_RADIUS.full,
  },
  muscleTagText: { fontSize: 10, fontWeight: '700' },
  // Templates grid
  sectionTitle: {
    fontSize: FONT_SIZES.lg, fontWeight: '700', color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  templateGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm,
  },
  templateCard: {
    width: '48%',
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    gap: 4,
  },
  templateEmoji: { fontSize: 24, marginBottom: 4 },
  templateName: {
    fontSize: FONT_SIZES.sm, fontWeight: '700', color: COLORS.text.primary,
  },
  templateCategory: { fontSize: FONT_SIZES.xs, fontWeight: '800', letterSpacing: 0.5 },
  templateMeta: { fontSize: FONT_SIZES.xs, color: COLORS.text.muted, fontWeight: '500' },
});
