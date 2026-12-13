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

// src/app/services/common/purchase-order.service.ts
var PurchaseOrderService = class _PurchaseOrderService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/purchase-order`;
  }
  getAllPurchaseOrders(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getPurchaseOrderById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createPurchaseOrder(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updatePurchaseOrder(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  cancelPurchaseOrder(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  static {
    this.\u0275fac = function PurchaseOrderService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseOrderService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PurchaseOrderService, factory: _PurchaseOrderService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseOrderService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  PurchaseOrderService
};
//# sourceMappingURL=chunk-X265Q72D.js.map
