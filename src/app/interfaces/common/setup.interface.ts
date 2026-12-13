export type DocumentType =
  | 'purchase-order'
  | 'purchase-receipt'
  | 'case'
  | 'invoice'
  | 'challan'
  | 'quotation'
  | 'receipt'
  | 'voucher';

export type PaymentMethodKind = 'cash' | 'bank' | 'mobile' | 'other';

export interface SetupFilterPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  isActive?: boolean;
}

export interface CompanyProfile {
  _id: string;
  name: string;
  logoUrl?: string;
  address?: string;
  phone?: string;
  email?: string;
  billFooter?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SaveCompanyProfilePayload {
  name: string;
  logoUrl?: string;
  address?: string;
  phone?: string;
  email?: string;
  billFooter?: string;
}

export interface FinancialYear {
  _id: string;
  name: string;
  start: string;
  end: string;
  isCurrent: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SaveFinancialYearPayload {
  name: string;
  start: string;
  end: string;
  isCurrent?: boolean;
}

export interface DocumentNumber {
  _id: string;
  docType: DocumentType;
  prefix: string;
  padding: number;
  counters?: Record<string, number>;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateDocumentNumberPayload {
  docType: DocumentType;
  prefix: string;
  padding?: number;
}

export interface UpdateDocumentNumberPayload {
  prefix?: string;
  padding?: number;
}

export interface UnitItem {
  _id: string;
  name: string;
  shortName: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SaveUnitPayload {
  name: string;
  shortName: string;
}

export interface PaymentMethodItem {
  _id: string;
  name: string;
  kind: PaymentMethodKind;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SavePaymentMethodPayload {
  name: string;
  kind: PaymentMethodKind;
}

export interface WarehouseItem {
  _id: string;
  name: string;
  code: string;
  address?: string;
  isDefault: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SaveWarehousePayload {
  name: string;
  code: string;
  address?: string;
  isDefault?: boolean;
}

export interface AlertSetting {
  _id: string;
  expiryAlertDays: number[];
  lowStockEnabled: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface SaveAlertSettingPayload {
  expiryAlertDays: number[];
  lowStockEnabled?: boolean;
}
