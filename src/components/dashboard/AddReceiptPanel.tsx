import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { FileDropzone } from '../ui/FileDropzone';
import { useGemini } from '../../hooks/useGemini';
import { useReceipts } from '../../hooks/useReceipts';
import { fileToBlob } from '../../lib/image';
import { db } from '../../db/schema';

export function AddReceiptPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { hasApiKey, isAnalyzing, error, analyze, clearError } = useGemini();
  const { addReceipt } = useReceipts();
  const navigate = useNavigate();

  async function handleFile(file: File) {
    clearError();
    const result = await analyze(file);

    if (result) {
      const imageBlob = await fileToBlob(file);
      const receiptData = {
        storeName: result.storeName,
        date: result.date,
        categoryId: result.categoryId,
        items: result.items,
        total: result.total,
        imageBlob,
      };

      await addReceipt(receiptData);

      const latest = await db.receipts.orderBy('createdAt').reverse().first();
      if (latest) navigate(`/rachunki/${latest.id}`);
    }
  }

  function handleManualAdd() {
    navigate('/rachunki/nowy');
  }

  if (!isOpen) {
    return (
      <Button onClick={() => setIsOpen(true)} className="w-full flex items-center justify-center gap-2">
        <Plus className="w-4 h-4" />
        Dodaj rachunek
      </Button>
    );
  }

  return (
    <div className="space-y-3">
      <FileDropzone onFile={handleFile} isLoading={isAnalyzing} />
      {error && (
        <p className="text-sm text-accent">{error}</p>
      )}
      {!hasApiKey && (
        <p className="text-xs text-text-muted">
          Brak klucza API Gemini. Możesz dodać rachunek ręcznie.
        </p>
      )}
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" onClick={handleManualAdd} className="flex-1">
          Dodaj ręcznie
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
          Anuluj
        </Button>
      </div>
    </div>
  );
}
