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

// src/app/services/common/supplier.service.ts
var SupplierService = class _SupplierService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/supplier`;
  }
  getAllSuppliers(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getSupplierById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createSupplier(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateSupplier(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  setSupplierActive(id, isActive) {
    return this.http.put(`${this.apiBase}/set-active/${id}`, { isActive });
  }
  static {
    this.\u0275fac = function SupplierService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupplierService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SupplierService, factory: _SupplierService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupplierService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  SupplierService
};
//# sourceMappingURL=chunk-ZOVUFSAV.js.map
