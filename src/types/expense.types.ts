import type { CategoryResponse } from "./category.types";

export interface CreateExpense {
  description: string;
  amount: number;
  date: Date;
  categoryId: number;
}

export interface ExpenseResponse {
  id: number;
  description: string;
  amount: number;
  date: Date;
  userId: number;
  category: CategoryResponse;
  createdAt: Date;
  updatedAt: Date;
}

export interface UpdateExpense {
  description: string;
  amount: number;
  date: Date;
  categoryId: number;
}

export type RecordsByDate = Record<string, ExpenseResponse[]>;

export interface ExpenseItemProps {
  description: string;
  category: CategoryResponse;
  amount: number;
  onEdit: () => void;
  onDelete: () => void;
  className: string;
}

export interface ExpenseSectionProps {
  dataRecords: [string, ExpenseResponse[]][];
  // totalExpenses: number;
  transactionsCount: number;
  onEdit: (expense: ExpenseResponse) => void;
  openModal: () => void;
}
