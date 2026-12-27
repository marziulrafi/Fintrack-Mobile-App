import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type Lang = 'en' | 'bn';
export type TxType = 'income' | 'expense';
export type TxFilter = 'all' | TxType;
export type IconName = ComponentProps<typeof Ionicons>['name'];

// Mirrors the backend's category, plus a Bangla display name.
export interface Category {
  id: string;
  name: string;
  nameBn: string;
  type: TxType;
  icon: IconName;
}

export interface Transaction {
  id: string;
  type: TxType;
  amount: number;
  categoryId: string;
  note: string;
  date: string; // YYYY-MM-DD
  source: 'manual' | 'ai';
}

export interface BudgetStatus {
  id: string;
  month: string; // YYYY-MM
  amount: number;
  category: Category | null; // null = budget for the whole month
  spent: number;
  remaining: number; // negative when over budget
  percentUsed: number; // can exceed 100
}

export type DharDirection = 'lent' | 'borrowed'; // lent = they owe me

export interface Dhar {
  id: string;
  person: string;
  direction: DharDirection;
  amount: number;
  note: string | null;
  date: string; // YYYY-MM-DD
  settledOn: string | null; // null = still open
}

export interface DharBook {
  totalLent: number;
  totalBorrowed: number;
  items: Dhar[]; // newest first
}

export interface User {
  id: string;
  name: string;
  email: string;
  currency: string;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface TransactionItem extends Transaction {
  category: Category;
}

export interface CategorySpend {
  category: Category;
  total: number;
}

export interface MonthSummary {
  income: number;
  expense: number;
  balance: number;
  expenseByCategory: CategorySpend[]; // biggest first
}

export interface TransactionPage {
  items: TransactionItem[];
  total: number;
}
