import { AccountKind } from './account.interface';

export type TransactionDirection = 'in' | 'out';

export const CASH_IN_KINDS = [
  'collection',
  'owner-investment',
  'loan-received',
  'other-income',
  'bank-interest',
] as const;

export const CASH_OUT_KINDS = [
  'supplier-payment',
  'doctor-pay',
  'technician-pay',
  'expense',
  'owner-withdrawal',
  'loan-repayment',
  'bank-charge',
] as const;

export const TRANSFER_KINDS = ['transfer-in', 'transfer-out'] as const;

export const SINGLE_TRANSACTION_KINDS = [
  ...CASH_IN_KINDS,
  ...CASH_OUT_KINDS,
] as const;

export const TRANSACTION_KINDS = [
  ...CASH_IN_KINDS,
  ...CASH_OUT_KINDS,
  ...TRANSFER_KINDS,
] as const;

export type CashInKind = (typeof CASH_IN_KINDS)[number];
export type CashOutKind = (typeof CASH_OUT_KINDS)[number];
export type TransferKind = (typeof TRANSFER_KINDS)[number];
export type TransactionKind = (typeof TRANSACTION_KINDS)[number];

export type TransactionStatus = 'posted' | 'cancelled';

export const TRANSACTION_PARTY_TYPES = [
  'hospital',
  'supplier',
  'doctor',
  'technician',
] as const;

export type TransactionPartyType = (typeof TRANSACTION_PARTY_TYPES)[number];

export interface TransactionAccountRef {
  _id: string;
  name: string;
  kind: AccountKind;
}

export interface TransactionParty {
  type: TransactionPartyType;
  id: string;
}

export interface TransactionLinkedDocument {
  module: string;
  id: string;
  no: string;
}

export interface TransactionItem {
  _id: string;
  voucherNo: string;
  date: string | Date;
  account: string | TransactionAccountRef;
  direction: TransactionDirection;
  amount: number;
  kind: TransactionKind;
  method: string;
  reference: string;
  note: string;
  party?: TransactionParty | null;
  linkedDocument?: TransactionLinkedDocument | null;
  category?: string | null;
  transferGroupId?: string | null;
  reconciled: boolean;
  status: TransactionStatus;
  cancelReason?: string;
  cancelledAt?: string | Date | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface CreateTransactionPayload {
  date?: string;
  account: string;
  direction: TransactionDirection;
  amount: number;
  kind: CashInKind | CashOutKind;
  method?: string;
  reference?: string;
  note?: string;
  party?: TransactionParty;
  linkedDocument?: TransactionLinkedDocument;
  category?: string;
  reconciled?: boolean;
}

export interface TransferTransactionPayload {
  date?: string;
  fromAccount: string;
  toAccount: string;
  amount: number;
  method?: string;
  reference?: string;
  note?: string;
}

export interface CancelTransactionPayload {
  reason: string;
}

export interface FilterTransactionPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  from?: string;
  to?: string;
  account?: string;
  kind?: TransactionKind;
  direction?: TransactionDirection;
  partyType?: TransactionPartyType;
  partyId?: string;
  status?: TransactionStatus;
  reconciled?: boolean;
}

export interface CashBookQueryPayload {
  date?: string;
  from?: string;
  to?: string;
  account?: string;
}

export interface CashBookLine {
  _id: string;
  voucherNo: string;
  date: string | Date;
  account: string;
  accountName: string;
  direction: TransactionDirection;
  amount: number;
  kind: TransactionKind;
  method: string;
  reference: string;
  note: string;
  party: TransactionParty | null;
  linkedDocument: TransactionLinkedDocument | null;
  transferGroupId: string | null;
  reconciled: boolean;
  isTransfer: boolean;
}

export interface CashBookResult {
  from: string | Date;
  to: string | Date;
  accountIds: string[];
  openingBalance: number;
  totalIn: number;
  totalOut: number;
  closingBalance: number;
  lines: CashBookLine[];
}

export interface AccountStatementQueryPayload {
  account: string;
  from?: string;
  to?: string;
}

export interface AccountStatementRow {
  _id: string;
  voucherNo: string;
  date: string | Date;
  direction: TransactionDirection;
  amount: number;
  inAmount: number;
  outAmount: number;
  runningBalance: number;
  kind: TransactionKind;
  method: string;
  reference: string;
  note: string;
  party: TransactionParty | null;
  linkedDocument: TransactionLinkedDocument | null;
  transferGroupId: string | null;
  reconciled: boolean;
  isTransfer: boolean;
}

export interface AccountStatementResult {
  accountId: string;
  accountName: string;
  accountKind: AccountKind;
  from: string | Date | null;
  to: string | Date | null;
  openingBalance: number;
  totalIn: number;
  totalOut: number;
  closingBalance: number;
  rows: AccountStatementRow[];
}
