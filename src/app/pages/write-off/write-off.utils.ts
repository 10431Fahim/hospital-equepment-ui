import { StockLotItem } from '../../interfaces/common/stock.interface';
import {
  WriteOffItem,
  WriteOffLineItem,
  WriteOffLotSummary,
  WriteOffReason,
  WriteOffStatus,
} from '../../interfaces/common/write-off.interface';
import { BadgeTone } from '../../shared/ui';

export function getWriteOffReasonLabel(reason: WriteOffReason | string): string {
  switch (reason) {
    case 'damaged':
      return 'Damaged';
    case 'expired':
      return 'Expired';
    case 'other':
      return 'Other';
    default:
      return reason || '—';
  }
}

export function getWriteOffReasonTone(
  reason: WriteOffReason | string,
): BadgeTone {
  switch (reason) {
    case 'damaged':
      return 'warning';
    case 'expired':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function getWriteOffStatusLabel(status: WriteOffStatus): string {
  return status === 'cancelled' ? 'Cancelled' : 'Posted';
}

export function getWriteOffStatusTone(status: WriteOffStatus): BadgeTone {
  return status === 'cancelled' ? 'danger' : 'positive';
}

export function getWriteOffTotalQty(item: WriteOffItem): number {
  return (item.lines || []).reduce(
    (sum, line) => sum + (Number(line.quantity) || 0),
    0,
  );
}

export function getWriteOffLineLot(
  line: WriteOffLineItem,
): WriteOffLotSummary | null {
  return typeof line.lot === 'object' && line.lot !== null ? line.lot : null;
}

export function getWriteOffLineProductName(line: WriteOffLineItem): string {
  const lot = getWriteOffLineLot(line);
  if (!lot) {
    return '—';
  }
  if (typeof lot.product === 'object' && lot.product !== null) {
    return lot.product.name;
  }
  return '—';
}

export function getWriteOffLineProductCode(line: WriteOffLineItem): string {
  const lot = getWriteOffLineLot(line);
  if (lot && typeof lot.product === 'object' && lot.product !== null) {
    return lot.product.code || lot.product.sku || '';
  }
  return '';
}

export function getWriteOffLineVariantLabel(line: WriteOffLineItem): string {
  const lot = getWriteOffLineLot(line);
  if (lot && typeof lot.variant === 'object' && lot.variant !== null) {
    return lot.variant.sizeLabel || lot.variant.name || '—';
  }
  return '—';
}

export function getWriteOffLineWarehouseName(line: WriteOffLineItem): string {
  const lot = getWriteOffLineLot(line);
  if (lot && typeof lot.warehouse === 'object' && lot.warehouse !== null) {
    return lot.warehouse.name;
  }
  return '—';
}

export function getWriteOffLineLotNumber(line: WriteOffLineItem): string {
  const lot = getWriteOffLineLot(line);
  return lot?.lotNumber || (typeof line.lot === 'string' ? line.lot : '—');
}

export function formatWriteOffLotOptionLabel(lot: StockLotItem): string {
  const productName =
    typeof lot.product === 'object' && lot.product !== null
      ? lot.product.name
      : 'Product';
  const variantName =
    typeof lot.variant === 'object' && lot.variant !== null
      ? lot.variant.sizeLabel || lot.variant.name
      : '';
  const warehouseName =
    typeof lot.warehouse === 'object' && lot.warehouse !== null
      ? lot.warehouse.name
      : '';
  const parts = [productName];
  if (variantName) {
    parts.push(variantName);
  }
  parts.push(`Lot ${lot.lotNumber}`);
  if (warehouseName) {
    parts.push(warehouseName);
  }
  parts.push(`Avail: ${lot.currentQty}`);
  return parts.join(' · ');
}
