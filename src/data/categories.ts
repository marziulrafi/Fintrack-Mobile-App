import type { Category } from '../types';


export const CATEGORIES: readonly Category[] = [
  { id: 'food', name: 'Food', nameBn: 'খাবার', type: 'expense', icon: 'restaurant-outline' },
  { id: 'transport', name: 'Transport', nameBn: 'যাতায়াত', type: 'expense', icon: 'bus-outline' },
  { id: 'bills', name: 'Bills', nameBn: 'বিল', type: 'expense', icon: 'receipt-outline' },
  { id: 'shopping', name: 'Shopping', nameBn: 'কেনাকাটা', type: 'expense', icon: 'bag-handle-outline' },
  { id: 'health', name: 'Health', nameBn: 'স্বাস্থ্য', type: 'expense', icon: 'medkit-outline' },
  { id: 'education', name: 'Education', nameBn: 'শিক্ষা', type: 'expense', icon: 'school-outline' },
  { id: 'other-expense', name: 'Other', nameBn: 'অন্যান্য', type: 'expense', icon: 'ellipsis-horizontal' },
  { id: 'salary', name: 'Salary', nameBn: 'বেতন', type: 'income', icon: 'cash-outline' },
  { id: 'other-income', name: 'Other', nameBn: 'অন্যান্য', type: 'income', icon: 'briefcase-outline' },
];
