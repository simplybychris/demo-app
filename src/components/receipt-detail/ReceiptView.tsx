import { useEffect, useMemo, useState } from 'react';
import { Card } from '../ui/Card';
import { ReceiptForm } from './ReceiptForm';
import { Receipt as ReceiptIcon } from 'lucide-react';
import type { Category, Receipt, ReceiptItem } from '../../types';

interface ReceiptViewProps {
  receipt?: Receipt | null;
  categories: Category[];
  onSave: (data: {
    storeName: string;
    date: string;
    categoryId: string;
    items: ReceiptItem[];
    total: number;
  }) => void;
  onDelete?: () => void;
  isNew?: boolean;
}

export function ReceiptView({
  receipt,
  categories,
  onSave,
  onDelete,
  isNew = false,
}: ReceiptViewProps) {
  const [formData, setFormData] = useState({
    storeName: '',
    date: new Date().toISOString().split('T')[0],
    categoryId: categories[0]?.id || 'inne',
    items: [] as ReceiptItem[],
    total: 0,
  });

  const imageUrl = useMemo(() => {
    if (receipt?.imageBlob) return URL.createObjectURL(receipt.imageBlob);
    return null;
  }, [receipt?.imageBlob]);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
    };
  }, [imageUrl]);

  useEffect(() => {
    if (receipt) {
      setFormData({
        storeName: receipt.storeName,
        date: receipt.date,
        categoryId: receipt.categoryId,
        items: receipt.items,
        total: receipt.total,
      });
    }
  }, [receipt]);

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Left: Image */}
      <Card className="flex items-center justify-center min-h-[400px]">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Paragon"
            className="max-w-full max-h-[600px] rounded-[12px] object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-text-muted">
            <ReceiptIcon className="w-16 h-16 opacity-30" />
            <p className="text-sm">Brak zdjęcia paragonu</p>
          </div>
        )}
      </Card>

      {/* Right: Form */}
      <Card>
        <ReceiptForm
          data={formData}
          categories={categories}
          onChange={setFormData}
          onSave={() => onSave(formData)}
          onDelete={onDelete}
          isNew={isNew}
        />
      </Card>
    </div>
  );
}
