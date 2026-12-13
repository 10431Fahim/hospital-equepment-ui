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

// src/app/services/common/user.service.ts
var UserService = class _UserService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/user`;
  }
  getAllUsers(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  createUser(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateUser(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  setUserActive(id, isActive) {
    return this.http.put(`${this.apiBase}/set-active/${id}`, { isActive });
  }
  resetPassword(id, temporaryPassword) {
    const body = temporaryPassword ? { temporaryPassword } : {};
    return this.http.put(`${this.apiBase}/reset-password/${id}`, body);
  }
  getLoginHistory(filter = {}) {
    return this.http.post(`${this.apiBase}/login-history/get-all`, filter);
  }
  static {
    this.\u0275fac = function UserService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserService, factory: _UserService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  UserService
};
//# sourceMappingURL=chunk-NBFZKCVJ.js.map
