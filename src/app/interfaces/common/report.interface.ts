export type ExportColumnType = 'text' | 'number' | 'currency' | 'date';
export type ExportColumnAlign = 'left' | 'center' | 'right';

export interface ReportExportColumn {
  key: string;
  label: string;
  type?: ExportColumnType;
  align?: ExportColumnAlign;
}

export interface ReportExportDescriptor {
  title: string;
  subtitle?: string;
  columns: ReportExportColumn[];
  rows: Record<string, unknown>[];
  totals?: Record<string, unknown>;
}

export interface ReportPagination {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface BaseReportQueryPayload {
  from?: string;
  to?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

/* ------------------------------------------------------------------
 * 1. Hospital Sales Sheet
 * ------------------------------------------------------------------ */

export interface HospitalSalesSheetPayload extends BaseReportQueryPayload {
  hospital: string;
}

export interface HospitalSalesSheetRow {
  caseId: string;
  caseNo: string;
  date: string;
  patientName: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  productId: string;
  productName: string;
  productCode: string;
  variantId: string | null;
  sizeLabel: string;
  productSize: string;
  lotNumber: string;
  quantity: number;
  unitPrice: number;
  price: number;
  discounts: number;
  hospitalCharge: number;
  specialDiscount: number;
  doctorPay: number;
  technicianPay: number;
  officeAmount: number;
  costOfItems?: number;
  grossProfit?: number;
}

export interface ProductTotalItem {
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  amount: number;
}

export interface HospitalSalesSheetTotals {
  productTotals: ProductTotalItem[];
  totalStents: number;
  totalGross: number;
  totalDiscounts: number;
  totalHospitalCharge: number;
  totalSpecialDiscount: number;
  totalDoctorPay: number;
  totalTechnicianPay: number;
  totalOfficeAmount: number;
  totalCost?: number;
  totalProfit?: number;
}

export interface HospitalSalesSheetResult {
  hospital: {
    _id: string;
    name: string;
    shortName: string;
  };
  from: string | null;
  to: string | null;
  headerTotals: HospitalSalesSheetTotals;
  rows: HospitalSalesSheetRow[];
  pagination: ReportPagination;
  export: ReportExportDescriptor;
}

/* ------------------------------------------------------------------
 * 2. Hospital Supply / Sales Summary
 * ------------------------------------------------------------------ */

export type HospitalSupplyGroupBy = 'product' | 'month';

export interface HospitalSupplySummaryPayload extends BaseReportQueryPayload {
  groupBy?: HospitalSupplyGroupBy;
}

export interface HospitalSupplyBreakdownByProduct {
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  value: number;
}

export interface HospitalSupplyBreakdownByMonth {
  month: string;
  quantity: number;
  value: number;
  billed: number;
  collected: number;
}

export interface HospitalSupplySummaryItem {
  rank: number;
  hospitalId: string;
  hospitalName: string;
  shortName: string;
  quantity: number;
  value: number;
  billed: number;
  returns: number;
  collected: number;
  due: number;
  totalCost?: number;
  totalProfit?: number;
  byProduct: HospitalSupplyBreakdownByProduct[];
  byMonth: HospitalSupplyBreakdownByMonth[];
  breakdown:
    | HospitalSupplyBreakdownByProduct[]
    | HospitalSupplyBreakdownByMonth[];
}

export interface HospitalSupplySummaryTotals {
  totalHospitals: number;
  totalQuantity: number;
  totalValue: number;
  totalBilled: number;
  totalReturns: number;
  totalCollected: number;
  totalDue: number;
  totalCost?: number;
  totalProfit?: number;
}

export interface HospitalSupplySummaryResult {
  from: string | null;
  to: string | null;
  groupBy: HospitalSupplyGroupBy;
  totals: HospitalSupplySummaryTotals;
  items: HospitalSupplySummaryItem[];
  pagination: ReportPagination;
  export: ReportExportDescriptor;
}

/* ------------------------------------------------------------------
 * 3. Doctor-wise Sales
 * ------------------------------------------------------------------ */

export type DoctorSalesGroupBy = 'hospital' | 'product' | 'month';

export interface DoctorSalesReportPayload extends BaseReportQueryPayload {
  hospital?: string;
  product?: string;
  groupBy?: DoctorSalesGroupBy;
}

export interface DoctorSalesBreakdownByHospital {
  hospitalId: string;
  hospitalName: string;
  shortName: string;
  caseCount: number;
  quantity: number;
  salesValue: number;
}

export interface DoctorSalesBreakdownByProduct {
  productId: string;
  productName: string;
  productCode: string;
  quantity: number;
  salesValue: number;
}

export interface DoctorSalesBreakdownByMonth {
  month: string;
  caseCount: number;
  quantity: number;
  salesValue: number;
}

export interface DoctorSalesTrendItem {
  month: string;
  caseCount: number;
  quantity: number;
  salesValue: number;
  officeAmount: number;
}

export interface DoctorSalesItem {
  rank: number;
  doctorId: string;
  doctorName: string;
  title: string;
  speciality: string;
  caseCount: number;
  quantity: number;
  salesValue: number;
  officeAmount: number;
  byHospital: DoctorSalesBreakdownByHospital[];
  byProduct: DoctorSalesBreakdownByProduct[];
  byMonth: DoctorSalesBreakdownByMonth[];
  breakdown:
    | DoctorSalesBreakdownByHospital[]
    | DoctorSalesBreakdownByProduct[]
    | DoctorSalesBreakdownByMonth[];
}

export interface DoctorSalesTotals {
  totalDoctors: number;
  totalCases: number;
  totalQuantity: number;
  totalSalesValue: number;
  totalOfficeAmount: number;
}

export interface DoctorSalesResult {
  from: string | null;
  to: string | null;
  hospital: string | null;
  product: string | null;
  groupBy: DoctorSalesGroupBy;
  totals: DoctorSalesTotals;
  trend: DoctorSalesTrendItem[];
  items: DoctorSalesItem[];
  pagination: ReportPagination;
  export: ReportExportDescriptor;
}

/* ------------------------------------------------------------------
 * 4. Doctor Commission
 * ------------------------------------------------------------------ */

export type DoctorCommissionReportPayload = BaseReportQueryPayload;

export interface DoctorCommissionItem {
  rank: number;
  doctorId: string;
  doctorName: string;
  title: string;
  speciality: string;
  caseCount: number;
  earned: number;
  paid: number;
  due: number;
}

export interface DoctorCommissionTotals {
  totalDoctors: number;
  totalCases: number;
  totalEarned: number;
  totalPaid: number;
  totalDue: number;
}

export interface DoctorCommissionResult {
  from: string | null;
  to: string | null;
  totals: DoctorCommissionTotals;
  items: DoctorCommissionItem[];
  pagination: ReportPagination;
  export: ReportExportDescriptor;
}

/* ------------------------------------------------------------------
 * 5. Technician Summary
 * ------------------------------------------------------------------ */

export type TechnicianSummaryReportPayload = BaseReportQueryPayload;

export interface TechnicianSummaryItem {
  rank: number;
  technicianId: string;
  technicianName: string;
  phone: string;
  caseCount: number;
  earned: number;
  paid: number;
  due: number;
}

export interface TechnicianSummaryTotals {
  totalTechnicians: number;
  totalCases: number;
  totalEarned: number;
  totalPaid: number;
  totalDue: number;
}

export interface TechnicianSummaryResult {
  from: string | null;
  to: string | null;
  totals: TechnicianSummaryTotals;
  items: TechnicianSummaryItem[];
  pagination: ReportPagination;
  export: ReportExportDescriptor;
}

/* ------------------------------------------------------------------
 * 6. Profit & Loss
 * ------------------------------------------------------------------ */

export type ProfitLossCompareMode =
  | 'none'
  | 'previous-period'
  | 'month-by-month';

export interface ProfitLossReportPayload {
  from?: string;
  to?: string;
  compare?: ProfitLossCompareMode;
  ytd?: boolean;
}

export interface ExpenseCategoryLine {
  categoryId: string;
  categoryName: string;
  amount: number;
  count: number;
}

export interface CaseWithoutCostItem {
  caseId: string;
  caseNo: string;
  date: string;
  hospitalId?: string;
  hospitalName?: string;
  gross: number;
}

export interface ProfitLossStatement {
  grossSalesBeforeReturns: number;
  salesReturnsGross: number;
  salesGross: number;
  doctorDiscount: number;
  patientPartyLess: number;
  hospitalCharge: number;
  specialDiscount: number;
  hospitalCharges: number;
  netSales: number;
  costOfItemsBeforeReturns: number;
  salesReturnsCost: number;
  costOfItemsSold: number;
  grossProfit: number;
  grossMarginPercent: number;
  doctorPay: number;
  technicianPay: number;
  contribution: number;
  expensesByCategory: ExpenseCategoryLine[];
  totalExpenses: number;
  writeOffLoss: number;
  writeOffCount: number;
  netProfit: number;
  netMarginPercent: number;
  caseCount: number;
  salesReturnCount: number;
  casesWithoutCost: CaseWithoutCostItem[];
  casesWithoutCostCount: number;
  warningCount: number;
}

export interface ProfitLossPeriodEntry {
  key: string;
  label: string;
  from: string;
  to: string;
  statement: ProfitLossStatement;
}

export interface ProfitLossVarianceLine {
  current: number;
  previous: number;
  diff: number;
  percentChange: number | null;
}

export interface ProfitLossVariance {
  salesGross: ProfitLossVarianceLine;
  netSales: ProfitLossVarianceLine;
  costOfItemsSold: ProfitLossVarianceLine;
  grossProfit: ProfitLossVarianceLine;
  contribution: ProfitLossVarianceLine;
  totalExpenses: ProfitLossVarianceLine;
  writeOffLoss: ProfitLossVarianceLine;
  netProfit: ProfitLossVarianceLine;
}

export interface ProfitLossResult {
  range: {
    from: string;
    to: string;
  };
  compare: ProfitLossCompareMode;
  current: ProfitLossStatement;
  periods: ProfitLossPeriodEntry[];
  previous?: ProfitLossStatement;
  variance?: ProfitLossVariance;
  months?: ProfitLossPeriodEntry[];
  ytd?: ProfitLossPeriodEntry;
}

/* ------------------------------------------------------------------
 * 7. Profit by Dimension
 * ------------------------------------------------------------------ */

export type ProfitByDimension =
  | 'lot'
  | 'product'
  | 'size'
  | 'category'
  | 'hospital'
  | 'doctor'
  | 'technician'
  | 'case';

export type ProfitBySortField =
  | 'label'
  | 'quantity'
  | 'caseCount'
  | 'grossSales'
  | 'sales'
  | 'cost'
  | 'grossProfit'
  | 'marginPercent';

export interface ProfitByReportPayload {
  from?: string;
  to?: string;
  dimension: ProfitByDimension;
  search?: string;
  sortBy?: ProfitBySortField;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface ProfitByRow {
  key: string;
  label: string;
  secondaryLabel?: string;
  quantity: number;
  caseCount: number;
  grossSales: number;
  sales: number;
  cost: number;
  grossProfit: number;
  marginPercent: number;
}

export interface ProfitByTotals {
  quantity: number;
  caseCount: number;
  grossSales: number;
  sales: number;
  cost: number;
  grossProfit: number;
  marginPercent: number;
}

export interface ProfitByResult {
  dimension: ProfitByDimension;
  range: {
    from: string;
    to: string;
  };
  items: ProfitByRow[];
  totals: ProfitByTotals;
  casesWithoutCost: CaseWithoutCostItem[];
  casesWithoutCostCount: number;
  warningCount: number;
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

/* ------------------------------------------------------------------
 * 8. Cash Flow, Account Balances & Business Position
 * ------------------------------------------------------------------ */

export type CashAccountKind = 'cash' | 'bank' | 'mobile';

export interface CashFlowReportPayload {
  from?: string;
  to?: string;
  account?: string;
}

export interface CashFlowCategoryGroup {
  kind: 'in' | 'out' | 'transfer';
  categoryId: string | null;
  categoryName: string;
  count: number;
  amount: number;
}

export interface CashFlowAccountSummary {
  accountId: string;
  name: string;
  kind: CashAccountKind;
  isActive: boolean;
  openingBalance: number;
  cashIn: number;
  cashOut: number;
  transferIn: number;
  transferOut: number;
  closingBalance: number;
}

export interface CashFlowTransfersSummary {
  transferIn: number;
  transferOut: number;
  netTransfer: number;
  count: number;
  excludedFromTotals: true;
}

export interface CashFlowReportResult {
  range: {
    from: string;
    to: string;
  };
  accountFilter: string | null;
  cashIn: CashFlowCategoryGroup[];
  cashOut: CashFlowCategoryGroup[];
  transfers: CashFlowTransfersSummary;
  accounts: CashFlowAccountSummary[];
  totals: {
    openingBalance: number;
    totalCashIn: number;
    totalCashOut: number;
    netCashFlow: number;
    closingBalance: number;
  };
  export: ReportExportDescriptor;
}

export interface AccountBalanceReportItem {
  accountId: string;
  name: string;
  kind: CashAccountKind;
  isActive?: boolean;
  bankName?: string;
  accountNumber?: string;
  openingBalance?: number;
  balance: number;
}

export interface AccountBalancesResult {
  accounts: AccountBalanceReportItem[];
  totalBalance: number;
  asOfDate: string | null;
  summaryByKind: {
    cash: number;
    bank: number;
    mobile: number;
  };
  export: ReportExportDescriptor;
}

export interface BusinessPositionAccountInput {
  accountId: string;
  name: string;
  kind: CashAccountKind;
  balance: number;
}

export interface BusinessPositionResult {
  managementSummary: true;
  disclaimer: string;
  asOfDate: string;
  cashAndBank: {
    cashBalance: number;
    bankBalance: number;
    mobileBalance: number;
    totalCashAndBank: number;
    accounts: BusinessPositionAccountInput[];
  };
  receivables: {
    hospitals: number;
    totalReceivables: number;
  };
  stock: {
    totalValue: number;
    totalUnits: number;
    lotCount: number;
  };
  payables: {
    suppliers: number;
    doctors: number;
    technicians: number;
    totalPayables: number;
  };
  totalAssets: number;
  totalLiabilities: number;
  netBusinessPosition: number;
  export: ReportExportDescriptor;
}

/* ------------------------------------------------------------------
 * 11. Stock & Purchase Reports (ReportStockController)
 * ------------------------------------------------------------------ */

export interface ApiReportPagination {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export function toReportPagination(
  p: ApiReportPagination | ReportPagination | null | undefined,
): ReportPagination | null {
  if (!p) {
    return null;
  }
  const totalCount = 'totalCount' in p ? p.totalCount : p.total;
  return {
    page: p.page,
    pageSize: p.pageSize,
    totalCount,
    totalPages: p.totalPages,
  };
}

export type StockReportGroupBy = 'product' | 'size' | 'lot';

export interface StockReportPayload extends BaseReportQueryPayload {
  groupBy?: StockReportGroupBy;
  product?: string;
  variant?: string;
  warehouse?: string;
  supplier?: string;
  onlyInStock?: boolean;
}

export interface StockReportItem {
  key: string;
  lotId?: string;
  lotNumber?: string;
  productId: string;
  productName: string;
  productCode: string;
  unit: string;
  variantId: string | null;
  sizeLabel: string;
  warehouseId?: string;
  warehouseName?: string;
  supplierId?: string | null;
  supplierName?: string;
  expiryDate?: string | null;
  lotCount?: number;
  variantCount?: number;
  receivedQty?: number;
  currentQty: number;
  unitCost?: number;
  landedUnitCost?: number;
  minLandedUnitCost?: number;
  maxLandedUnitCost?: number;
  stockValue?: number;
}

export interface StockReportResult {
  groupBy: StockReportGroupBy;
  items: StockReportItem[];
  pagination: ApiReportPagination;
  totals: {
    totalItems: number;
    totalQty: number;
    totalStockValue?: number;
  };
  export: ReportExportDescriptor;
}

export type ExpiryWindowFilter = 'all' | 'expired' | '30' | '60' | '90';

export interface ExpiryReportPayload extends BaseReportQueryPayload {
  window?: ExpiryWindowFilter;
  asOfDate?: string;
  product?: string;
  variant?: string;
  warehouse?: string;
}

export interface ExpiryReportItem {
  lotId: string;
  lotNumber: string;
  productId: string;
  productName: string;
  productCode: string;
  variantId: string | null;
  sizeLabel: string;
  warehouseId: string;
  warehouseName: string;
  supplierId: string | null;
  supplierName: string;
  expiryDate: string;
  window: 'expired' | '30' | '60' | '90';
  daysRemaining: number;
  daysExpired: number;
  currentQty: number;
  landedUnitCost?: number;
  stockValue?: number;
}

export interface ExpiryWindowSummary {
  expired: { count: number; totalQty: number; stockValue?: number };
  days30: { count: number; totalQty: number; stockValue?: number };
  days60: { count: number; totalQty: number; stockValue?: number };
  days90: { count: number; totalQty: number; stockValue?: number };
}

export interface ExpiryReportResult {
  window: ExpiryWindowFilter;
  asOfDate: string;
  summary: ExpiryWindowSummary;
  items: ExpiryReportItem[];
  pagination: ApiReportPagination;
  totals: {
    totalItems: number;
    totalQty: number;
    totalStockValue?: number;
  };
  export: ReportExportDescriptor;
}

export interface LowStockReportPayload extends BaseReportQueryPayload {
  product?: string;
  warehouse?: string;
  onlyZero?: boolean;
}

export interface LowStockReportItem {
  key: string;
  productId: string;
  productName: string;
  productCode: string;
  variantId: string | null;
  sizeLabel: string;
  availableQty: number;
  reorderLevel: number;
  shortage: number;
  lotCount: number;
}

export interface LowStockReportResult {
  items: LowStockReportItem[];
  pagination: ApiReportPagination;
  totals: {
    totalItems: number;
    totalShortage: number;
  };
  export: ReportExportDescriptor;
}

export interface StockMovementsReportPayload extends BaseReportQueryPayload {
  lot?: string;
  product?: string;
  variant?: string;
  warehouse?: string;
  type?: string;
  refModule?: string;
}

export interface StockMovementReportItem {
  _id: string;
  date: string;
  type: string;
  lotNumber: string;
  productName: string;
  productCode: string;
  sizeLabel: string;
  warehouseName: string;
  quantity: number;
  refNo?: string;
  refModule?: string;
  note?: string;
}

export interface StockMovementsReportResult {
  items: StockMovementReportItem[];
  pagination: ApiReportPagination;
  totals: {
    totalMovements: number;
    totalIn: number;
    totalOut: number;
    netQuantity: number;
  };
  export: ReportExportDescriptor;
}

export interface CountDifferencesReportPayload extends BaseReportQueryPayload {
  warehouse?: string;
  status?: string;
  onlyDifferences?: boolean;
}

export interface CountDifferenceReportItem {
  key: string;
  countId: string;
  countNo: string;
  startedAt: string;
  status: string;
  warehouseName: string;
  lotNumber: string;
  productName: string;
  sizeLabel: string;
  systemQty: number;
  countedQty: number;
  difference: number;
  unitCost?: number;
  differenceValue?: number;
}

export interface CountDifferencesReportResult {
  items: CountDifferenceReportItem[];
  pagination: ApiReportPagination;
  totals: {
    totalLines: number;
    totalShortageQty: number;
    totalExcessQty: number;
    netDifferenceQty: number;
    netDifferenceValue?: number;
  };
  export: ReportExportDescriptor;
}

export type WriteOffReturnKind =
  | 'all'
  | 'write-off'
  | 'purchase-return'
  | 'sales-return';

export interface WriteOffsReturnsReportPayload extends BaseReportQueryPayload {
  kind?: WriteOffReturnKind;
  warehouse?: string;
  supplier?: string;
  hospital?: string;
  product?: string;
}

export interface WriteOffReturnReportItem {
  key: string;
  kind: Exclude<WriteOffReturnKind, 'all'>;
  documentId: string;
  documentNo: string;
  date: string;
  partyName: string;
  warehouseName: string;
  lotNumber: string;
  productName: string;
  sizeLabel: string;
  quantity: number;
  amount?: number;
  reason?: string;
}

export interface WriteOffsReturnsReportResult {
  kind: WriteOffReturnKind;
  items: WriteOffReturnReportItem[];
  pagination: ApiReportPagination;
  totals: {
    totalLines: number;
    totalQuantity: number;
    totalAmount?: number;
    writeOffQty: number;
    purchaseReturnQty: number;
    salesReturnQty: number;
  };
  export: ReportExportDescriptor;
}

export interface LotsCostVarianceReportPayload extends BaseReportQueryPayload {
  product?: string;
  variant?: string;
  warehouse?: string;
  onlyInStock?: boolean;
}

export interface LotsCostVarianceLotDetail {
  lotId: string;
  lotNumber: string;
  supplierName: string;
  warehouseName: string;
  currentQty: number;
  unitCost?: number;
  landedUnitCost?: number;
}

export interface LotsCostVarianceItem {
  key: string;
  productId: string;
  productName: string;
  productCode: string;
  variantId: string | null;
  sizeLabel: string;
  lotCount: number;
  totalQty: number;
  minLandedUnitCost?: number;
  maxLandedUnitCost?: number;
  costVariance?: number;
  lots: LotsCostVarianceLotDetail[];
}

export interface LotsCostVarianceReportResult {
  items: LotsCostVarianceItem[];
  pagination: ApiReportPagination;
  totals: {
    totalGroups: number;
    totalLots: number;
  };
  export: ReportExportDescriptor;
}

export interface PurchaseBySupplierReportPayload extends BaseReportQueryPayload {
  supplier?: string;
  warehouse?: string;
}

export interface PurchaseBySupplierItem {
  supplierId: string;
  supplierName: string;
  receiptCount: number;
  totalQuantity: number;
  lastPurchaseDate: string;
  invoiceAmount?: number;
  extraCostTotal?: number;
  totalLandedCost?: number;
  payableToSupplier?: number;
}

export interface PurchaseBySupplierReportResult {
  items: PurchaseBySupplierItem[];
  pagination: ApiReportPagination;
  totals: {
    supplierCount: number;
    receiptCount: number;
    totalQuantity: number;
    invoiceAmount?: number;
    extraCostTotal?: number;
    totalLandedCost?: number;
    payableToSupplier?: number;
  };
  export: ReportExportDescriptor;
}

export interface PurchaseByLotReportPayload extends BaseReportQueryPayload {
  supplier?: string;
  product?: string;
  variant?: string;
  warehouse?: string;
  lotNumber?: string;
}

export interface PurchaseByLotItem {
  key: string;
  receiptId: string;
  receiptNo: string;
  date: string;
  supplierId: string;
  supplierName: string;
  lotId: string | null;
  lotNumber: string;
  productId: string;
  productName: string;
  sizeLabel: string;
  warehouseName: string;
  quantity: number;
  unitPrice?: number;
  lineExtraTotal?: number;
  landedUnitCost?: number;
  lineLandedTotal?: number;
}

export interface PurchaseByLotReportResult {
  items: PurchaseByLotItem[];
  pagination: ApiReportPagination;
  totals: {
    totalLines: number;
    totalQuantity: number;
    totalExtraCost?: number;
    totalLandedCost?: number;
  };
  export: ReportExportDescriptor;
}

export interface PriceComparisonReportPayload extends BaseReportQueryPayload {
  product?: string;
  variant?: string;
  supplier?: string;
  warehouse?: string;
}

export interface PriceComparisonEntry {
  receiptId: string;
  receiptNo: string;
  date: string;
  lotId: string | null;
  lotNumber: string;
  productId: string;
  productName: string;
  productCode: string;
  variantId: string | null;
  sizeLabel: string;
  supplierId: string;
  supplierName: string;
  warehouseId: string;
  warehouseName: string;
  quantity: number;
  unitPrice?: number;
  lineExtraTotal?: number;
  landedUnitCost?: number;
  lineLandedTotal?: number;
}

export interface PriceComparisonSupplierSummary {
  supplierId: string;
  supplierName: string;
  lotCount: number;
  receiptCount: number;
  totalQuantity: number;
  minUnitPrice?: number;
  maxUnitPrice?: number;
  avgUnitPrice?: number;
  minLandedUnitCost?: number;
  maxLandedUnitCost?: number;
  avgLandedUnitCost?: number;
  lastPurchaseDate: string;
}

export interface PriceComparisonReportResult {
  items: PriceComparisonEntry[];
  supplierSummary: PriceComparisonSupplierSummary[];
  pagination: ApiReportPagination;
  totals: {
    totalLots: number;
    supplierCount: number;
    totalQuantity: number;
  };
  export: ReportExportDescriptor;
}

/* ------------------------------------------------------------------
 * 12. Sales Analysis, Movers, Expenses, Traceability, Missing Data, Audit
 * ------------------------------------------------------------------ */

export type SalesAnalysisDimension = 'product' | 'size' | 'category' | 'month';

export interface SalesAnalysisReportPayload extends BaseReportQueryPayload {
  dimension?: SalesAnalysisDimension;
  categoryId?: string;
  productId?: string;
}

export interface SalesAnalysisRow {
  key: string;
  label: string;
  dimension: SalesAnalysisDimension;
  productId?: string;
  productName?: string;
  productCode?: string;
  variantId?: string | null;
  sizeLabel?: string;
  categoryId?: string;
  categoryName?: string;
  month?: string;
  unit?: string;
  caseCount: number;
  quantity: number;
  grossSales: number;
  costOfItems?: number;
  grossMargin?: number;
}

export interface SalesAnalysisReportResult {
  dimension: SalesAnalysisDimension;
  items: SalesAnalysisRow[];
  summary: {
    rowCount: number;
    caseCount: number;
    totalQuantity: number;
    totalGrossSales: number;
    totalCost?: number;
    totalGrossMargin?: number;
  };
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  export: ReportExportDescriptor;
}

export type MoversMode = 'all' | 'best' | 'slowest';

export interface MoversReportPayload extends BaseReportQueryPayload {
  mode?: MoversMode;
  includeZeroSales?: boolean;
  categoryId?: string;
}

export interface MoversRow {
  key: string;
  productId: string;
  productName: string;
  productCode: string;
  categoryName: string;
  unit: string;
  quantitySold: number;
  grossSales: number;
  caseCount: number;
  lastSaleDate: string | null;
  daysSinceLastSale: number | null;
}

export interface MoversReportResult {
  mode: MoversMode;
  items: MoversRow[];
  summary: {
    totalProducts: number;
    totalQuantitySold: number;
    totalGrossSales: number;
    bestMoving: MoversRow | null;
    slowestMoving: MoversRow | null;
  };
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  export: ReportExportDescriptor;
}

export type ExpenseReportGroupBy =
  | 'category'
  | 'month'
  | 'account'
  | 'budget-vs-actual';

export interface ExpenseReportPayload extends BaseReportQueryPayload {
  groupBy?: ExpenseReportGroupBy;
  month?: string;
  categoryId?: string;
  accountId?: string;
}

export interface ExpenseReportRow {
  key: string;
  label: string;
  groupBy: ExpenseReportGroupBy;
  categoryId?: string;
  categoryName?: string;
  month?: string;
  accountId?: string;
  accountName?: string;
  accountType?: string;
  expenseCount: number;
  totalAmount: number;
  budget?: number;
  actual?: number;
  variance?: number;
  utilizationPercent?: number;
}

export interface ExpenseReportResult {
  groupBy: ExpenseReportGroupBy;
  month?: string;
  items: ExpenseReportRow[];
  summary: {
    rowCount?: number;
    expenseCount?: number;
    totalAmount?: number;
    month?: string;
    totalBudget?: number;
    totalActual?: number;
    totalVariance?: number;
  };
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  export: ReportExportDescriptor;
}

export type TraceabilityMode = 'lot' | 'patient';

export interface TraceabilityReportPayload extends BaseReportQueryPayload {
  mode?: TraceabilityMode;
  lotId?: string;
  lotNumber?: string;
  patientName?: string;
  patientId?: string;
}

export interface TraceabilityLotRow {
  type: string;
  date: string;
  documentNo: string;
  party: string;
  quantity: number;
  note?: string;
}

export interface TraceabilityPatientRow {
  caseId: string;
  caseNo: string;
  date: string;
  patientName: string;
  patientId: string;
  hospitalName: string;
  doctorName: string;
  productName: string;
  sizeLabel: string;
  lotNumber: string;
  quantity: number;
  price: number;
  costOfItems?: number;
}

export interface TraceabilityReportResult {
  mode: TraceabilityMode;
  query?: Record<string, unknown>;
  lot?: {
    _id: string;
    lotNumber: string;
    product?: { name?: string; productCode?: string };
    supplier?: { name?: string };
    warehouse?: { name?: string };
    expiryDate?: string | null;
    receivedQty?: number;
    currentQty?: number;
    landedUnitCost?: number;
  };
  items: Array<TraceabilityLotRow & TraceabilityPatientRow>;
  summary: Record<string, number>;
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  export: ReportExportDescriptor;
}

export type MissingDataIssueType =
  | 'all'
  | 'missing-patient-info'
  | 'missing-lot'
  | 'missing-expiry'
  | 'unknown-lot-cost';

export interface MissingDataReportPayload extends BaseReportQueryPayload {
  type?: MissingDataIssueType;
  onlyInStockLots?: boolean;
}

export interface MissingDataRow {
  key: string;
  issueType: Exclude<MissingDataIssueType, 'all'>;
  entityType: 'sales-case' | 'sales-case-line' | 'lot';
  entityId: string;
  documentNo: string;
  date: string | null;
  productId?: string;
  productName?: string;
  productCode?: string;
  categoryName?: string;
  lotId?: string;
  lotNumber?: string;
  patientName?: string;
  patientId?: string;
  detail: string;
}

export interface MissingDataReportResult {
  type: MissingDataIssueType;
  items: MissingDataRow[];
  summary: {
    totalIssues: number;
    'missing-patient-info'?: number;
    'missing-lot'?: number;
    'missing-expiry'?: number;
    'unknown-lot-cost'?: number;
  };
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  export: ReportExportDescriptor;
}

export interface AuditReportPayload {
  page?: number;
  pageSize?: number;
  from?: string;
  to?: string;
  module?: string;
  action?: string;
  documentNo?: string;
  search?: string;
  sortBy?: 'createdAt' | 'module' | 'action' | 'documentNo';
  sortOrder?: 'asc' | 'desc';
}

export interface AuditReportItem {
  _id: string;
  createdAt: string;
  userName?: string;
  userRole?: string;
  module: string;
  action: string;
  documentNo?: string;
  documentId?: string;
  summary?: string;
}

export interface AuditReportResult {
  items: AuditReportItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  export: ReportExportDescriptor;
}
