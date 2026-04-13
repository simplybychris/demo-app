import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/Card';
import { formatCurrency } from '../../lib/format';

interface BudgetRingProps {
  spent: number;
  limit: number;
  isWarning: boolean;
}

export function BudgetRing({ spent, limit, isWarning }: BudgetRingProps) {
  const remaining = Math.max(0, limit - spent);
  const data = [
    { name: 'spent', value: Math.min(spent, limit) },
    { name: 'remaining', value: remaining },
  ];

  const spentColor = isWarning ? '#EF4444' : '#F97066';
  const remainingColor = '#E2E8F0';

  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">
        Budżet
      </p>
      <div className="relative w-48 h-48 mx-auto">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="90%"
              startAngle={90}
              endAngle={-270}
              dataKey="value"
              stroke="none"
            >
              <Cell fill={spentColor} />
              <Cell fill={remainingColor} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="text-2xl font-bold tabular-nums"
            style={{ color: spentColor }}
          >
            {formatCurrency(spent)}
          </span>
          <span className="text-xs text-text-muted">wydano</span>
        </div>
      </div>
      <div className="flex justify-between text-xs text-text-muted mt-2 px-2">
        <span>Limit: {formatCurrency(limit)}</span>
        <span>Zostało: {formatCurrency(remaining)}</span>
      </div>
    </Card>
  );
}
