export const radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
} as const;

export const componentRadius = {
  button: radius.full,
  card: radius.xl,
  input: radius.md,
  category: radius.lg,
  avatar: radius.full,
  badge: radius.full,
  sheet: radius.xxl,
} as const;