import { StyleSheet, Text } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { colors } from '@/theme/colors';
import { numericTypography } from '@/theme/typography';
import { formatMoney } from '@/utils/formatMoney';

interface AmountTextProps {
  amount: number;
  variant: 'balance' | 'summary' | 'transaction';
  hidden?: boolean;
}

export function AmountText({ amount, variant, hidden = false }: AmountTextProps) {
  const isBalance = variant === 'balance';

  return (
    <AppText
      language="en"
      variant="subtitle"
      style={[
        isBalance && styles.balance,
        variant === 'transaction' && styles.transaction,
      ]}
      numberOfLines={1}
      adjustsFontSizeToFit
    >
      {hidden ? '••••••' : formatMoney(amount)}
      <Text style={isBalance ? styles.balanceUnit : styles.unit}> Ks</Text>
    </AppText>
  );
}

const styles = StyleSheet.create({
  balance: {
    ...numericTypography.balance,
    color: colors.textOnPrimary,
  },
  balanceUnit: {
    fontFamily: 'InterMedium',
    fontSize: 24,
  },
  unit: {
    fontFamily: 'InterRegular',
    fontSize: 14,
  },
  transaction: {
    maxWidth: '55%',
  },
});
