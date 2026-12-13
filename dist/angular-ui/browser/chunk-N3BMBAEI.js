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

// src/app/services/common/purchase-receipt.service.ts
var PurchaseReceiptService = class _PurchaseReceiptService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/purchase-receipt`;
  }
  getAllPurchaseReceipts(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getPurchaseReceiptById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createPurchaseReceipt(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updatePurchaseReceipt(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  cancelPurchaseReceipt(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  static {
    this.\u0275fac = function PurchaseReceiptService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReceiptService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PurchaseReceiptService, factory: _PurchaseReceiptService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReceiptService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  PurchaseReceiptService
};
//# sourceMappingURL=chunk-N3BMBAEI.js.map
