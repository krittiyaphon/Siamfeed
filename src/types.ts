export type TransactionType = 'income' | 'expense';

export type TransactionStatus = 'paid' | 'pending';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  note?: string;
  party?: string; // Customer or vendor name e.g. "ร้านเจ๊น้อย ตลาดไท"
  invoiceNo?: string;
  status: TransactionStatus;
  createdAt: number;
  userId?: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
}

export interface CompanyInfo {
  name: string;
  nameEn: string;
  branch: string;
  phone: string;
  taxId: string;
  targetSalesMonthly: number;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}
