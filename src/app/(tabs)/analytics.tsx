// PhysiqueOS — Advanced Analytics Screen
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { GlassCard, StatChip } from '../../components/ui';
import { Ionicons } from '@expo/vector-icons';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const [activeMetric, setActiveMetric] = useState<'strength' | 'volume' | 'recomp'>('strength');

  // Dummy progression data
  const strengthData = {
    labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'],
    datasets: [
      {
        data: [20, 22.5, 22.5, 25, 25, 27.5], // Incline Dumbbell Press weight
        color: (opacity = 1) => `rgba(34, 211, 238, ${opacity})`, // Cyan
        strokeWidth: 3,
      },
    ],
  };

  const volumeData = {
    labels: ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Abs'],
    datasets: [
      {
        data: [10, 11, 13, 12, 16, 9], // Sets per week
      },
    ],
  };

  const recompData = {
    labels: ['Apr', 'May'],
    datasets: [
      {
        data: [82, 80], // Weight (kg)
        color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`, // Purple
      },
      {
        data: [88, 85], // Waist (cm)
        color: (opacity = 1) => `rgba(34, 211, 238, ${opacity})`, // Cyan
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: '#0A1020',
    backgroundGradientTo: '#0F172A',
    backgroundGradientToOpacity: 0.5,
    backgroundGradientFromOpacity: 0.5,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.55,
    useShadowColorFromDataset: false,
    decimalPlaces: 1,
    gridLineColor: 'rgba(255,255,255,0.05)',
    labelColor: () => COLORS.text.muted,
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.screenTitle}>Intelligence</Text>
      <Text style={styles.screenSubtitle}>Physique & Strength Engine</Text>

      {/* Tabs */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          onPress={() => setActiveMetric('strength')}
          style={[styles.tabButton, activeMetric === 'strength' && styles.tabButtonActive]}
        >
          <Text
            style={[
              styles.tabText,
              activeMetric === 'strength' && { color: COLORS.accent.cyan },
            ]}
          >
            Strength
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveMetric('volume')}
          style={[styles.tabButton, activeMetric === 'volume' && styles.tabButtonActive]}
        >
          <Text
            style={[
              styles.tabText,
              activeMetric === 'volume' && { color: COLORS.accent.blue },
            ]}
          >
            Volume
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveMetric('recomp')}
          style={[styles.tabButton, activeMetric === 'recomp' && styles.tabButtonActive]}
        >
          <Text
            style={[
              styles.tabText,
              activeMetric === 'recomp' && { color: COLORS.accent.purple },
            ]}
          >
            Recomp
          </Text>
        </TouchableOpacity>
      </View>

      {/* Primary Chart Glass Card */}
      <GlassCard glowColor={
        activeMetric === 'strength'
          ? COLORS.accent.cyan
          : activeMetric === 'volume'
          ? COLORS.accent.blue
          : COLORS.accent.purple
      } style={styles.chartCard}>
        {activeMetric === 'strength' && (
          <View>
            <View style={styles.chartHeader}>
              <View>
                <Text style={styles.chartTitle}>Incline Dumbbell Press</Text>
                <Text style={styles.chartSub}>Estimated 1RM: 34kg</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>+12.5% Strength</Text>
              </View>
            </View>
            <LineChart
              data={strengthData}
              width={SCREEN_WIDTH - 64}
              height={200}
              chartConfig={{
                ...chartConfig,
                color: (opacity = 1) => `rgba(34, 211, 238, ${opacity})`,
              }}
              bezier
              style={styles.chart}
            />
          </View>
        )}

        {activeMetric === 'volume' && (
          <View>
            <View style={styles.chartHeader}>
              <View>
                <Text style={styles.chartTitle}>Weekly Work Sets</Text>
                <Text style={styles.chartSub}>Total Target: 70 Sets/Week</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
                <Text style={[styles.badgeText, { color: COLORS.accent.blue }]}>Optimal Volume</Text>
              </View>
            </View>
            <BarChart
              data={volumeData}
              width={SCREEN_WIDTH - 64}
              height={200}
              yAxisLabel=""
              yAxisSuffix=""
              chartConfig={{
                ...chartConfig,
                color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
              }}
              style={styles.chart}
            />
          </View>
        )}

        {activeMetric === 'recomp' && (
          <View>
            <View style={styles.chartHeader}>
              <View>
                <Text style={styles.chartTitle}>Waist Reduction vs Weight</Text>
                <Text style={styles.chartSub}>Body Recomposition Trend</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
                <Text style={[styles.badgeText, { color: COLORS.accent.purple }]}>Skinny-Fat Recomp</Text>
              </View>
            </View>
            <LineChart
              data={recompData}
              width={SCREEN_WIDTH - 64}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
        )}
      </GlassCard>

      {/* Detailed Insights list */}
      <Text style={styles.sectionHeader}>Muscle Load Allocation</Text>
      <GlassCard style={styles.insightsCard}>
        <View style={styles.statDetailRow}>
          <View style={styles.statIconContainer}>
            <Text style={styles.statIcon}>🔱</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statName}>Shoulders (Lateral Delt Focus)</Text>
            <Text style={styles.statDetails}>18 Sets · Ideal frequency</Text>
          </View>
          <Text style={[styles.statProgression, { color: COLORS.accent.green }]}>↑ 15%</Text>
        </View>

        <View style={styles.statDetailRow}>
          <View style={styles.statIconContainer}>
            <Text style={styles.statIcon}>🔥</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statName}>Chest (Incline Press Focus)</Text>
            <Text style={styles.statDetails}>14 Sets · Progression targets hit</Text>
          </View>
          <Text style={[styles.statProgression, { color: COLORS.accent.green }]}>↑ 8%</Text>
        </View>

        <View style={styles.statDetailRow}>
          <View style={styles.statIconContainer}>
            <Text style={styles.statIcon}>💪</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.statName}>Upper/Mid Back Focus</Text>
            <Text style={styles.statDetails}>15 Sets · Volume maintained</Text>
          </View>
          <Text style={[styles.statProgression, { color: COLORS.text.muted }]}>—</Text>
        </View>
      </GlassCard>

      {/* Personal Records Cards */}
      <Text style={styles.sectionHeader}>Personal Records (PR)</Text>
      <View style={styles.prGrid}>
        <GlassCard style={styles.prCard} glowColor={COLORS.accent.cyan}>
          <Text style={styles.prLabel}>Incline Dumbbell Press</Text>
          <Text style={styles.prValue}>27.5kg</Text>
          <Text style={styles.prSub}>8 Reps · New PR</Text>
        </GlassCard>
        <GlassCard style={styles.prCard} glowColor={COLORS.accent.purple}>
          <Text style={styles.prLabel}>Barbell Squat</Text>
          <Text style={styles.prValue}>95kg</Text>
          <Text style={styles.prSub}>6 Reps · Consistent</Text>
        </GlassCard>
      </View>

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
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.glass.surface,
    borderColor: COLORS.glass.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.lg,
    padding: 4,
    marginBottom: SPACING.lg,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.md,
  },
  tabButtonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  tabText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.muted,
  },
  chartCard: {
    marginBottom: SPACING.xl,
    paddingHorizontal: 0,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  chartTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    color: COLORS.text.primary,
  },
  chartSub: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    marginTop: 2,
  },
  badge: {
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
  },
  badgeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.accent.cyan,
    fontWeight: '700',
  },
  chart: {
    marginVertical: 8,
    borderRadius: BORDER_RADIUS.xl,
  },
  sectionHeader: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  insightsCard: {
    marginBottom: SPACING.xl,
    gap: SPACING.md,
  },
  statDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  statIconContainer: {
    width: 36,
    height: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderColor: COLORS.glass.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIcon: {
    fontSize: 16,
  },
  statName: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  statDetails: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    marginTop: 2,
  },
  statProgression: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '800',
  },
  prGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  prCard: {
    flex: 1,
    padding: SPACING.md,
    alignItems: 'center',
  },
  prLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontWeight: '600',
    textAlign: 'center',
  },
  prValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '900',
    color: COLORS.text.primary,
    marginTop: SPACING.xs,
    marginBottom: 2,
  },
  prSub: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
  },
});
