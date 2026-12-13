import {
  ExpenseAccountRef,
  ExpenseCategoryRef,
  ExpenseStatus,
} from '../../interfaces/common/expense.interface';
import { BadgeTone, SelectOption } from '../../shared/ui';

export const EXPENSE_STATUS_OPTIONS: SelectOption<ExpenseStatus>[] = [
  { label: 'Posted', value: 'posted' },
  { label: 'Cancelled', value: 'cancelled' },
];

export function getExpenseStatusTone(status: ExpenseStatus): BadgeTone {
  return status === 'cancelled' ? 'danger' : 'positive';
}

export function getExpenseStatusLabel(status: ExpenseStatus): string {
  return status === 'cancelled' ? 'Cancelled' : 'Posted';
}

export function getRefId(
  ref: string | { _id: string } | null | undefined,
): string {
  if (!ref) {
    return '';
  }
  return typeof ref === 'string' ? ref : ref._id || '';
}

export function getCategoryName(
  ref: string | ExpenseCategoryRef | null | undefined,
): string {
  if (!ref) {
    return '—';
  }
  return typeof ref === 'string' ? ref : ref.name || '—';
}

export function getAccountName(
  ref: string | ExpenseAccountRef | null | undefined,
): string {
  if (!ref) {
    return '—';
  }
  return typeof ref === 'string' ? ref : ref.name || '—';
}

export function currentMonthKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}
