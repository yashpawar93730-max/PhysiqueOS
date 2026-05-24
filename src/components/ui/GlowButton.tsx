// PhysiqueOS — GlowButton Component
// Premium neon glow button with haptic feedback
import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { hapticImpact } from '../../utils/haptics';
import { COLORS, BORDER_RADIUS, SHADOWS, SPACING, FONT_SIZES } from '../../constants/theme';

interface GlowButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function GlowButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
}: GlowButtonProps) {
  const handlePress = async () => {
    if (disabled || loading) return;
    try {
      await hapticImpact('Medium');
    } catch {}
    onPress();
  };

  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 16, fontSize: FONT_SIZES.sm },
    md: { paddingVertical: 14, paddingHorizontal: 24, fontSize: FONT_SIZES.md },
    lg: { paddingVertical: 18, paddingHorizontal: 32, fontSize: FONT_SIZES.lg },
  };

  const gradientColors = {
    primary: [COLORS.accent.blue, COLORS.accent.blueDark] as const,
    secondary: [COLORS.glass.surfaceHover, COLORS.glass.surface] as const,
    ghost: ['transparent', 'transparent'] as const,
    danger: [COLORS.accent.red, '#DC2626'] as const,
    success: [COLORS.accent.green, '#059669'] as const,
  };

  const glowColor = {
    primary: COLORS.accent.blue,
    secondary: 'transparent',
    ghost: 'transparent',
    danger: COLORS.accent.red,
    success: COLORS.accent.green,
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        fullWidth && { width: '100%' },
        variant !== 'ghost' && SHADOWS.glowSmall(glowColor[variant]),
        style,
      ]}
    >
      <LinearGradient
        colors={[...gradientColors[variant]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.button,
          {
            paddingVertical: sizeStyles[size].paddingVertical,
            paddingHorizontal: sizeStyles[size].paddingHorizontal,
            opacity: disabled ? 0.4 : 1,
            borderWidth: variant === 'ghost' || variant === 'secondary' ? 1 : 0,
            borderColor: variant === 'ghost' ? COLORS.glass.border : variant === 'secondary' ? COLORS.glass.borderLight : 'transparent',
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.text.primary} size="small" />
        ) : (
          <>
            {icon && <>{icon}</>}
            <Text
              style={[
                styles.text,
                { fontSize: sizeStyles[size].fontSize },
                variant === 'ghost' && { color: COLORS.text.secondary },
                icon ? { marginLeft: 8 } : undefined,
                textStyle,
              ]}
            >
              {title}
            </Text>
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: COLORS.text.primary,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
