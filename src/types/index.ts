export interface Category {
  id: string;
  name: string;
  color: string;
  colorLight: string;
  icon: string;
  isBuiltIn: boolean;
  sortOrder: number;
}

export interface ReceiptItem {
  name: string;
  quantity?: number;
  price: number;
  total: number;
}

export interface Receipt {
  id: string;
  storeName: string;
  date: string;
  categoryId: string;
  items: ReceiptItem[];
  total: number;
  imageBlob?: Blob;
  imageThumbnail?: Blob;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  id: 'singleton';
  geminiApiKey?: string;
  monthlyBudget: number;
}
