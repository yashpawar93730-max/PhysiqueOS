// PhysiqueOS — Hydration Tracker Screen
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { GlassCard, GlowButton, CircularProgress } from '../components/ui';
import { useWaterStore } from '../store/trackingStores';
import { Ionicons } from '@expo/vector-icons';
import { hapticImpact } from '../utils/haptics';

export default function WaterTrackerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { dailyTotal, goal, addWater } = useWaterStore();

  const percentage = Math.min((dailyTotal / goal) * 100, 100);

  const handleAdd = async (amount: number) => {
    try {
      await hapticImpact('Medium');
    } catch {}
    addWater(amount);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hydration OS</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hydration Progress Circular Indicator */}
        <View style={styles.progressSection}>
          <CircularProgress
            progress={percentage}
            size={180}
            strokeWidth={12}
            color={COLORS.accent.cyan}
            value={`${dailyTotal} ml`}
            label="HYDRATION"
            sublabel={`Goal: ${goal}ml`}
          />
        </View>

        {/* Quick Add Buttons */}
        <Text style={styles.sectionHeader}>Quick Hydration Log</Text>
        <View style={styles.quickAddRow}>
          <TouchableOpacity
            onPress={() => handleAdd(250)}
            style={[styles.addCard, SHADOWS.glowSmall(COLORS.accent.cyan)]}
          >
            <Text style={styles.addIcon}>💧</Text>
            <Text style={styles.addLabel}>+250ml</Text>
            <Text style={styles.addSub}>Glass</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAdd(500)}
            style={[styles.addCard, SHADOWS.glowSmall(COLORS.accent.cyan)]}
          >
            <Text style={styles.addIcon}>💦</Text>
            <Text style={styles.addLabel}>+500ml</Text>
            <Text style={styles.addSub}>Bottle</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleAdd(1000)}
            style={[styles.addCard, SHADOWS.glowSmall(COLORS.accent.cyan)]}
          >
            <Text style={styles.addIcon}>🌊</Text>
            <Text style={styles.addLabel}>+1.0L</Text>
            <Text style={styles.addSub}>Flask</Text>
          </TouchableOpacity>
        </View>

        {/* Info card */}
        <GlassCard style={styles.infoCard} glowColor={COLORS.accent.cyan}>
          <View style={styles.infoRow}>
            <Ionicons name="information-circle-outline" size={20} color={COLORS.accent.cyan} />
            <Text style={styles.infoTitle}>Aesthetic Importance</Text>
          </View>
          <Text style={styles.infoDesc}>
            Adequate hydration is critical for muscle fullness, strength production, and metabolism regulation during fat loss phases.
          </Text>
        </GlassCard>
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
  headerBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.glass.surface,
    borderColor: COLORS.glass.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.full,
  },
  headerTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    color: COLORS.text.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  progressSection: {
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  sectionHeader: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  quickAddRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  addCard: {
    flex: 1,
    backgroundColor: COLORS.glass.surface,
    borderColor: COLORS.glass.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.xl,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    gap: 4,
  },
  addIcon: {
    fontSize: 24,
  },
  addLabel: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginTop: 4,
  },
  addSub: {
    fontSize: 10,
    color: COLORS.text.muted,
  },
  infoCard: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  infoDesc: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    lineHeight: 18,
  },
});
