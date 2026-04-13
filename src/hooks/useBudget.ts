import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';

export function useBudget(monthlySpent: number) {
  const settings = useLiveQuery(() => db.settings.get('singleton'));

  const limit = settings?.monthlyBudget ?? 5000;
  const remaining = Math.max(0, limit - monthlySpent);
  const percentage = limit > 0 ? Math.min((monthlySpent / limit) * 100, 100) : 0;
  const isWarning = percentage >= 90;

  async function setMonthlyBudget(amount: number) {
    await db.settings.update('singleton', { monthlyBudget: amount });
  }

  return {
    limit,
    spent: monthlySpent,
    remaining,
    percentage,
    isWarning,
    setMonthlyBudget,
  };
}
