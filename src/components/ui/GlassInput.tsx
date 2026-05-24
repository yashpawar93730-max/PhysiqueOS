// PhysiqueOS — GlassInput Component
import React from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING, FONT_SIZES } from '../../constants/theme';

interface GlassInputProps extends TextInputProps {
  label?: string;
  suffix?: string;
  error?: string;
  compact?: boolean;
}

export default function GlassInput({
  label,
  suffix,
  error,
  compact = false,
  style,
  ...props
}: GlassInputProps) {
  return (
    <View style={compact ? styles.compactWrapper : styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputContainer, error && styles.errorBorder]}>
        <TextInput
          style={[styles.input, compact && styles.compactInput, style]}
          placeholderTextColor={COLORS.text.muted}
          selectionColor={COLORS.accent.blue}
          keyboardAppearance="dark"
          {...props}
        />
        {suffix && <Text style={styles.suffix}>{suffix}</Text>}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: SPACING.md },
  compactWrapper: {},
  label: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.secondary,
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
  },
  input: {
    flex: 1,
    color: COLORS.text.primary,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    paddingVertical: 14,
  },
  compactInput: {
    paddingVertical: 10,
    fontSize: FONT_SIZES.lg,
    textAlign: 'center',
    fontWeight: '800',
  },
  suffix: {
    color: COLORS.text.muted,
    fontSize: FONT_SIZES.sm,
    fontWeight: '500',
    marginLeft: 6,
  },
  errorBorder: {
    borderColor: COLORS.accent.red,
  },
  error: {
    color: COLORS.accent.red,
    fontSize: FONT_SIZES.xs,
    marginTop: 4,
  },
});
