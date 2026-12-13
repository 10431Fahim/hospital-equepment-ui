import {
  LotFieldsData,
  StockPopulatedProduct,
  StockPopulatedVariant,
} from './stock.interface';

export type StockCountStatus =
  | 'draft'
  | 'submitted'
  | 'approved'
  | 'cancelled';

export interface StockCountPopulatedUser {
  _id: string;
  name: string;
  role?: string;
}

export interface StockCountPopulatedWarehouse {
  _id: string;
  name: string;
  code?: string;
}

export interface StockCountPopulatedLot {
  _id: string;
  product: string | StockPopulatedProduct;
  variant?: string | StockPopulatedVariant | null;
  lotNumber: string;
  lotFields?: LotFieldsData;
  currentQty: number;
  unitCost?: number;
  landedUnitCost?: number;
  barcode?: string;
}

export interface StockCountLineItem {
  lot: string | StockCountPopulatedLot;
  systemQty: number;
  countedQty: number | null;
  difference: number | null;
}

export interface StockCountItem {
  _id: string;
  countNo: string;
  warehouse: string | StockCountPopulatedWarehouse;
  startedAt: string;
  status: StockCountStatus;
  lines: StockCountLineItem[];
  note?: string;
  submittedBy?: string | StockCountPopulatedUser | null;
  submittedAt?: string | null;
  approvedBy?: string | StockCountPopulatedUser | null;
  approvedAt?: string | null;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  cancelledBy?: string | StockCountPopulatedUser | null;
  createdBy?: string | StockCountPopulatedUser | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface StartStockCountPayload {
  warehouse: string;
  startedAt?: string;
  note?: string;
}

export interface UpdateStockCountLinePayload {
  lot?: string;
  barcode?: string;
  countedQty: number;
}

export interface FilterStockCountPayload {
  warehouse?: string;
  status?: StockCountStatus;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CancelStockCountPayload {
  reason: string;
}
