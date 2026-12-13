export type ImportType = 'sales-sheet' | 'opening-balances' | 'opening-stock';

export type ImportRowStatus = 'valid' | 'warning' | 'error';

export type OpeningBalancePartyType =
  | 'hospital'
  | 'doctor'
  | 'technician'
  | 'supplier';

export interface ImportSkippedRow {
  rowNumber: number;
  reason: string;
  sheetName?: string;
}

export interface ImportSalesLine {
  rowNumber: number;
  productName: string;
  product: string | null;
  sizeLabel: string;
  variant: string | null;
  lotNumber: string;
  lot: string | null;
  quantity: number;
  unitPrice: number;
  lotUnitCost: number | null;
}

export interface ImportSalesCase {
  startRowNumber: number;
  endRowNumber: number;
  status: ImportRowStatus;
  date: string | null;
  dateRaw?: string;
  suggestedSwapIso?: string | null;
  patientName?: string;
  patientId?: string;
  doctorName?: string;
  doctor: string | null;
  technicianName?: string;
  technicians?: Array<{ technician: string; pay?: number }>;
  doctorDiscount?: number;
  patientPartyLess?: number;
  specialDiscount?: { enabled: boolean; percent: number };
  hospitalCharge?: { mode: 'manual'; value: number };
  doctorPay?: number;
  technicianPay?: number;
  note?: string;
  allowExpiredOverride?: boolean;
  lines: ImportSalesLine[];
  errors: string[];
  warnings: string[];
}

export interface ImportSalesSheetGroup {
  sheetName: string;
  hospitalId: string | null;
  createHospital: boolean;
  skippedRows: ImportSkippedRow[];
  cases: ImportSalesCase[];
}

export interface SalesSheetPreviewSummary {
  totalSheets: number;
  totalCases: number;
  validCases: number;
  warningCases: number;
  errorCases: number;
}

export interface SalesSheetPreviewResponse {
  statementMonth: string | null;
  sheets: ImportSalesSheetGroup[];
  summary: SalesSheetPreviewSummary;
}

export interface ConfirmSalesSheetCasePayload {
  date: string;
  patientName?: string;
  patientId?: string;
  doctor: string;
  technicians?: Array<{ technician: string; pay?: number }>;
  doctorDiscount?: number;
  patientPartyLess?: number;
  specialDiscount?: { enabled: boolean; percent: number };
  hospitalCharge?: { mode: 'manual'; value: number };
  doctorPay?: number;
  technicianPay?: number;
  note?: string;
  allowExpiredOverride?: boolean;
  lines: Array<{
    product: string;
    variant?: string;
    lot: string;
    quantity: number;
    unitPrice: number;
  }>;
  errors?: string[];
}

export interface ConfirmSalesSheetPayload {
  sheets: Array<{
    sheetName: string;
    hospitalId?: string | null;
    createHospital?: boolean;
    cases: ConfirmSalesSheetCasePayload[];
  }>;
}

export interface ConfirmSalesSheetResult {
  createdCases: number;
  createdHospitals: number;
  caseIds: string[];
  hospitalIds: string[];
}

export interface ImportOpeningBalanceRow {
  rowNumber: number;
  status: ImportRowStatus;
  partyType: OpeningBalancePartyType;
  partyId: string | null;
  partyName: string;
  openingBalance: number | null;
  errors: string[];
  warnings: string[];
}

export interface ImportTableSummary {
  totalRows: number;
  validRows: number;
  warningRows: number;
  errorRows: number;
}

export interface OpeningBalancesPreviewResponse {
  rows: ImportOpeningBalanceRow[];
  summary: ImportTableSummary;
}

export interface ConfirmOpeningBalancesPayload {
  rows: Array<{
    partyType: OpeningBalancePartyType;
    partyId: string;
    partyName?: string;
    openingBalance: number;
    errors?: string[];
  }>;
}

export interface ConfirmOpeningBalancesResult {
  updatedCount: number;
  partyIds: string[];
}

export interface ImportOpeningStockRow {
  rowNumber: number;
  status: ImportRowStatus;
  productName: string;
  product: string | null;
  sizeLabel: string;
  variant: string | null;
  lotNumber: string;
  expiryDate: string | null;
  quantity: number | null;
  unitCost: number;
  warehouseName: string;
  warehouse: string | null;
  note?: string;
  errors: string[];
  warnings: string[];
}

export interface OpeningStockPreviewResponse {
  rows: ImportOpeningStockRow[];
  summary: ImportTableSummary;
}

export interface ConfirmOpeningStockPayload {
  date?: string;
  note?: string;
  rows: Array<{
    product: string;
    variant?: string | null;
    lotNumber: string;
    expiryDate?: string | null;
    quantity: number;
    unitCost: number;
    warehouse: string;
    note?: string;
    errors?: string[];
  }>;
}

export interface ConfirmOpeningStockResult {
  lots?: Array<{ _id: string }>;
  createdCount?: number;
}
