import {
  PurchaseOrderItem,
  PurchaseOrderLineItem,
  PurchaseOrderStatus,
} from '../../interfaces/common/purchase-order.interface';
import { BadgeTone } from '../../shared/ui';

export function getPurchaseOrderStatusLabel(status: PurchaseOrderStatus): string {
  switch (status) {
    case 'open':
      return 'Open';
    case 'partly-received':
      return 'Partly received';
    case 'received':
      return 'Received';
    case 'cancelled':
      return 'Cancelled';
  }
}

export function getPurchaseOrderStatusTone(status: PurchaseOrderStatus): BadgeTone {
  switch (status) {
    case 'open':
      return 'accent';
    case 'partly-received':
      return 'warning';
    case 'received':
      return 'positive';
    case 'cancelled':
      return 'danger';
  }
}

export function getPurchaseOrderSupplierName(po: PurchaseOrderItem): string {
  if (typeof po.supplier === 'object' && po.supplier !== null) {
    return po.supplier.name;
  }
  return '—';
}

export function getPurchaseOrderTotalQty(po: PurchaseOrderItem): number {
  return (po.lines || []).reduce((sum, line) => sum + (line.quantity || 0), 0);
}

export function getPurchaseOrderReceivedQty(po: PurchaseOrderItem): number {
  return (po.lines || []).reduce(
    (sum, line) => sum + (line.receivedQuantity || 0),
    0,
  );
}

export function getPurchaseOrderTotalAmount(po: PurchaseOrderItem): number {
  return (po.lines || []).reduce(
    (sum, line) =>
      sum + (line.quantity || 0) * (line.expectedUnitPrice || 0),
    0,
  );
}

export function getLineProductName(line: PurchaseOrderLineItem): string {
  if (typeof line.product === 'object' && line.product !== null) {
    return line.product.name;
  }
  return '—';
}

export function getLineProductCode(line: PurchaseOrderLineItem): string {
  if (typeof line.product === 'object' && line.product !== null) {
    return line.product.code || '';
  }
  return '';
}

export function getLineVariantLabel(line: PurchaseOrderLineItem): string {
  if (typeof line.variant === 'object' && line.variant !== null) {
    return line.variant.sizeLabel || '—';
  }
  return '—';
}
