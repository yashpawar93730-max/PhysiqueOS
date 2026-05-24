// PhysiqueOS — GlassCard Component
// Frosted glass card with translucent surface, soft glow border, smooth shadows
import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { COLORS, BORDER_RADIUS, SHADOWS, SPACING } from '../../constants/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  glowColor?: string;
  variant?: 'default' | 'elevated' | 'subtle' | 'accent';
  padding?: number;
  noPadding?: boolean;
}

export default function GlassCard({
  children,
  style,
  intensity = 40,
  glowColor,
  variant = 'default',
  padding,
  noPadding = false,
}: GlassCardProps) {
  const borderColor = glowColor
    ? `${glowColor}30`
    : variant === 'elevated'
    ? COLORS.glass.borderLight
    : variant === 'accent'
    ? `${COLORS.accent.blue}40`
    : COLORS.glass.border;

  const backgroundColor = variant === 'elevated'
    ? COLORS.glass.surfaceLight
    : variant === 'accent'
    ? `${COLORS.accent.blue}10`
    : COLORS.glass.surface;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          borderColor,
          padding: noPadding ? 0 : (padding ?? SPACING.lg),
        },
        glowColor ? SHADOWS.glowSmall(glowColor) : SHADOWS.glassSmall,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
  },
});
