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

// src/app/services/common/quotation.service.ts
var QuotationService = class _QuotationService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/quotation`;
  }
  addQuotation(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateQuotation(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  getAllQuotations(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getQuotationById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  cancelQuotation(id, reason) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, { reason });
  }
  convertToCaseDraft(id) {
    return this.http.post(`${this.apiBase}/convert-to-case-draft/${id}`, {});
  }
  getPrintData(id) {
    return this.http.get(`${this.apiBase}/get-print-data/${id}`);
  }
  static {
    this.\u0275fac = function QuotationService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuotationService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _QuotationService, factory: _QuotationService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuotationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  QuotationService
};
//# sourceMappingURL=chunk-HGLYQGIW.js.map
