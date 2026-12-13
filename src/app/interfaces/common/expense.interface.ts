export const EXPENSE_STATUSES = ['posted', 'cancelled'] as const;

export type ExpenseStatus = (typeof EXPENSE_STATUSES)[number];

export interface ExpenseCategoryRef {
  _id: string;
  name: string;
  parent?: string | null;
}

export interface ExpenseAccountRef {
  _id: string;
  name: string;
  type?: string;
  bankName?: string;
  lastDigits?: string;
}

export interface ExpenseTransactionRef {
  _id: string;
  voucherNo?: string;
  status?: string;
  amount?: number;
  date?: string | Date;
}

export interface ExpenseCategoryItem {
  _id: string;
  name: string;
  parent: string | ExpenseCategoryRef | null;
  isActive: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface CreateExpenseCategoryPayload {
  name: string;
  parent?: string | null;
  isActive?: boolean;
}

export interface UpdateExpenseCategoryPayload {
  name?: string;
  parent?: string | null;
  isActive?: boolean;
}

export interface FilterExpenseCategoryPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  parent?: string;
  isActive?: boolean;
}

export interface ExpenseItem {
  _id: string;
  expenseNo: string;
  date: string | Date;
  category: string | ExpenseCategoryRef;
  subCategory?: string | ExpenseCategoryRef | null;
  amount: number;
  account: string | ExpenseAccountRef;
  paidTo?: string;
  note?: string;
  method?: string;
  attachments?: string[];
  transaction?: string | ExpenseTransactionRef | null;
  recurringExpense?: string | null;
  recurringMonth?: string | null;
  status: ExpenseStatus;
  cancelReason?: string;
  cancelledAt?: string | Date | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface CreateExpensePayload {
  date?: string;
  category: string;
  subCategory?: string | null;
  amount: number;
  account: string;
  paidTo?: string;
  note?: string;
  method?: string;
  attachments?: string[];
}

export interface FilterExpensePayload {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  subCategory?: string;
  account?: string;
  status?: ExpenseStatus;
  fromDate?: string;
  toDate?: string;
}

export interface CancelExpensePayload {
  reason: string;
}

export interface SetExpenseBudgetPayload {
  month: string;
  category: string;
  amount: number;
}

export interface ExpenseBudgetItem {
  _id: string;
  month: string;
  category: string | ExpenseCategoryRef;
  amount: number;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface BudgetVsActualRow {
  category: {
    _id: string;
    name: string;
    parent: string | null;
  };
  budget: number;
  actual: number;
  variance: number;
  utilizationPercent: number;
  expenseCount: number;
}

export interface BudgetVsActualReport {
  month: string;
  totalBudget: number;
  totalActual: number;
  totalVariance: number;
  rows: BudgetVsActualRow[];
}

export interface RecurringExpenseItem {
  _id: string;
  title: string;
  category: string | ExpenseCategoryRef;
  subCategory?: string | ExpenseCategoryRef | null;
  amount: number;
  account: string | ExpenseAccountRef;
  dayOfMonth: number;
  paidTo?: string;
  note?: string;
  isActive: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface RecurringReminderItem extends RecurringExpenseItem {
  month: string;
  dueDate: string;
  isDue: boolean;
}

export interface CreateRecurringExpensePayload {
  title: string;
  category: string;
  subCategory?: string | null;
  amount: number;
  account: string;
  dayOfMonth: number;
  paidTo?: string;
  note?: string;
  isActive?: boolean;
}

export interface UpdateRecurringExpensePayload {
  title?: string;
  category?: string;
  subCategory?: string | null;
  amount?: number;
  account?: string;
  dayOfMonth?: number;
  paidTo?: string;
  note?: string;
  isActive?: boolean;
}

export interface FilterRecurringExpensePayload {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  account?: string;
  isActive?: boolean;
}

export interface ConfirmRecurringExpensePayload {
  date?: string;
  month?: string;
  amount?: number;
  account?: string;
  paidTo?: string;
  note?: string;
  method?: string;
  attachments?: string[];
}
