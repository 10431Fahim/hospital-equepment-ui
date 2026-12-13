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

// src/app/services/common/technician.service.ts
var TechnicianService = class _TechnicianService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/technician`;
  }
  getAllTechnicians(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getTechnicianById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createTechnician(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateTechnician(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  setTechnicianActive(id, isActive) {
    return this.http.put(`${this.apiBase}/set-active/${id}`, { isActive });
  }
  quickAddTechnician(payload) {
    return this.http.post(`${this.apiBase}/quick-add`, payload);
  }
  static {
    this.\u0275fac = function TechnicianService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TechnicianService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TechnicianService, factory: _TechnicianService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TechnicianService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  TechnicianService
};
//# sourceMappingURL=chunk-VTZFBQY4.js.map
