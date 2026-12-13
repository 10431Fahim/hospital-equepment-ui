import {
  ExportService
} from "./chunk-XHAS3GEB.js";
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
  tap,
  ɵɵdefineInjectable
} from "./chunk-3NNACKLW.js";

// src/app/services/common/import.service.ts
var ImportService = class _ImportService {
  constructor() {
    this.http = inject(HttpClient);
    this.exportService = inject(ExportService);
    this.apiBase = `${environment.apiBaseLink}/api/import`;
  }
  downloadTemplate(type) {
    return this.http.get(`${this.apiBase}/template/${type}`, { responseType: "blob" }).pipe(tap((blob) => {
      this.exportService.downloadBlob(blob, `${type}-template.xlsx`);
    }));
  }
  previewSalesSheet(file, statementMonth) {
    const formData = new FormData();
    formData.append("file", file);
    if (statementMonth) {
      formData.append("statementMonth", statementMonth);
    }
    return this.http.post(`${this.apiBase}/sales-sheet/preview`, formData);
  }
  confirmSalesSheet(payload) {
    return this.http.post(`${this.apiBase}/sales-sheet/confirm`, payload);
  }
  previewOpeningBalances(file) {
    const formData = new FormData();
    formData.append("file", file);
    return this.http.post(`${this.apiBase}/opening-balances/preview`, formData);
  }
  confirmOpeningBalances(payload) {
    return this.http.post(`${this.apiBase}/opening-balances/confirm`, payload);
  }
  previewOpeningStock(file) {
    const formData = new FormData();
    formData.append("file", file);
    return this.http.post(`${this.apiBase}/opening-stock/preview`, formData);
  }
  confirmOpeningStock(payload) {
    return this.http.post(`${this.apiBase}/opening-stock/confirm`, payload);
  }
  static {
    this.\u0275fac = function ImportService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ImportService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ImportService, factory: _ImportService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ImportService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ImportService
};
//# sourceMappingURL=chunk-I6S7ZGOK.js.map
