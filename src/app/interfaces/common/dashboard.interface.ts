import {
  DoctorSalesItem,
  ExpiryWindowSummary,
  HospitalSupplySummaryItem,
  SalesAnalysisRow,
} from './report.interface';

export interface DashboardDetailQuery {
  module: string;
  endpoint: string;
  method?: 'GET' | 'POST';
  filter: Record<string, unknown>;
}

export interface DashboardSalesPeriod {
  amount: number;
  quantity: number;
  detailQuery?: DashboardDetailQuery;
}

export interface DashboardAccountBalance {
  _id?: string;
  accountId?: string;
  name: string;
  kind?: 'cash' | 'bank' | 'mobile' | string;
  accountNumber?: string;
  balance: number;
}

export interface DashboardCashAndBank {
  totalBalance: number;
  summaryByKind: {
    cash: number;
    bank: number;
    mobile: number;
  };
  accounts: DashboardAccountBalance[];
  detailQuery?: DashboardDetailQuery;
}

export interface DashboardCashInOutPeriod {
  cashIn: number;
  cashOut: number;
  netCashFlow: number;
  detailQuery?: DashboardDetailQuery;
}

export interface DashboardProfit {
  grossProfit: number;
  netProfit: number;
  grossMarginPercent: number;
  netMarginPercent: number;
  isLoss: boolean;
  detailQuery?: DashboardDetailQuery;
}

export interface DashboardSummary {
  asOfDate: string;
  period: {
    today: { from: string; to: string };
    thisMonth: { from: string; to: string };
  };
  sales: {
    today: DashboardSalesPeriod;
    thisMonth: DashboardSalesPeriod;
  };
  topHospitals: {
    items: HospitalSupplySummaryItem[];
    detailQuery?: DashboardDetailQuery;
  };
  topDoctors: {
    items: DoctorSalesItem[];
    detailQuery?: DashboardDetailQuery;
  };
  stentsSoldByProduct: {
    items: SalesAnalysisRow[];
    detailQuery?: DashboardDetailQuery;
  };
  stockInHand: {
    count: number;
    totalQty: number;
    value?: number;
    detailQuery?: DashboardDetailQuery;
  };
  alerts: {
    expiringLotsCount: number;
    expirySummary: ExpiryWindowSummary | null;
    lowStockCount: number;
    expiringDetailQuery?: DashboardDetailQuery;
    lowStockDetailQuery?: DashboardDetailQuery;
  };
  receivableAndPayable: {
    receivableTotal: number;
    receivablePartiesCount: number;
    payableTotal: number;
    payablePartiesCount: number;
    receivableDetailQuery?: DashboardDetailQuery;
    payableDetailQuery?: DashboardDetailQuery;
  };
  expensesThisMonth: {
    totalAmount: number;
    expenseCount: number;
    detailQuery?: DashboardDetailQuery;
  };
  cashAndBank?: DashboardCashAndBank;
  cashInOut?: {
    today: DashboardCashInOutPeriod;
    thisMonth: DashboardCashInOutPeriod;
  };
  profit?: DashboardProfit;
}

export interface MonthlySalesProfitPoint {
  month: string;
  label: string;
  sales: number;
  grossProfit?: number;
  netProfit?: number;
  detailQuery?: DashboardDetailQuery;
}

export interface MonthlyCashFlowPoint {
  month: string;
  label: string;
  cashIn: number;
  cashOut: number;
  netCashFlow: number;
  detailQuery?: DashboardDetailQuery;
}

export interface DashboardCharts {
  asOfDate: string;
  months: number;
  monthlySalesVsProfit: MonthlySalesProfitPoint[];
  cashInVsOut?: MonthlyCashFlowPoint[];
}
