import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ReceiptView } from '../components/receipt-detail/ReceiptView';
import { useReceipts } from '../hooks/useReceipts';
import { useCategories } from '../hooks/useCategories';
import type { Receipt } from '../types';

export function ReceiptDetailView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addReceipt, updateReceipt, deleteReceipt, getReceipt } = useReceipts();
  const { categories } = useCategories();
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [loading, setLoading] = useState(true);

  const isNew = id === 'nowy';

  useEffect(() => {
    if (isNew) {
      setLoading(false);
      return;
    }
    if (id) {
      getReceipt(id).then((r) => {
        setReceipt(r ?? null);
        setLoading(false);
      });
    }
  }, [id, isNew]);

  async function handleSave(data: {
    storeName: string;
    date: string;
    categoryId: string;
    items: any[];
    total: number;
  }) {
    if (isNew) {
      await addReceipt(data);
      navigate('/rachunki');
    } else if (id) {
      await updateReceipt(id, data);
      navigate('/rachunki');
    }
  }

  async function handleDelete() {
    if (id && !isNew) {
      await deleteReceipt(id);
      navigate('/rachunki');
    }
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <ReceiptView
        receipt={receipt}
        categories={categories}
        onSave={handleSave}
        onDelete={isNew ? undefined : handleDelete}
        isNew={isNew}
      />
    </div>
  );
}
