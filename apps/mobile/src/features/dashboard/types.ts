import type { IoniconsIconName } from '@react-native-vector-icons/ionicons';

export type Scope = 'Personal' | 'Family';

export interface MonthlySummary {
  income: number;
  expenses: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  icon: IoniconsIconName;
  amount: number;
}
