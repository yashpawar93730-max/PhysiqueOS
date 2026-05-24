// PhysiqueOS — StatChip Component
// Compact glass stat display for dashboard quick stats
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES, SHADOWS } from '../../constants/theme';

interface StatChipProps {
  icon: string;
  label: string;
  value: string;
  color?: string;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export default function StatChip({
  icon,
  label,
  value,
  color = COLORS.accent.blue,
  subtitle,
  trend,
}: StatChipProps) {
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '';
  const trendColor = trend === 'up' ? COLORS.accent.green : trend === 'down' ? COLORS.accent.red : COLORS.text.muted;

  return (
    <View style={[styles.container, SHADOWS.glowSmall(color)]}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={[styles.value, { color }]}>{value}</Text>
        {trend && (
          <Text style={[styles.trend, { color: trendColor }]}> {trendIcon}</Text>
        )}
      </View>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    minWidth: 80,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  icon: {
    fontSize: 18,
  },
  label: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
  },
  trend: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    marginTop: 2,
  },
});
