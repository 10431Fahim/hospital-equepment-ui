import {
  CostAllocationMethod,
  PurchaseReceiptExtraCostPayload,
} from './purchase-receipt.interface';

export type BulkLotRowStatus = 'ok' | 'error' | 'warning';

export interface BulkLotPreviewRow {
  rowNumber: number;
  status: BulkLotRowStatus;
  messages: string[];
  productCode: string;
  productId: string | null;
  productName: string;
  sizeValues: Record<string, string>;
  variantId: string | null;
  sizeLabel: string;
  lotNumber: string;
  quantity: number | null;
  unitPrice: number | null;
  lotFields: Record<string, unknown>;
  confirmAddToExistingLot?: boolean;
}

export interface BulkLotPreviewResult {
  categoryId: string;
  categoryName: string;
  totalRows: number;
  okCount: number;
  warningCount: number;
  errorCount: number;
  canConfirm: boolean;
  rows: BulkLotPreviewRow[];
}

export interface BulkLotConfirmRowPayload {
  rowNumber?: number;
  status?: BulkLotRowStatus;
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

export interface ConfirmBulkLotUploadPayload {
  date?: string;
  supplier: string;
  supplierInvoiceNo: string;
  invoiceAttachments?: string[];
  warehouse: string;
  purchaseOrder?: string | null;
  rows: BulkLotConfirmRowPayload[];
  extraCosts?: PurchaseReceiptExtraCostPayload[];
  allocationMethod?: CostAllocationMethod;
  note?: string;
  allowExpiredLots?: boolean;
  expiredLotOverrideReason?: string;
}
