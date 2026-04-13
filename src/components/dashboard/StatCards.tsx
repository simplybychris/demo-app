import { TrendingDown, Calendar, CalendarDays } from 'lucide-react';
import { Card } from '../ui/Card';
import { formatCurrency } from '../../lib/format';

interface StatCardsProps {
  today: number;
  week: number;
  month: number;
}

const cards = [
  { key: 'today', label: 'Wydatki dziś', icon: TrendingDown },
  { key: 'week', label: 'Ten tydzień', icon: Calendar },
  { key: 'month', label: 'Ten miesiąc', icon: CalendarDays },
] as const;

export function StatCards({ today, week, month }: StatCardsProps) {
  const values = { today, week, month };

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map(({ key, label, icon: Icon }) => (
        <Card key={key} hover>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">
                {label}
              </p>
              <p className="text-2xl font-bold text-text dark:text-white tabular-nums">
                {formatCurrency(values[key])}
              </p>
            </div>
            <div className="w-10 h-10 rounded-[20px] bg-primary-light dark:bg-primary/20 flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
