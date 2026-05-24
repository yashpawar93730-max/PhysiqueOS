// PhysiqueOS — Supplement Tracker Screen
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
import { GlassCard, GlowButton } from '../components/ui';
import { useSupplementStore } from '../store/trackingStores';
import { SUPPLEMENTS } from '../constants/supplements';
import { Ionicons } from '@expo/vector-icons';
import { hapticImpact } from '../utils/haptics';

export default function SupplementTrackerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { dailyLogs, setTaken } = useSupplementStore();

  const handleToggle = async (id: string) => {
    try {
      await hapticImpact('Medium');
    } catch {}
    const current = !!dailyLogs[id];
    setTaken(id, !current);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <Ionicons name="chevron-back" size={24} color={COLORS.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Supplements</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>Daily Stack Tracking</Text>
        <Text style={styles.description}>
          Ensure complete adherence to optimize training performance, focus, and system recovery.
        </Text>

        <View style={styles.supplementList}>
          {SUPPLEMENTS.map((supp) => {
            const isTaken = !!dailyLogs[supp.id];
            return (
              <GlassCard
                key={supp.id}
                style={styles.suppCard}
                glowColor={isTaken ? supp.color : undefined}
              >
                <View style={styles.suppHeader}>
                  <View style={[styles.iconContainer, { backgroundColor: `${supp.color}15` }]}>
                    <Text style={styles.icon}>{supp.emoji}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.suppName}>{supp.name}</Text>
                    <Text style={styles.suppSub}>
                      {supp.dosage} · {supp.timing}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleToggle(supp.id)}
                    style={[
                      styles.toggleButton,
                      isTaken && { backgroundColor: supp.color, borderColor: supp.color },
                    ]}
                  >
                    {isTaken ? (
                      <Ionicons name="checkmark-sharp" size={20} color="#fff" />
                    ) : (
                      <Ionicons name="add" size={20} color={COLORS.text.muted} />
                    )}
                  </TouchableOpacity>
                </View>
                <Text style={styles.suppDesc}>{supp.description}</Text>
              </GlassCard>
            );
          })}
        </View>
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
    paddingBottom: 40,
  },
  subtitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '900',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
    lineHeight: 20,
    marginBottom: SPACING.xl,
  },
  supplementList: {
    gap: SPACING.md,
  },
  suppCard: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  suppHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: COLORS.glass.border,
    borderWidth: 1,
  },
  icon: {
    fontSize: 22,
  },
  suppName: {
    fontSize: FONT_SIZES.md,
    fontWeight: '800',
    color: COLORS.text.primary,
  },
  suppSub: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.muted,
    marginTop: 2,
    fontWeight: '500',
  },
  toggleButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 2,
    borderColor: COLORS.glass.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suppDesc: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    lineHeight: 16,
    paddingLeft: 4,
  },
});
