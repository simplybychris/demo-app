import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus } from 'lucide-react';
import { ReceiptFilters } from '../components/receipts/ReceiptFilters';
import { ReceiptTable } from '../components/receipts/ReceiptTable';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { useReceipts } from '../hooks/useReceipts';
import { useCategories } from '../hooks/useCategories';

export function ReceiptsView() {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const navigate = useNavigate();

  const { receipts, deleteReceipt } = useReceipts({
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
    categoryId: categoryId || undefined,
  });
  const { categories } = useCategories();

  return (
    <div className="p-8 max-w-[1200px] mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-text dark:text-white">Rachunki</h1>
        <Button
          onClick={() => navigate('/rachunki/nowy')}
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Dodaj rachunek
        </Button>
      </div>

      <ReceiptFilters
        dateFrom={dateFrom}
        dateTo={dateTo}
        categoryId={categoryId}
        categories={categories}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
        onCategoryChange={setCategoryId}
      />

      {receipts.length === 0 ? (
        <EmptyState
          title="Brak rachunków"
          description="Dodaj pierwszy rachunek, żeby zobaczyć swoje wydatki."
          action={
            <Button onClick={() => navigate('/rachunki/nowy')}>
              Dodaj rachunek
            </Button>
          }
        />
      ) : (
        <ReceiptTable
          receipts={receipts}
          categories={categories}
          onDelete={deleteReceipt}
        />
      )}
    </div>
  );
}
