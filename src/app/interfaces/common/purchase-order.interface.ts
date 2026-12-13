export type PurchaseOrderStatus =
  | 'open'
  | 'partly-received'
  | 'received'
  | 'cancelled';

export interface PurchaseOrderSupplierSummary {
  _id: string;
  name: string;
  phone?: string | null;
}

export interface PurchaseOrderProductSummary {
  _id: string;
  name: string;
  code: string;
  unit?: string;
}

export interface PurchaseOrderVariantSummary {
  _id: string;
  sizeLabel: string;
  sku?: string;
}

export interface PurchaseOrderUserSummary {
  _id: string;
  name: string;
  email?: string;
  role?: string;
}

export interface PurchaseOrderLineItem {
  product: string | PurchaseOrderProductSummary;
  variant?: string | PurchaseOrderVariantSummary | null;
  quantity: number;
  receivedQuantity?: number;
  expectedUnitPrice?: number;
}

export interface PurchaseOrderItem {
  _id: string;
  orderNo: string;
  date: string;
  supplier: string | PurchaseOrderSupplierSummary;
  expectedDate?: string | null;
  lines: PurchaseOrderLineItem[];
  note?: string;
  status: PurchaseOrderStatus;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  createdBy?: string | PurchaseOrderUserSummary | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface PurchaseOrderLinePayload {
  product: string;
  variant?: string | null;
  quantity: number;
  expectedUnitPrice?: number;
}

export interface SavePurchaseOrderPayload {
  date?: string;
  supplier: string;
  expectedDate?: string | null;
  lines: PurchaseOrderLinePayload[];
  note?: string;
}

export interface FilterPurchaseOrderPayload {
  supplier?: string;
  status?: PurchaseOrderStatus;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CancelPurchaseOrderPayload {
  reason: string;
}
