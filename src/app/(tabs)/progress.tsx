// PhysiqueOS — Body Progress & Recomposition Screen
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { GlassCard, GlowButton, GlassInput } from '../../components/ui';
import { Ionicons } from '@expo/vector-icons';
import { hapticImpact, hapticNotification } from '../../utils/haptics';

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const [logModalVisible, setLogModalVisible] = useState(false);
  
  // Local form inputs
  const [weight, setWeight] = useState('');
  const [waist, setWaist] = useState('');
  const [chest, setChest] = useState('');
  const [arms, setArms] = useState('');

  // Sample data (before/after comparison + timeline log)
  const [metricsList, setMetricsList] = useState([
    { date: 'May 22, 2026', weight: '78.5 kg', waist: '82.0 cm', chest: '104.0 cm', arms: '37.5 cm' },
    { date: 'May 15, 2026', weight: '79.0 kg', waist: '83.0 cm', chest: '103.5 cm', arms: '37.2 cm' },
    { date: 'May 08, 2026', weight: '79.4 kg', waist: '84.0 cm', chest: '103.0 cm', arms: '37.0 cm' },
  ]);

  const handleSaveMetrics = async () => {
    if (!weight || !waist) {
      Alert.alert('Missing Fields', 'Weight and Waist measurements are required.');
      return;
    }

    try {
      await hapticNotification('Success');
    } catch {}

    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const newLog = {
      date: today,
      weight: `${parseFloat(weight).toFixed(1)} kg`,
      waist: `${parseFloat(waist).toFixed(1)} cm`,
      chest: chest ? `${parseFloat(chest).toFixed(1)} cm` : '—',
      arms: arms ? `${parseFloat(arms).toFixed(1)} cm` : '—',
    };

    setMetricsList([newLog, ...metricsList]);
    setLogModalVisible(false);
    
    // Clear inputs
    setWeight('');
    setWaist('');
    setChest('');
    setArms('');
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.screenTitle}>Aesthetics</Text>
      <Text style={styles.screenSubtitle}>Body Recomposition & Timeline</Text>

      {/* Before / After comparison visual module */}
      <Text style={styles.sectionHeader}>Transformation Dashboard</Text>
      <View style={styles.comparisonContainer}>
        <GlassCard style={styles.comparisonCard} glowColor={COLORS.accent.cyan}>
          <Text style={styles.compLabel}>BASELINE (START)</Text>
          <Text style={styles.compValue}>82.4 kg</Text>
          <Text style={styles.compSub}>Waist: 88 cm</Text>
          <Text style={styles.compDate}>Apr 1, 2026</Text>
        </GlassCard>

        <GlassCard style={styles.comparisonCard} glowColor={COLORS.accent.green}>
          <Text style={styles.compLabel}>CURRENT STATUS</Text>
          <Text style={[styles.compValue, { color: COLORS.accent.green }]}>78.5 kg</Text>
          <Text style={styles.compSub}>Waist: 82 cm</Text>
          <Text style={styles.compDate}>Today</Text>
        </GlassCard>
      </View>

      {/* Recomposition analytics score card */}
      <GlassCard style={styles.statsOverview} glowColor={COLORS.accent.blue}>
        <View style={styles.overviewHeader}>
          <Ionicons name="sparkles" size={20} color={COLORS.accent.cyan} />
          <Text style={styles.overviewTitle}>Recomposition Velocity</Text>
        </View>
        <Text style={styles.overviewDesc}>
          Fat mass loss is tracking optimal with steady chest/arm dimension maintenance. Keep up the high protein target!
        </Text>
      </GlassCard>

      {/* Action Button */}
      <GlowButton
        title="Log Today's Metrics"
        onPress={() => setLogModalVisible(true)}
        icon={<Ionicons name="add" size={18} color="#fff" />}
        fullWidth
        style={styles.actionBtn}
      />

      {/* Log History Timeline */}
      <Text style={styles.sectionHeader}>Timeline Logs</Text>
      <View style={styles.timelineList}>
        {metricsList.map((item, index) => (
          <GlassCard key={index} style={styles.timelineCard}>
            <View style={styles.timelineHeader}>
              <Text style={styles.timelineDate}>{item.date}</Text>
              <View style={styles.timelineIndicator} />
            </View>
            <View style={styles.metricsGrid}>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Weight</Text>
                <Text style={styles.metricValue}>{item.weight}</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Waist</Text>
                <Text style={styles.metricValue}>{item.waist}</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Chest</Text>
                <Text style={styles.metricValue}>{item.chest}</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>Arms</Text>
                <Text style={styles.metricValue}>{item.arms}</Text>
              </View>
            </View>
          </GlassCard>
        ))}
      </View>

      {/* Metric Log Modal */}
      <Modal
        visible={logModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setLogModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <GlassCard style={styles.modalContent} glowColor={COLORS.accent.blue}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Log Daily Measurements</Text>
              <TouchableOpacity onPress={() => setLogModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.text.primary} />
              </TouchableOpacity>
            </View>

            <GlassInput
              label="Body Weight"
              placeholder="e.g. 78.5"
              keyboardType="numeric"
              value={weight}
              onChangeText={setWeight}
              suffix="kg"
            />
            <GlassInput
              label="Waist Circumference"
              placeholder="e.g. 82.0"
              keyboardType="numeric"
              value={waist}
              onChangeText={setWaist}
              suffix="cm"
            />
            <GlassInput
              label="Chest (Optional)"
              placeholder="e.g. 104.0"
              keyboardType="numeric"
              value={chest}
              onChangeText={setChest}
              suffix="cm"
            />
            <GlassInput
              label="Arms (Optional)"
              placeholder="e.g. 37.5"
              keyboardType="numeric"
              value={arms}
              onChangeText={setArms}
              suffix="cm"
            />

            <View style={styles.modalButtons}>
              <GlowButton
                title="Discard"
                onPress={() => setLogModalVisible(false)}
                variant="ghost"
                style={{ flex: 1 }}
              />
              <GlowButton
                title="Save Log"
                onPress={handleSaveMetrics}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </GlassCard>
        </View>
      </Modal>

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
  sectionHeader: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
    marginTop: SPACING.sm,
  },
  comparisonContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  comparisonCard: {
    flex: 1,
    padding: SPACING.md,
  },
  compLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.text.muted,
    letterSpacing: 0.5,
  },
  compValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '900',
    color: COLORS.text.primary,
    marginTop: 6,
  },
  compSub: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  compDate: {
    fontSize: 10,
    color: COLORS.text.muted,
    marginTop: 8,
  },
  statsOverview: {
    marginBottom: SPACING.lg,
    gap: 8,
  },
  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  overviewTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  overviewDesc: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    lineHeight: 18,
  },
  actionBtn: {
    marginBottom: SPACING.xl,
  },
  timelineList: {
    gap: SPACING.md,
  },
  timelineCard: {
    padding: SPACING.md,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
    paddingBottom: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  timelineDate: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.accent.blue,
  },
  timelineIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.accent.blue,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 10,
    color: COLORS.text.muted,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(7, 11, 20, 0.85)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalContent: {
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  modalTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '800',
    color: COLORS.text.primary,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
});
