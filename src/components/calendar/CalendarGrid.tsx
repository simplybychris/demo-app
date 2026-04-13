import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  getDay,
  isSameDay,
  isToday,
} from 'date-fns';
import { formatCurrency } from '../../lib/format';
import type { Receipt, Category } from '../../types';

interface CalendarGridProps {
  currentMonth: Date;
  receipts: Receipt[];
  categories: Category[];
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
}

const WEEK_DAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];

export function CalendarGrid({
  currentMonth,
  receipts,
  categories,
  selectedDate,
  onSelectDate,
}: CalendarGridProps) {
  const start = startOfMonth(currentMonth);
  const end = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start, end });
  const startDay = (getDay(start) + 6) % 7;

  // Group receipts by date
  const receiptsByDate: Record<string, Receipt[]> = {};
  receipts.forEach((r) => {
    const key = r.date;
    if (!receiptsByDate[key]) receiptsByDate[key] = [];
    receiptsByDate[key].push(r);
  });

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEK_DAYS.map((d) => (
          <div key={d} className="text-center text-[11px] font-semibold uppercase tracking-wider text-text-muted py-2">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startDay }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const dayReceipts = receiptsByDate[dateStr] || [];
          const total = dayReceipts.reduce((sum, r) => sum + r.total, 0);
          const uniqueCategories = [...new Set(dayReceipts.map((r) => r.categoryId))];
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const today = isToday(day);

          return (
            <button
              key={dateStr}
              onClick={() => onSelectDate(day)}
              className={`aspect-square rounded-[12px] p-1.5 flex flex-col items-center justify-start gap-0.5 transition-colors cursor-pointer text-left
                ${isSelected ? 'bg-primary text-white' : ''}
                ${today && !isSelected ? 'ring-2 ring-primary/30' : ''}
                ${!isSelected ? 'hover:bg-bg dark:hover:bg-bg-dark' : ''}`}
            >
              <span
                className={`text-xs font-medium ${
                  isSelected ? 'text-white' : today ? 'text-primary font-bold' : 'text-text dark:text-white'
                }`}
              >
                {format(day, 'd')}
              </span>
              {total > 0 && (
                <>
                  <span
                    className={`text-[10px] font-bold tabular-nums ${
                      isSelected ? 'text-white/90' : 'text-text dark:text-white'
                    }`}
                  >
                    {total >= 1000 ? `${(total / 1000).toFixed(1)}k` : formatCurrency(total).replace(' zł', '')}
                  </span>
                  <div className="flex gap-0.5">
                    {uniqueCategories.slice(0, 3).map((catId) => {
                      const cat = categories.find((c) => c.id === catId);
                      return (
                        <span
                          key={catId}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            backgroundColor: isSelected ? 'rgba(255,255,255,0.7)' : cat?.color || '#94A3B8',
                          }}
                        />
                      );
                    })}
                  </div>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
