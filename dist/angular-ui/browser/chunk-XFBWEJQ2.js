import {
  ExpenseNavComponent
} from "./chunk-6SVG7V24.js";
import {
  currentMonthKey
} from "./chunk-FLNT5QYW.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgModel,
  NumberValueAccessor
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  LucideAngularComponent,
  LucideAngularModule,
  Save
} from "./chunk-YPDKENCC.js";
import {
  PermissionService,
  environment
} from "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  HttpClient
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injectable,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NNACKLW.js";

// src/app/services/common/expense-budget.service.ts
var ExpenseBudgetService = class _ExpenseBudgetService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/expense`;
  }
  setBudget(payload) {
    return this.http.post(`${this.apiBase}/budget/set`, payload);
  }
  getBudgets(month) {
    const query = month ? `?month=${encodeURIComponent(month)}` : "";
    return this.http.get(`${this.apiBase}/budget/get${query}`);
  }
  getBudgetVsActual(month) {
    return this.http.post(`${this.apiBase}/budget-vs-actual`, month ? { month } : {});
  }
  static {
    this.\u0275fac = function ExpenseBudgetService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseBudgetService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ExpenseBudgetService, factory: _ExpenseBudgetService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseBudgetService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/expense/expense-budget/expense-budget.component.ts
var _forTrack0 = ($index, $item) => $item.category._id;
function ExpenseBudgetComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 10)(2, "span", 11);
    \u0275\u0275text(3, "Total budget");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 12);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 10)(8, "span", 11);
    \u0275\u0275text(9, "Total actual");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 12);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 10)(14, "span", 11);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 12);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rep_r1 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 8, rep_r1.totalBudget), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 10, rep_r1.totalActual), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", rep_r1.totalVariance >= 0 ? "Remaining budget" : "Over budget", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("text-danger", rep_r1.totalVariance < 0)("text-positive", rep_r1.totalVariance >= 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(18, 12, rep_r1.totalVariance < 0 ? -rep_r1.totalVariance : rep_r1.totalVariance), " ");
  }
}
function ExpenseBudgetComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, "Loading monthly budget comparison...");
    \u0275\u0275elementEnd();
  }
}
function ExpenseBudgetComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 9);
  }
}
function ExpenseBudgetComponent_Conditional_11_For_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "input", 27);
    \u0275\u0275listener("ngModelChange", function ExpenseBudgetComponent_Conditional_11_For_1_Conditional_8_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r2);
      const row_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onDraftChange(row_r3.category._id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "app-button", 28);
    \u0275\u0275listener("clicked", function ExpenseBudgetComponent_Conditional_11_For_1_Conditional_8_Template_app_button_clicked_2_listener() {
      \u0275\u0275restoreView(_r2);
      const row_r3 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.saveRowBudget(row_r3));
    });
    \u0275\u0275element(3, "lucide-icon", 29);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Save");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngModel", ctx_r3.getDraftValue(row_r3.category._id, row_r3.budget));
    \u0275\u0275attribute("aria-label", "Budget for " + row_r3.category.name);
    \u0275\u0275advance();
    \u0275\u0275property("loading", ctx_r3.savingCategoryId() === row_r3.category._id)("disabled", ctx_r3.savingCategoryId() === row_r3.category._id);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r3.SaveIcon)("size", 14);
  }
}
function ExpenseBudgetComponent_Conditional_11_For_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Budget: ", \u0275\u0275pipeBind1(2, 1, row_r3.budget));
  }
}
function ExpenseBudgetComponent_Conditional_11_For_1_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, row_r3.variance), " left ");
  }
}
function ExpenseBudgetComponent_Conditional_11_For_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, -row_r3.variance), " over ");
  }
}
function ExpenseBudgetComponent_Conditional_11_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15)(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 18);
    \u0275\u0275conditionalCreate(8, ExpenseBudgetComponent_Conditional_11_For_1_Conditional_8_Template, 6, 6, "div", 19)(9, ExpenseBudgetComponent_Conditional_11_For_1_Conditional_9_Template, 3, 3, "span", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 21);
    \u0275\u0275element(11, "div", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 23)(13, "span", 20);
    \u0275\u0275text(14, " Actual: ");
    \u0275\u0275elementStart(15, "strong");
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " / Budget: ");
    \u0275\u0275elementStart(19, "strong");
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 24)(23, "app-badge", 25);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 26);
    \u0275\u0275conditionalCreate(26, ExpenseBudgetComponent_Conditional_11_For_1_Conditional_26_Template, 2, 3)(27, ExpenseBudgetComponent_Conditional_11_For_1_Conditional_27_Template, 2, 3);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(row_r3.category.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", row_r3.expenseCount, " expense", row_r3.expenseCount === 1 ? "" : "s", " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r3.canManageBudget() ? 8 : 9);
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r3.barWidth(row_r3), "%");
    \u0275\u0275classProp("budget-bar__fill--positive", ctx_r3.barTone(row_r3) === "positive")("budget-bar__fill--warning", ctx_r3.barTone(row_r3) === "warning")("budget-bar__fill--danger", ctx_r3.barTone(row_r3) === "danger");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 19, row_r3.actual));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(21, 21, row_r3.budget));
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", ctx_r3.barTone(row_r3));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r3.utilizationPercent, "% ");
    \u0275\u0275advance();
    \u0275\u0275classProp("text-danger", row_r3.variance < 0);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r3.variance >= 0 ? 26 : 27);
  }
}
function ExpenseBudgetComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ExpenseBudgetComponent_Conditional_11_For_1_Template, 28, 23, "div", 13, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r3.rows());
  }
}
var ExpenseBudgetComponent = class _ExpenseBudgetComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.budgetService = inject(ExpenseBudgetService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.SaveIcon = Save;
    this.month = signal(currentMonthKey(), ...ngDevMode ? [{ debugName: "month" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.savingCategoryId = signal(null, ...ngDevMode ? [{ debugName: "savingCategoryId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.report = signal(null, ...ngDevMode ? [{ debugName: "report" }] : (
      /* istanbul ignore next */
      []
    ));
    this.draftBudgets = signal({}, ...ngDevMode ? [{ debugName: "draftBudgets" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canManageBudget = computed(() => this.permissionService.can("expenses", "create"), ...ngDevMode ? [{ debugName: "canManageBudget" }] : (
      /* istanbul ignore next */
      []
    ));
    this.rows = computed(() => this.report()?.rows ?? [], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadReport();
  }
  onMonthChange(newMonth) {
    if (!newMonth)
      return;
    this.month.set(newMonth);
    this.loadReport();
  }
  getDraftValue(categoryId, fallback) {
    const drafts = this.draftBudgets();
    return categoryId in drafts ? drafts[categoryId] : fallback;
  }
  onDraftChange(categoryId, value) {
    const num = Math.max(0, Math.round(Number(value) || 0));
    this.draftBudgets.update((prev) => __spreadProps(__spreadValues({}, prev), { [categoryId]: num }));
  }
  barWidth(row) {
    if (row.budget <= 0) {
      return row.actual > 0 ? 100 : 0;
    }
    return Math.min(100, Math.max(0, row.utilizationPercent));
  }
  barTone(row) {
    if (row.actual > row.budget && (row.budget > 0 || row.actual > 0)) {
      return "danger";
    }
    if (row.utilizationPercent >= 80) {
      return "warning";
    }
    return "positive";
  }
  saveRowBudget(row) {
    const categoryId = row.category._id;
    const amount = this.getDraftValue(categoryId, row.budget);
    this.savingCategoryId.set(categoryId);
    this.budgetService.setBudget({
      month: this.month(),
      category: categoryId,
      amount
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.savingCategoryId.set(null);
        if (!res.success) {
          this.uiService.error(res.message || "Could not save budget.");
          return;
        }
        this.uiService.success(`Budget saved for ${row.category.name}.`);
        this.loadReport();
      },
      error: (err) => {
        this.savingCategoryId.set(null);
        this.uiService.error(err?.error?.message || "Could not save budget.");
      }
    });
  }
  loadReport() {
    this.loading.set(true);
    this.budgetService.getBudgetVsActual(this.month()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const data = res.data ?? null;
        this.report.set(data);
        const drafts = {};
        for (const r of data?.rows ?? []) {
          drafts[r.category._id] = r.budget;
        }
        this.draftBudgets.set(drafts);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load monthly budgets.");
      }
    });
  }
  static {
    this.\u0275fac = function ExpenseBudgetComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseBudgetComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpenseBudgetComponent, selectors: [["app-expense-budget"]], decls: 12, vars: 3, consts: [[1, "expense-budget-page"], ["title", "Monthly budgets", "subtitle", "Set monthly category budgets and compare actual spending vs budget"], [1, "month-picker"], ["for", "budget-month", 1, "month-picker__label"], ["id", "budget-month", "type", "month", 1, "ui-field__control", "month-picker__input", 3, "ngModelChange", "ngModel"], ["active", "budgets"], [1, "summary-strip"], [1, "surface-card", "budget-list"], [1, "loading-state"], ["title", "No active expense categories", "message", "Add expense categories first to set monthly budgets."], [1, "summary-card"], [1, "summary-card__label"], [1, "summary-card__value", "tabular"], [1, "budget-row"], [1, "budget-row__header"], [1, "budget-row__title"], [1, "budget-row__name"], [1, "budget-row__count"], [1, "budget-row__controls"], [1, "budget-input-group"], [1, "tabular"], [1, "budget-bar"], [1, "budget-bar__fill"], [1, "budget-row__footer"], [1, "budget-row__status"], [3, "tone"], [1, "tabular", "variance-text"], ["type", "number", "min", "0", "step", "100", 1, "ui-field__control", "ui-field__control--num", "budget-input", 3, "ngModelChange", "ngModel"], ["variant", "secondary", "size", "sm", 3, "clicked", "loading", "disabled"], [3, "img", "size"]], template: function ExpenseBudgetComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "div", 2)(3, "label", 3);
        \u0275\u0275text(4, "Month");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "input", 4);
        \u0275\u0275listener("ngModelChange", function ExpenseBudgetComponent_Template_input_ngModelChange_5_listener($event) {
          return ctx.onMonthChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(6, "app-expense-nav", 5);
        \u0275\u0275conditionalCreate(7, ExpenseBudgetComponent_Conditional_7_Template, 19, 14, "div", 6);
        \u0275\u0275elementStart(8, "section", 7);
        \u0275\u0275conditionalCreate(9, ExpenseBudgetComponent_Conditional_9_Template, 2, 0, "div", 8)(10, ExpenseBudgetComponent_Conditional_10_Template, 1, 0, "app-empty-state", 9)(11, ExpenseBudgetComponent_Conditional_11_Template, 2, 0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        let tmp_1_0;
        \u0275\u0275advance(5);
        \u0275\u0275property("ngModel", ctx.month());
        \u0275\u0275advance(2);
        \u0275\u0275conditional((tmp_1_0 = ctx.report()) ? 7 : -1, tmp_1_0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loading() ? 9 : ctx.rows().length === 0 ? 10 : 11);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      EmptyStateComponent,
      ExpenseNavComponent,
      TakaPipe
    ], styles: ["\n.expense-budget-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.month-picker[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.month-picker__label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-label);\n  font-weight: 500;\n  color: var(--color-muted);\n}\n.month-picker__input[_ngcontent-%COMP%] {\n  width: 160px;\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: var(--space-3);\n}\n.summary-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n}\n.summary-card__label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n}\n.summary-card__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.loading-state[_ngcontent-%COMP%] {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.budget-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.budget-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.budget-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.budget-row__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.budget-row__title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.budget-row__name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.budget-row__count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.budget-input-group[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.budget-input[_ngcontent-%COMP%] {\n  width: 120px;\n}\n.budget-bar[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 8px;\n  border-radius: 999px;\n  background-color: var(--color-surface-muted, rgba(0, 0, 0, 0.06));\n  overflow: hidden;\n}\n.budget-bar__fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 999px;\n  transition: width 0.2s ease;\n}\n.budget-bar__fill--positive[_ngcontent-%COMP%] {\n  background-color: var(--color-positive);\n}\n.budget-bar__fill--warning[_ngcontent-%COMP%] {\n  background-color: var(--color-warning);\n}\n.budget-bar__fill--danger[_ngcontent-%COMP%] {\n  background-color: var(--color-danger);\n}\n.budget-row__footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n  flex-wrap: wrap;\n}\n.budget-row__status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.variance-text[_ngcontent-%COMP%] {\n  font-weight: 500;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.text-positive[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n/*# sourceMappingURL=expense-budget.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseBudgetComponent, [{
    type: Component,
    args: [{ selector: "app-expense-budget", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      EmptyStateComponent,
      ExpenseNavComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="expense-budget-page">
  <app-page-header
    title="Monthly budgets"
    subtitle="Set monthly category budgets and compare actual spending vs budget"
  >
    <div class="month-picker">
      <label class="month-picker__label" for="budget-month">Month</label>
      <input
        id="budget-month"
        type="month"
        class="ui-field__control month-picker__input"
        [ngModel]="month()"
        (ngModelChange)="onMonthChange($event)"
      />
    </div>
  </app-page-header>

  <app-expense-nav active="budgets" />

  @if (report(); as rep) {
    <div class="summary-strip">
      <div class="summary-card">
        <span class="summary-card__label">Total budget</span>
        <span class="summary-card__value tabular">
          {{ rep.totalBudget | taka }}
        </span>
      </div>
      <div class="summary-card">
        <span class="summary-card__label">Total actual</span>
        <span class="summary-card__value tabular">
          {{ rep.totalActual | taka }}
        </span>
      </div>
      <div class="summary-card">
        <span class="summary-card__label">
          {{ rep.totalVariance >= 0 ? 'Remaining budget' : 'Over budget' }}
        </span>
        <span
          class="summary-card__value tabular"
          [class.text-danger]="rep.totalVariance < 0"
          [class.text-positive]="rep.totalVariance >= 0"
        >
          {{ (rep.totalVariance < 0 ? -rep.totalVariance : rep.totalVariance) | taka }}
        </span>
      </div>
    </div>
  }

  <section class="surface-card budget-list">
    @if (loading()) {
      <div class="loading-state">Loading monthly budget comparison...</div>
    } @else if (rows().length === 0) {
      <app-empty-state
        title="No active expense categories"
        message="Add expense categories first to set monthly budgets."
      />
    } @else {
      @for (row of rows(); track row.category._id) {
        <div class="budget-row">
          <div class="budget-row__header">
            <div class="budget-row__title">
              <span class="budget-row__name">{{ row.category.name }}</span>
              <span class="budget-row__count">
                {{ row.expenseCount }} expense{{
                  row.expenseCount === 1 ? '' : 's'
                }}
              </span>
            </div>

            <div class="budget-row__controls">
              @if (canManageBudget()) {
                <div class="budget-input-group">
                  <input
                    type="number"
                    min="0"
                    step="100"
                    class="ui-field__control ui-field__control--num budget-input"
                    [attr.aria-label]="'Budget for ' + row.category.name"
                    [ngModel]="getDraftValue(row.category._id, row.budget)"
                    (ngModelChange)="onDraftChange(row.category._id, $event)"
                  />
                  <app-button
                    variant="secondary"
                    size="sm"
                    [loading]="savingCategoryId() === row.category._id"
                    [disabled]="savingCategoryId() === row.category._id"
                    (clicked)="saveRowBudget(row)"
                  >
                    <lucide-icon [img]="SaveIcon" [size]="14" />
                    <span>Save</span>
                  </app-button>
                </div>
              } @else {
                <span class="tabular">Budget: {{ row.budget | taka }}</span>
              }
            </div>
          </div>

          <div class="budget-bar">
            <div
              class="budget-bar__fill"
              [class.budget-bar__fill--positive]="barTone(row) === 'positive'"
              [class.budget-bar__fill--warning]="barTone(row) === 'warning'"
              [class.budget-bar__fill--danger]="barTone(row) === 'danger'"
              [style.width.%]="barWidth(row)"
            ></div>
          </div>

          <div class="budget-row__footer">
            <span class="tabular">
              Actual: <strong>{{ row.actual | taka }}</strong> / Budget:
              <strong>{{ row.budget | taka }}</strong>
            </span>
            <div class="budget-row__status">
              <app-badge [tone]="barTone(row)">
                {{ row.utilizationPercent }}%
              </app-badge>
              <span
                class="tabular variance-text"
                [class.text-danger]="row.variance < 0"
              >
                @if (row.variance >= 0) {
                  {{ row.variance | taka }} left
                } @else {
                  {{ -row.variance | taka }} over
                }
              </span>
            </div>
          </div>
        </div>
      }
    }
  </section>
</div>
`, styles: ["/* src/app/pages/expense/expense-budget/expense-budget.component.scss */\n.expense-budget-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.month-picker {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.month-picker__label {\n  font-size: var(--font-size-label);\n  font-weight: 500;\n  color: var(--color-muted);\n}\n.month-picker__input {\n  width: 160px;\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: var(--space-3);\n}\n.summary-card {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n}\n.summary-card__label {\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n}\n.summary-card__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.loading-state {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.budget-list {\n  display: flex;\n  flex-direction: column;\n}\n.budget-row {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.budget-row:last-child {\n  border-bottom: none;\n}\n.budget-row__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.budget-row__title {\n  display: flex;\n  align-items: baseline;\n  gap: var(--space-2);\n}\n.budget-row__name {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.budget-row__count {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.budget-input-group {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.budget-input {\n  width: 120px;\n}\n.budget-bar {\n  width: 100%;\n  height: 8px;\n  border-radius: 999px;\n  background-color: var(--color-surface-muted, rgba(0, 0, 0, 0.06));\n  overflow: hidden;\n}\n.budget-bar__fill {\n  height: 100%;\n  border-radius: 999px;\n  transition: width 0.2s ease;\n}\n.budget-bar__fill--positive {\n  background-color: var(--color-positive);\n}\n.budget-bar__fill--warning {\n  background-color: var(--color-warning);\n}\n.budget-bar__fill--danger {\n  background-color: var(--color-danger);\n}\n.budget-row__footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n  flex-wrap: wrap;\n}\n.budget-row__status {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.variance-text {\n  font-weight: 500;\n}\n.text-danger {\n  color: var(--color-danger);\n}\n.text-positive {\n  color: var(--color-positive);\n}\n/*# sourceMappingURL=expense-budget.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpenseBudgetComponent, { className: "ExpenseBudgetComponent", filePath: "src/app/pages/expense/expense-budget/expense-budget.component.ts", lineNumber: 49 });
})();
export {
  ExpenseBudgetComponent
};
//# sourceMappingURL=chunk-XFBWEJQ2.js.map
