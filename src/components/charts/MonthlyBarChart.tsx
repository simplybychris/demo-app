import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../ui/Card';
import { formatCurrency } from '../../lib/format';

interface MonthlyBarChartProps {
  data: { month: string; total: number }[];
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-bg-card dark:bg-bg-dark-card rounded-[12px] shadow-card px-3 py-2 text-sm">
      <p className="text-text-muted text-xs">{label}</p>
      <p className="font-bold text-text dark:text-white tabular-nums">
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
}

export function MonthlyBarChart({ data }: MonthlyBarChartProps) {
  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-4">
        Ostatnie 6 miesięcy
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barCategoryGap="25%">
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#94A3B8' }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            width={50}
            tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(79,70,229,0.05)' }} />
          <Bar
            dataKey="total"
            fill="#4F46E5"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
