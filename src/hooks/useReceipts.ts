import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';
import type { Receipt } from '../types';

export function useReceipts(filters?: {
  dateFrom?: string;
  dateTo?: string;
  categoryId?: string;
}) {
  const receipts = useLiveQuery(async () => {
    let collection = db.receipts.orderBy('date').reverse();

    const all = await collection.toArray();

    return all.filter((r) => {
      if (filters?.dateFrom && r.date < filters.dateFrom) return false;
      if (filters?.dateTo && r.date > filters.dateTo) return false;
      if (filters?.categoryId && r.categoryId !== filters.categoryId) return false;
      return true;
    });
  }, [filters?.dateFrom, filters?.dateTo, filters?.categoryId]);

  async function addReceipt(receipt: Omit<Receipt, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString();
    await db.receipts.add({
      ...receipt,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    });
  }

  async function updateReceipt(id: string, data: Partial<Receipt>) {
    await db.receipts.update(id, {
      ...data,
      updatedAt: new Date().toISOString(),
    });
  }

  async function deleteReceipt(id: string) {
    await db.receipts.delete(id);
  }

  async function getReceipt(id: string) {
    return db.receipts.get(id);
  }

  return {
    receipts: receipts ?? [],
    addReceipt,
    updateReceipt,
    deleteReceipt,
    getReceipt,
  };
}
