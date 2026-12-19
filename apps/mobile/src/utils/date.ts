import type { MonthNumber, YearMonth } from '@/types/date';

export function getCurrentMonth(now = new Date()): YearMonth {
  return {
    year: now.getFullYear(),
    month: (now.getMonth() + 1) as MonthNumber
  };
}

export function monthKey({ year, month }: YearMonth): string {
  return `${year}-${String(month).padStart(2, '0')}`;
}

const monthFormatters = {
  long: new Intl.DateTimeFormat('en-US', { month: 'long' }),
  short: new Intl.DateTimeFormat('en-US', { month: 'short' })
};

export function monthName(month: MonthNumber, format: 'long' | 'short' = 'long'): string {
  return monthFormatters[format].format(new Date(2000, month - 1, 1));
}

export function isSelectableMonth(
  value: YearMonth,
  minYear: number,
  current: YearMonth
): boolean {
  return value.year >= minYear && (
    value.year < current.year ||
    (value.year === current.year && value.month <= current.month)
  );
}
