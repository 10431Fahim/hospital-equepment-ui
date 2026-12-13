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

// src/app/services/common/lot-field-setting.service.ts
var LotFieldSettingService = class _LotFieldSettingService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/lot-field-setting`;
  }
  getByCategory(categoryId) {
    return this.http.get(`${this.apiBase}/get-by-category/${categoryId}`);
  }
  updateSetting(categoryId, payload) {
    return this.http.put(`${this.apiBase}/update/${categoryId}`, payload);
  }
  addCustomField(payload) {
    return this.http.post(`${this.apiBase}/add-custom-field`, payload);
  }
  updateCustomField(payload) {
    return this.http.put(`${this.apiBase}/update-custom-field`, payload);
  }
  deactivateCustomField(payload) {
    return this.http.put(`${this.apiBase}/deactivate-custom-field`, payload);
  }
  static {
    this.\u0275fac = function LotFieldSettingService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LotFieldSettingService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LotFieldSettingService, factory: _LotFieldSettingService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LotFieldSettingService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  LotFieldSettingService
};
//# sourceMappingURL=chunk-HFYC76VT.js.map
