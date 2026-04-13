import { ItemList } from './ItemList';
import { Button } from '../ui/Button';
import { formatCurrency } from '../../lib/format';
import type { Category, ReceiptItem } from '../../types';

interface ReceiptFormData {
  storeName: string;
  date: string;
  categoryId: string;
  items: ReceiptItem[];
  total: number;
}

interface ReceiptFormProps {
  data: ReceiptFormData;
  categories: Category[];
  onChange: (data: ReceiptFormData) => void;
  onSave: () => void;
  onDelete?: () => void;
  isNew?: boolean;
}

export function ReceiptForm({
  data,
  categories,
  onChange,
  onSave,
  onDelete,
  isNew = false,
}: ReceiptFormProps) {
  function updateField<K extends keyof ReceiptFormData>(key: K, value: ReceiptFormData[K]) {
    onChange({ ...data, [key]: value });
  }

  function handleItemsChange(items: ReceiptItem[]) {
    const total = items.reduce((sum, item) => sum + item.total, 0);
    onChange({ ...data, items, total });
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block mb-1">
          Sklep
        </label>
        <input
          type="text"
          value={data.storeName}
          onChange={(e) => updateField('storeName', e.target.value)}
          placeholder="Nazwa sklepu"
          className="w-full bg-bg dark:bg-bg-dark rounded-[8px] px-4 py-2.5 text-sm text-text dark:text-white placeholder:text-text-muted/50 outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block mb-1">
            Data
          </label>
          <input
            type="date"
            value={data.date}
            onChange={(e) => updateField('date', e.target.value)}
            className="w-full bg-bg dark:bg-bg-dark rounded-[8px] px-4 py-2.5 text-sm text-text dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block mb-1">
            Kategoria
          </label>
          <select
            value={data.categoryId}
            onChange={(e) => updateField('categoryId', e.target.value)}
            className="w-full bg-bg dark:bg-bg-dark rounded-[8px] px-4 py-2.5 text-sm text-text dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ItemList items={data.items} onChange={handleItemsChange} />

      <div className="flex items-center justify-between pt-4 border-t border-text-muted/10">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block mb-1">
            Łącznie
          </span>
          {data.items.length > 0 ? (
            <p className="text-2xl font-bold text-text dark:text-white tabular-nums">
              {formatCurrency(data.total)}
            </p>
          ) : (
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={data.total || ''}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  updateField('total', isNaN(val) ? 0 : val);
                }}
                placeholder="0,00"
                step="0.01"
                min="0"
                className="w-32 bg-bg dark:bg-bg-dark rounded-[8px] px-3 py-1.5 text-xl font-bold text-text dark:text-white tabular-nums outline-none focus:ring-2 focus:ring-primary/20"
              />
              <span className="text-sm text-text-muted">zł</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {onDelete && (
            <Button variant="danger" onClick={onDelete}>
              Usuń rachunek
            </Button>
          )}
          <Button onClick={onSave}>
            {isNew ? 'Zapisz rachunek' : 'Zapisz zmiany'}
          </Button>
        </div>
      </div>
    </div>
  );
}
