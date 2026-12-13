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

// src/app/services/common/ledger.service.ts
var LedgerService = class _LedgerService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/ledger`;
  }
  getPartyLedger(payload) {
    return this.http.post(`${this.apiBase}/party-ledger`, payload);
  }
  getPartyStatement(payload) {
    return this.http.post(`${this.apiBase}/statement`, payload);
  }
  getReceivableAging(payload = {}) {
    return this.http.post(`${this.apiBase}/receivable-aging`, payload);
  }
  getPayableSummary(payload = {}) {
    return this.http.post(`${this.apiBase}/payable-summary`, payload);
  }
  static {
    this.\u0275fac = function LedgerService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LedgerService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LedgerService, factory: _LedgerService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LedgerService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  LedgerService
};
//# sourceMappingURL=chunk-2YKYEEKB.js.map
