export const spacing = {
  0: 0,
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  20: 20,
  24: 24,
  32: 32,
  40: 40,
  48: 48,
  64: 64,
} as const;

export const layout = {
  screenPadding: spacing[20],
  cardPadding: spacing[16],
  sectionGap: spacing[24],
  itemGap: spacing[12],
  iconGap: spacing[8],
} as const;