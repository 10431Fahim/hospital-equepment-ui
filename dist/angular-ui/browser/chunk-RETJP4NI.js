import {
  environment
} from "./chunk-G4PC66XH.js";
import {
  HttpClient
} from "./chunk-KSXG423N.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-3NNACKLW.js";

// src/app/services/common/report.service.ts
var ReportService = class _ReportService {
  constructor() {
    this.http = inject(HttpClient);
    this.hospitalBase = `${environment.apiBaseLink}/api/report-hospital`;
    this.doctorBase = `${environment.apiBaseLink}/api/report-doctor`;
    this.profitBase = `${environment.apiBaseLink}/api/report-profit`;
    this.cashBase = `${environment.apiBaseLink}/api/report-cash`;
    this.stockBase = `${environment.apiBaseLink}/api/report-stock`;
    this.otherBase = `${environment.apiBaseLink}/api/report-other`;
  }
  getHospitalSalesSheet(payload) {
    return this.http.post(`${this.hospitalBase}/sales-sheet`, payload);
  }
  getHospitalSupplySummary(payload = {}) {
    return this.http.post(`${this.hospitalBase}/supply-summary`, payload);
  }
  getDoctorSales(payload = {}) {
    return this.http.post(`${this.doctorBase}/doctor-sales`, payload);
  }
  getDoctorCommission(payload = {}) {
    return this.http.post(`${this.doctorBase}/doctor-commission`, payload);
  }
  getTechnicianSummary(payload = {}) {
    return this.http.post(`${this.doctorBase}/technician-summary`, payload);
  }
  getProfitLoss(payload = {}) {
    return this.http.post(`${this.profitBase}/profit-loss`, payload);
  }
  getProfitBy(payload) {
    return this.http.post(`${this.profitBase}/profit-by`, payload);
  }
  getCashFlow(payload = {}) {
    return this.http.post(`${this.cashBase}/cash-flow`, payload);
  }
  getAccountBalances(asOfDate) {
    return this.http.get(`${this.cashBase}/account-balances`, {
      params: asOfDate ? { asOfDate } : {}
    });
  }
  getBusinessPosition(asOfDate) {
    return this.http.get(`${this.cashBase}/business-position`, {
      params: asOfDate ? { asOfDate } : {}
    });
  }
  getStockReport(payload = {}) {
    return this.http.post(`${this.stockBase}/stock`, payload);
  }
  getExpiryReport(payload = {}) {
    return this.http.post(`${this.stockBase}/expiry`, payload);
  }
  getLowStockReport(payload = {}) {
    return this.http.post(`${this.stockBase}/low-stock`, payload);
  }
  getStockMovementsReport(payload = {}) {
    return this.http.post(`${this.stockBase}/movements`, payload);
  }
  getCountDifferencesReport(payload = {}) {
    return this.http.post(`${this.stockBase}/count-differences`, payload);
  }
  getWriteOffsReturnsReport(payload = {}) {
    return this.http.post(`${this.stockBase}/write-offs-returns`, payload);
  }
  getLotsCostVarianceReport(payload = {}) {
    return this.http.post(`${this.stockBase}/lots-cost-variance`, payload);
  }
  getPurchaseBySupplierReport(payload = {}) {
    return this.http.post(`${this.stockBase}/purchase-by-supplier`, payload);
  }
  getPurchaseByLotReport(payload = {}) {
    return this.http.post(`${this.stockBase}/purchase-by-lot`, payload);
  }
  getPriceComparisonReport(payload = {}) {
    return this.http.post(`${this.stockBase}/price-comparison`, payload);
  }
  getSalesAnalysis(payload = {}) {
    return this.http.post(`${this.otherBase}/sales-analysis`, payload);
  }
  getMoversReport(payload = {}) {
    return this.http.post(`${this.otherBase}/movers`, payload);
  }
  getExpensesReport(payload = {}) {
    return this.http.post(`${this.otherBase}/expenses`, payload);
  }
  getTraceabilityReport(payload = {}) {
    return this.http.post(`${this.otherBase}/traceability`, payload);
  }
  getMissingDataReport(payload = {}) {
    return this.http.post(`${this.otherBase}/missing-data`, payload);
  }
  getAuditReport(payload = {}) {
    return this.http.post(`${this.otherBase}/audit`, payload);
  }
  static {
    this.\u0275fac = function ReportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReportService, factory: _ReportService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ReportService
};
//# sourceMappingURL=chunk-RETJP4NI.js.map
