// PhysiqueOS — Heatmap Component (GitHub-style consistency map)
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, BORDER_RADIUS, FONT_SIZES, SPACING } from '../../constants/theme';

interface HeatmapProps {
  data: Record<string, number>; // date -> count
  weeks?: number;
  color?: string;
}

export default function Heatmap({
  data,
  weeks = 12,
  color = COLORS.accent.blue,
}: HeatmapProps) {
  const today = new Date();
  const days: { date: string; count: number; dayOfWeek: number }[] = [];

  for (let i = weeks * 7 - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    days.push({
      date: dateStr,
      count: data[dateStr] || 0,
      dayOfWeek: d.getDay(),
    });
  }

  // Group by weeks
  const weekColumns: typeof days[] = [];
  let currentWeek: typeof days = [];
  days.forEach((day, i) => {
    currentWeek.push(day);
    if (day.dayOfWeek === 6 || i === days.length - 1) {
      weekColumns.push(currentWeek);
      currentWeek = [];
    }
  });

  const getOpacity = (count: number) => {
    if (count === 0) return 0.08;
    if (count === 1) return 0.4;
    if (count === 2) return 0.7;
    return 1;
  };

  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <View style={styles.container}>
      <View style={styles.dayLabels}>
        {dayLabels.map((label, i) => (
          <Text key={i} style={styles.dayLabel}>
            {i % 2 === 1 ? label : ''}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {weekColumns.map((week, wi) => (
          <View key={wi} style={styles.weekColumn}>
            {/* Pad the first week if needed */}
            {wi === 0 && Array.from({ length: week[0]?.dayOfWeek || 0 }).map((_, pi) => (
              <View key={`pad-${pi}`} style={styles.cell} />
            ))}
            {week.map((day) => (
              <View
                key={day.date}
                style={[
                  styles.cell,
                  {
                    backgroundColor: day.count > 0 ? color : 'rgba(255,255,255,0.06)',
                    opacity: getOpacity(day.count),
                  },
                ]}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  dayLabels: {
    marginRight: 4,
    justifyContent: 'space-between',
  },
  dayLabel: {
    fontSize: 9,
    color: COLORS.text.muted,
    height: 12,
    lineHeight: 12,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flex: 1,
    gap: 2,
  },
  weekColumn: {
    gap: 2,
  },
  cell: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
});
