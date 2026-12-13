import {
  StockCountItem,
  StockCountPopulatedUser,
  StockCountPopulatedWarehouse,
  StockCountStatus,
} from '../../interfaces/common/stock-count.interface';
import { BadgeTone } from '../../shared/ui';

export function getStockCountStatusLabel(status: StockCountStatus): string {
  switch (status) {
    case 'draft':
      return 'Draft';
    case 'submitted':
      return 'Submitted';
    case 'approved':
      return 'Approved';
    case 'cancelled':
      return 'Cancelled';
    default:
      return status;
  }
}

export function getStockCountStatusTone(status: StockCountStatus): BadgeTone {
  switch (status) {
    case 'draft':
      return 'neutral';
    case 'submitted':
      return 'warning';
    case 'approved':
      return 'positive';
    case 'cancelled':
      return 'danger';
    default:
      return 'neutral';
  }
}

export function getStockCountWarehouseName(
  warehouse: StockCountItem['warehouse'] | undefined,
): string {
  if (!warehouse) {
    return '—';
  }
  if (typeof warehouse === 'object') {
    return (warehouse as StockCountPopulatedWarehouse).name || '—';
  }
  return '—';
}

export function getStockCountUserName(
  user: string | StockCountPopulatedUser | null | undefined,
): string {
  if (!user) {
    return '—';
  }
  if (typeof user === 'object') {
    return user.name || '—';
  }
  return '—';
}
