import {
  environment
} from "./chunk-G4PC66XH.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-KSXG423N.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-3NNACKLW.js";

// src/app/services/common/billing-document.service.ts
var BillingDocumentService = class _BillingDocumentService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/billing-document`;
  }
  generate(caseId, type) {
    return this.http.post(`${this.apiBase}/generate/${caseId}/${type}`, {});
  }
  getPrintData(id, showPrices = false) {
    const params = new HttpParams().set("showPrices", String(showPrices));
    return this.http.get(`${this.apiBase}/get-print-data/${id}`, { params });
  }
  getAll(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  static {
    this.\u0275fac = function BillingDocumentService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BillingDocumentService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _BillingDocumentService, factory: _BillingDocumentService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BillingDocumentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  BillingDocumentService
};
//# sourceMappingURL=chunk-ZHSLF6FY.js.map
