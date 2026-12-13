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

// src/app/services/common/product.service.ts
var ProductService = class _ProductService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/product`;
  }
  getAllProducts(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getProductById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createProduct(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateProduct(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  setProductActive(id, isActive, reason) {
    return this.http.put(`${this.apiBase}/set-active/${id}`, reason ? { isActive, reason } : { isActive });
  }
  getVariantsByProduct(productId, filter = {}) {
    return this.http.post(`${this.apiBase}/variant/get-by-product/${productId}`, filter);
  }
  createVariant(payload) {
    return this.http.post(`${this.apiBase}/variant/add`, payload);
  }
  getOrCreateVariant(payload) {
    return this.http.post(`${this.apiBase}/variant/get-or-create`, payload);
  }
  updateVariant(id, payload) {
    return this.http.put(`${this.apiBase}/variant/update/${id}`, payload);
  }
  setVariantActive(id, isActive, reason) {
    return this.http.put(`${this.apiBase}/variant/set-active/${id}`, reason ? { isActive, reason } : { isActive });
  }
  static {
    this.\u0275fac = function ProductService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProductService, factory: _ProductService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ProductService
};
//# sourceMappingURL=chunk-AXJ54A2X.js.map
