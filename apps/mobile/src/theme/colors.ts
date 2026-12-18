import { palette } from './palette';

export const colors = {
  // Brand
  primary: palette.forestGreen,
  accent: palette.lime,

  // Background
  background: palette.cream,
  surface: palette.white,

  // Text
  textPrimary: palette.charcoal,
  textSecondary: palette.grayGreen,
  textOnPrimary: palette.white,

  // Border
  border: palette.lightGray,

  // Validation
  error: palette.darkRed,

  // Navigation
  tabActive: palette.forestGreen,
  tabInactive: palette.grayGreen,

  // Transaction
  income: palette.green,
  incomeBackground: palette.mint,
  expense: palette.orangeRed,
  expenseBackground: palette.peach,

  // Interaction
  inputDisabledBackground: palette.lightGray,
  buttonPrimary: palette.darkGreen,
  buttonSecondary: palette.lime,
  buttonOutline: palette.forestGreen,
  buttonDanger: palette.darkRed,
  textOnDanger: palette.white,
  selectedBackground: palette.lightLime
} as const;
