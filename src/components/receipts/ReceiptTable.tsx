import { useNavigate } from 'react-router';
import { Trash2 } from 'lucide-react';
import { CategoryBadge } from '../ui/CategoryBadge';
import { formatCurrency, formatDate } from '../../lib/format';
import type { Receipt, Category } from '../../types';

interface ReceiptTableProps {
  receipts: Receipt[];
  categories: Category[];
  onDelete: (id: string) => void;
}

export function ReceiptTable({ receipts, categories, onDelete }: ReceiptTableProps) {
  const navigate = useNavigate();

  return (
    <div className="bg-bg-card dark:bg-bg-dark-card rounded-[28px] shadow-card overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-text-muted/10">
            <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-text-muted px-6 py-3">
              Sklep
            </th>
            <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-text-muted px-6 py-3">
              Data
            </th>
            <th className="text-left text-[11px] font-semibold uppercase tracking-wider text-text-muted px-6 py-3">
              Kategoria
            </th>
            <th className="text-right text-[11px] font-semibold uppercase tracking-wider text-text-muted px-6 py-3">
              Kwota
            </th>
            <th className="w-12"></th>
          </tr>
        </thead>
        <tbody>
          {receipts.map((receipt) => {
            const cat = categories.find((c) => c.id === receipt.categoryId);
            return (
              <tr
                key={receipt.id}
                onClick={() => navigate(`/rachunki/${receipt.id}`)}
                className="border-b border-text-muted/5 hover:bg-bg dark:hover:bg-bg-dark transition-colors cursor-pointer"
              >
                <td className="px-6 py-3">
                  <span className="text-sm font-medium text-text dark:text-white">
                    {receipt.storeName}
                  </span>
                </td>
                <td className="px-6 py-3">
                  <span className="text-sm text-text-muted">{formatDate(receipt.date)}</span>
                </td>
                <td className="px-6 py-3">
                  {cat && <CategoryBadge category={cat} size="sm" showLabel />}
                </td>
                <td className="px-6 py-3 text-right">
                  <span className="text-sm font-bold text-text dark:text-white tabular-nums">
                    {formatCurrency(receipt.total)}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(receipt.id);
                    }}
                    className="text-text-muted hover:text-accent transition-colors p-1 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
