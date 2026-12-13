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

// src/app/services/common/permission-admin.service.ts
var PERMISSION_MODULES = [
  { key: "dashboard", label: "Dashboard" },
  { key: "case", label: "Sales cases" },
  { key: "purchase", label: "Purchases" },
  { key: "stock", label: "Stock and lots" },
  { key: "hospital", label: "Hospitals" },
  { key: "doctor", label: "Doctors" },
  { key: "technician", label: "Technicians" },
  { key: "supplier", label: "Suppliers" },
  { key: "category", label: "Categories" },
  { key: "attribute", label: "Attributes" },
  { key: "product", label: "Products" },
  { key: "account", label: "Accounts (Cash & Bank)" },
  { key: "transaction", label: "Transactions" },
  { key: "expense", label: "Expenses" },
  { key: "report", label: "Reports" },
  { key: "setup", label: "Setup & settings" },
  { key: "user", label: "Users & permissions" },
  { key: "import", label: "Excel import" },
  { key: "audit", label: "Audit log" }
];
var PERMISSION_ACTIONS = [
  { key: "view", label: "View" },
  { key: "create", label: "Create" },
  { key: "edit", label: "Edit" },
  { key: "cancel", label: "Cancel" },
  { key: "export", label: "Export" }
];
var PermissionAdminService = class _PermissionAdminService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/permission`;
  }
  getAll() {
    return this.http.post(`${this.apiBase}/get-all`, {});
  }
  updateRole(role, payload) {
    return this.http.put(`${this.apiBase}/update-role/${role}`, payload);
  }
  static {
    this.\u0275fac = function PermissionAdminService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PermissionAdminService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PermissionAdminService, factory: _PermissionAdminService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PermissionAdminService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  PERMISSION_MODULES,
  PERMISSION_ACTIONS,
  PermissionAdminService
};
//# sourceMappingURL=chunk-IPPGWVQD.js.map
