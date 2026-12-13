export const LEDGER_PARTY_TYPES = [
  'hospital',
  'supplier',
  'doctor',
  'technician',
] as const;

export type LedgerPartyType = (typeof LEDGER_PARTY_TYPES)[number];

export const PAYABLE_PARTY_TYPES = [
  'supplier',
  'doctor',
  'technician',
] as const;

export type PayablePartyType = (typeof PAYABLE_PARTY_TYPES)[number];

export type LedgerEntryType =
  | 'case'
  | 'credit-note'
  | 'collection'
  | 'purchase-receipt'
  | 'purchase-return'
  | 'payment'
  | 'case-pay';

export type LedgerDocumentModule =
  | 'sales-case'
  | 'sales-return'
  | 'purchase-receipt'
  | 'purchase-return'
  | 'settlement';

export type AgingBucket = '0-30' | '31-60' | '60+';

export interface LedgerEntryItem {
  date: string | Date;
  entryType: LedgerEntryType;
  documentModule: LedgerDocumentModule;
  documentId: string;
  referenceNo: string;
  description: string;
  debit: number;
  credit: number;
  runningBalance: number;
}

export interface LedgerPartyInfo {
  _id: string;
  type: LedgerPartyType;
  name: string;
  phone: string;
  address?: string;
  openingBalance: number;
}

export interface LedgerTotals {
  totalDebit: number;
  totalCredit: number;
  entryCount: number;
}

export interface PartyLedgerResult {
  party: LedgerPartyInfo;
  period: {
    from: string | Date | null;
    to: string | Date | null;
  };
  openingBalance: number;
  entries: LedgerEntryItem[];
  totals: LedgerTotals;
  closingBalance: number;
}

export interface StatementCompanyProfile {
  name: string;
  logoUrl: string;
  address: string;
  phone: string;
  email: string;
  billFooter: string;
}

export interface PartyStatementResult extends PartyLedgerResult {
  statementTitle: string;
  generatedAt: string | Date;
  companyProfile: StatementCompanyProfile | null;
}

export interface AgingBuckets {
  days0To30: number;
  days31To60: number;
  days60Plus: number;
}

export interface PartyAgingSummary extends AgingBuckets {
  partyId: string;
  partyType: LedgerPartyType;
  partyName: string;
  phone: string;
  openingBalanceDue: number;
  totalDue: number;
  advanceAmount: number;
  openDocumentsCount: number;
}

export interface AgingTotals extends AgingBuckets {
  totalDue: number;
  advanceAmount: number;
  partyCount: number;
}

export interface ReceivableAgingResult {
  asOfDate: string | Date;
  items: PartyAgingSummary[];
  totals: AgingTotals;
}

export interface PayableGroupSummary {
  items: PartyAgingSummary[];
  totals: AgingTotals;
}

export interface PayableSummaryResult {
  asOfDate: string | Date;
  suppliers?: PayableGroupSummary;
  doctors?: PayableGroupSummary;
  technicians?: PayableGroupSummary;
  grandTotals: AgingTotals;
}

export interface PartyLedgerPayload {
  partyType: LedgerPartyType;
  partyId: string;
  from?: string;
  to?: string;
}

export interface ReceivableAgingPayload {
  asOfDate?: string;
  hospitalId?: string;
  includeZero?: boolean;
}

export interface PayableSummaryPayload {
  asOfDate?: string;
  partyType?: PayablePartyType;
  partyId?: string;
  includeZero?: boolean;
}
