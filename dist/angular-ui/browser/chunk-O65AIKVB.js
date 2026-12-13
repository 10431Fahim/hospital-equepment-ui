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

// src/app/services/common/attribute.service.ts
var AttributeService = class _AttributeService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/attribute`;
  }
  getAllTypes(filter = {}) {
    return this.http.post(`${this.apiBase}/type/get-all`, filter);
  }
  getTypeById(id) {
    return this.http.get(`${this.apiBase}/type/get-by-id/${id}`);
  }
  createType(payload) {
    return this.http.post(`${this.apiBase}/type/add`, payload);
  }
  updateType(id, payload) {
    return this.http.put(`${this.apiBase}/type/update/${id}`, payload);
  }
  setTypeActive(id, isActive, reason) {
    return this.http.put(`${this.apiBase}/type/set-active/${id}`, reason ? { isActive, reason } : { isActive });
  }
  getAllValues(filter = {}) {
    return this.http.post(`${this.apiBase}/value/get-all`, filter);
  }
  getValueById(id) {
    return this.http.get(`${this.apiBase}/value/get-by-id/${id}`);
  }
  createValue(payload) {
    return this.http.post(`${this.apiBase}/value/add`, payload);
  }
  quickAddValue(payload) {
    return this.http.post(`${this.apiBase}/value/quick-add`, payload);
  }
  updateValue(id, payload) {
    return this.http.put(`${this.apiBase}/value/update/${id}`, payload);
  }
  setValueActive(id, isActive, reason) {
    return this.http.put(`${this.apiBase}/value/set-active/${id}`, reason ? { isActive, reason } : { isActive });
  }
  static {
    this.\u0275fac = function AttributeService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttributeService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AttributeService, factory: _AttributeService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttributeService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  AttributeService
};
//# sourceMappingURL=chunk-O65AIKVB.js.map
