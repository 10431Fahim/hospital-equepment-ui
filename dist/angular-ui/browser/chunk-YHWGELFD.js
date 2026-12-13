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

// src/app/services/common/expense.service.ts
var ExpenseService = class _ExpenseService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/expense`;
  }
  // ---------------------------------------------------------------------------
  // Categories
  // ---------------------------------------------------------------------------
  getAllCategories(filter = {}) {
    return this.http.post(`${this.apiBase}/category/get-all`, filter);
  }
  createCategory(payload) {
    return this.http.post(`${this.apiBase}/category/add`, payload);
  }
  updateCategory(id, payload) {
    return this.http.put(`${this.apiBase}/category/update/${id}`, payload);
  }
  setCategoryActive(id, isActive) {
    return this.http.put(`${this.apiBase}/category/set-active/${id}`, { isActive });
  }
  // ---------------------------------------------------------------------------
  // Expenses
  // ---------------------------------------------------------------------------
  getAllExpenses(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getExpenseById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createExpense(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  cancelExpense(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  // ---------------------------------------------------------------------------
  // Recurring Expenses & Reminders
  // ---------------------------------------------------------------------------
  getAllRecurring(filter = {}) {
    return this.http.post(`${this.apiBase}/recurring/get-all`, filter);
  }
  createRecurring(payload) {
    return this.http.post(`${this.apiBase}/recurring/add`, payload);
  }
  updateRecurring(id, payload) {
    return this.http.put(`${this.apiBase}/recurring/update/${id}`, payload);
  }
  setRecurringActive(id, isActive) {
    return this.http.put(`${this.apiBase}/recurring/set-active/${id}`, { isActive });
  }
  getRecurringReminders(month) {
    const query = month ? `?month=${encodeURIComponent(month)}` : "";
    return this.http.get(`${this.apiBase}/recurring-reminders${query}`);
  }
  confirmRecurring(id, payload = {}) {
    return this.http.post(`${this.apiBase}/recurring-confirm/${id}`, payload);
  }
  static {
    this.\u0275fac = function ExpenseService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExpenseService, factory: _ExpenseService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

export {
  ExpenseService
};
//# sourceMappingURL=chunk-YHWGELFD.js.map
