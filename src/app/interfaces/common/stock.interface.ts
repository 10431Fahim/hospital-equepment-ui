export type StockMovementType =
  | 'purchase-in'
  | 'opening'
  | 'case-out'
  | 'sales-return-in'
  | 'purchase-return-out'
  | 'write-off'
  | 'transfer-out'
  | 'transfer-in'
  | 'adjustment';

export interface LotFieldsData {
  expiryDate?: string | null;
  manufacturingDate?: string | null;
  serialNumber?: string;
  barcode?: string;
  mrp?: number;
  countryOfOrigin?: string;
  registrationNo?: string;
  supplierBatchRef?: string;
  note?: string;
  customFields?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface StockPopulatedProduct {
  _id: string;
  name: string;
  code?: string;
  sku?: string;
  brand?: string;
  unit?: string;
  category?: string | { _id: string; name?: string };
  reorderLevel?: number;
}

export interface StockPopulatedVariant {
  _id: string;
  sizeLabel?: string;
  name?: string;
  sku?: string;
  reorderLevel?: number;
}

export interface StockPopulatedWarehouse {
  _id: string;
  name: string;
  code?: string;
}

export interface StockPopulatedSupplier {
  _id: string;
  name: string;
}

export interface StockLotItem {
  _id: string;
  lotNumber: string;
  product: string | StockPopulatedProduct;
  variant?: string | StockPopulatedVariant | null;
  warehouse?: string | StockPopulatedWarehouse | null;
  supplier?: string | StockPopulatedSupplier | null;
  lotFields?: LotFieldsData;
  receivedQty?: number;
  currentQty: number;
  balance?: number;
  unitCost?: number;
  landedUnitCost?: number;
  barcode?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterLotsPayload {
  product?: string;
  variant?: string | null;
  warehouse?: string;
  supplier?: string;
  onlyInStock?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface StockBalanceItem {
  lot: string;
  lotNumber: string;
  product: string | StockPopulatedProduct;
  variant?: string | StockPopulatedVariant | null;
  warehouse?: string | StockPopulatedWarehouse | null;
  lotFields?: LotFieldsData;
  expiryDate?: string | null;
  unitCost?: number;
  landedUnitCost?: number;
  balance: number;
}

export interface FilterStockBalancesPayload {
  product?: string;
  variant?: string | null;
  warehouse?: string;
  lot?: string;
  onlyInStock?: boolean;
  page?: number;
  pageSize?: number;
}

export interface OpeningStockLinePayload {
  product: string;
  variant?: string | null;
  warehouse?: string;
  lotNumber: string;
  lotFields?: LotFieldsData;
  quantity: number;
  unitCost: number;
  landedUnitCost?: number;
  note?: string;
}

export interface AddOpeningStockPayload {
  date?: string;
  warehouse?: string;
  note?: string;
  lines: OpeningStockLinePayload[];
}

export interface StockMovementPopulatedLot {
  _id: string;
  lotNumber: string;
  product?: string | StockPopulatedProduct;
  variant?: string | StockPopulatedVariant | null;
}

export interface StockMovementCreatedBy {
  _id: string;
  name?: string;
  username?: string;
}

export interface StockMovementItem {
  _id: string;
  lot: string | StockMovementPopulatedLot;
  warehouse?: string | StockPopulatedWarehouse | null;
  type: StockMovementType;
  quantity: number;
  balanceAfter?: number;
  refModule?: string;
  refId?: string;
  refNo?: string;
  date: string;
  createdBy?: string | StockMovementCreatedBy | null;
  note?: string;
  createdAt?: string;
}

export interface FilterStockMovementsPayload {
  lot?: string;
  warehouse?: string;
  type?: StockMovementType | '';
  refModule?: string;
  refId?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface StockAlertLotItem {
  lotId: string;
  lotNumber: string;
  product: StockPopulatedProduct | null;
  variant: StockPopulatedVariant | null;
  sizeLabel: string;
  warehouse: StockPopulatedWarehouse | null;
  currentQty: number;
  expiry: string;
  daysRemaining?: number;
  daysExpired?: number;
}

export interface StockExpiringBucket {
  windowDays: number;
  minDays: number;
  maxDays: number;
  count: number;
  lots: StockAlertLotItem[];
}

export interface StockLowStockItem {
  product: StockPopulatedProduct;
  variant: StockPopulatedVariant | null;
  sizeLabel: string;
  availableQty: number;
  reorderLevel: number;
  deficit: number;
}

export interface StockAlertsData {
  settings: {
    expiryAlertDays: number[];
    lowStockEnabled: boolean;
  };
  expired: StockAlertLotItem[];
  expiringSoon: StockExpiringBucket[];
  lowStock: StockLowStockItem[];
  summary: {
    expiredCount: number;
    expiringSoonCount: number;
    lowStockCount: number;
  };
}

export interface LotPickerPayload {
  product: string;
  variant?: string | null;
  warehouse?: string;
  allowExpiredOverride?: boolean;
  overrideReason?: string;
}

export interface LotPickerItem {
  _id: string;
  product: string;
  variant: string | null;
  warehouse: string;
  lotNumber: string;
  expiry: string | null;
  availableQty: number;
  landedUnitCost?: number | null;
  isExpired: boolean;
  lotFields?: LotFieldsData;
}

export interface LotPickerBlockedItem {
  _id: string;
  product: string;
  variant: string | null;
  warehouse: string;
  lotNumber: string;
  expiry: string | null;
  availableQty: number;
  reason: string;
  isExpired: boolean;
}

export interface LotPickerResponseData {
  lots: LotPickerItem[];
  blocked: LotPickerBlockedItem[];
}
