import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';
import {
  startOfDay,
  startOfWeek,
  startOfMonth,
  subMonths,
  format,
  endOfMonth,
} from 'date-fns';
import { pl } from 'date-fns/locale';

export function useStats() {
  const stats = useLiveQuery(async () => {
    const now = new Date();
    const todayStr = format(startOfDay(now), 'yyyy-MM-dd');
    const weekStr = format(startOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd');
    const monthStr = format(startOfMonth(now), 'yyyy-MM-dd');

    const allReceipts = await db.receipts.toArray();

    const today = allReceipts
      .filter((r) => r.date >= todayStr)
      .reduce((sum, r) => sum + r.total, 0);

    const week = allReceipts
      .filter((r) => r.date >= weekStr)
      .reduce((sum, r) => sum + r.total, 0);

    const month = allReceipts
      .filter((r) => r.date >= monthStr)
      .reduce((sum, r) => sum + r.total, 0);

    // 6-month history
    const monthlyHistory: { month: string; total: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const m = subMonths(now, i);
      const mStart = format(startOfMonth(m), 'yyyy-MM-dd');
      const mEnd = format(endOfMonth(m), 'yyyy-MM-dd');
      const total = allReceipts
        .filter((r) => r.date >= mStart && r.date <= mEnd)
        .reduce((sum, r) => sum + r.total, 0);
      monthlyHistory.push({
        month: format(m, 'LLL', { locale: pl }),
        total,
      });
    }

    // Category spending this month
    const categorySpending: Record<string, number> = {};
    allReceipts
      .filter((r) => r.date >= monthStr)
      .forEach((r) => {
        categorySpending[r.categoryId] = (categorySpending[r.categoryId] || 0) + r.total;
      });

    // Recent receipts (last 5)
    const recentReceipts = [...allReceipts]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5);

    // Days with receipts this month (for mini calendar)
    const daysWithReceipts = new Set(
      allReceipts
        .filter((r) => r.date >= monthStr)
        .map((r) => r.date)
    );

    return {
      today,
      week,
      month,
      monthlyHistory,
      categorySpending,
      recentReceipts,
      daysWithReceipts: Array.from(daysWithReceipts),
    };
  });

  return stats ?? {
    today: 0,
    week: 0,
    month: 0,
    monthlyHistory: [],
    categorySpending: {},
    recentReceipts: [],
    daysWithReceipts: [],
  };
}
