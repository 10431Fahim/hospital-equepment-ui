import { AttachmentItem } from './attachment.interface';
import {
  PurchaseOrderProductSummary,
  PurchaseOrderSupplierSummary,
  PurchaseOrderUserSummary,
  PurchaseOrderVariantSummary,
} from './purchase-order.interface';

export type PurchaseReceiptStatus = 'posted' | 'cancelled';

export type ExtraCostType =
  | 'freight'
  | 'customs'
  | 'clearing'
  | 'bank-charge'
  | 'other';

export type ExtraCostPaidTo = 'supplier' | 'other';

export type CostAllocationMethod = 'value' | 'quantity';

export interface PurchaseReceiptWarehouseSummary {
  _id: string;
  name: string;
  code?: string;
}

export interface PurchaseReceiptPoSummary {
  _id: string;
  orderNo: string;
  status?: string;
}

export interface PurchaseReceiptLotSummary {
  _id: string;
  lotNumber: string;
  unitCost?: number;
  landedUnitCost?: number;
  currentQty?: number;
}

export interface PurchaseReceiptLineItem {
  product: string | PurchaseOrderProductSummary;
  variant?: string | PurchaseOrderVariantSummary | null;
  lotNumber: string;
  lotFields?: Record<string, unknown>;
  quantity: number;
  unitPrice?: number;
  lineExtraTotal?: number;
  landedUnitCost?: number;
  confirmAddToExistingLot?: boolean;
  lot?: string | PurchaseReceiptLotSummary | null;
}

export interface PurchaseReceiptExtraCostItem {
  type: ExtraCostType;
  label?: string;
  amount: number;
  extraCostPaidTo: ExtraCostPaidTo;
}

export interface PurchaseReceiptItem {
  _id: string;
  receiptNo: string;
  date: string;
  supplier: string | PurchaseOrderSupplierSummary;
  supplierInvoiceNo: string;
  invoiceAttachments?: Array<string | AttachmentItem>;
  warehouse: string | PurchaseReceiptWarehouseSummary;
  purchaseOrder?: string | PurchaseReceiptPoSummary | null;
  lines: PurchaseReceiptLineItem[];
  extraCosts?: PurchaseReceiptExtraCostItem[];
  allocationMethod: CostAllocationMethod;
  extraCostTotal?: number;
  totalAmount?: number;
  payableToSupplier?: number;
  paidAmount?: number;
  status: PurchaseReceiptStatus;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  cancelledBy?: string | PurchaseOrderUserSummary | null;
  note?: string;
  expiredLotOverrideReason?: string | null;
  createdBy?: string | PurchaseOrderUserSummary | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface PurchaseReceiptLinePayload {
  product: string;
  variant?: string | null;
  lotNumber: string;
  lotFields?: Record<string, unknown>;
  quantity: number;
  unitPrice: number;
  confirmAddToExistingLot?: boolean;
  allowExpired?: boolean;
  expiredOverrideReason?: string;
}

export interface PurchaseReceiptExtraCostPayload {
  type: ExtraCostType;
  label?: string;
  amount: number;
  extraCostPaidTo?: ExtraCostPaidTo;
}

export interface CreatePurchaseReceiptPayload {
  date?: string;
  supplier: string;
  supplierInvoiceNo: string;
  invoiceAttachments?: string[];
  warehouse: string;
  purchaseOrder?: string | null;
  lines: PurchaseReceiptLinePayload[];
  extraCosts?: PurchaseReceiptExtraCostPayload[];
  allocationMethod?: CostAllocationMethod;
  note?: string;
  allowExpiredLots?: boolean;
  expiredLotOverrideReason?: string;
}

export interface UpdatePurchaseReceiptPayload {
  date?: string;
  supplierInvoiceNo?: string;
  invoiceAttachments?: string[];
  extraCosts?: PurchaseReceiptExtraCostPayload[];
  allocationMethod?: CostAllocationMethod;
  note?: string;
}

export interface FilterPurchaseReceiptPayload {
  supplier?: string;
  warehouse?: string;
  purchaseOrder?: string;
  status?: PurchaseReceiptStatus;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CancelPurchaseReceiptPayload {
  reason: string;
}
