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

// src/app/services/common/stock-count.service.ts
var StockCountService = class _StockCountService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/stock-count`;
  }
  start(payload) {
    return this.http.post(`${this.apiBase}/start`, payload);
  }
  updateLine(id, payload) {
    return this.http.put(`${this.apiBase}/update-line/${id}`, payload);
  }
  getAll(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  submit(id) {
    return this.http.put(`${this.apiBase}/submit/${id}`, {});
  }
  approve(id) {
    return this.http.put(`${this.apiBase}/approve/${id}`, {});
  }
  cancel(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  static {
    this.\u0275fac = function StockCountService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockCountService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StockCountService, factory: _StockCountService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockCountService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/stock-count/stock-count.utils.ts
function getStockCountStatusLabel(status) {
  switch (status) {
    case "draft":
      return "Draft";
    case "submitted":
      return "Submitted";
    case "approved":
      return "Approved";
    case "cancelled":
      return "Cancelled";
    default:
      return status;
  }
}
function getStockCountStatusTone(status) {
  switch (status) {
    case "draft":
      return "neutral";
    case "submitted":
      return "warning";
    case "approved":
      return "positive";
    case "cancelled":
      return "danger";
    default:
      return "neutral";
  }
}
function getStockCountWarehouseName(warehouse) {
  if (!warehouse) {
    return "\u2014";
  }
  if (typeof warehouse === "object") {
    return warehouse.name || "\u2014";
  }
  return "\u2014";
}
function getStockCountUserName(user) {
  if (!user) {
    return "\u2014";
  }
  if (typeof user === "object") {
    return user.name || "\u2014";
  }
  return "\u2014";
}

export {
  StockCountService,
  getStockCountStatusLabel,
  getStockCountStatusTone,
  getStockCountWarehouseName,
  getStockCountUserName
};
//# sourceMappingURL=chunk-CBQ6ORAF.js.map
