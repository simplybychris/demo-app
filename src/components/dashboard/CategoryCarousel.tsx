import { CategoryBadge } from '../ui/CategoryBadge';
import { formatCurrency } from '../../lib/format';
import type { Category } from '../../types';

interface CategoryCarouselProps {
  categories: Category[];
  spending: Record<string, number>;
}

export function CategoryCarousel({ categories, spending }: CategoryCarouselProps) {
  const sorted = [...categories]
    .map((cat) => ({ ...cat, amount: spending[cat.id] || 0 }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-3">
        Kategorie w tym miesiącu
      </p>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2">
        {sorted.map((cat) => (
          <div
            key={cat.id}
            className="flex-shrink-0 bg-bg-card dark:bg-bg-dark-card rounded-[20px] shadow-card p-4 min-w-[130px] flex flex-col items-center gap-2"
          >
            <CategoryBadge category={cat} />
            <span className="text-xs text-text-muted">{cat.name}</span>
            <span className="text-sm font-bold text-text dark:text-white tabular-nums">
              {formatCurrency(cat.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
