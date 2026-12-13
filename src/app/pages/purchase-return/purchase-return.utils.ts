import {
  AvailableLotItem,
  PurchaseReturnItem,
  PurchaseReturnStatus,
} from '../../interfaces/common/purchase-return.interface';
import { BadgeTone } from '../../shared/ui';

export function getPurchaseReturnSupplierName(row: PurchaseReturnItem): string {
  if (!row.supplier) {
    return '—';
  }
  return typeof row.supplier === 'string'
    ? row.supplier
    : row.supplier.name || '—';
}

export function getPurchaseReturnReceiptLabel(row: PurchaseReturnItem): string {
  if (!row.receipt) {
    return '—';
  }
  if (typeof row.receipt === 'string') {
    return row.receipt;
  }
  return row.receipt.supplierInvoiceNo
    ? `${row.receipt.receiptNo} (${row.receipt.supplierInvoiceNo})`
    : row.receipt.receiptNo || '—';
}

export function getPurchaseReturnTotalQty(row: PurchaseReturnItem): number {
  return (row.lines ?? []).reduce(
    (sum, line) => sum + (Number(line.quantity) || 0),
    0,
  );
}

export function getPurchaseReturnStatusLabel(
  status: PurchaseReturnStatus,
): string {
  switch (status) {
    case 'posted':
      return 'Posted';
    case 'cancelled':
      return 'Cancelled';
    default:
      return status;
  }
}

export function getPurchaseReturnStatusTone(
  status: PurchaseReturnStatus,
): BadgeTone {
  switch (status) {
    case 'posted':
      return 'positive';
    case 'cancelled':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function formatAvailableLotLabel(lot: AvailableLotItem): string {
  const productName =
    typeof lot.product === 'object' && lot.product
      ? lot.product.name
      : 'Product';
  const variantObj = typeof lot.variant === 'object' ? lot.variant : null;
  const sizeLabel = variantObj?.sizeLabel || variantObj?.name || '';
  const productPart = sizeLabel ? `${productName} (${sizeLabel})` : productName;
  const expiry =
    lot.lotFields && typeof lot.lotFields['expiryDate'] === 'string'
      ? ` · Exp ${lot.lotFields['expiryDate'].slice(0, 10)}`
      : '';
  return `${lot.lotNumber} — ${productPart} · Avail: ${lot.currentQty}${expiry}`;
}
