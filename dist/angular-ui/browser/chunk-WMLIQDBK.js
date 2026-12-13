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
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-3NNACKLW.js";

// src/app/services/common/setup.service.ts
var SetupService = class _SetupService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api`;
    this.companyProfile = signal(null, ...ngDevMode ? [{ debugName: "companyProfile" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  getAll(resource, filter = {}) {
    return this.http.post(`${this.apiBase}/${resource}/get-all`, filter);
  }
  add(resource, payload) {
    return this.http.post(`${this.apiBase}/${resource}/add`, payload);
  }
  update(resource, id, payload) {
    return this.http.put(`${this.apiBase}/${resource}/update/${id}`, payload);
  }
  setActive(resource, id, isActive) {
    return this.http.put(`${this.apiBase}/${resource}/set-active/${id}`, { isActive });
  }
  // --- Company Profile ---
  getCompanyProfiles(filter = {}) {
    return this.getAll("company-profile", filter).pipe(tap((res) => {
      const list = res.data ?? [];
      const active = list.find((item) => item.isActive) ?? list[0] ?? null;
      if (active) {
        this.companyProfile.set(active);
      }
    }));
  }
  loadActiveCompanyProfile() {
    this.getCompanyProfiles({ pageSize: 10 }).subscribe({
      error: () => {
      }
    });
  }
  addCompanyProfile(payload) {
    return this.add("company-profile", payload).pipe(tap((res) => {
      if (res.data) {
        this.companyProfile.set(res.data);
      }
    }));
  }
  updateCompanyProfile(id, payload) {
    return this.update("company-profile", id, payload).pipe(tap((res) => {
      if (res.data) {
        this.companyProfile.set(res.data);
      }
    }));
  }
  // --- Financial Year ---
  getFinancialYears(filter = {}) {
    return this.getAll("financial-year", filter);
  }
  addFinancialYear(payload) {
    return this.add("financial-year", payload);
  }
  updateFinancialYear(id, payload) {
    return this.update("financial-year", id, payload);
  }
  setFinancialYearActive(id, isActive) {
    return this.setActive("financial-year", id, isActive);
  }
  // --- Document Number ---
  getDocumentNumbers(filter = {}) {
    return this.getAll("document-number", filter);
  }
  addDocumentNumber(payload) {
    return this.add("document-number", payload);
  }
  updateDocumentNumber(id, payload) {
    return this.update("document-number", id, payload);
  }
  setDocumentNumberActive(id, isActive) {
    return this.setActive("document-number", id, isActive);
  }
  // --- Unit ---
  getUnits(filter = {}) {
    return this.getAll("unit", filter);
  }
  addUnit(payload) {
    return this.add("unit", payload);
  }
  updateUnit(id, payload) {
    return this.update("unit", id, payload);
  }
  setUnitActive(id, isActive) {
    return this.setActive("unit", id, isActive);
  }
  // --- Payment Method ---
  getPaymentMethods(filter = {}) {
    return this.getAll("payment-method", filter);
  }
  addPaymentMethod(payload) {
    return this.add("payment-method", payload);
  }
  updatePaymentMethod(id, payload) {
    return this.update("payment-method", id, payload);
  }
  setPaymentMethodActive(id, isActive) {
    return this.setActive("payment-method", id, isActive);
  }
  // --- Warehouse ---
  getWarehouses(filter = {}) {
    return this.getAll("warehouse", filter);
  }
  addWarehouse(payload) {
    return this.add("warehouse", payload);
  }
  updateWarehouse(id, payload) {
    return this.update("warehouse", id, payload);
  }
  setWarehouseActive(id, isActive) {
    return this.setActive("warehouse", id, isActive);
  }
  // --- Alert Setting ---
  getAlertSettings(filter = {}) {
    return this.getAll("alert-setting", filter);
  }
  addAlertSetting(payload) {
    return this.add("alert-setting", payload);
  }
  updateAlertSetting(id, payload) {
    return this.update("alert-setting", id, payload);
  }
  static {
    this.\u0275fac = function SetupService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SetupService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SetupService, factory: _SetupService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SetupService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  SetupService
};
//# sourceMappingURL=chunk-WMLIQDBK.js.map
