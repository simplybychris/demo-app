import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';
import type { Category } from '../types';

export function useCategories() {
  const categories = useLiveQuery(() =>
    db.categories.orderBy('sortOrder').toArray()
  );

  async function addCategory(category: Omit<Category, 'isBuiltIn' | 'sortOrder'>) {
    const count = await db.categories.count();
    await db.categories.add({
      ...category,
      isBuiltIn: false,
      sortOrder: count + 1,
    });
  }

  async function deleteCategory(id: string) {
    const cat = await db.categories.get(id);
    if (cat?.isBuiltIn) return;
    await db.categories.delete(id);
  }

  function getCategoryById(id: string): Category | undefined {
    return categories?.find((c) => c.id === id);
  }

  return {
    categories: categories ?? [],
    addCategory,
    deleteCategory,
    getCategoryById,
  };
}
