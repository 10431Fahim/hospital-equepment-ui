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
  SupplierService
} from "./chunk-ZOVUFSAV.js";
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

// src/app/pages/reports/stock-report/stock-report.component.ts
var _c0 = ["expiryTpl"];
var _c1 = ["qtyTpl"];
var _c2 = ["moneyTpl"];
var _c3 = ["varianceTpl"];
function StockReportComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "app-select", 12);
    \u0275\u0275listener("valueChange", function StockReportComponent_Conditional_1_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onGroupByChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.groupByOptions)("value", ctx_r1.groupBy());
  }
}
function StockReportComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "app-select", 13);
    \u0275\u0275listener("valueChange", function StockReportComponent_Conditional_6_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSupplierChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.supplierOptions())("value", ctx_r1.selectedSupplier());
  }
}
function StockReportComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275textInterpolate1(" ", row_r4.expiryDate ? \u0275\u0275pipeBind2(1, 1, row_r4.expiryDate, "dd MMM yyyy") : "\u2014", " ");
  }
}
function StockReportComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r5.currentQty ?? row_r5.totalQty);
  }
}
function StockReportComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const col_r7 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r6[col_r7.key] !== void 0 && row_r6[col_r7.key] !== null ? \u0275\u0275pipeBind1(1, 1, row_r6[col_r7.key]) : "\u2014", " ");
  }
}
function StockReportComponent_ng_template_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("tone", row_r8.costVariance > 0 ? "warning" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 2, row_r8.costVariance), " ");
  }
}
function StockReportComponent_ng_template_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function StockReportComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, StockReportComponent_ng_template_17_Conditional_0_Template, 3, 4, "app-badge", 15)(1, StockReportComponent_ng_template_17_Conditional_1_Template, 2, 0, "span");
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    \u0275\u0275conditional(row_r8.costVariance !== void 0 && row_r8.costVariance !== null ? 0 : 1);
  }
}
var GROUP_BY_OPTIONS = [
  { label: "By product", value: "product" },
  { label: "By size", value: "size" },
  { label: "By lot", value: "lot" }
];
var IN_STOCK_OPTIONS = [
  { label: "In stock only", value: "true" },
  { label: "All (incl. zero)", value: "false" }
];
var StockReportComponent = class _StockReportComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.supplierService = inject(SupplierService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.groupByOptions = GROUP_BY_OPTIONS;
    this.inStockOptions = IN_STOCK_OPTIONS;
    this.activeTab = signal("stock", ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    ));
    this.groupBy = signal("product", ...ngDevMode ? [{ debugName: "groupBy" }] : (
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
    this.selectedSupplier = signal("", ...ngDevMode ? [{ debugName: "selectedSupplier" }] : (
      /* istanbul ignore next */
      []
    ));
    this.onlyInStock = signal(true, ...ngDevMode ? [{ debugName: "onlyInStock" }] : (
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
    this.supplierOptions = signal([], ...ngDevMode ? [{ debugName: "supplierOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.stockResult = signal(null, ...ngDevMode ? [{ debugName: "stockResult" }] : (
      /* istanbul ignore next */
      []
    ));
    this.varianceResult = signal(null, ...ngDevMode ? [{ debugName: "varianceResult" }] : (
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
    this.tabs = computed(() => {
      const list = [
        { id: "stock", label: "Stock valuation" }
      ];
      if (this.canSeeCost()) {
        list.push({ id: "cost-variance", label: "Lots with different costs" });
      }
      return list;
    }, ...ngDevMode ? [{ debugName: "tabs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.rows = computed(() => {
      if (this.activeTab() === "cost-variance") {
        return this.varianceResult()?.items ?? [];
      }
      return this.stockResult()?.items ?? [];
    }, ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagination = computed(() => {
      const p = this.activeTab() === "cost-variance" ? this.varianceResult()?.pagination : this.stockResult()?.pagination;
      return toReportPagination(p);
    }, ...ngDevMode ? [{ debugName: "pagination" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exportDescriptor = computed(() => this.activeTab() === "cost-variance" ? this.varianceResult()?.export ?? null : this.stockResult()?.export ?? null, ...ngDevMode ? [{ debugName: "exportDescriptor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      if (this.activeTab() === "cost-variance") {
        const res2 = this.varianceResult();
        if (!res2)
          return [];
        return [
          { label: "Product / size groups", value: String(res2.totals.totalGroups) },
          { label: "Lots compared", value: String(res2.totals.totalLots) }
        ];
      }
      const res = this.stockResult();
      if (!res)
        return [];
      const items = [
        { label: "Total items", value: String(res.totals.totalItems) },
        { label: "Total qty", value: String(res.totals.totalQty) }
      ];
      if (this.canSeeCost() && res.totals.totalStockValue !== void 0) {
        items.push({
          label: "Total stock value",
          value: formatTaka(res.totals.totalStockValue),
          tone: "positive"
        });
      }
      return items;
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      const showCost = this.canSeeCost();
      if (this.activeTab() === "cost-variance") {
        const cols2 = [
          { key: "productName", label: "Product", sortable: true },
          { key: "productCode", label: "Code", sortable: true },
          { key: "sizeLabel", label: "Size", sortable: true },
          { key: "lotCount", label: "Lots", type: "number", sortable: true },
          { key: "totalQty", label: "Total qty", type: "number", sortable: true, cellTemplate: this.qtyTpl }
        ];
        if (showCost) {
          cols2.push({ key: "minLandedUnitCost", label: "Min cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "maxLandedUnitCost", label: "Max cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, {
            key: "costVariance",
            label: "Variance",
            type: "money",
            sortable: true,
            cellTemplate: this.varianceTpl
          });
        }
        return cols2;
      }
      const gb = this.groupBy();
      const cols = [];
      if (gb === "lot") {
        cols.push({ key: "lotNumber", label: "Lot No", sortable: true });
      }
      cols.push({ key: "productName", label: "Product", sortable: true }, { key: "productCode", label: "Code", sortable: true });
      if (gb !== "product") {
        cols.push({ key: "sizeLabel", label: "Size", sortable: true });
      }
      if (gb === "lot") {
        cols.push({ key: "warehouseName", label: "Warehouse", sortable: true }, { key: "supplierName", label: "Supplier", sortable: true }, {
          key: "expiryDate",
          label: "Expiry",
          sortable: true,
          cellTemplate: this.expiryTpl
        });
      } else {
        cols.push({ key: "lotCount", label: "Lots", type: "number", sortable: true });
      }
      cols.push({
        key: "currentQty",
        label: "Qty",
        type: "number",
        sortable: true,
        cellTemplate: this.qtyTpl
      });
      if (showCost) {
        if (gb === "lot") {
          cols.push({ key: "unitCost", label: "Unit cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "landedUnitCost", label: "Landed cost", type: "money", sortable: true, cellTemplate: this.moneyTpl });
        } else {
          cols.push({ key: "minLandedUnitCost", label: "Min cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "maxLandedUnitCost", label: "Max cost", type: "money", sortable: true, cellTemplate: this.moneyTpl });
        }
        cols.push({ key: "stockValue", label: "Stock value", type: "money", sortable: true, cellTemplate: this.moneyTpl });
      }
      return cols;
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadFilterOptions();
  }
  onTabChange(tabId) {
    this.activeTab.set(tabId);
    this.sortBy.set("");
    this.sortOrder.set("");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1, sortBy: "", sortOrder: "" });
    this.fetchReport();
  }
  onGroupByChange(value) {
    this.groupBy.set(value || "product");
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
  onSupplierChange(value) {
    this.selectedSupplier.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onInStockChange(value) {
    this.onlyInStock.set(value !== "false");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onQueryChange(query) {
    this.lastQuery = query;
    this.sortBy.set(query.sortBy);
    this.sortOrder.set(query.sortOrder);
    this.fetchReport();
  }
  loadFilterOptions() {
    this.productService.getAllProducts({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.productOptions.set((res.data ?? []).map((p) => ({
          label: p.name,
          value: p._id
        })));
      }
    });
    this.setupService.getWarehouses({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.warehouseOptions.set((res.data ?? []).map((w) => ({ label: w.name, value: w._id })));
      }
    });
    this.supplierService.getAllSuppliers({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.supplierOptions.set((res.data ?? []).map((s) => ({ label: s.name, value: s._id })));
      }
    });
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
      product: this.selectedProduct() || void 0,
      warehouse: this.selectedWarehouse() || void 0,
      onlyInStock: this.onlyInStock()
    };
    if (this.activeTab() === "cost-variance") {
      this.reportService.getLotsCostVarianceReport(base).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.varianceResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? "Failed to load lots cost variance report");
        }
      });
      return;
    }
    this.reportService.getStockReport(__spreadProps(__spreadValues({}, base), {
      groupBy: this.groupBy(),
      supplier: this.selectedSupplier() || void 0
    })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.stockResult.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load stock report");
      }
    });
  }
  static {
    this.\u0275fac = function StockReportComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockReportComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockReportComponent, selectors: [["app-stock-report"]], viewQuery: function StockReportComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.expiryTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.qtyTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.moneyTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.varianceTpl = _t.first);
      }
    }, decls: 19, vars: 21, consts: [["expiryTpl", ""], ["qtyTpl", ""], ["moneyTpl", ""], ["varianceTpl", ""], ["title", "Stock & valuation report", "subtitle", "Current stock by product, size, or lot with cost valuation and lot cost variance", "searchPlaceholder", "Search product, code, size, or lot...", "trackByKey", "key", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor", "exportFilename"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Product", "placeholder", "All products", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Warehouse", "placeholder", "All warehouses", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Stock filter", 3, "valueChange", "options", "value"], ["reportExtra", "", 1, "sr-tabs-wrap"], [3, "tabChange", "tabs", "activeTab"], ["label", "Group by", 3, "valueChange", "options", "value"], ["label", "Supplier", "placeholder", "All suppliers", 3, "valueChange", "allowEmpty", "options", "value"], [1, "qty-num"], [3, "tone"]], template: function StockReportComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 4);
        \u0275\u0275listener("queryChange", function StockReportComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275conditionalCreate(1, StockReportComponent_Conditional_1_Template, 2, 2, "div", 5);
        \u0275\u0275elementStart(2, "div", 6)(3, "app-select", 7);
        \u0275\u0275listener("valueChange", function StockReportComponent_Template_app_select_valueChange_3_listener($event) {
          return ctx.onProductChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "div", 6)(5, "app-select", 8);
        \u0275\u0275listener("valueChange", function StockReportComponent_Template_app_select_valueChange_5_listener($event) {
          return ctx.onWarehouseChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, StockReportComponent_Conditional_6_Template, 2, 3, "div", 6);
        \u0275\u0275elementStart(7, "div", 5)(8, "app-select", 9);
        \u0275\u0275listener("valueChange", function StockReportComponent_Template_app_select_valueChange_8_listener($event) {
          return ctx.onInStockChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 10)(10, "app-tabs", 11);
        \u0275\u0275listener("tabChange", function StockReportComponent_Template_app_tabs_tabChange_10_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(11, StockReportComponent_ng_template_11_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(13, StockReportComponent_ng_template_13_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(15, StockReportComponent_ng_template_15_Template, 2, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(17, StockReportComponent_ng_template_17_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ctx.exportDescriptor())("exportFilename", ctx.activeTab() === "stock" ? "stock-report" : "lots-cost-variance-report");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "stock" ? 1 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.productOptions())("value", ctx.selectedProduct());
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.warehouseOptions())("value", ctx.selectedWarehouse());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "stock" ? 6 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.inStockOptions)("value", ctx.onlyInStock() ? "true" : "false");
        \u0275\u0275advance(2);
        \u0275\u0275property("tabs", ctx.tabs())("activeTab", ctx.activeTab());
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      BadgeComponent,
      DatePipe,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 155px;\n}\n.sr-tabs-wrap[_ngcontent-%COMP%] {\n  margin-bottom: 4px;\n}\n.qty-num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%], \n   .report-filter-slot--sm[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=stock-report.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockReportComponent, [{
    type: Component,
    args: [{ selector: "app-stock-report", standalone: true, imports: [
      CommonModule,
      DatePipe,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Stock & valuation report"
      subtitle="Current stock by product, size, or lot with cost valuation and lot cost variance"
      searchPlaceholder="Search product, code, size, or lot..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="activeTab() === 'stock' ? 'stock-report' : 'lots-cost-variance-report'"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      @if (activeTab() === 'stock') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Group by"
            [options]="groupByOptions"
            [value]="groupBy()"
            (valueChange)="onGroupByChange($event)"
          />
        </div>
      }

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

      @if (activeTab() === 'stock') {
        <div reportFilters class="report-filter-slot">
          <app-select
            label="Supplier"
            placeholder="All suppliers"
            [allowEmpty]="true"
            [options]="supplierOptions()"
            [value]="selectedSupplier()"
            (valueChange)="onSupplierChange($event)"
          />
        </div>
      }

      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Stock filter"
          [options]="inStockOptions"
          [value]="onlyInStock() ? 'true' : 'false'"
          (valueChange)="onInStockChange($event)"
        />
      </div>

      <div reportExtra class="sr-tabs-wrap">
        <app-tabs
          [tabs]="tabs()"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #expiryTpl let-row>
      {{ row.expiryDate ? (row.expiryDate | date: 'dd MMM yyyy') : '\u2014' }}
    </ng-template>

    <ng-template #qtyTpl let-row>
      <span class="qty-num">{{ row.currentQty ?? row.totalQty }}</span>
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '\u2014' }}
    </ng-template>

    <ng-template #varianceTpl let-row>
      @if (row.costVariance !== undefined && row.costVariance !== null) {
        <app-badge [tone]="row.costVariance > 0 ? 'warning' : 'neutral'">
          {{ row.costVariance | taka }}
        </app-badge>
      } @else {
        <span>\u2014</span>
      }
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;ea4a313de783c81b558eb369927725fb556862702f12bcb966399c1baa68a8b9;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/stock-report/stock-report.component.ts */\n.report-filter-slot {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 155px;\n}\n.sr-tabs-wrap {\n  margin-bottom: 4px;\n}\n.qty-num {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n}\n@media (max-width: 767px) {\n  .report-filter-slot,\n  .report-filter-slot--sm {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=stock-report.component.css.map */\n"] }]
  }], null, { expiryTpl: [{
    type: ViewChild,
    args: ["expiryTpl", { static: true }]
  }], qtyTpl: [{
    type: ViewChild,
    args: ["qtyTpl", { static: true }]
  }], moneyTpl: [{
    type: ViewChild,
    args: ["moneyTpl", { static: true }]
  }], varianceTpl: [{
    type: ViewChild,
    args: ["varianceTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockReportComponent, { className: "StockReportComponent", filePath: "src/app/pages/reports/stock-report/stock-report.component.ts", lineNumber: 197 });
})();
export {
  StockReportComponent
};
//# sourceMappingURL=chunk-MSWIKVJS.js.map
