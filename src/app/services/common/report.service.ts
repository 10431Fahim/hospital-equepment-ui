import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AccountBalancesResult,
  AuditReportPayload,
  AuditReportResult,
  BusinessPositionResult,
  CashFlowReportPayload,
  CashFlowReportResult,
  CountDifferencesReportPayload,
  CountDifferencesReportResult,
  DoctorCommissionReportPayload,
  DoctorCommissionResult,
  DoctorSalesReportPayload,
  DoctorSalesResult,
  ExpenseReportPayload,
  ExpenseReportResult,
  ExpiryReportPayload,
  ExpiryReportResult,
  HospitalSalesSheetPayload,
  HospitalSalesSheetResult,
  HospitalSupplySummaryPayload,
  HospitalSupplySummaryResult,
  LotsCostVarianceReportPayload,
  LotsCostVarianceReportResult,
  LowStockReportPayload,
  LowStockReportResult,
  MissingDataReportPayload,
  MissingDataReportResult,
  MoversReportPayload,
  MoversReportResult,
  PriceComparisonReportPayload,
  PriceComparisonReportResult,
  ProfitByReportPayload,
  ProfitByResult,
  ProfitLossReportPayload,
  ProfitLossResult,
  PurchaseByLotReportPayload,
  PurchaseByLotReportResult,
  PurchaseBySupplierReportPayload,
  PurchaseBySupplierReportResult,
  SalesAnalysisReportPayload,
  SalesAnalysisReportResult,
  StockMovementsReportPayload,
  StockMovementsReportResult,
  StockReportPayload,
  StockReportResult,
  TechnicianSummaryReportPayload,
  TechnicianSummaryResult,
  TraceabilityReportPayload,
  TraceabilityReportResult,
  WriteOffsReturnsReportPayload,
  WriteOffsReturnsReportResult,
} from '../../interfaces/common/report.interface';
import { ResponsePayload } from '../../interfaces/core/response-payload.interface';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private readonly http = inject(HttpClient);
  private readonly hospitalBase = `${environment.apiBaseLink}/api/report-hospital`;
  private readonly doctorBase = `${environment.apiBaseLink}/api/report-doctor`;
  private readonly profitBase = `${environment.apiBaseLink}/api/report-profit`;
  private readonly cashBase = `${environment.apiBaseLink}/api/report-cash`;
  private readonly stockBase = `${environment.apiBaseLink}/api/report-stock`;
  private readonly otherBase = `${environment.apiBaseLink}/api/report-other`;

  getHospitalSalesSheet(
    payload: HospitalSalesSheetPayload,
  ): Observable<ResponsePayload<HospitalSalesSheetResult>> {
    return this.http.post<ResponsePayload<HospitalSalesSheetResult>>(
      `${this.hospitalBase}/sales-sheet`,
      payload,
    );
  }

  getHospitalSupplySummary(
    payload: HospitalSupplySummaryPayload = {},
  ): Observable<ResponsePayload<HospitalSupplySummaryResult>> {
    return this.http.post<ResponsePayload<HospitalSupplySummaryResult>>(
      `${this.hospitalBase}/supply-summary`,
      payload,
    );
  }

  getDoctorSales(
    payload: DoctorSalesReportPayload = {},
  ): Observable<ResponsePayload<DoctorSalesResult>> {
    return this.http.post<ResponsePayload<DoctorSalesResult>>(
      `${this.doctorBase}/doctor-sales`,
      payload,
    );
  }

  getDoctorCommission(
    payload: DoctorCommissionReportPayload = {},
  ): Observable<ResponsePayload<DoctorCommissionResult>> {
    return this.http.post<ResponsePayload<DoctorCommissionResult>>(
      `${this.doctorBase}/doctor-commission`,
      payload,
    );
  }

  getTechnicianSummary(
    payload: TechnicianSummaryReportPayload = {},
  ): Observable<ResponsePayload<TechnicianSummaryResult>> {
    return this.http.post<ResponsePayload<TechnicianSummaryResult>>(
      `${this.doctorBase}/technician-summary`,
      payload,
    );
  }

  getProfitLoss(
    payload: ProfitLossReportPayload = {},
  ): Observable<ResponsePayload<ProfitLossResult>> {
    return this.http.post<ResponsePayload<ProfitLossResult>>(
      `${this.profitBase}/profit-loss`,
      payload,
    );
  }

  getProfitBy(
    payload: ProfitByReportPayload,
  ): Observable<ResponsePayload<ProfitByResult>> {
    return this.http.post<ResponsePayload<ProfitByResult>>(
      `${this.profitBase}/profit-by`,
      payload,
    );
  }

  getCashFlow(
    payload: CashFlowReportPayload = {},
  ): Observable<ResponsePayload<CashFlowReportResult>> {
    return this.http.post<ResponsePayload<CashFlowReportResult>>(
      `${this.cashBase}/cash-flow`,
      payload,
    );
  }

  getAccountBalances(
    asOfDate?: string,
  ): Observable<ResponsePayload<AccountBalancesResult>> {
    return this.http.get<ResponsePayload<AccountBalancesResult>>(
      `${this.cashBase}/account-balances`,
      {
        params: asOfDate ? { asOfDate } : {},
      },
    );
  }

  getBusinessPosition(
    asOfDate?: string,
  ): Observable<ResponsePayload<BusinessPositionResult>> {
    return this.http.get<ResponsePayload<BusinessPositionResult>>(
      `${this.cashBase}/business-position`,
      {
        params: asOfDate ? { asOfDate } : {},
      },
    );
  }

  getStockReport(
    payload: StockReportPayload = {},
  ): Observable<ResponsePayload<StockReportResult>> {
    return this.http.post<ResponsePayload<StockReportResult>>(
      `${this.stockBase}/stock`,
      payload,
    );
  }

  getExpiryReport(
    payload: ExpiryReportPayload = {},
  ): Observable<ResponsePayload<ExpiryReportResult>> {
    return this.http.post<ResponsePayload<ExpiryReportResult>>(
      `${this.stockBase}/expiry`,
      payload,
    );
  }

  getLowStockReport(
    payload: LowStockReportPayload = {},
  ): Observable<ResponsePayload<LowStockReportResult>> {
    return this.http.post<ResponsePayload<LowStockReportResult>>(
      `${this.stockBase}/low-stock`,
      payload,
    );
  }

  getStockMovementsReport(
    payload: StockMovementsReportPayload = {},
  ): Observable<ResponsePayload<StockMovementsReportResult>> {
    return this.http.post<ResponsePayload<StockMovementsReportResult>>(
      `${this.stockBase}/movements`,
      payload,
    );
  }

  getCountDifferencesReport(
    payload: CountDifferencesReportPayload = {},
  ): Observable<ResponsePayload<CountDifferencesReportResult>> {
    return this.http.post<ResponsePayload<CountDifferencesReportResult>>(
      `${this.stockBase}/count-differences`,
      payload,
    );
  }

  getWriteOffsReturnsReport(
    payload: WriteOffsReturnsReportPayload = {},
  ): Observable<ResponsePayload<WriteOffsReturnsReportResult>> {
    return this.http.post<ResponsePayload<WriteOffsReturnsReportResult>>(
      `${this.stockBase}/write-offs-returns`,
      payload,
    );
  }

  getLotsCostVarianceReport(
    payload: LotsCostVarianceReportPayload = {},
  ): Observable<ResponsePayload<LotsCostVarianceReportResult>> {
    return this.http.post<ResponsePayload<LotsCostVarianceReportResult>>(
      `${this.stockBase}/lots-cost-variance`,
      payload,
    );
  }

  getPurchaseBySupplierReport(
    payload: PurchaseBySupplierReportPayload = {},
  ): Observable<ResponsePayload<PurchaseBySupplierReportResult>> {
    return this.http.post<ResponsePayload<PurchaseBySupplierReportResult>>(
      `${this.stockBase}/purchase-by-supplier`,
      payload,
    );
  }

  getPurchaseByLotReport(
    payload: PurchaseByLotReportPayload = {},
  ): Observable<ResponsePayload<PurchaseByLotReportResult>> {
    return this.http.post<ResponsePayload<PurchaseByLotReportResult>>(
      `${this.stockBase}/purchase-by-lot`,
      payload,
    );
  }

  getPriceComparisonReport(
    payload: PriceComparisonReportPayload = {},
  ): Observable<ResponsePayload<PriceComparisonReportResult>> {
    return this.http.post<ResponsePayload<PriceComparisonReportResult>>(
      `${this.stockBase}/price-comparison`,
      payload,
    );
  }

  getSalesAnalysis(
    payload: SalesAnalysisReportPayload = {},
  ): Observable<ResponsePayload<SalesAnalysisReportResult>> {
    return this.http.post<ResponsePayload<SalesAnalysisReportResult>>(
      `${this.otherBase}/sales-analysis`,
      payload,
    );
  }

  getMoversReport(
    payload: MoversReportPayload = {},
  ): Observable<ResponsePayload<MoversReportResult>> {
    return this.http.post<ResponsePayload<MoversReportResult>>(
      `${this.otherBase}/movers`,
      payload,
    );
  }

  getExpensesReport(
    payload: ExpenseReportPayload = {},
  ): Observable<ResponsePayload<ExpenseReportResult>> {
    return this.http.post<ResponsePayload<ExpenseReportResult>>(
      `${this.otherBase}/expenses`,
      payload,
    );
  }

  getTraceabilityReport(
    payload: TraceabilityReportPayload = {},
  ): Observable<ResponsePayload<TraceabilityReportResult>> {
    return this.http.post<ResponsePayload<TraceabilityReportResult>>(
      `${this.otherBase}/traceability`,
      payload,
    );
  }

  getMissingDataReport(
    payload: MissingDataReportPayload = {},
  ): Observable<ResponsePayload<MissingDataReportResult>> {
    return this.http.post<ResponsePayload<MissingDataReportResult>>(
      `${this.otherBase}/missing-data`,
      payload,
    );
  }

  getAuditReport(
    payload: AuditReportPayload = {},
  ): Observable<ResponsePayload<AuditReportResult>> {
    return this.http.post<ResponsePayload<AuditReportResult>>(
      `${this.otherBase}/audit`,
      payload,
    );
  }
}
