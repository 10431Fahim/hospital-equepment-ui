import { AccountKind } from './account.interface';
import { TransactionItem } from './transaction.interface';

export type ReconciliationStatus = 'open' | 'completed';

export const RECONCILIATION_STATUSES: readonly ReconciliationStatus[] = [
  'open',
  'completed',
];

export interface ReconciliationAccountRef {
  _id: string;
  name: string;
  kind: AccountKind;
  bankName?: string;
  lastDigits?: string;
  openingBalance?: number;
}

export interface ReconciliationUserRef {
  _id: string;
  name: string;
  email?: string;
}

export interface ReconciliationItem {
  _id: string;
  account: string | ReconciliationAccountRef;
  statementDate: string | Date;
  statementClosingBalance: number;
  transactions: string[];
  matchedTotal: number;
  status: ReconciliationStatus;
  completedBy?: string | ReconciliationUserRef | null;
  completedAt?: string | Date | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface ReconciliationSummary {
  reconciliation: ReconciliationItem;
  ticked: TransactionItem[];
  unmatched: TransactionItem[];
  tickedCount: number;
  unmatchedCount: number;
  matchedTotal: number;
  bookBalanceOfTicked: number;
  difference: number;
}

export interface StartReconciliationPayload {
  account: string;
  statementDate: string;
  statementClosingBalance: number;
}

export interface FilterReconciliationPayload {
  page?: number;
  pageSize?: number;
  account?: string;
  status?: ReconciliationStatus;
  from?: string;
  to?: string;
}

export interface ToggleReconciliationResult {
  reconciliation: ReconciliationItem;
  transactionId: string;
  reconciled: boolean;
  matchedTotal: number;
}
