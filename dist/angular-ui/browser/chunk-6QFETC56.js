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
  SelectComponent,
  TabsComponent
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
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/stock-movements/stock-movements.component.ts
var _c0 = ["dateTpl"];
var _c1 = ["typeTpl"];
var _c2 = ["diffTpl"];
var _c3 = ["moneyTpl"];
function StockMovementsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "app-select", 10);
    \u0275\u0275listener("valueChange", function StockMovementsComponent_Conditional_3_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onProductChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.productOptions())("value", ctx_r1.selectedProduct());
  }
}
function StockMovementsComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-select", 11);
    \u0275\u0275listener("valueChange", function StockMovementsComponent_Conditional_4_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMovementTypeChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.movementTypeOptions)("value", ctx_r1.selectedMovementType());
  }
}
function StockMovementsComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-select", 12);
    \u0275\u0275listener("valueChange", function StockMovementsComponent_Conditional_5_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOnlyDiffChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.onlyDiffOptions)("value", ctx_r1.onlyDifferences() ? "true" : "false");
  }
}
function StockMovementsComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-select", 13);
    \u0275\u0275listener("valueChange", function StockMovementsComponent_Conditional_6_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onKindChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.returnKindOptions)("value", ctx_r1.selectedKind());
  }
}
function StockMovementsComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const col_r7 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r6[col_r7.key] ? \u0275\u0275pipeBind2(1, 1, row_r6[col_r7.key], "dd MMM yyyy") : "\u2014", " ");
  }
}
function StockMovementsComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const col_r9 = ctx.column;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.badgeTone(row_r8[col_r9.key]));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r8[col_r9.key]);
  }
}
function StockMovementsComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    \u0275\u0275classProp("diff-num--neg", row_r10.difference < 0)("diff-num--pos", row_r10.difference > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r10.difference > 0 ? "+" + row_r10.difference : row_r10.difference, " ");
  }
}
function StockMovementsComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r11 = ctx.$implicit;
    const col_r12 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r11[col_r12.key] !== void 0 && row_r11[col_r12.key] !== null ? \u0275\u0275pipeBind1(1, 1, row_r11[col_r12.key]) : "\u2014", " ");
  }
}
var TABS = [
  { id: "movements", label: "Movement history" },
  { id: "count-differences", label: "Count differences" },
  { id: "write-offs-returns", label: "Write-offs & returns" }
];
var MOVEMENT_TYPE_OPTIONS = [
  { label: "In", value: "in" },
  { label: "Out", value: "out" },
  { label: "Adjustment", value: "adjustment" },
  { label: "Transfer in", value: "transfer_in" },
  { label: "Transfer out", value: "transfer_out" },
  { label: "Write-off", value: "write_off" }
];
var RETURN_KIND_OPTIONS = [
  { label: "All types", value: "all" },
  { label: "Write-offs", value: "write-off" },
  { label: "Purchase returns", value: "purchase-return" },
  { label: "Sales returns", value: "sales-return" }
];
var ONLY_DIFF_OPTIONS = [
  { label: "Differences only", value: "true" },
  { label: "All counted lines", value: "false" }
];
var StockMovementsComponent = class _StockMovementsComponent {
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
    this.tabs = TABS;
    this.movementTypeOptions = MOVEMENT_TYPE_OPTIONS;
    this.returnKindOptions = RETURN_KIND_OPTIONS;
    this.onlyDiffOptions = ONLY_DIFF_OPTIONS;
    this.activeTab = signal("movements", ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedWarehouse = signal("", ...ngDevMode ? [{ debugName: "selectedWarehouse" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedProduct = signal("", ...ngDevMode ? [{ debugName: "selectedProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedMovementType = signal("", ...ngDevMode ? [{ debugName: "selectedMovementType" }] : (
      /* istanbul ignore next */
      []
    ));
    this.onlyDifferences = signal(true, ...ngDevMode ? [{ debugName: "onlyDifferences" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedKind = signal("all", ...ngDevMode ? [{ debugName: "selectedKind" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseOptions = signal([], ...ngDevMode ? [{ debugName: "warehouseOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productOptions = signal([], ...ngDevMode ? [{ debugName: "productOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.movementsResult = signal(null, ...ngDevMode ? [{ debugName: "movementsResult" }] : (
      /* istanbul ignore next */
      []
    ));
    this.countDiffResult = signal(null, ...ngDevMode ? [{ debugName: "countDiffResult" }] : (
      /* istanbul ignore next */
      []
    ));
    this.writeOffsResult = signal(null, ...ngDevMode ? [{ debugName: "writeOffsResult" }] : (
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
    this.exportFilename = computed(() => {
      switch (this.activeTab()) {
        case "count-differences":
          return "stock-count-differences-report";
        case "write-offs-returns":
          return "write-offs-returns-report";
        default:
          return "stock-movements-report";
      }
    }, ...ngDevMode ? [{ debugName: "exportFilename" }] : (
      /* istanbul ignore next */
      []
    ));
    this.rows = computed(() => {
      switch (this.activeTab()) {
        case "count-differences":
          return this.countDiffResult()?.items ?? [];
        case "write-offs-returns":
          return this.writeOffsResult()?.items ?? [];
        default:
          return this.movementsResult()?.items ?? [];
      }
    }, ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagination = computed(() => {
      switch (this.activeTab()) {
        case "count-differences":
          return toReportPagination(this.countDiffResult()?.pagination);
        case "write-offs-returns":
          return toReportPagination(this.writeOffsResult()?.pagination);
        default:
          return toReportPagination(this.movementsResult()?.pagination);
      }
    }, ...ngDevMode ? [{ debugName: "pagination" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exportDescriptor = computed(() => {
      switch (this.activeTab()) {
        case "count-differences":
          return this.countDiffResult()?.export ?? null;
        case "write-offs-returns":
          return this.writeOffsResult()?.export ?? null;
        default:
          return this.movementsResult()?.export ?? null;
      }
    }, ...ngDevMode ? [{ debugName: "exportDescriptor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const showCost = this.canSeeCost();
      if (this.activeTab() === "count-differences") {
        const res2 = this.countDiffResult();
        if (!res2)
          return [];
        const items = [
          { label: "Counted lines", value: String(res2.totals.totalLines) },
          { label: "Shortage qty", value: String(res2.totals.totalShortageQty), tone: "danger" },
          { label: "Excess qty", value: String(res2.totals.totalExcessQty), tone: "positive" },
          { label: "Net difference", value: String(res2.totals.netDifferenceQty) }
        ];
        if (showCost && res2.totals.netDifferenceValue !== void 0) {
          items.push({
            label: "Net diff value",
            value: formatTaka(res2.totals.netDifferenceValue)
          });
        }
        return items;
      }
      if (this.activeTab() === "write-offs-returns") {
        const res2 = this.writeOffsResult();
        if (!res2)
          return [];
        const items = [
          { label: "Total lines", value: String(res2.totals.totalLines) },
          { label: "Total qty", value: String(res2.totals.totalQuantity) },
          { label: "Write-offs", value: String(res2.totals.writeOffQty) },
          { label: "Purchase returns", value: String(res2.totals.purchaseReturnQty) },
          { label: "Sales returns", value: String(res2.totals.salesReturnQty) }
        ];
        if (showCost && res2.totals.totalAmount !== void 0) {
          items.push({ label: "Total amount", value: formatTaka(res2.totals.totalAmount) });
        }
        return items;
      }
      const res = this.movementsResult();
      if (!res)
        return [];
      return [
        { label: "Movements", value: String(res.totals.totalMovements) },
        { label: "Total in", value: String(res.totals.totalIn), tone: "positive" },
        { label: "Total out", value: String(res.totals.totalOut), tone: "warning" },
        { label: "Net qty", value: String(res.totals.netQuantity) }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      const showCost = this.canSeeCost();
      if (this.activeTab() === "count-differences") {
        const cols = [
          { key: "countNo", label: "Count No", sortable: true },
          { key: "startedAt", label: "Date", sortable: true, cellTemplate: this.dateTpl },
          { key: "warehouseName", label: "Warehouse", sortable: true },
          { key: "lotNumber", label: "Lot No", sortable: true },
          { key: "productName", label: "Product", sortable: true },
          { key: "sizeLabel", label: "Size", sortable: true },
          { key: "systemQty", label: "System", type: "number", sortable: true },
          { key: "countedQty", label: "Counted", type: "number", sortable: true },
          { key: "difference", label: "Diff", type: "number", sortable: true, cellTemplate: this.diffTpl }
        ];
        if (showCost) {
          cols.push({
            key: "differenceValue",
            label: "Diff value",
            type: "money",
            sortable: true,
            cellTemplate: this.moneyTpl
          });
        }
        return cols;
      }
      if (this.activeTab() === "write-offs-returns") {
        const cols = [
          { key: "kind", label: "Type", sortable: true, cellTemplate: this.typeTpl },
          { key: "documentNo", label: "Doc No", sortable: true },
          { key: "date", label: "Date", sortable: true, cellTemplate: this.dateTpl },
          { key: "partyName", label: "Party / Context", sortable: true },
          { key: "lotNumber", label: "Lot No", sortable: true },
          { key: "productName", label: "Product", sortable: true },
          { key: "sizeLabel", label: "Size", sortable: true },
          { key: "quantity", label: "Qty", type: "number", sortable: true }
        ];
        if (showCost) {
          cols.push({
            key: "amount",
            label: "Amount",
            type: "money",
            sortable: true,
            cellTemplate: this.moneyTpl
          });
        }
        cols.push({ key: "reason", label: "Reason" });
        return cols;
      }
      return [
        { key: "date", label: "Date", sortable: true, cellTemplate: this.dateTpl },
        { key: "type", label: "Type", sortable: true, cellTemplate: this.typeTpl },
        { key: "lotNumber", label: "Lot No", sortable: true },
        { key: "productName", label: "Product", sortable: true },
        { key: "sizeLabel", label: "Size", sortable: true },
        { key: "warehouseName", label: "Warehouse", sortable: true },
        { key: "quantity", label: "Qty", type: "number", sortable: true },
        { key: "refNo", label: "Ref No", sortable: true },
        { key: "note", label: "Note" }
      ];
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.setupService.getWarehouses({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.warehouseOptions.set((res.data ?? []).map((w) => ({ label: w.name, value: w._id })));
      }
    });
    this.productService.getAllProducts({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.productOptions.set((res.data ?? []).map((p) => ({ label: p.name, value: p._id })));
      }
    });
  }
  badgeTone(val) {
    const s = String(val ?? "").toLowerCase();
    if (s === "in" || s === "transfer_in" || s === "sales-return")
      return "positive";
    if (s === "write_off" || s === "write-off")
      return "danger";
    if (s === "out" || s === "transfer_out" || s === "purchase-return")
      return "warning";
    return "neutral";
  }
  onTabChange(tabId) {
    this.activeTab.set(tabId);
    this.sortBy.set("");
    this.sortOrder.set("");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1, sortBy: "", sortOrder: "" });
    this.fetchReport();
  }
  onWarehouseChange(value) {
    this.selectedWarehouse.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onProductChange(value) {
    this.selectedProduct.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onMovementTypeChange(value) {
    this.selectedMovementType.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onOnlyDiffChange(value) {
    this.onlyDifferences.set(value !== "false");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onKindChange(value) {
    this.selectedKind.set(value || "all");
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
    const base = {
      from: this.lastQuery.from || void 0,
      to: this.lastQuery.to || void 0,
      search: this.lastQuery.search || void 0,
      sortBy: this.lastQuery.sortBy || void 0,
      sortOrder: this.lastQuery.sortOrder || void 0,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize,
      warehouse: this.selectedWarehouse() || void 0
    };
    if (this.activeTab() === "count-differences") {
      this.reportService.getCountDifferencesReport(__spreadProps(__spreadValues({}, base), {
        onlyDifferences: this.onlyDifferences()
      })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.countDiffResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? "Failed to load count differences report");
        }
      });
      return;
    }
    if (this.activeTab() === "write-offs-returns") {
      this.reportService.getWriteOffsReturnsReport(__spreadProps(__spreadValues({}, base), {
        kind: this.selectedKind(),
        product: this.selectedProduct() || void 0
      })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.writeOffsResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? "Failed to load write-offs & returns report");
        }
      });
      return;
    }
    this.reportService.getStockMovementsReport(__spreadProps(__spreadValues({}, base), {
      product: this.selectedProduct() || void 0,
      type: this.selectedMovementType() || void 0
    })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.movementsResult.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load stock movements report");
      }
    });
  }
  static {
    this.\u0275fac = function StockMovementsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockMovementsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockMovementsComponent, selectors: [["app-stock-movements"]], viewQuery: function StockMovementsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dateTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.typeTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.diffTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.moneyTpl = _t.first);
      }
    }, decls: 17, vars: 19, consts: [["dateTpl", ""], ["typeTpl", ""], ["diffTpl", ""], ["moneyTpl", ""], ["title", "Stock movements, counts & write-offs", "subtitle", "Audit trail of stock movements, physical count variances, write-offs, and returns", "searchPlaceholder", "Search lot, product, ref no, or note...", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor", "exportFilename", "trackByKey"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Warehouse", "placeholder", "All warehouses", 3, "valueChange", "allowEmpty", "options", "value"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["reportExtra", "", 1, "sm-tabs-wrap"], [3, "tabChange", "tabs", "activeTab"], ["label", "Product", "placeholder", "All products", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Movement type", "placeholder", "All types", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Lines", 3, "valueChange", "options", "value"], ["label", "Kind", 3, "valueChange", "options", "value"], [3, "tone"], [1, "diff-num"]], template: function StockMovementsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 4);
        \u0275\u0275listener("queryChange", function StockMovementsComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 5)(2, "app-select", 6);
        \u0275\u0275listener("valueChange", function StockMovementsComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onWarehouseChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(3, StockMovementsComponent_Conditional_3_Template, 2, 3, "div", 5);
        \u0275\u0275conditionalCreate(4, StockMovementsComponent_Conditional_4_Template, 2, 3, "div", 7);
        \u0275\u0275conditionalCreate(5, StockMovementsComponent_Conditional_5_Template, 2, 2, "div", 7);
        \u0275\u0275conditionalCreate(6, StockMovementsComponent_Conditional_6_Template, 2, 2, "div", 7);
        \u0275\u0275elementStart(7, "div", 8)(8, "app-tabs", 9);
        \u0275\u0275listener("tabChange", function StockMovementsComponent_Template_app_tabs_tabChange_8_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(9, StockMovementsComponent_ng_template_9_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, StockMovementsComponent_ng_template_11_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(13, StockMovementsComponent_ng_template_13_Template, 2, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(15, StockMovementsComponent_ng_template_15_Template, 2, 3, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ctx.exportDescriptor())("exportFilename", ctx.exportFilename())("trackByKey", ctx.activeTab() === "movements" ? "_id" : "key");
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.warehouseOptions())("value", ctx.selectedWarehouse());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() !== "count-differences" ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "movements" ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "count-differences" ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "write-offs-returns" ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.activeTab());
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      BadgeComponent,
      DatePipe,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 165px;\n}\n.sm-tabs-wrap[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n}\n.diff-num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n.diff-num--neg[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.diff-num--pos[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%], \n   .report-filter-slot--sm[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=stock-movements.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockMovementsComponent, [{
    type: Component,
    args: [{ selector: "app-stock-movements", standalone: true, imports: [
      CommonModule,
      DatePipe,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Stock movements, counts & write-offs"
      subtitle="Audit trail of stock movements, physical count variances, write-offs, and returns"
      searchPlaceholder="Search lot, product, ref no, or note..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="exportFilename()"
      [trackByKey]="activeTab() === 'movements' ? '_id' : 'key'"
      (queryChange)="onQueryChange($event)"
    >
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

      @if (activeTab() !== 'count-differences') {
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
      }

      @if (activeTab() === 'movements') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Movement type"
            placeholder="All types"
            [allowEmpty]="true"
            [options]="movementTypeOptions"
            [value]="selectedMovementType()"
            (valueChange)="onMovementTypeChange($event)"
          />
        </div>
      }

      @if (activeTab() === 'count-differences') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Lines"
            [options]="onlyDiffOptions"
            [value]="onlyDifferences() ? 'true' : 'false'"
            (valueChange)="onOnlyDiffChange($event)"
          />
        </div>
      }

      @if (activeTab() === 'write-offs-returns') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Kind"
            [options]="returnKindOptions"
            [value]="selectedKind()"
            (valueChange)="onKindChange($event)"
          />
        </div>
      }

      <div reportExtra class="sm-tabs-wrap">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row let-col="column">
      {{ row[col.key] ? (row[col.key] | date: 'dd MMM yyyy') : '\u2014' }}
    </ng-template>

    <ng-template #typeTpl let-row let-col="column">
      <app-badge [tone]="badgeTone(row[col.key])">{{ row[col.key] }}</app-badge>
    </ng-template>

    <ng-template #diffTpl let-row>
      <span
        class="diff-num"
        [class.diff-num--neg]="row.difference < 0"
        [class.diff-num--pos]="row.difference > 0"
      >
        {{ row.difference > 0 ? '+' + row.difference : row.difference }}
      </span>
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '\u2014' }}
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;f0db438cafa4b9384c8688166f1f45f3bdd22f2ffbe6de7b8411f09498227c75;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/stock-movements/stock-movements.component.ts */\n.report-filter-slot {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 165px;\n}\n.sm-tabs-wrap {\n  margin-bottom: 4px;\n}\n.diff-num {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n.diff-num--neg {\n  color: var(--color-danger);\n}\n.diff-num--pos {\n  color: var(--color-positive);\n}\n@media (max-width: 767px) {\n  .report-filter-slot,\n  .report-filter-slot--sm {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=stock-movements.component.css.map */\n"] }]
  }], null, { dateTpl: [{
    type: ViewChild,
    args: ["dateTpl", { static: true }]
  }], typeTpl: [{
    type: ViewChild,
    args: ["typeTpl", { static: true }]
  }], diffTpl: [{
    type: ViewChild,
    args: ["diffTpl", { static: true }]
  }], moneyTpl: [{
    type: ViewChild,
    args: ["moneyTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockMovementsComponent, { className: "StockMovementsComponent", filePath: "src/app/pages/reports/stock-movements/stock-movements.component.ts", lineNumber: 223 });
})();
export {
  StockMovementsComponent
};
//# sourceMappingURL=chunk-6QFETC56.js.map
