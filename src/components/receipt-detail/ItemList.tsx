import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../lib/format';
import type { ReceiptItem } from '../../types';

interface ItemListProps {
  items: ReceiptItem[];
  onChange: (items: ReceiptItem[]) => void;
  readOnly?: boolean;
}

export function ItemList({ items, onChange, readOnly = false }: ItemListProps) {
  function updateItem(index: number, field: keyof ReceiptItem, value: string) {
    const updated = [...items];
    if (field === 'name') {
      updated[index] = { ...updated[index], name: value };
    } else {
      const num = parseFloat(value);
      const safeNum = isNaN(num) ? 0 : num;
      updated[index] = { ...updated[index], [field]: safeNum };
      if (field === 'price' || field === 'quantity') {
        updated[index].total = (updated[index].quantity || 1) * (updated[index].price || 0);
      }
    }
    onChange(updated);
  }

  function addItem() {
    onChange([...items, { name: '', quantity: 1, price: 0, total: 0 }]);
  }

  function removeItem(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          Pozycje
        </p>
        {!readOnly && (
          <Button variant="ghost" size="sm" onClick={addItem}>
            <Plus className="w-3 h-3 mr-1 inline" />
            Dodaj
          </Button>
        )}
      </div>

      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              value={item.name}
              onChange={(e) => updateItem(i, 'name', e.target.value)}
              placeholder="Nazwa produktu"
              readOnly={readOnly}
              className="flex-1 bg-bg dark:bg-bg-dark rounded-[8px] px-3 py-2 text-sm text-text dark:text-white placeholder:text-text-muted/50 outline-none focus:ring-2 focus:ring-primary/20"
            />
            <input
              type="number"
              value={item.quantity || ''}
              onChange={(e) => updateItem(i, 'quantity', e.target.value)}
              placeholder="Ilość"
              readOnly={readOnly}
              className="w-16 bg-bg dark:bg-bg-dark rounded-[8px] px-2 py-2 text-sm text-text dark:text-white text-center tabular-nums outline-none focus:ring-2 focus:ring-primary/20"
            />
            <input
              type="number"
              value={item.price || ''}
              onChange={(e) => updateItem(i, 'price', e.target.value)}
              placeholder="Cena"
              readOnly={readOnly}
              step="0.01"
              className="w-24 bg-bg dark:bg-bg-dark rounded-[8px] px-2 py-2 text-sm text-text dark:text-white text-right tabular-nums outline-none focus:ring-2 focus:ring-primary/20"
            />
            <span className="w-24 text-sm font-bold text-text dark:text-white tabular-nums text-right">
              {formatCurrency(item.total)}
            </span>
            {!readOnly && (
              <button
                onClick={() => removeItem(i)}
                className="text-text-muted hover:text-accent transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
