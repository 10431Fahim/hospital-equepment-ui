import { StockLotItem } from '../../interfaces/common/stock.interface';
import {
  StockTransferItem,
  StockTransferLineItem,
  StockTransferLotSummary,
  StockTransferStatus,
} from '../../interfaces/common/stock-transfer.interface';
import { BadgeTone } from '../../shared/ui';

export function getStockTransferStatusLabel(
  status: StockTransferStatus,
): string {
  return status === 'cancelled' ? 'Cancelled' : 'Posted';
}

export function getStockTransferStatusTone(
  status: StockTransferStatus,
): BadgeTone {
  return status === 'cancelled' ? 'danger' : 'positive';
}

export function getStockTransferWarehouseName(
  warehouse: StockTransferItem['fromWarehouse'] | undefined | null,
): string {
  if (!warehouse) {
    return '—';
  }
  if (typeof warehouse === 'object') {
    return warehouse.name || '—';
  }
  return warehouse;
}

export function getStockTransferTotalQty(item: StockTransferItem): number {
  return (item.lines || []).reduce(
    (sum, line) => sum + (Number(line.quantity) || 0),
    0,
  );
}

export function getStockTransferLineLot(
  line: StockTransferLineItem,
): StockTransferLotSummary | null {
  return typeof line.lot === 'object' && line.lot !== null ? line.lot : null;
}

export function getStockTransferLineTargetLotNumber(
  line: StockTransferLineItem,
): string {
  if (!line.targetLot) {
    return '—';
  }
  if (typeof line.targetLot === 'object') {
    return line.targetLot.lotNumber || '—';
  }
  return line.targetLot;
}

export function getStockTransferLineProductName(
  line: StockTransferLineItem,
): string {
  const lot = getStockTransferLineLot(line);
  if (!lot) {
    return '—';
  }
  if (typeof lot.product === 'object' && lot.product !== null) {
    return lot.product.name;
  }
  return '—';
}

export function getStockTransferLineProductCode(
  line: StockTransferLineItem,
): string {
  const lot = getStockTransferLineLot(line);
  if (lot && typeof lot.product === 'object' && lot.product !== null) {
    return lot.product.code || lot.product.sku || '';
  }
  return '';
}

export function getStockTransferLineVariantLabel(
  line: StockTransferLineItem,
): string {
  const lot = getStockTransferLineLot(line);
  if (lot && typeof lot.variant === 'object' && lot.variant !== null) {
    return lot.variant.sizeLabel || lot.variant.name || '—';
  }
  return '—';
}

export function getStockTransferLineLotNumber(
  line: StockTransferLineItem,
): string {
  const lot = getStockTransferLineLot(line);
  return lot?.lotNumber || (typeof line.lot === 'string' ? line.lot : '—');
}

export function formatTransferLotOptionLabel(lot: StockLotItem): string {
  const productName =
    typeof lot.product === 'object' && lot.product !== null
      ? lot.product.name
      : 'Product';
  const variantName =
    typeof lot.variant === 'object' && lot.variant !== null
      ? lot.variant.sizeLabel || lot.variant.name
      : '';
  const parts = [productName];
  if (variantName) {
    parts.push(variantName);
  }
  parts.push(`Lot ${lot.lotNumber}`);
  parts.push(`Avail: ${lot.currentQty}`);
  return parts.join(' · ');
}
