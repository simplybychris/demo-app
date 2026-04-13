import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, Check, X } from 'lucide-react';
import { Card } from '../ui/Card';
import { CategoryBadge } from '../ui/CategoryBadge';
import { AddReceiptPanel } from '../dashboard/AddReceiptPanel';
import { formatCurrency, formatDateShort } from '../../lib/format';
import { useCategories } from '../../hooks/useCategories';
import type { Receipt, Category } from '../../types';
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  getDay,
  isToday,
} from 'date-fns';
import { pl } from 'date-fns/locale';

interface SidebarProps {
  recentReceipts: Receipt[];
  categories: Category[];
  daysWithReceipts: string[];
}

function MiniCalendar({ daysWithReceipts }: { daysWithReceipts: string[] }) {
  const now = new Date();
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  const days = eachDayOfInterval({ start, end });
  const startDay = (getDay(start) + 6) % 7; // Monday = 0

  const daysSet = new Set(daysWithReceipts);
  const weekDays = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];

  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2">
        {format(now, 'LLLL yyyy', { locale: pl })}
      </p>
      <div className="grid grid-cols-7 gap-1 text-center">
        {weekDays.map((d) => (
          <span key={d} className="text-[10px] text-text-muted font-medium">
            {d}
          </span>
        ))}
        {Array.from({ length: startDay }).map((_, i) => (
          <span key={`empty-${i}`} />
        ))}
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const hasReceipt = daysSet.has(dateStr);
          const today = isToday(day);

          return (
            <span
              key={dateStr}
              className={`text-[11px] w-6 h-6 flex items-center justify-center rounded-full mx-auto
                ${today ? 'bg-primary text-white font-bold' : ''}
                ${hasReceipt && !today ? 'bg-accent-light text-accent font-semibold dark:bg-accent/20' : ''}
                ${!hasReceipt && !today ? 'text-text-muted' : ''}`}
            >
              {format(day, 'd')}
            </span>
          );
        })}
      </div>
    </div>
  );
}

const ICON_OPTIONS = ['tag', 'star', 'zap', 'coffee', 'gift', 'book', 'music', 'globe', 'umbrella', 'scissors'];
const COLOR_OPTIONS = ['#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1', '#14B8A6', '#E11D48', '#7C3AED'];

function CategoriesCard({ categories }: { categories: Category[] }) {
  const { addCategory } = useCategories();
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIcon] = useState(ICON_OPTIONS[0]);
  const [newColor, setNewColor] = useState(COLOR_OPTIONS[0]);

  async function handleAdd() {
    if (!newName.trim()) return;
    await addCategory({
      id: crypto.randomUUID(),
      name: newName.trim(),
      color: newColor,
      colorLight: newColor + '20',
      icon: newIcon,
    });
    setNewName('');
    setIsAdding(false);
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Kategorie
        </p>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="text-text-muted hover:text-primary transition-colors cursor-pointer"
        >
          {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
      </div>
      {isAdding && (
        <div className="mb-3 space-y-2 p-3 bg-bg dark:bg-bg-dark rounded-[12px]">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nazwa kategorii"
            className="w-full bg-bg-card dark:bg-bg-dark-card rounded-[8px] px-3 py-1.5 text-sm text-text dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
          />
          <div className="flex gap-1 flex-wrap">
            {COLOR_OPTIONS.map((c) => (
              <button
                key={c}
                onClick={() => setNewColor(c)}
                className={`w-5 h-5 rounded-full cursor-pointer transition-transform ${
                  newColor === c ? 'scale-125 ring-2 ring-offset-1 ring-primary' : ''
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <button
            onClick={handleAdd}
            className="w-full py-1.5 bg-primary text-white rounded-[8px] text-xs font-semibold hover:opacity-90 cursor-pointer"
          >
            <Check className="w-3 h-3 inline mr-1" />
            Dodaj
          </button>
        </div>
      )}
      <div className="space-y-2">
        {categories.map((cat) => (
          <CategoryBadge key={cat.id} category={cat} showLabel />
        ))}
      </div>
    </Card>
  );
}

export function Sidebar({ recentReceipts, categories, daysWithReceipts }: SidebarProps) {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <Card>
        <AddReceiptPanel />
      </Card>

      <Card>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-3">
          Ostatnie rachunki
        </p>
        {recentReceipts.length === 0 ? (
          <p className="text-xs text-text-muted">Brak rachunków</p>
        ) : (
          <div className="space-y-2">
            {recentReceipts.map((r) => {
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
                    <p className="text-[11px] text-text-muted">{formatDateShort(r.date)}</p>
                  </div>
                  <span className="text-sm font-bold text-text dark:text-white tabular-nums whitespace-nowrap">
                    {formatCurrency(r.total)}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </Card>

      <CategoriesCard categories={categories} />

      <Card>
        <MiniCalendar daysWithReceipts={daysWithReceipts} />
      </Card>
    </div>
  );
}
