import { StyleSheet, Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Design tokens
export const colors = {
  // Primary colors
  black: '#000000',
  white: '#FFFFFF',
  
  // Grays
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Transparent overlays
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.1)',
} as const;

export const typography = {
  // Font sizes
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  
  // Font weights
  light: '300' as const,
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
} as const;

export const spacing = {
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

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
} as const;

export const shadows = {
  sm: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 16,
  },
} as const;

// Common styles
export const commonStyles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: colors.gray50,
  },
  
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  
  contentCentered: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  // Cards
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    ...shadows.md,
  },
  
  cardCompact: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.sm,
  },
  
  // Buttons
  button: {
    backgroundColor: colors.black,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  
  buttonSecondary: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.gray300,
  },
  
  buttonText: {
    color: colors.white,
    fontSize: typography.base,
    fontWeight: typography.semibold,
  },
  
  buttonTextSecondary: {
    color: colors.black,
    fontSize: typography.base,
    fontWeight: typography.semibold,
  },
  
  // Input fields
  input: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    fontSize: typography.base,
    color: colors.black,
    borderWidth: 1,
    borderColor: colors.gray300,
    minHeight: 48,
  },
  
  inputFocused: {
    borderColor: colors.black,
    borderWidth: 2,
  },
  
  inputError: {
    borderColor: colors.error,
    borderWidth: 2,
  },
  
  // Typography
  title: {
    fontSize: typography['3xl'],
    fontWeight: typography.bold,
    color: colors.black,
    marginBottom: spacing.md,
  },
  
  subtitle: {
    fontSize: typography.xl,
    fontWeight: typography.semibold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  
  heading: {
    fontSize: typography.lg,
    fontWeight: typography.semibold,
    color: colors.black,
    marginBottom: spacing.sm,
  },
  
  body: {
    fontSize: typography.base,
    color: colors.gray700,
    lineHeight: 24,
  },
  
  caption: {
    fontSize: typography.sm,
    color: colors.gray500,
  },
  
  // Status indicators
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  
  badgeSuccess: {
    backgroundColor: colors.success,
  },
  
  badgeWarning: {
    backgroundColor: colors.warning,
  },
  
  badgeError: {
    backgroundColor: colors.error,
  },
  
  badgeText: {
    fontSize: typography.xs,
    fontWeight: typography.semibold,
    color: colors.white,
  },
  
  // Loading states
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.gray50,
  },
  
  // Empty states
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing['6xl'],
  },
  
  emptyText: {
    fontSize: typography.lg,
    color: colors.gray500,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  
  // Responsive utilities
  screenPadding: {
    paddingHorizontal: Math.max(spacing.lg, screenWidth * 0.05),
  },
  
  maxWidth: {
    maxWidth: Math.min(screenWidth - spacing['3xl'], 400),
    width: '100%',
    alignSelf: 'center',
  },
});

// Responsive breakpoints
export const breakpoints = {
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

// Helper functions
export const isTablet = screenWidth >= breakpoints.md;
export const isLargeScreen = screenWidth >= breakpoints.lg;

export const getResponsiveValue = <T>(values: {
  default: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
}): T => {
  if (screenWidth >= breakpoints.xl && values.xl !== undefined) return values.xl;
  if (screenWidth >= breakpoints.lg && values.lg !== undefined) return values.lg;
  if (screenWidth >= breakpoints.md && values.md !== undefined) return values.md;
  if (screenWidth >= breakpoints.sm && values.sm !== undefined) return values.sm;
  return values.default;
};

export const getResponsivePadding = () => {
  return getResponsiveValue({
    default: spacing.lg,
    md: spacing.xl,
    lg: spacing['2xl'],
  });
};

export const getResponsiveFontSize = (baseSize: number) => {
  return getResponsiveValue({
    default: baseSize,
    md: baseSize + 2,
    lg: baseSize + 4,
  });
};