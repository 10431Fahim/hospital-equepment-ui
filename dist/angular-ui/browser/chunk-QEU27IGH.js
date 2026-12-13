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

// src/app/services/common/sales-case.service.ts
var SalesCaseService = class _SalesCaseService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/sales-case`;
  }
  addSalesCase(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  getAllSalesCases(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getSalesCaseById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  updateSalesCase(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  cancelSalesCase(id, reason) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, { reason });
  }
  static {
    this.\u0275fac = function SalesCaseService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesCaseService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SalesCaseService, factory: _SalesCaseService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesCaseService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  SalesCaseService
};
//# sourceMappingURL=chunk-QEU27IGH.js.map
