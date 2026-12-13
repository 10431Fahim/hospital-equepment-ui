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

// src/app/services/common/stock-insight.service.ts
var StockInsightService = class _StockInsightService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/stock-insight`;
  }
  getAlerts() {
    return this.http.get(`${this.apiBase}/alerts`);
  }
  getLotByBarcode(code) {
    return this.http.get(`${this.apiBase}/lot-by-barcode/${encodeURIComponent(code)}`);
  }
  traceByLot(lotId) {
    return this.http.get(`${this.apiBase}/trace-by-lot/${lotId}`);
  }
  static {
    this.\u0275fac = function StockInsightService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockInsightService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StockInsightService, factory: _StockInsightService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockInsightService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  StockInsightService
};
//# sourceMappingURL=chunk-OANCA3OM.js.map
