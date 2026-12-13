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

// src/app/services/common/sales-return.service.ts
var SalesReturnService = class _SalesReturnService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/sales-return`;
  }
  addSalesReturn(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  getAllSalesReturns(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getSalesReturnById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  cancelSalesReturn(id, reason) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, { reason });
  }
  static {
    this.\u0275fac = function SalesReturnService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesReturnService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SalesReturnService, factory: _SalesReturnService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesReturnService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  SalesReturnService
};
//# sourceMappingURL=chunk-AQFNUMZB.js.map
