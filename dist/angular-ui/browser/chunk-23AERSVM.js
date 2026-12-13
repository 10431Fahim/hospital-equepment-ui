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

// src/app/services/common/doctor.service.ts
var DoctorService = class _DoctorService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/doctor`;
  }
  getAllDoctors(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getDoctorById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createDoctor(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  updateDoctor(id, payload) {
    return this.http.put(`${this.apiBase}/update/${id}`, payload);
  }
  setDoctorActive(id, isActive) {
    return this.http.put(`${this.apiBase}/set-active/${id}`, { isActive });
  }
  quickAddDoctor(payload) {
    return this.http.post(`${this.apiBase}/quick-add`, payload);
  }
  static {
    this.\u0275fac = function DoctorService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DoctorService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DoctorService, factory: _DoctorService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  DoctorService
};
//# sourceMappingURL=chunk-23AERSVM.js.map
