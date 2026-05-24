// PhysiqueOS — Onboarding Setup Flow
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { GlassCard, GlowButton, GlassInput } from '../components/ui';
import { useAppStore } from '../store/appStore';
import { hapticImpact } from '../utils/haptics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { setOnboarded } = useAppStore();
  const [step, setStep] = useState(1);

  // Form selections
  const [selectedGoal, setSelectedGoal] = useState<'recomp' | 'cut' | 'bulk'>('recomp');
  const [weight, setWeight] = useState('');
  const [waist, setWaist] = useState('');

  const handleNext = async () => {
    try {
      await hapticImpact('Medium');
    } catch {}

    if (step === 1) {
      setStep(2);
    } else {
      // Validate inputs
      if (!weight || !waist) {
        alert('Please fill out all metric fields to initialize your recomposition.');
        return;
      }
      setOnboarded(true);
      router.replace('/(tabs)');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Indicator */}
      <View style={styles.indicatorContainer}>
        <View style={[styles.indicator, step >= 1 && styles.indicatorActive]} />
        <View style={[styles.indicator, step >= 2 && styles.indicatorActive]} />
      </View>

      {step === 1 ? (
        <View style={styles.stepContainer}>
          <Text style={styles.heroTitle}>Select Your Operating Goal</Text>
          <Text style={styles.heroSub}>
            Choose how PhysiqueOS will tune your auto-progression & target calories.
          </Text>

          <View style={styles.goalList}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSelectedGoal('recomp')}
              style={[
                styles.goalOption,
                selectedGoal === 'recomp' && styles.goalOptionActive,
              ]}
            >
              <Text style={styles.goalIcon}>⚡</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.goalTitle}>Body Recomposition</Text>
                <Text style={styles.goalDesc}>Lose belly fat while building lean muscle simultaneously.</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSelectedGoal('cut')}
              style={[
                styles.goalOption,
                selectedGoal === 'cut' && styles.goalOptionActive,
              ]}
            >
              <Text style={styles.goalIcon}>🔥</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.goalTitle}>Lean Aesthetics Cut</Text>
                <Text style={styles.goalDesc}>Prioritize fat loss to reveal muscle definition.</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSelectedGoal('bulk')}
              style={[
                styles.goalOption,
                selectedGoal === 'bulk' && styles.goalOptionActive,
              ]}
            >
              <Text style={styles.goalIcon}>💪</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.goalTitle}>Controlled Size Bulk</Text>
                <Text style={styles.goalDesc}>Lean muscle accumulation with minimal fat gain.</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.stepContainer}>
          <Text style={styles.heroTitle}>Set Your Base Metrics</Text>
          <Text style={styles.heroSub}>
            Baseline measurements are vital to calculate your daily transformation velocity.
          </Text>

          <GlassCard style={styles.metricsForm}>
            <GlassInput
              label="Starting Weight"
              placeholder="e.g. 80.5"
              keyboardType="numeric"
              value={weight}
              onChangeText={setWeight}
              suffix="kg"
            />

            <GlassInput
              label="Starting Waist"
              placeholder="e.g. 88.0"
              keyboardType="numeric"
              value={waist}
              onChangeText={setWaist}
              suffix="cm"
            />
          </GlassCard>
        </View>
      )}

      {/* Button */}
      <View style={styles.footer}>
        <GlowButton
          title={step === 1 ? 'Continue System Setup' : 'Activate Operating System'}
          onPress={handleNext}
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.deep,
    paddingHorizontal: SPACING.xl,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: SPACING.xl,
    marginBottom: SPACING.lg,
  },
  indicator: {
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.glass.surface,
  },
  indicatorActive: {
    backgroundColor: COLORS.accent.blue,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: '900',
    color: COLORS.text.primary,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.md,
  },
  goalList: {
    gap: SPACING.md,
  },
  goalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glass.surface,
    borderColor: COLORS.glass.border,
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.md,
    gap: SPACING.md,
  },
  goalOptionActive: {
    borderColor: COLORS.accent.blue,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  goalIcon: {
    fontSize: 28,
  },
  goalTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '850',
    color: COLORS.text.primary,
  },
  goalDesc: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    marginTop: 4,
    lineHeight: 16,
  },
  metricsForm: {
    padding: SPACING.xl,
  },
  footer: {
    marginTop: 'auto',
    marginBottom: SPACING.lg,
  },
});
