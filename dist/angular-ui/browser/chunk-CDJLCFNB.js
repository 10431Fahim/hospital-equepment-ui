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

// src/app/services/common/category.service.ts
var CategoryService = class _CategoryService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/category`;
  }
  getAllCategories(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getCategoryById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createCategory(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateCategory(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  setCategoryActive(id, isActive, reason) {
    return this.http.put(`${this.apiBase}/set-active/${id}`, reason ? { isActive, reason } : { isActive });
  }
  static {
    this.\u0275fac = function CategoryService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoryService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CategoryService, factory: _CategoryService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoryService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  CategoryService
};
//# sourceMappingURL=chunk-CDJLCFNB.js.map
