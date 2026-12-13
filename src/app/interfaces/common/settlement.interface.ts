export type SettlementType =
  | 'collect-hospital'
  | 'pay-supplier'
  | 'pay-doctor'
  | 'pay-technician';

export type SettlementPartyType =
  | 'hospital'
  | 'supplier'
  | 'doctor'
  | 'technician';

export type SettlementDirection = 'in' | 'out';

export type SettlementStatus = 'posted' | 'cancelled';

export interface SettlementPartyRef {
  _id: string;
  name: string;
  shortName?: string | null;
}

export interface SettlementAccountRef {
  _id: string;
  name: string;
  kind?: string;
}

export interface SettlementUserRef {
  _id: string;
  name: string;
}

export interface OpenDocumentItem {
  _id?: string;
  id?: string;
  documentId?: string;
  documentType?: string;
  module?: string;
  documentNo?: string;
  no?: string;
  caseNo?: string;
  receiptNo?: string;
  date: string | Date;
  totalAmount?: number;
  total?: number;
  paidAmount?: number;
  paid?: number;
  dueAmount?: number;
  due?: number;
}

export interface SettlementAllocationInput {
  documentId: string;
  documentType?: string;
  documentNo?: string;
  allocatedAmount: number;
}

export interface SettlementAllocationItem {
  documentId: string;
  documentType?: string;
  documentNo?: string;
  date?: string | Date;
  totalAmount?: number;
  dueBefore?: number;
  allocatedAmount: number;
}

export interface SettlementItem {
  _id: string;
  settlementNo?: string;
  voucherNo?: string;
  type?: SettlementType;
  direction?: SettlementDirection;
  partyType: SettlementPartyType;
  party: string | SettlementPartyRef;
  partyName?: string;
  account: string | SettlementAccountRef;
  method: string;
  date: string | Date;
  amount: number;
  allocatedTotal?: number;
  advanceAmount?: number;
  reference?: string;
  note?: string;
  allocations?: SettlementAllocationItem[];
  transaction?: string | { _id: string; voucherNo?: string } | null;
  status: SettlementStatus;
  cancelReason?: string;
  cancelledAt?: string | Date | null;
  createdBy?: string | SettlementUserRef | null;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface CreateSettlementPayload {
  type: SettlementType;
  partyType: SettlementPartyType;
  party: string;
  account: string;
  method: string;
  date: string;
  amount: number;
  reference?: string;
  note?: string;
  allocations: SettlementAllocationInput[];
  advanceAmount?: number;
}

export interface CancelSettlementPayload {
  reason: string;
}

export interface FilterSettlementPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  from?: string;
  to?: string;
  type?: SettlementType;
  partyType?: SettlementPartyType;
  partyId?: string;
  account?: string;
  status?: SettlementStatus;
}
