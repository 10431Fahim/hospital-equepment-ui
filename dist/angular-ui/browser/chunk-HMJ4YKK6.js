import {
  toReportPagination
} from "./chunk-TFLDXCAH.js";
import "./chunk-YNDTGFSZ.js";
import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  BadgeComponent,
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
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  CommonModule,
  DatePipe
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
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/expiry-report/expiry-report.component.ts
var _c0 = ["expiryDateTpl"];
var _c1 = ["windowTpl"];
var _c2 = ["daysTpl"];
var _c3 = ["moneyTpl"];
var _c4 = () => [];
function ExpiryReportComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(1, 1, row_r1.expiryDate, "dd MMM yyyy"), " ");
  }
}
function ExpiryReportComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r2.windowTone(row_r2.window));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.windowLabel(row_r2.window), " ");
  }
}
function ExpiryReportComponent_ng_template_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", row_r4.daysExpired, "d ago");
  }
}
function ExpiryReportComponent_ng_template_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", row_r4.daysRemaining, "d left");
  }
}
function ExpiryReportComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExpiryReportComponent_ng_template_11_Conditional_0_Template, 2, 1, "span", 10)(1, ExpiryReportComponent_ng_template_11_Conditional_1_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275conditional(row_r4.window === "expired" ? 0 : 1);
  }
}
function ExpiryReportComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const col_r6 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r5[col_r6.key] !== void 0 && row_r5[col_r6.key] !== null ? \u0275\u0275pipeBind1(1, 1, row_r5[col_r6.key]) : "\u2014", " ");
  }
}
var WINDOW_OPTIONS = [
  { label: "All (expired + \u2264 90d)", value: "all" },
  { label: "Already expired", value: "expired" },
  { label: "Expiring in 30 days", value: "30" },
  { label: "Expiring in 60 days", value: "60" },
  { label: "Expiring in 90 days", value: "90" }
];
var ExpiryReportComponent = class _ExpiryReportComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.windowOptions = WINDOW_OPTIONS;
    this.selectedWindow = signal("all", ...ngDevMode ? [{ debugName: "selectedWindow" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedProduct = signal("", ...ngDevMode ? [{ debugName: "selectedProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedWarehouse = signal("", ...ngDevMode ? [{ debugName: "selectedWarehouse" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productOptions = signal([], ...ngDevMode ? [{ debugName: "productOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseOptions = signal([], ...ngDevMode ? [{ debugName: "warehouseOptions" }] : (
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
      preset: "today"
    };
    this.pagination = computed(() => toReportPagination(this.result()?.pagination), ...ngDevMode ? [{ debugName: "pagination" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const res = this.result();
      if (!res)
        return [];
      const s = res.summary;
      const items = [
        {
          label: "Expired",
          value: `${s.expired.count} lots (${s.expired.totalQty} pcs)`,
          tone: s.expired.count > 0 ? "danger" : "default"
        },
        {
          label: "Within 30 days",
          value: `${s.days30.count} lots (${s.days30.totalQty} pcs)`,
          tone: s.days30.count > 0 ? "warning" : "default"
        },
        {
          label: "31\u201360 days",
          value: `${s.days60.count} lots (${s.days60.totalQty} pcs)`
        },
        {
          label: "61\u201390 days",
          value: `${s.days90.count} lots (${s.days90.totalQty} pcs)`
        }
      ];
      if (this.canSeeCost() && res.totals.totalStockValue !== void 0) {
        items.push({
          label: "Filtered value",
          value: formatTaka(res.totals.totalStockValue)
        });
      }
      return items;
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      const cols = [
        { key: "lotNumber", label: "Lot No", sortable: true },
        { key: "productName", label: "Product", sortable: true },
        { key: "sizeLabel", label: "Size", sortable: true },
        { key: "warehouseName", label: "Warehouse", sortable: true },
        { key: "expiryDate", label: "Expiry date", sortable: true, cellTemplate: this.expiryDateTpl },
        { key: "window", label: "Status", sortable: true, cellTemplate: this.windowTpl },
        { key: "daysRemaining", label: "Remaining", cellTemplate: this.daysTpl },
        { key: "currentQty", label: "Qty", type: "number", sortable: true }
      ];
      if (this.canSeeCost()) {
        cols.push({ key: "landedUnitCost", label: "Unit cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "stockValue", label: "Stock value", type: "money", sortable: true, cellTemplate: this.moneyTpl });
      }
      return cols;
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.productService.getAllProducts({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.productOptions.set((res.data ?? []).map((p) => ({ label: p.name, value: p._id })));
      }
    });
    this.setupService.getWarehouses({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.warehouseOptions.set((res.data ?? []).map((w) => ({ label: w.name, value: w._id })));
      }
    });
  }
  windowTone(w) {
    if (w === "expired")
      return "danger";
    if (w === "30" || w === "60")
      return "warning";
    return "neutral";
  }
  windowLabel(w) {
    return w === "expired" ? "Expired" : `${w} days`;
  }
  onWindowChange(value) {
    this.selectedWindow.set(value || "all");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onProductChange(value) {
    this.selectedProduct.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onWarehouseChange(value) {
    this.selectedWarehouse.set(value);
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
    this.reportService.getExpiryReport({
      window: this.selectedWindow(),
      asOfDate: this.lastQuery.to || void 0,
      search: this.lastQuery.search || void 0,
      sortBy: this.lastQuery.sortBy || void 0,
      sortOrder: this.lastQuery.sortOrder || void 0,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize,
      product: this.selectedProduct() || void 0,
      warehouse: this.selectedWarehouse() || void 0
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load expiry report");
      }
    });
  }
  static {
    this.\u0275fac = function ExpiryReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpiryReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpiryReportComponent, selectors: [["app-expiry-report"]], viewQuery: function ExpiryReportComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.expiryDateTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.windowTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.daysTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.moneyTpl = _t.first);
      }
    }, decls: 15, vars: 17, consts: [["expiryDateTpl", ""], ["windowTpl", ""], ["daysTpl", ""], ["moneyTpl", ""], ["title", "Expiry report", "subtitle", "Expired lots and lots expiring within 30, 60, or 90 days", "defaultPreset", "today", "searchPlaceholder", "Search lot, product, or warehouse...", "exportFilename", "expiry-report", "trackByKey", "lotId", "emptyTitle", "No expiring lots", "emptyMessage", "No lots match the selected expiry window.", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Expiry window", 3, "valueChange", "options", "value"], ["label", "Product", "placeholder", "All products", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Warehouse", "placeholder", "All warehouses", 3, "valueChange", "allowEmpty", "options", "value"], [3, "tone"], [1, "exp-danger"]], template: function ExpiryReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 4);
        \u0275\u0275listener("queryChange", function ExpiryReportComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 5)(2, "app-select", 6);
        \u0275\u0275listener("valueChange", function ExpiryReportComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onWindowChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(3, "div", 5)(4, "app-select", 7);
        \u0275\u0275listener("valueChange", function ExpiryReportComponent_Template_app_select_valueChange_4_listener($event) {
          return ctx.onProductChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 5)(6, "app-select", 8);
        \u0275\u0275listener("valueChange", function ExpiryReportComponent_Template_app_select_valueChange_6_listener($event) {
          return ctx.onWarehouseChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(7, ExpiryReportComponent_ng_template_7_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(9, ExpiryReportComponent_ng_template_9_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(11, ExpiryReportComponent_ng_template_11_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(13, ExpiryReportComponent_ng_template_13_Template, 2, 3, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_6_0;
        let tmp_11_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_6_0 = ctx.result()) == null ? null : tmp_6_0.items) ?? \u0275\u0275pureFunction0(16, _c4))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ((tmp_11_0 = ctx.result()) == null ? null : tmp_11_0.export) ?? null);
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.windowOptions)("value", ctx.selectedWindow());
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.productOptions())("value", ctx.selectedProduct());
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.warehouseOptions())("value", ctx.selectedWarehouse());
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      BadgeComponent,
      DatePipe,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.exp-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  font-weight: 600;\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=expiry-report.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpiryReportComponent, [{
    type: Component,
    args: [{ selector: "app-expiry-report", standalone: true, imports: [
      CommonModule,
      DatePipe,
      ReportPageComponent,
      SelectComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Expiry report"
      subtitle="Expired lots and lots expiring within 30, 60, or 90 days"
      defaultPreset="today"
      searchPlaceholder="Search lot, product, or warehouse..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="expiry-report"
      trackByKey="lotId"
      emptyTitle="No expiring lots"
      emptyMessage="No lots match the selected expiry window."
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Expiry window"
          [options]="windowOptions"
          [value]="selectedWindow()"
          (valueChange)="onWindowChange($event)"
        />
      </div>

      <div reportFilters class="report-filter-slot">
        <app-select
          label="Product"
          placeholder="All products"
          [allowEmpty]="true"
          [options]="productOptions()"
          [value]="selectedProduct()"
          (valueChange)="onProductChange($event)"
        />
      </div>

      <div reportFilters class="report-filter-slot">
        <app-select
          label="Warehouse"
          placeholder="All warehouses"
          [allowEmpty]="true"
          [options]="warehouseOptions()"
          [value]="selectedWarehouse()"
          (valueChange)="onWarehouseChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #expiryDateTpl let-row>
      {{ row.expiryDate | date: 'dd MMM yyyy' }}
    </ng-template>

    <ng-template #windowTpl let-row>
      <app-badge [tone]="windowTone(row.window)">
        {{ windowLabel(row.window) }}
      </app-badge>
    </ng-template>

    <ng-template #daysTpl let-row>
      @if (row.window === 'expired') {
        <span class="exp-danger">{{ row.daysExpired }}d ago</span>
      } @else {
        <span>{{ row.daysRemaining }}d left</span>
      }
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '\u2014' }}
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;f1ed313e188453783c209bbcb9286acf286129d1c7dd7d641a7fa58392498397;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/expiry-report/expiry-report.component.ts */\n.report-filter-slot {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.exp-danger {\n  color: var(--color-danger);\n  font-weight: 600;\n}\n@media (max-width: 767px) {\n  .report-filter-slot {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=expiry-report.component.css.map */\n"] }]
  }], null, { expiryDateTpl: [{
    type: ViewChild,
    args: ["expiryDateTpl", { static: true }]
  }], windowTpl: [{
    type: ViewChild,
    args: ["windowTpl", { static: true }]
  }], daysTpl: [{
    type: ViewChild,
    args: ["daysTpl", { static: true }]
  }], moneyTpl: [{
    type: ViewChild,
    args: ["moneyTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpiryReportComponent, { className: "ExpiryReportComponent", filePath: "src/app/pages/reports/expiry-report/expiry-report.component.ts", lineNumber: 148 });
})();
export {
  ExpiryReportComponent
};
//# sourceMappingURL=chunk-HMJ4YKK6.js.map
