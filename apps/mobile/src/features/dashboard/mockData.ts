import type { WalletScope } from '@phyonetee/shared';
import type { ActivityItem, MonthlySummary } from './types';

interface DashboardData {
  balance: number;
  monthly: Partial<Record<string, MonthlySummary>>;
  activity: readonly ActivityItem[];
}

export const sampleData: Record<WalletScope, DashboardData> = {
  family: {
    balance: 1250000,
    monthly: {
      '2026-12': { income: 1800000, expenses: 550000 },
      '2026-11': { income: 1650000, expenses: 820000 },
      '2026-10': { income: 1500000, expenses: 710000 }
    },
    activity: [
      {
        id: 'txn-1',
        title: 'Groceries',
        detail: 'May · Cash',
        icon: 'basket-outline',
        amount: -32000
      },
      {
        id: 'txn-2',
        title: 'Taxi',
        detail: 'Wai · KBZPay',
        icon: 'car-outline',
        amount: -6000
      }
    ]
  },
  personal: {
    balance: 420000,
    monthly: {
      '2026-12': { income: 600000, expenses: 180000 },
      '2026-11': { income: 550000, expenses: 220000 },
      '2026-10': { income: 520000, expenses: 165000 }
    },
    activity: [
      {
        id: 'txn-3',
        title: 'Lunch',
        detail: 'Cash',
        icon: 'restaurant-outline',
        amount: -4500
      },
      {
        id: 'txn-4',
        title: 'Salary',
        detail: 'KBZPay',
        icon: 'briefcase-outline',
        amount: 600000
      }
    ]
  }
};
