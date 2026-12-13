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

// src/app/services/common/transaction.service.ts
var TransactionService = class _TransactionService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/transaction`;
  }
  getAllTransactions(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getTransactionById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createTransaction(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  transfer(payload) {
    return this.http.post(`${this.apiBase}/transfer`, payload);
  }
  cancelTransaction(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  getBalances(asOfDate) {
    let params = new HttpParams();
    if (asOfDate) {
      params = params.set("asOfDate", asOfDate);
    }
    return this.http.get(`${this.apiBase}/balances`, { params });
  }
  getCashBook(query = {}) {
    return this.http.post(`${this.apiBase}/cash-book`, query);
  }
  getAccountStatement(query) {
    return this.http.post(`${this.apiBase}/account-statement`, query);
  }
  static {
    this.\u0275fac = function TransactionService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TransactionService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TransactionService, factory: _TransactionService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TransactionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  TransactionService
};
//# sourceMappingURL=chunk-6GZR6CEM.js.map
