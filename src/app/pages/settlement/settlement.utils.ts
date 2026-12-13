import {
  OpenDocumentItem,
  SettlementItem,
  SettlementPartyType,
  SettlementStatus,
  SettlementType,
} from '../../interfaces/common/settlement.interface';
import { BadgeTone, SelectOption, TabItem } from '../../shared/ui';

export const SETTLEMENT_TYPE_TABS: TabItem[] = [
  { id: 'collect-hospital', label: 'Collect from hospital' },
  { id: 'pay-supplier', label: 'Pay supplier' },
  { id: 'pay-doctor', label: 'Pay doctor' },
  { id: 'pay-technician', label: 'Pay technician' },
];

export const SETTLEMENT_TYPE_LABELS: Record<SettlementType, string> = {
  'collect-hospital': 'Collect from hospital',
  'pay-supplier': 'Pay supplier',
  'pay-doctor': 'Pay doctor',
  'pay-technician': 'Pay technician',
};

export const SETTLEMENT_PARTY_TYPE_LABELS: Record<SettlementPartyType, string> = {
  hospital: 'Hospital',
  supplier: 'Supplier',
  doctor: 'Doctor',
  technician: 'Technician',
};

export const SETTLEMENT_TYPE_OPTIONS: SelectOption<string>[] = [
  { label: 'Collect from hospital', value: 'collect-hospital' },
  { label: 'Pay supplier', value: 'pay-supplier' },
  { label: 'Pay doctor', value: 'pay-doctor' },
  { label: 'Pay technician', value: 'pay-technician' },
];

export const SETTLEMENT_STATUS_OPTIONS: SelectOption<string>[] = [
  { label: 'Posted', value: 'posted' },
  { label: 'Cancelled', value: 'cancelled' },
];

export function partyTypeForSettlementType(
  type: SettlementType,
): SettlementPartyType {
  switch (type) {
    case 'collect-hospital':
      return 'hospital';
    case 'pay-supplier':
      return 'supplier';
    case 'pay-doctor':
      return 'doctor';
    case 'pay-technician':
      return 'technician';
  }
}

export function settlementTypeForPartyType(
  partyType: SettlementPartyType,
): SettlementType {
  switch (partyType) {
    case 'hospital':
      return 'collect-hospital';
    case 'supplier':
      return 'pay-supplier';
    case 'doctor':
      return 'pay-doctor';
    case 'technician':
      return 'pay-technician';
  }
}

export function getSettlementType(item: SettlementItem): SettlementType {
  if (item.type) {
    return item.type;
  }
  return settlementTypeForPartyType(item.partyType);
}

export function getSettlementTypeLabel(item: SettlementItem): string {
  const t = getSettlementType(item);
  return SETTLEMENT_TYPE_LABELS[t] ?? t;
}

export function getSettlementPartyName(item: SettlementItem): string {
  if (item.partyName) {
    return item.partyName;
  }
  if (!item.party) {
    return '—';
  }
  if (typeof item.party === 'string') {
    return item.party;
  }
  return item.party.shortName || item.party.name || '—';
}

export function getSettlementAccountName(item: SettlementItem): string {
  if (!item.account) {
    return '—';
  }
  if (typeof item.account === 'string') {
    return item.account;
  }
  return item.account.name || '—';
}

export function getSettlementNo(item: SettlementItem): string {
  return (
    item.settlementNo ||
    item.voucherNo ||
    item._id.slice(-6).toUpperCase()
  );
}

export function getSettlementStatusTone(status: SettlementStatus): BadgeTone {
  return status === 'cancelled' ? 'danger' : 'positive';
}

export function getSettlementStatusLabel(status: SettlementStatus): string {
  return status === 'cancelled' ? 'Cancelled' : 'Posted';
}

export function getSettlementAllocatedTotal(item: SettlementItem): number {
  if (item.allocatedTotal !== undefined && item.allocatedTotal !== null) {
    return Number(item.allocatedTotal) || 0;
  }
  return (item.allocations ?? []).reduce(
    (sum, a) => sum + (Number(a.allocatedAmount) || 0),
    0,
  );
}

export function getSettlementAdvanceAmount(item: SettlementItem): number {
  if (item.advanceAmount !== undefined && item.advanceAmount !== null) {
    return Number(item.advanceAmount) || 0;
  }
  return Math.max(
    0,
    (Number(item.amount) || 0) - getSettlementAllocatedTotal(item),
  );
}

export function getOpenDocId(doc: OpenDocumentItem): string {
  return doc.documentId || doc._id || doc.id || '';
}

export function getOpenDocNo(doc: OpenDocumentItem): string {
  return (
    doc.documentNo ||
    doc.no ||
    doc.caseNo ||
    doc.receiptNo ||
    getOpenDocId(doc).slice(-6).toUpperCase()
  );
}

export function getOpenDocType(
  doc: OpenDocumentItem,
  partyType: SettlementPartyType,
): string {
  if (doc.documentType) {
    return doc.documentType;
  }
  if (doc.module) {
    return doc.module;
  }
  return partyType === 'hospital'
    ? 'salesCase'
    : partyType === 'supplier'
      ? 'purchaseReceipt'
      : 'salesCase';
}

export function getOpenDocTotal(doc: OpenDocumentItem): number {
  return Number(doc.totalAmount ?? doc.total ?? 0);
}

export function getOpenDocPaid(doc: OpenDocumentItem): number {
  return Number(doc.paidAmount ?? doc.paid ?? 0);
}

export function getOpenDocDue(doc: OpenDocumentItem): number {
  return Math.max(0, Number(doc.dueAmount ?? doc.due ?? 0));
}
