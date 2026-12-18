import type { TextStyle } from 'react-native';

type TextVariant =
  | 'caption'
  | 'label'
  | 'input'
  | 'body'
  | 'bodyMedium'
  | 'subtitle'
  | 'title'
  | 'heading';
type Language = 'en' | 'my';

type Typography = Record<Language, Record<TextVariant, TextStyle>>;

export const typography = {
  en: {
    input: {
      fontFamily: 'InterRegular',
      fontSize: 16
    },
    body: {
      fontFamily: 'InterRegular',
      fontSize: 16,
      lineHeight: 24
    },
    title: {
      fontFamily: 'InterSemiBold',
      fontSize: 20,
      lineHeight: 28
    },
    heading: {
      fontFamily: 'InterBold',
      fontSize: 24,
      lineHeight: 32
    },
    caption: {
      fontFamily: 'InterRegular',
      fontSize: 12,
      lineHeight: 16
    },
    label: {
      fontFamily: 'InterMedium',
      fontSize: 14,
      lineHeight: 20
    },
    bodyMedium: {
      fontFamily: 'InterMedium',
      fontSize: 16,
      lineHeight: 24
    },
    subtitle: {
      fontFamily: 'InterSemiBold',
      fontSize: 18,
      lineHeight: 26
    }
  },

  my: {
    input: {
      fontFamily: 'MyanmarRegular',
      fontSize: 16
    },
    body: {
      fontFamily: 'MyanmarRegular',
      fontSize: 16,
      lineHeight: 28
    },
    title: {
      fontFamily: 'MyanmarSemiBold',
      fontSize: 20,
      lineHeight: 36
    },
    heading: {
      fontFamily: 'MyanmarBold',
      fontSize: 24,
      lineHeight: 40
    },
    caption: {
      fontFamily: 'MyanmarRegular',
      fontSize: 13,
      lineHeight: 22
    },
    label: {
      fontFamily: 'MyanmarMedium',
      fontSize: 14,
      lineHeight: 24
    },
    bodyMedium: {
      fontFamily: 'MyanmarMedium',
      fontSize: 16,
      lineHeight: 28
    },
    subtitle: {
      fontFamily: 'MyanmarSemiBold',
      fontSize: 18,
      lineHeight: 32
    }
  }
} as const satisfies Typography;

export const numericTypography = {
  amount: {
    fontFamily: 'InterBold',
    fontSize: 24,
    lineHeight: 32,
  },
  balance: {
    fontFamily: 'InterBold',
    fontSize: 40,
    lineHeight: 48,
  },
} as const satisfies Record<'amount' | 'balance', TextStyle>;
