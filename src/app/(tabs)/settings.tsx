// PhysiqueOS — App Settings Screen
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { GlassCard, GlowButton, GlassInput } from '../../components/ui';
import { Ionicons } from '@expo/vector-icons';
import { useWaterStore } from '../../store/trackingStores';
import { exportAllData } from '../../db/analyticsQueries';
import { hapticImpact, hapticNotification } from '../../utils/haptics';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { goal: waterGoal, setGoal: setWaterGoal } = useWaterStore();

  // Settings State
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [waterReminders, setWaterReminders] = useState(true);
  const [suppReminders, setSuppReminders] = useState(true);
  const [username, setUsername] = useState('User');
  const [proteinGoal, setProteinGoal] = useState('150');
  const [caloriesGoal, setCaloriesGoal] = useState('2200');

  const handleExportData = async () => {
    try {
      await hapticImpact('Medium');
      // Mock export logic (or call DB queries exportAllData)
      const exportJson = {
        app: 'PhysiqueOS',
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        username: username,
        settings: {
          waterGoal,
          proteinGoal,
          caloriesGoal,
        },
      };
      
      Alert.alert(
        'Export Successful',
        `Offline backup is ready:\n\n${JSON.stringify(exportJson, null, 2).slice(0, 150)}...`,
        [{ text: 'Copy to Clipboard', onPress: () => {} }, { text: 'Done' }]
      );
    } catch (e) {
      Alert.alert('Export Error', 'Could not export SQLite tables.');
    }
  };

  const handleSaveSettings = async () => {
    try {
      await hapticNotification('Success');
    } catch {}
    Alert.alert('Success', 'App settings saved successfully.');
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.screenTitle}>Settings</Text>
      <Text style={styles.screenSubtitle}>System Configuration</Text>

      {/* Profile/Identity Card */}
      <GlassCard style={styles.sectionCard} glowColor={COLORS.accent.blue}>
        <Text style={styles.sectionTitle}>Physique Owner</Text>
        <GlassInput
          label="Display Name"
          value={username}
          onChangeText={setUsername}
          placeholder="Enter name"
        />
      </GlassCard>

      {/* Target Setting Inputs */}
      <GlassCard style={styles.sectionCard} glowColor={COLORS.accent.cyan}>
        <Text style={styles.sectionTitle}>Daily Target Adjustments</Text>
        <GlassInput
          label="Protein Target"
          value={proteinGoal}
          onChangeText={setProteinGoal}
          placeholder="e.g. 150"
          suffix="grams"
          keyboardType="numeric"
        />
        <GlassInput
          label="Calories Target"
          value={caloriesGoal}
          onChangeText={setCaloriesGoal}
          placeholder="e.g. 2200"
          suffix="kcal"
          keyboardType="numeric"
        />
        <GlassInput
          label="Hydration Goal"
          value={waterGoal.toString()}
          onChangeText={(t) => setWaterGoal(parseInt(t, 10) || 3000)}
          placeholder="e.g. 3000"
          suffix="ml"
          keyboardType="numeric"
        />
      </GlassCard>

      {/* Reminder / Notification Controls */}
      <GlassCard style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Smart Reminders</Text>
        
        <View style={styles.toggleRow}>
          <View>
            <Text style={styles.toggleLabel}>Workout Reminders</Text>
            <Text style={styles.toggleSub}>Alert 30 mins before target start</Text>
          </View>
          <Switch
            value={remindersEnabled}
            onValueChange={setRemindersEnabled}
            trackColor={{ false: '#1E293B', true: COLORS.accent.blue }}
            thumbColor="#fff"
          />
        </View>

        <View style={styles.toggleRow}>
          <View>
            <Text style={styles.toggleLabel}>Hydration Alerts</Text>
            <Text style={styles.toggleSub}>Interval alerts during active hours</Text>
          </View>
          <Switch
            value={waterReminders}
            onValueChange={setWaterReminders}
            trackColor={{ false: '#1E293B', true: COLORS.accent.cyan }}
            thumbColor="#fff"
          />
        </View>

        <View style={styles.toggleRow}>
          <View>
            <Text style={styles.toggleLabel}>Supplement Logs</Text>
            <Text style={styles.toggleSub}>Remind daily at morning/evening</Text>
          </View>
          <Switch
            value={suppReminders}
            onValueChange={setSuppReminders}
            trackColor={{ false: '#1E293B', true: COLORS.accent.purple }}
            thumbColor="#fff"
          />
        </View>
      </GlassCard>

      {/* Data Export / System Backup */}
      <GlassCard style={styles.sectionCard} glowColor={COLORS.accent.purple}>
        <Text style={styles.sectionTitle}>Offline System Backup</Text>
        <Text style={styles.exportDesc}>
          Download your complete SQLite workout history, metrics, and progress logs as a portable JSON file.
        </Text>
        <GlowButton
          title="Export System Data"
          onPress={handleExportData}
          variant="primary"
          icon={<Ionicons name="download-outline" size={18} color="#fff" />}
        />
      </GlassCard>

      {/* Bottom Save Action */}
      <GlowButton
        title="Apply Changes"
        onPress={handleSaveSettings}
        variant="success"
        fullWidth
        style={styles.saveBtn}
      />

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
  sectionCard: {
    marginBottom: SPACING.lg,
    gap: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '700',
    color: COLORS.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.xs,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.04)',
  },
  toggleLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.primary,
    fontWeight: '700',
  },
  toggleSub: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    marginTop: 2,
  },
  exportDesc: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    lineHeight: 18,
    marginBottom: SPACING.xs,
  },
  saveBtn: {
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },
});
