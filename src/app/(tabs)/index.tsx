// PhysiqueOS — Dashboard Screen (Home)
// The nerve center — Today's workout, stats, physique score, heatmap
import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  RefreshControl, Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, SHADOWS, BORDER_RADIUS } from '../../constants/theme';
import { getTodaysWorkout, getTotalSets, getLiftingExerciseCount, DAY_LABELS_FULL, CATEGORY_COLORS } from '../../constants/workouts';
import { GlassCard, GlowButton, CircularProgress, StatChip, ProgressBar, Heatmap } from '../../components/ui';
import { useAppStore } from '../../store/appStore';
import { useWaterStore } from '../../store/trackingStores';
import { getGreeting, getDayName, formatDate } from '../../utils/helpers';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { streak, physiqueScore, recoveryScore } = useAppStore();
  const { dailyTotal, goal: waterGoal } = useWaterStore();
  const [refreshing, setRefreshing] = useState(false);
  const [heatmapData] = useState<Record<string, number>>(() => {
    // Generate mock heatmap data for visual demo
    const data: Record<string, number> = {};
    const today = new Date();
    for (let i = 0; i < 84; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      if (d.getDay() !== 0) { // not Sunday
        data[dateStr] = Math.random() > 0.3 ? 1 : 0;
      }
    }
    return data;
  });

  const todayWorkout = getTodaysWorkout();
  const totalSets = getTotalSets(todayWorkout);
  const exerciseCount = getLiftingExerciseCount(todayWorkout);
  const waterPercent = Math.round((dailyTotal / waterGoal) * 100);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  const handleStartWorkout = () => {
    router.push('/workout-session');
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={COLORS.accent.blue}
          colors={[COLORS.accent.blue]}
        />
      }
    >
      {/* ─── HEADER ──────────────────────────────── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.dateText}>
            {getDayName()} · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.streakBadge}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={styles.streakCount}>{streak}</Text>
          </View>
        </View>
      </View>

      {/* ─── PHYSIQUE SCORE ──────────────────────── */}
      <GlassCard style={styles.scoreCard} glowColor={COLORS.accent.cyan}>
        <View style={styles.scoreContent}>
          <CircularProgress
            progress={physiqueScore || 72}
            size={100}
            strokeWidth={8}
            color={COLORS.accent.cyan}
            value={`${physiqueScore || 72}`}
            label="PHYSIQUE"
            sublabel="SCORE"
          />
          <View style={styles.scoreDetails}>
            <Text style={styles.scoreTitle}>Transformation Status</Text>
            <View style={styles.scoreRow}>
              <View style={styles.scoreMeta}>
                <Text style={styles.scoreMetaLabel}>Recovery</Text>
                <Text style={[styles.scoreMetaValue, { color: COLORS.accent.green }]}>
                  {recoveryScore || 78}%
                </Text>
              </View>
              <View style={styles.scoreMeta}>
                <Text style={styles.scoreMetaLabel}>Streak</Text>
                <Text style={[styles.scoreMetaValue, { color: COLORS.accent.orange }]}>
                  {streak || 12} days
                </Text>
              </View>
            </View>
            <ProgressBar
              progress={physiqueScore || 72}
              color={COLORS.accent.cyan}
              height={4}
            />
          </View>
        </View>
      </GlassCard>

      {/* ─── TODAY'S WORKOUT HERO ────────────────── */}
      <TouchableOpacity activeOpacity={0.85} onPress={handleStartWorkout}>
        <LinearGradient
          colors={[`${todayWorkout.accentColor}20`, `${todayWorkout.accentColor}08`, COLORS.glass.surface]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.heroCard, SHADOWS.glow(todayWorkout.accentColor)]}
        >
          <View style={styles.heroHeader}>
            <View style={[styles.categoryBadge, { backgroundColor: `${todayWorkout.accentColor}25` }]}>
              <Text style={[styles.categoryText, { color: todayWorkout.accentColor }]}>
                {todayWorkout.category.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.heroEmoji}>{todayWorkout.emoji}</Text>
          </View>
          <Text style={styles.heroTitle}>{todayWorkout.name}</Text>
          <Text style={styles.heroSubtitle}>
            {exerciseCount} exercises · {totalSets} sets
          </Text>
          <View style={styles.heroFooter}>
            <GlowButton
              title="Start Workout"
              onPress={handleStartWorkout}
              size="md"
              icon={<Ionicons name="play" size={18} color="#fff" />}
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* ─── QUICK STATS ────────────────────────── */}
      <View style={styles.statsRow}>
        <StatChip
          icon="💧"
          label="Water"
          value={`${(dailyTotal / 1000).toFixed(1)}L`}
          color={COLORS.accent.cyan}
          subtitle={`/ ${waterGoal / 1000}L`}
        />
        <StatChip
          icon="🥩"
          label="Protein"
          value="120g"
          color={COLORS.accent.purple}
          subtitle="/ 150g"
        />
        <StatChip
          icon="👟"
          label="Steps"
          value="6.2k"
          color={COLORS.accent.green}
          subtitle="/ 10k"
        />
        <StatChip
          icon="🔥"
          label="Cals"
          value="1,850"
          color={COLORS.accent.orange}
          subtitle="/ 2,200"
        />
      </View>

      {/* ─── WEEKLY OVERVIEW ─────────────────────── */}
      <GlassCard style={styles.weekCard}>
        <Text style={styles.sectionTitle}>This Week</Text>
        <View style={styles.weekDays}>
          {DAY_LABELS_FULL.map((day, i) => {
            const isToday = new Date().getDay() === i;
            const isPast = i < new Date().getDay();
            const isRest = i === 0;
            const completed = isPast && !isRest;
            return (
              <View key={i} style={styles.weekDay}>
                <Text style={[
                  styles.weekDayLabel,
                  isToday && { color: COLORS.accent.blue, fontWeight: '700' },
                ]}>
                  {day.slice(0, 3)}
                </Text>
                <View style={[
                  styles.weekDayDot,
                  isToday && { backgroundColor: COLORS.accent.blue, ...SHADOWS.glowSmall(COLORS.accent.blue) },
                  completed && { backgroundColor: COLORS.accent.green },
                  isRest && { backgroundColor: COLORS.text.muted, opacity: 0.3 },
                  !isToday && !completed && !isRest && { backgroundColor: 'rgba(255,255,255,0.1)' },
                ]} />
              </View>
            );
          })}
        </View>
      </GlassCard>

      {/* ─── CONSISTENCY HEATMAP ─────────────────── */}
      <GlassCard style={styles.heatmapCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Consistency</Text>
          <Text style={styles.sectionMeta}>Last 12 weeks</Text>
        </View>
        <Heatmap data={heatmapData} weeks={12} color={COLORS.accent.blue} />
      </GlassCard>

      {/* ─── QUICK ACTIONS ───────────────────────── */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.quickAction, { borderColor: `${COLORS.accent.cyan}30` }]}
          onPress={() => router.push('/water')}
          activeOpacity={0.7}
        >
          <Text style={styles.quickActionIcon}>💧</Text>
          <Text style={styles.quickActionLabel}>Water</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickAction, { borderColor: `${COLORS.accent.purple}30` }]}
          onPress={() => router.push('/supplements')}
          activeOpacity={0.7}
        >
          <Text style={styles.quickActionIcon}>💊</Text>
          <Text style={styles.quickActionLabel}>Supps</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickAction, { borderColor: `${COLORS.accent.green}30` }]}
          onPress={() => router.push('/(tabs)/progress')}
          activeOpacity={0.7}
        >
          <Text style={styles.quickActionIcon}>📏</Text>
          <Text style={styles.quickActionLabel}>Measure</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickAction, { borderColor: `${COLORS.accent.orange}30` }]}
          onPress={() => router.push('/(tabs)/analytics')}
          activeOpacity={0.7}
        >
          <Text style={styles.quickActionIcon}>📊</Text>
          <Text style={styles.quickActionLabel}>Stats</Text>
        </TouchableOpacity>
      </View>

      {/* ─── MISSED SESSIONS ACCOUNTABILITY ──────── */}
      <GlassCard style={styles.accountabilityCard} glowColor={COLORS.accent.orange}>
        <View style={styles.accountabilityRow}>
          <View>
            <Text style={styles.accountabilityTitle}>Weekly Adherence</Text>
            <Text style={styles.accountabilityValue}>5 / 6 sessions</Text>
          </View>
          <CircularProgress
            progress={83}
            size={52}
            strokeWidth={5}
            color={COLORS.accent.green}
            showPercentage
          />
        </View>
      </GlassCard>

      {/* Bottom spacer for floating tab bar */}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.deep,
  },
  content: {
    paddingHorizontal: SPACING.lg,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  greeting: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: '800',
    color: COLORS.text.primary,
    letterSpacing: -0.5,
  },
  dateText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.muted,
    fontWeight: '500',
    marginTop: 4,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245,158,11,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.25)',
  },
  streakEmoji: { fontSize: 16 },
  streakCount: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    color: COLORS.accent.orange,
    marginLeft: 4,
  },
  // Physique Score
  scoreCard: {
    marginBottom: SPACING.lg,
  },
  scoreContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
  },
  scoreDetails: {
    flex: 1,
  },
  scoreTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: SPACING.xl,
    marginBottom: 12,
  },
  scoreMeta: {},
  scoreMetaLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  scoreMetaValue: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    marginTop: 2,
  },
  // Hero Card
  heroCard: {
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    marginBottom: SPACING.lg,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
  },
  categoryText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '800',
    letterSpacing: 1,
  },
  heroEmoji: {
    fontSize: 28,
  },
  heroTitle: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: '900',
    color: COLORS.text.primary,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    fontWeight: '500',
    marginBottom: SPACING.lg,
  },
  heroFooter: {
    alignItems: 'flex-start',
  },
  // Quick Stats
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  // Week card
  weekCard: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionMeta: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontWeight: '500',
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weekDay: {
    alignItems: 'center',
    gap: 8,
  },
  weekDayLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontWeight: '500',
  },
  weekDayDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Heatmap
  heatmapCard: {
    marginBottom: SPACING.lg,
  },
  // Quick Actions
  quickActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  quickAction: {
    flex: 1,
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 6,
  },
  quickActionIcon: { fontSize: 22 },
  quickActionLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  // Accountability
  accountabilityCard: {
    marginBottom: SPACING.lg,
  },
  accountabilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accountabilityTitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    fontWeight: '500',
    marginBottom: 4,
  },
  accountabilityValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.text.primary,
  },
});
