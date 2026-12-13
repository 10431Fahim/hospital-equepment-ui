import {
  HttpClient
} from "./chunk-KSXG423N.js";
import {
  Injectable,
  catchError,
  inject,
  map,
  of,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-3NNACKLW.js";

// src/environments/environment.ts
var environment = {
  production: false,
  apiBaseLink: "http://localhost:3005",
  appName: "Hospital Inventory Manage",
  version: "0.1.0",
  enableServiceWorker: false
};

// src/app/core/utils/storage-keys.ts
var STORAGE_KEYS = {
  accessToken: "him_access_token",
  refreshToken: "him_refresh_token",
  userData: "him_user_data",
  sessionIdleMinutes: "him_session_idle_minutes",
  permissions: "him_user_permissions",
  lastActivityAt: "him_last_activity_at"
};

// src/app/services/core/storage.service.ts
var StorageService = class _StorageService {
  /**
   * SESSION STORAGE
   */
  storeDataToSessionStorage(key, data) {
    sessionStorage.setItem(key, JSON.stringify(data));
  }
  getDataFromSessionStorage(key) {
    const raw = sessionStorage.getItem(key);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }
  removeSessionData(key) {
    sessionStorage.removeItem(key);
  }
  /**
   * LOCAL STORAGE
   */
  storeDataToLocalStorage(data, key) {
    localStorage.setItem(key, JSON.stringify(data));
  }
  getDataFromLocalStorage(key) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }
  removeLocalData(key) {
    localStorage.removeItem(key);
  }
  /**
   * ENCRYPTED LOCAL STORAGE
   * Uses a runtime-derived non-secret key (no hardcoded secrets in source).
   */
  addDataToEncryptLocal(data, key) {
    const serialized = JSON.stringify(data);
    const encoded = this.obfuscate(serialized);
    localStorage.setItem(key, encoded);
  }
  getDataFromEncryptLocal(key) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return null;
    }
    try {
      const decoded = this.deobfuscate(raw);
      return JSON.parse(decoded);
    } catch (e) {
      return null;
    }
  }
  removeDataFromEncryptLocal(key) {
    localStorage.removeItem(key);
  }
  getRuntimeCipherKey() {
    const origin = typeof window !== "undefined" && window.location?.origin ? window.location.origin : "local";
    return `${environment.appName}:${origin}`;
  }
  obfuscate(plainText) {
    const key = this.getRuntimeCipherKey();
    const bytes = new TextEncoder().encode(plainText);
    const keyBytes = new TextEncoder().encode(key);
    const out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
    }
    let binary = "";
    for (let i = 0; i < out.length; i++) {
      binary += String.fromCharCode(out[i]);
    }
    return btoa(binary);
  }
  deobfuscate(cipherText) {
    const key = this.getRuntimeCipherKey();
    const binary = atob(cipherText);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const keyBytes = new TextEncoder().encode(key);
    const out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
    }
    return new TextDecoder().decode(out);
  }
  static {
    this.\u0275fac = function StorageService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StorageService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StorageService, factory: _StorageService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StorageService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/services/core/permission.service.ts
var OWNER_ONLY_MODULES = /* @__PURE__ */ new Set([
  "users",
  "permissions",
  "backup",
  "company",
  "auditLog"
]);
var MANAGER_RESTRICTED_MODULES = /* @__PURE__ */ new Set([
  "profitLoss",
  "accounts",
  "cashBook",
  "reconciliation",
  ...OWNER_ONLY_MODULES
]);
var STAFF_ALLOWED_MODULES = /* @__PURE__ */ new Set([
  "dashboard",
  "cases",
  "case",
  "quotations",
  "salesReturns",
  "purchaseOrders",
  "purchaseReceipts",
  "purchaseReturns",
  "stock",
  "stockTransfer",
  "stockCount",
  "writeOffs",
  "hospitals",
  "doctors",
  "technicians",
  "suppliers",
  "products",
  "categories",
  "attributes"
]);
var PermissionService = class _PermissionService {
  constructor() {
    this.http = inject(HttpClient);
    this.storageService = inject(StorageService);
    this.roleSignal = signal(null, ...ngDevMode ? [{ debugName: "roleSignal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.permissionsSignal = signal(null, ...ngDevMode ? [{ debugName: "permissionsSignal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCostSignal = signal(null, ...ngDevMode ? [{ debugName: "canSeeCostSignal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeProfitSignal = signal(null, ...ngDevMode ? [{ debugName: "canSeeProfitSignal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeBankSignal = signal(null, ...ngDevMode ? [{ debugName: "canSeeBankSignal" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  setUserRole(role) {
    this.roleSignal.set(role);
  }
  restoreFromStorage(role) {
    if (role !== void 0) {
      this.roleSignal.set(role);
    }
    const cached = this.storageService.getDataFromEncryptLocal(STORAGE_KEYS.permissions);
    if (cached) {
      this.applyPermissionsData(cached);
    }
  }
  loadMyPermissions() {
    return this.http.get(`${environment.apiBaseLink}/api/permission/my-permissions`).pipe(tap((res) => {
      if (res?.success && res.data) {
        const normalized = this.normalizeResponseData(res.data);
        this.applyPermissionsData(normalized);
        this.storageService.addDataToEncryptLocal(normalized, STORAGE_KEYS.permissions);
      }
    }), map((res) => Boolean(res?.success)), catchError(() => of(false)));
  }
  clearPermissions() {
    this.roleSignal.set(null);
    this.permissionsSignal.set(null);
    this.canSeeCostSignal.set(null);
    this.canSeeProfitSignal.set(null);
    this.canSeeBankSignal.set(null);
    this.storageService.removeDataFromEncryptLocal(STORAGE_KEYS.permissions);
  }
  isOwner() {
    return this.roleSignal() === "owner";
  }
  can(module, action = "view") {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === "owner") {
      return true;
    }
    const perms = this.permissionsSignal();
    if (perms) {
      const entry = this.findModuleEntry(perms, module);
      if (entry !== void 0) {
        if (Array.isArray(entry)) {
          return entry.includes(action);
        }
        return Boolean(entry[action]);
      }
    }
    return this.defaultRolePermission(role, module, action);
  }
  canSeeCost() {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === "owner") {
      return true;
    }
    const explicit = this.canSeeCostSignal();
    if (explicit !== null) {
      return explicit;
    }
    return role === "manager";
  }
  canSeeProfit() {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === "owner") {
      return true;
    }
    const explicit = this.canSeeProfitSignal();
    if (explicit !== null) {
      return explicit;
    }
    return this.can("profitLoss", "view");
  }
  canSeeBank() {
    const role = this.roleSignal();
    if (!role) {
      return false;
    }
    if (role === "owner") {
      return true;
    }
    const explicit = this.canSeeBankSignal();
    if (explicit !== null) {
      return explicit;
    }
    return this.can("accounts", "view");
  }
  normalizeResponseData(raw) {
    if ("permissions" in raw && raw.permissions && typeof raw.permissions === "object") {
      return raw;
    }
    return {
      permissions: raw
    };
  }
  applyPermissionsData(data) {
    if (data.role) {
      this.roleSignal.set(data.role);
    }
    if (data.permissions) {
      this.permissionsSignal.set(data.permissions);
    }
    if (typeof data.canSeeCost === "boolean") {
      this.canSeeCostSignal.set(data.canSeeCost);
    }
    if (typeof data.canSeeProfit === "boolean") {
      this.canSeeProfitSignal.set(data.canSeeProfit);
    }
    if (typeof data.canSeeBank === "boolean") {
      this.canSeeBankSignal.set(data.canSeeBank);
    }
  }
  findModuleEntry(perms, module) {
    if (module in perms) {
      return perms[module];
    }
    const plural = `${module}s`;
    if (plural in perms) {
      return perms[plural];
    }
    const singular = module.endsWith("s") ? module.slice(0, -1) : module;
    if (singular in perms) {
      return perms[singular];
    }
    return void 0;
  }
  defaultRolePermission(role, module, _action) {
    if (role === "manager") {
      return !MANAGER_RESTRICTED_MODULES.has(module);
    }
    if (role === "staff") {
      return STAFF_ALLOWED_MODULES.has(module);
    }
    return false;
  }
  static {
    this.\u0275fac = function PermissionService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PermissionService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PermissionService, factory: _PermissionService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PermissionService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  environment,
  STORAGE_KEYS,
  StorageService,
  PermissionService
};
//# sourceMappingURL=chunk-G4PC66XH.js.map
