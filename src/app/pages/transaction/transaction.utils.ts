import {
  CASH_IN_KINDS,
  CASH_OUT_KINDS,
  CashInKind,
  CashOutKind,
  TransactionAccountRef,
  TransactionKind,
  TransactionStatus,
} from '../../interfaces/common/transaction.interface';
import { BadgeTone, SelectOption } from '../../shared/ui';

export const CASH_IN_KIND_LABELS: Record<CashInKind, string> = {
  collection: 'Collection (hospital / patient)',
  'owner-investment': 'Owner investment',
  'loan-received': 'Loan received',
  'other-income': 'Other income',
  'bank-interest': 'Bank interest',
};

export const CASH_OUT_KIND_LABELS: Record<CashOutKind, string> = {
  'supplier-payment': 'Supplier payment',
  'doctor-pay': 'Doctor pay',
  'technician-pay': 'Technician pay',
  expense: 'Expense',
  'owner-withdrawal': 'Owner withdrawal',
  'loan-repayment': 'Loan repayment',
  'bank-charge': 'Bank charge',
};

export const ALL_KIND_LABELS: Record<TransactionKind, string> = {
  ...CASH_IN_KIND_LABELS,
  ...CASH_OUT_KIND_LABELS,
  'transfer-in': 'Transfer in (not income)',
  'transfer-out': 'Transfer out (not expense)',
};

export const CASH_IN_KIND_OPTIONS: SelectOption<CashInKind>[] =
  CASH_IN_KINDS.map((kind) => ({
    label: CASH_IN_KIND_LABELS[kind],
    value: kind,
  }));

export const CASH_OUT_KIND_OPTIONS: SelectOption<CashOutKind>[] =
  CASH_OUT_KINDS.map((kind) => ({
    label: CASH_OUT_KIND_LABELS[kind],
    value: kind,
  }));

export const PAYMENT_METHOD_OPTIONS: SelectOption<string>[] = [
  { label: 'Cash', value: 'Cash' },
  { label: 'Bank transfer', value: 'Bank transfer' },
  { label: 'Cheque', value: 'Cheque' },
  { label: 'bKash', value: 'bKash' },
  { label: 'Nagad', value: 'Nagad' },
  { label: 'Card', value: 'Card' },
  { label: 'Other', value: 'Other' },
];

export function isTransferKind(kind: TransactionKind): boolean {
  return kind === 'transfer-in' || kind === 'transfer-out';
}

export function getTransactionKindLabel(kind: TransactionKind): string {
  return ALL_KIND_LABELS[kind] ?? kind;
}

export function getTransactionStatusTone(status: TransactionStatus): BadgeTone {
  return status === 'cancelled' ? 'danger' : 'positive';
}

export function getTransactionStatusLabel(status: TransactionStatus): string {
  return status === 'cancelled' ? 'Cancelled' : 'Posted';
}

export function getAccountNameFromRef(
  account: string | TransactionAccountRef | null | undefined,
): string {
  if (!account) {
    return '—';
  }
  if (typeof account === 'string') {
    return account;
  }
  return account.name || '—';
}

export function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
