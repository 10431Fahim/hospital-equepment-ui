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

// src/app/services/common/stock.service.ts
var StockService = class _StockService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/stock`;
  }
  getAllLots(filter = {}) {
    return this.http.post(`${this.apiBase}/lot/get-all`, filter);
  }
  getLotById(id) {
    return this.http.get(`${this.apiBase}/lot/get-by-id/${id}`);
  }
  getBalances(filter = {}) {
    return this.http.post(`${this.apiBase}/balances`, filter);
  }
  addOpeningStock(payload) {
    return this.http.post(`${this.apiBase}/opening/add`, payload);
  }
  getMovements(filter = {}) {
    return this.http.post(`${this.apiBase}/movements/get-all`, filter);
  }
  lotPicker(payload) {
    return this.http.post(`${this.apiBase}/lot-picker`, payload);
  }
  static {
    this.\u0275fac = function StockService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StockService, factory: _StockService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  StockService
};
//# sourceMappingURL=chunk-DMGSLFKB.js.map
