import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  ExpenseService
} from "./chunk-YHWGELFD.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  InputComponent,
  ReportPageComponent,
  SelectComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatTaka
} from "./chunk-W4OCWDZP.js";
import "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  CommonModule,
  DecimalPipe
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/expense-report/expense-report.component.ts
var _c0 = ["moneyTpl"];
var _c1 = ["varianceTpl"];
var _c2 = ["utilTpl"];
var _c3 = () => [];
function ExpenseReportComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-input", 6);
    \u0275\u0275listener("valueChange", function ExpenseReportComponent_Conditional_3_Template_app_input_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMonthChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.selectedMonth());
  }
}
function ExpenseReportComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-select", 8);
    \u0275\u0275listener("valueChange", function ExpenseReportComponent_Conditional_4_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onCategoryChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 7)(3, "app-select", 9);
    \u0275\u0275listener("valueChange", function ExpenseReportComponent_Conditional_4_Template_app_select_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAccountChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.categoryOptions())("value", ctx_r1.selectedCategory());
    \u0275\u0275advance(2);
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.accountOptions())("value", ctx_r1.selectedAccount());
  }
}
function ExpenseReportComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const col_r5 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r4[col_r5.key] !== void 0 && row_r4[col_r5.key] !== null ? \u0275\u0275pipeBind1(1, 1, row_r4[col_r5.key]) : "\u2014", " ");
  }
}
function ExpenseReportComponent_ng_template_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("exp-var--over", row_r6.variance < 0)("exp-var--under", row_r6.variance >= 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 5, row_r6.variance), " ");
  }
}
function ExpenseReportComponent_ng_template_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ExpenseReportComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExpenseReportComponent_ng_template_7_Conditional_0_Template, 3, 7, "span", 10)(1, ExpenseReportComponent_ng_template_7_Conditional_1_Template, 2, 0, "span");
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275conditional(row_r6.variance !== void 0 && row_r6.variance !== null ? 0 : 1);
  }
}
function ExpenseReportComponent_ng_template_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 12);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("tone", row_r7.utilizationPercent > 100 ? "danger" : row_r7.utilizationPercent >= 85 ? "warning" : "positive");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 2, row_r7.utilizationPercent, "1.0-1"), "% ");
  }
}
function ExpenseReportComponent_ng_template_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ExpenseReportComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExpenseReportComponent_ng_template_9_Conditional_0_Template, 3, 5, "app-badge", 12)(1, ExpenseReportComponent_ng_template_9_Conditional_1_Template, 2, 0, "span");
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275conditional(row_r7.utilizationPercent !== void 0 && row_r7.utilizationPercent !== null ? 0 : 1);
  }
}
var GROUP_BY_OPTIONS = [
  { label: "By category", value: "category" },
  { label: "By month", value: "month" },
  { label: "By account", value: "account" },
  { label: "Budget vs actual", value: "budget-vs-actual" }
];
function currentYearMonth() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}
var ExpenseReportComponent = class _ExpenseReportComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.expenseService = inject(ExpenseService);
    this.accountService = inject(AccountService);
    this.uiService = inject(UiService);
    this.groupByOptions = GROUP_BY_OPTIONS;
    this.groupBy = signal("category", ...ngDevMode ? [{ debugName: "groupBy" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedMonth = signal(currentYearMonth(), ...ngDevMode ? [{ debugName: "selectedMonth" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCategory = signal("", ...ngDevMode ? [{ debugName: "selectedCategory" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedAccount = signal("", ...ngDevMode ? [{ debugName: "selectedAccount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoryOptions = signal([], ...ngDevMode ? [{ debugName: "categoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.result = signal(null, ...ngDevMode ? [{ debugName: "result" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortBy = signal("", ...ngDevMode ? [{ debugName: "sortBy" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortOrder = signal("", ...ngDevMode ? [{ debugName: "sortOrder" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lastQuery = {
      from: "",
      to: "",
      search: "",
      sortBy: "",
      sortOrder: "",
      page: 1,
      pageSize: 50,
      preset: "this_month"
    };
    this.pagination = computed(() => {
      const res = this.result();
      if (!res)
        return null;
      return {
        page: res.page,
        pageSize: res.pageSize,
        totalCount: res.total,
        totalPages: res.totalPages
      };
    }, ...ngDevMode ? [{ debugName: "pagination" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const res = this.result();
      if (!res)
        return [];
      if (res.groupBy === "budget-vs-actual") {
        return [
          { label: "Month", value: res.summary.month ?? this.selectedMonth() },
          { label: "Total budget", value: formatTaka(res.summary.totalBudget ?? 0) },
          { label: "Total actual", value: formatTaka(res.summary.totalActual ?? 0) },
          {
            label: "Variance",
            value: formatTaka(res.summary.totalVariance ?? 0),
            tone: (res.summary.totalVariance ?? 0) < 0 ? "danger" : "positive"
          }
        ];
      }
      return [
        { label: "Groups", value: String(res.summary.rowCount ?? 0) },
        { label: "Entries", value: String(res.summary.expenseCount ?? 0) },
        { label: "Total expenses", value: formatTaka(res.summary.totalAmount ?? 0) }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      if (this.groupBy() === "budget-vs-actual") {
        return [
          { key: "categoryName", label: "Category", sortable: true },
          { key: "expenseCount", label: "Entries", type: "number", sortable: true },
          { key: "budget", label: "Budget", type: "money", sortable: true, cellTemplate: this.moneyTpl },
          { key: "actual", label: "Actual", type: "money", sortable: true, cellTemplate: this.moneyTpl },
          { key: "variance", label: "Variance", type: "money", sortable: true, cellTemplate: this.varianceTpl },
          { key: "utilizationPercent", label: "Used %", sortable: true, cellTemplate: this.utilTpl }
        ];
      }
      return [
        { key: "label", label: this.groupByLabel(), sortable: true },
        { key: "expenseCount", label: "Entries", type: "number", sortable: true },
        { key: "totalAmount", label: "Total amount", type: "money", sortable: true, cellTemplate: this.moneyTpl }
      ];
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.expenseService.getAllCategories({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.categoryOptions.set((res.data ?? []).map((c) => ({ label: c.name, value: c._id })));
      }
    });
    this.accountService.getAllAccounts({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.accountOptions.set((res.data ?? []).map((a) => ({ label: a.name, value: a._id })));
      }
    });
  }
  groupByLabel() {
    switch (this.groupBy()) {
      case "month":
        return "Month";
      case "account":
        return "Account";
      default:
        return "Category";
    }
  }
  onGroupByChange(value) {
    this.groupBy.set(value || "category");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onMonthChange(value) {
    this.selectedMonth.set(value.trim());
    if (/^\d{4}-\d{2}$/.test(value.trim())) {
      this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
      this.fetchReport();
    }
  }
  onCategoryChange(value) {
    this.selectedCategory.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onAccountChange(value) {
    this.selectedAccount.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onQueryChange(query) {
    this.lastQuery = query;
    this.sortBy.set(query.sortBy);
    this.sortOrder.set(query.sortOrder);
    this.fetchReport();
  }
  fetchReport() {
    this.loading.set(true);
    const monthParam = /^\d{4}-\d{2}$/.test(this.selectedMonth()) ? this.selectedMonth() : void 0;
    this.reportService.getExpensesReport({
      groupBy: this.groupBy(),
      month: this.groupBy() === "budget-vs-actual" ? monthParam : void 0,
      from: this.lastQuery.from || void 0,
      to: this.lastQuery.to || void 0,
      search: this.lastQuery.search || void 0,
      sortBy: this.lastQuery.sortBy || void 0,
      sortOrder: this.lastQuery.sortOrder || void 0,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize,
      categoryId: this.selectedCategory() || void 0,
      accountId: this.selectedAccount() || void 0
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load expense report");
      }
    });
  }
  static {
    this.\u0275fac = function ExpenseReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpenseReportComponent, selectors: [["app-expense-report"]], viewQuery: function ExpenseReportComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.moneyTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.varianceTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.utilTpl = _t.first);
      }
    }, decls: 11, vars: 12, consts: [["moneyTpl", ""], ["varianceTpl", ""], ["utilTpl", ""], ["title", "Expense report", "subtitle", "Expenses by category, month, or account, and monthly budget vs actual comparison", "searchPlaceholder", "Search category, month, or account...", "exportFilename", "expense-report", "trackByKey", "key", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["label", "Group by", 3, "valueChange", "options", "value"], ["label", "Month (YYYY-MM)", "placeholder", "2026-12", 3, "valueChange", "value"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Category", "placeholder", "All categories", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Account", "placeholder", "All accounts", 3, "valueChange", "allowEmpty", "options", "value"], [1, "exp-var", 3, "exp-var--over", "exp-var--under"], [1, "exp-var"], [3, "tone"]], template: function ExpenseReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function ExpenseReportComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 4)(2, "app-select", 5);
        \u0275\u0275listener("valueChange", function ExpenseReportComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onGroupByChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(3, ExpenseReportComponent_Conditional_3_Template, 2, 1, "div", 4)(4, ExpenseReportComponent_Conditional_4_Template, 4, 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, ExpenseReportComponent_ng_template_5_Template, 2, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, ExpenseReportComponent_ng_template_7_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(9, ExpenseReportComponent_ng_template_9_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_5_0;
        let tmp_10_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_5_0 = ctx.result()) == null ? null : tmp_5_0.items) ?? \u0275\u0275pureFunction0(11, _c3))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ((tmp_10_0 = ctx.result()) == null ? null : tmp_10_0.export) ?? null);
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.groupByOptions)("value", ctx.groupBy());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.groupBy() === "budget-vs-actual" ? 3 : 4);
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      InputComponent,
      BadgeComponent,
      DecimalPipe,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 170px;\n}\n.exp-var[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n.exp-var--over[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.exp-var--under[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%], \n   .report-filter-slot--sm[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=expense-report.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseReportComponent, [{
    type: Component,
    args: [{ selector: "app-expense-report", standalone: true, imports: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      InputComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Expense report"
      subtitle="Expenses by category, month, or account, and monthly budget vs actual comparison"
      searchPlaceholder="Search category, month, or account..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="expense-report"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Group by"
          [options]="groupByOptions"
          [value]="groupBy()"
          (valueChange)="onGroupByChange($event)"
        />
      </div>

      @if (groupBy() === 'budget-vs-actual') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-input
            label="Month (YYYY-MM)"
            placeholder="2026-12"
            [value]="selectedMonth()"
            (valueChange)="onMonthChange($event)"
          />
        </div>
      } @else {
        <div reportFilters class="report-filter-slot">
          <app-select
            label="Category"
            placeholder="All categories"
            [allowEmpty]="true"
            [options]="categoryOptions()"
            [value]="selectedCategory()"
            (valueChange)="onCategoryChange($event)"
          />
        </div>

        <div reportFilters class="report-filter-slot">
          <app-select
            label="Account"
            placeholder="All accounts"
            [allowEmpty]="true"
            [options]="accountOptions()"
            [value]="selectedAccount()"
            (valueChange)="onAccountChange($event)"
          />
        </div>
      }
    </app-report-page>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '\u2014' }}
    </ng-template>

    <ng-template #varianceTpl let-row>
      @if (row.variance !== undefined && row.variance !== null) {
        <span
          class="exp-var"
          [class.exp-var--over]="row.variance < 0"
          [class.exp-var--under]="row.variance >= 0"
        >
          {{ row.variance | taka }}
        </span>
      } @else {
        <span>\u2014</span>
      }
    </ng-template>

    <ng-template #utilTpl let-row>
      @if (row.utilizationPercent !== undefined && row.utilizationPercent !== null) {
        <app-badge [tone]="row.utilizationPercent > 100 ? 'danger' : row.utilizationPercent >= 85 ? 'warning' : 'positive'">
          {{ row.utilizationPercent | number: '1.0-1' }}%
        </app-badge>
      } @else {
        <span>\u2014</span>
      }
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;4252a69f3de4eba3f2f877fde8ece266735447cc3df635dfe87474652d14c2b4;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/expense-report/expense-report.component.ts */\n.report-filter-slot {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 170px;\n}\n.exp-var {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n.exp-var--over {\n  color: var(--color-danger);\n}\n.exp-var--under {\n  color: var(--color-positive);\n}\n@media (max-width: 767px) {\n  .report-filter-slot,\n  .report-filter-slot--sm {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=expense-report.component.css.map */\n"] }]
  }], null, { moneyTpl: [{
    type: ViewChild,
    args: ["moneyTpl", { static: true }]
  }], varianceTpl: [{
    type: ViewChild,
    args: ["varianceTpl", { static: true }]
  }], utilTpl: [{
    type: ViewChild,
    args: ["utilTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpenseReportComponent, { className: "ExpenseReportComponent", filePath: "src/app/pages/reports/expense-report/expense-report.component.ts", lineNumber: 181 });
})();
export {
  ExpenseReportComponent
};
//# sourceMappingURL=chunk-PQLX7FBL.js.map
