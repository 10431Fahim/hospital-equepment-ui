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

// src/app/services/common/account.service.ts
var AccountService = class _AccountService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/account`;
  }
  getAllAccounts(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getAccountById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createAccount(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateAccount(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  setAccountActive(id, isActive, reason) {
    return this.http.put(`${this.apiBase}/set-active/${id}`, reason ? { isActive, reason } : { isActive });
  }
  static {
    this.\u0275fac = function AccountService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccountService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AccountService, factory: _AccountService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AccountService
};
//# sourceMappingURL=chunk-U4EEJOCC.js.map
