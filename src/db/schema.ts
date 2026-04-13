import Dexie, { type EntityTable } from 'dexie';
import type { Receipt, Category, AppSettings } from '../types';
import { seedCategories } from './seed';

const db = new Dexie('HomeBudgetDB') as Dexie & {
  receipts: EntityTable<Receipt, 'id'>;
  categories: EntityTable<Category, 'id'>;
  settings: EntityTable<AppSettings, 'id'>;
};

db.version(1).stores({
  receipts: 'id, date, categoryId, storeName, createdAt',
  categories: 'id, sortOrder',
  settings: 'id',
});

db.on('populate', (tx) => {
  const catTable = tx.table('categories');
  seedCategories.forEach((cat) => catTable.add(cat));

  tx.table('settings').add({
    id: 'singleton',
    monthlyBudget: 5000,
  });
});

export { db };
