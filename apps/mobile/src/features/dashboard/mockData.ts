import type { ActivityItem, MonthlySummary, Scope } from './types';

export const months = ['December 2026', 'November 2026', 'October 2026'] as const;

export type Month = (typeof months)[number];

interface DashboardData {
  balance: number;
  monthly: Record<Month, MonthlySummary>;
  activity: readonly ActivityItem[];
}

export const sampleData = {
  Family: {
    balance: 1250000,
    monthly: {
      'December 2026': { income: 1800000, expenses: 550000 },
      'November 2026': { income: 1650000, expenses: 820000 },
      'October 2026': { income: 1500000, expenses: 710000 }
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
  Personal: {
    balance: 420000,
    monthly: {
      'December 2026': { income: 600000, expenses: 180000 },
      'November 2026': { income: 550000, expenses: 220000 },
      'October 2026': { income: 520000, expenses: 165000 }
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
} as const satisfies Record<Scope, DashboardData>;
