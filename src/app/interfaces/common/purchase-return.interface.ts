export type PurchaseReturnStatus = 'posted' | 'cancelled';

export interface PurchaseReturnSupplierSummary {
  _id: string;
  name: string;
  phone?: string | null;
  address?: string | null;
}

export interface PurchaseReturnReceiptSummary {
  _id: string;
  receiptNo: string;
  supplierInvoiceNo?: string | null;
  date?: string;
}

export interface PurchaseReturnLotSummary {
  _id: string;
  lotNumber: string;
  product?:
    | string
    | {
        _id: string;
        name: string;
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

export interface PurchaseReturnUserSummary {
  _id: string;
  name: string;
  username?: string;
}

export interface PurchaseReturnLineItem {
  lot: string | PurchaseReturnLotSummary;
  quantity: number;
  unitCost?: number;
  lineTotal?: number;
}

export interface PurchaseReturnItem {
  _id: string;
  returnNo: string;
  date: string;
  supplier: string | PurchaseReturnSupplierSummary;
  receipt?: string | PurchaseReturnReceiptSummary | null;
  lines: PurchaseReturnLineItem[];
  total?: number;
  reason?: string;
  status: PurchaseReturnStatus;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  cancelledBy?: string | PurchaseReturnUserSummary | null;
  createdBy?: string | PurchaseReturnUserSummary | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface AvailableLotItem {
  _id: string;
  lotNumber: string;
  product?:
    | string
    | {
        _id: string;
        name: string;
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
  supplier?:
    | string
    | {
        _id: string;
        name: string;
      }
    | null;
  receipt?: string | null;
  currentQty: number;
  unitCost?: number;
  landedUnitCost?: number;
  lotFields?: Record<string, unknown>;
}

export interface FilterLotsPayload {
  supplier?: string;
  onlyInStock?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface PurchaseReturnLinePayload {
  lot: string;
  quantity: number;
  unitCost?: number;
}

export interface CreatePurchaseReturnPayload {
  date?: string;
  supplier: string;
  receipt?: string | null;
  lines: PurchaseReturnLinePayload[];
  reason?: string;
}

export interface FilterPurchaseReturnPayload {
  supplier?: string;
  receipt?: string;
  status?: PurchaseReturnStatus;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CancelPurchaseReturnPayload {
  reason: string;
}
