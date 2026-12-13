export type StockTransferStatus = 'posted' | 'cancelled';

export interface StockTransferWarehouseSummary {
  _id: string;
  name: string;
  code?: string;
}

export interface StockTransferLotSummary {
  _id: string;
  lotNumber: string;
  product?:
    | string
    | {
        _id: string;
        name: string;
        code?: string;
        sku?: string;
      };
  variant?:
    | string
    | {
        _id: string;
        name?: string;
        sizeLabel?: string;
        sku?: string;
      }
    | null;
  warehouse?:
    | string
    | {
        _id: string;
        name: string;
        code?: string;
      }
    | null;
  lotFields?: Record<string, unknown>;
}

export interface StockTransferUserSummary {
  _id: string;
  name: string;
  email?: string;
  username?: string;
}

export interface StockTransferLineItem {
  lot: string | StockTransferLotSummary;
  targetLot?: string | StockTransferLotSummary | null;
  quantity: number;
}

export interface StockTransferItem {
  _id: string;
  transferNo: string;
  date: string;
  fromWarehouse: string | StockTransferWarehouseSummary;
  toWarehouse: string | StockTransferWarehouseSummary;
  lines: StockTransferLineItem[];
  note?: string;
  status: StockTransferStatus;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  cancelledBy?: string | StockTransferUserSummary | null;
  createdBy?: string | StockTransferUserSummary | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface StockTransferLinePayload {
  lot: string;
  quantity: number;
}

export interface CreateStockTransferPayload {
  date?: string;
  fromWarehouse: string;
  toWarehouse: string;
  lines: StockTransferLinePayload[];
  note?: string;
}

export interface FilterStockTransferPayload {
  fromWarehouse?: string;
  toWarehouse?: string;
  status?: StockTransferStatus;
  lot?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CancelStockTransferPayload {
  reason: string;
}
