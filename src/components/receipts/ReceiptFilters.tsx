import type { Category } from '../../types';

interface ReceiptFiltersProps {
  dateFrom: string;
  dateTo: string;
  categoryId: string;
  categories: Category[];
  onDateFromChange: (v: string) => void;
  onDateToChange: (v: string) => void;
  onCategoryChange: (v: string) => void;
}

export function ReceiptFilters({
  dateFrom,
  dateTo,
  categoryId,
  categories,
  onDateFromChange,
  onDateToChange,
  onCategoryChange,
}: ReceiptFiltersProps) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="flex items-center gap-2">
        <label className="text-xs text-text-muted">Od:</label>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => onDateFromChange(e.target.value)}
          className="bg-bg-card dark:bg-bg-dark-card rounded-[8px] px-3 py-1.5 text-sm text-text dark:text-white border border-text-muted/10 outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div className="flex items-center gap-2">
        <label className="text-xs text-text-muted">Do:</label>
        <input
          type="date"
          value={dateTo}
          onChange={(e) => onDateToChange(e.target.value)}
          className="bg-bg-card dark:bg-bg-dark-card rounded-[8px] px-3 py-1.5 text-sm text-text dark:text-white border border-text-muted/10 outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="bg-bg-card dark:bg-bg-dark-card rounded-[8px] px-3 py-1.5 text-sm text-text dark:text-white border border-text-muted/10 outline-none focus:ring-2 focus:ring-primary/20"
      >
        <option value="">Wszystkie kategorie</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
}
