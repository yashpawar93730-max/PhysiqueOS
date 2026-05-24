// PhysiqueOS Design System — Futuristic Glassmorphism Theme
// Inspired by Apple Vision Pro, Tesla UI, Linear, Cyberpunk dashboards

export const COLORS = {
  // Primary Backgrounds
  background: {
    deep: '#070B14',     // Deep Space Black
    primary: '#0A1020',  // Primary dark
    secondary: '#0F172A', // Dark Navy
    tertiary: '#1E293B',  // Elevated surface
    elevated: '#334155',  // Highest elevation
  },

  // Glass Surfaces
  glass: {
    surface: 'rgba(255,255,255,0.06)',
    surfaceLight: 'rgba(255,255,255,0.10)',
    surfaceHover: 'rgba(255,255,255,0.14)',
    border: 'rgba(255,255,255,0.10)',
    borderLight: 'rgba(255,255,255,0.18)',
    overlay: 'rgba(7,11,20,0.85)',
  },

  // Accent Colors
  accent: {
    blue: '#3B82F6',
    blueLight: '#60A5FA',
    blueDark: '#2563EB',
    cyan: '#22D3EE',
    cyanLight: '#67E8F9',
    purple: '#8B5CF6',
    purpleLight: '#A78BFA',
    green: '#10B981',
    greenLight: '#34D399',
    red: '#EF4444',
    redLight: '#F87171',
    orange: '#F59E0B',
    orangeLight: '#FBBF24',
    pink: '#EC4899',
  },

  // Text
  text: {
    primary: '#FFFFFF',
    secondary: '#CBD5E1',
    tertiary: '#94A3B8',
    muted: '#64748B',
    disabled: '#475569',
  },

  // Glow Effects
  glow: {
    blue: 'rgba(59,130,246,0.4)',
    blueSoft: 'rgba(59,130,246,0.15)',
    cyan: 'rgba(34,211,238,0.4)',
    cyanSoft: 'rgba(34,211,238,0.15)',
    purple: 'rgba(139,92,246,0.4)',
    purpleSoft: 'rgba(139,92,246,0.15)',
    green: 'rgba(16,185,129,0.4)',
    greenSoft: 'rgba(16,185,129,0.15)',
  },

  // Status Colors
  status: {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },

  // Chart Colors
  chart: {
    primary: '#3B82F6',
    secondary: '#22D3EE',
    tertiary: '#8B5CF6',
    quaternary: '#10B981',
    grid: 'rgba(255,255,255,0.06)',
    label: '#64748B',
  },
} as const;

export const SHADOWS = {
  glass: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  glassSmall: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  }),
  glowSmall: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  }),
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

export const FONT_SIZES = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  hero: 56,
} as const;

export const FONT_WEIGHTS = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
  black: '900' as const,
};

export const GLASS_STYLES = {
  card: {
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    borderRadius: BORDER_RADIUS.xl,
    ...SHADOWS.glass,
  },
  cardSmall: {
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.glassSmall,
  },
  surface: {
    backgroundColor: COLORS.glass.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.glass.borderLight,
    borderRadius: BORDER_RADIUS.lg,
  },
  pill: {
    backgroundColor: COLORS.glass.surface,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    borderRadius: BORDER_RADIUS.full,
  },
  navbar: {
    backgroundColor: 'rgba(7,11,20,0.92)',
    borderWidth: 1,
    borderColor: COLORS.glass.border,
    borderRadius: BORDER_RADIUS['3xl'],
  },
} as const;

// Animation Configs
export const ANIMATION = {
  spring: {
    damping: 20,
    stiffness: 200,
    mass: 0.8,
  },
  springBouncy: {
    damping: 12,
    stiffness: 180,
    mass: 0.6,
  },
  timing: {
    fast: 200,
    normal: 350,
    slow: 500,
  },
  easing: 'ease-in-out',
} as const;
