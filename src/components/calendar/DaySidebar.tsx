import { useNavigate } from 'react-router';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { Card } from '../ui/Card';
import { CategoryBadge } from '../ui/CategoryBadge';
import { formatCurrency } from '../../lib/format';
import type { Receipt, Category } from '../../types';

interface DaySidebarProps {
  selectedDate: Date | null;
  receipts: Receipt[];
  categories: Category[];
  allMonthReceipts: Receipt[];
}

export function DaySidebar({
  selectedDate,
  receipts,
  categories,
  allMonthReceipts,
}: DaySidebarProps) {
  const navigate = useNavigate();

  // If no day selected, show month category summary
  if (!selectedDate) {
    const categoryTotals: Record<string, number> = {};
    allMonthReceipts.forEach((r) => {
      categoryTotals[r.categoryId] = (categoryTotals[r.categoryId] || 0) + r.total;
    });

    const sorted = Object.entries(categoryTotals)
      .sort(([, a], [, b]) => b - a);

    return (
      <Card>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-3">
          Podsumowanie miesiąca
        </p>
        {sorted.length === 0 ? (
          <p className="text-sm text-text-muted">Brak wydatków w tym miesiącu</p>
        ) : (
          <div className="space-y-3">
            {sorted.map(([catId, total]) => {
              const cat = categories.find((c) => c.id === catId);
              if (!cat) return null;
              return (
                <div key={catId} className="flex items-center justify-between">
                  <CategoryBadge category={cat} size="sm" showLabel />
                  <span className="text-sm font-bold text-text dark:text-white tabular-nums">
                    {formatCurrency(total)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    );
  }

  const dateLabel = format(selectedDate, 'd MMMM yyyy', { locale: pl });
  const dayTotal = receipts.reduce((sum, r) => sum + r.total, 0);

  return (
    <Card>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-1">
        {dateLabel}
      </p>
      {receipts.length > 0 && (
        <p className="text-lg font-bold text-text dark:text-white tabular-nums mb-3">
          {formatCurrency(dayTotal)}
        </p>
      )}

      {receipts.length === 0 ? (
        <p className="text-sm text-text-muted">Brak rachunków w tym dniu</p>
      ) : (
        <div className="space-y-2">
          {receipts.map((r) => {
            const cat = categories.find((c) => c.id === r.categoryId);
            return (
              <button
                key={r.id}
                onClick={() => navigate(`/rachunki/${r.id}`)}
                className="w-full flex items-center gap-3 p-2 rounded-[12px] hover:bg-bg dark:hover:bg-bg-dark transition-colors text-left cursor-pointer"
              >
                {cat && <CategoryBadge category={cat} size="sm" />}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text dark:text-white truncate">
                    {r.storeName}
                  </p>
                </div>
                <span className="text-sm font-bold text-text dark:text-white tabular-nums">
                  {formatCurrency(r.total)}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
}
