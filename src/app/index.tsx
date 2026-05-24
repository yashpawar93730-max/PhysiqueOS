// PhysiqueOS — Entry point / Splash controller
import React, { useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../store/appStore';
import { COLORS, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export default function EntrySplash() {
  const router = useRouter();
  const { isOnboarded } = useAppStore();

  useEffect(() => {
    // Cinematic delay for logo startup animation
    const timer = setTimeout(() => {
      if (isOnboarded) {
        router.replace('/(tabs)');
      } else {
        router.replace('/onboarding');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isOnboarded]);

  return (
    <LinearGradient
      colors={[COLORS.background.deep, COLORS.background.primary]}
      style={styles.container}
    >
      <View style={styles.logoContainer}>
        <View style={[styles.glowRing, SHADOWS.glow(COLORS.accent.blue)]}>
          <Text style={styles.logoText}>Φ</Text>
        </View>
        <Text style={styles.title}>PHYSIQUEOS</Text>
        <Text style={styles.subtitle}>PHYSICAL OPERATING SYSTEM</Text>
      </View>
      <ActivityIndicator size="small" color={COLORS.accent.cyan} style={styles.loader} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  glowRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderColor: COLORS.accent.blue,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  logoText: {
    fontSize: 40,
    fontWeight: '900',
    color: COLORS.accent.blue,
  },
  title: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: '950',
    color: COLORS.text.primary,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 10,
    color: COLORS.text.muted,
    fontWeight: '700',
    letterSpacing: 4,
    marginTop: 8,
    textTransform: 'uppercase',
  },
  loader: {
    position: 'absolute',
    bottom: 80,
  },
});
