import "./chunk-YNDTGFSZ.js";
import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  CategoryService
} from "./chunk-CDJLCFNB.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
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
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/sales-analysis/sales-analysis.component.ts
var _c0 = ["dateTpl"];
var _c1 = ["moneyTpl"];
function SalesAnalysisComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-select", 8);
    \u0275\u0275listener("valueChange", function SalesAnalysisComponent_Conditional_1_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onDimensionChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.dimensionOptions)("value", ctx_r1.dimension());
  }
}
function SalesAnalysisComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-select", 9);
    \u0275\u0275listener("valueChange", function SalesAnalysisComponent_Conditional_2_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onMoversModeChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 3)(3, "app-select", 10);
    \u0275\u0275listener("valueChange", function SalesAnalysisComponent_Conditional_2_Template_app_select_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onZeroSalesChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.moversModeOptions)("value", ctx_r1.moversMode());
    \u0275\u0275advance(2);
    \u0275\u0275property("options", ctx_r1.zeroSalesOptions)("value", ctx_r1.includeZeroSales() ? "true" : "false");
  }
}
function SalesAnalysisComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-select", 11);
    \u0275\u0275listener("valueChange", function SalesAnalysisComponent_Conditional_5_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r4);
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
function SalesAnalysisComponent_Conditional_8_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 15);
    \u0275\u0275text(2, "Best mover");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const best_r5 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(best_r5.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", best_r5.quantitySold, " sold \xB7 ", \u0275\u0275pipeBind1(7, 3, best_r5.grossSales), " ");
  }
}
function SalesAnalysisComponent_Conditional_8_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span", 15);
    \u0275\u0275text(2, "Slowest mover");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const slow_r6 = ctx;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(slow_r6.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", slow_r6.quantitySold, " sold \xB7 ", \u0275\u0275pipeBind1(7, 3, slow_r6.grossSales), " ");
  }
}
function SalesAnalysisComponent_Conditional_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275conditionalCreate(1, SalesAnalysisComponent_Conditional_8_Conditional_0_Conditional_1_Template, 8, 5, "div", 13);
    \u0275\u0275conditionalCreate(2, SalesAnalysisComponent_Conditional_8_Conditional_0_Conditional_2_Template, 8, 5, "div", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    const ms_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_5_0 = ms_r7.bestMoving) ? 1 : -1, tmp_5_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ms_r7.slowestMoving) ? 2 : -1, tmp_6_0);
  }
}
function SalesAnalysisComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SalesAnalysisComponent_Conditional_8_Conditional_0_Template, 3, 2, "div", 12);
  }
  if (rf & 2) {
    const ms_r7 = ctx;
    \u0275\u0275conditional(ms_r7.bestMoving || ms_r7.slowestMoving ? 0 : -1);
  }
}
function SalesAnalysisComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const col_r9 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r8[col_r9.key] ? \u0275\u0275pipeBind2(1, 1, row_r8[col_r9.key], "dd MMM yyyy") : "\u2014", " ");
  }
}
function SalesAnalysisComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    const col_r11 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r10[col_r11.key] !== void 0 && row_r10[col_r11.key] !== null ? \u0275\u0275pipeBind1(1, 1, row_r10[col_r11.key]) : "\u2014", " ");
  }
}
var TABS = [
  { id: "analysis", label: "Sales breakdown" },
  { id: "movers", label: "Best & slowest movers" }
];
var DIMENSION_OPTIONS = [
  { label: "By product", value: "product" },
  { label: "By size", value: "size" },
  { label: "By category", value: "category" },
  { label: "By month", value: "month" }
];
var MOVERS_MODE_OPTIONS = [
  { label: "All products", value: "all" },
  { label: "Best movers", value: "best" },
  { label: "Slowest movers", value: "slowest" }
];
var ZERO_SALES_OPTIONS = [
  { label: "Include zero sales", value: "true" },
  { label: "Sold items only", value: "false" }
];
var SalesAnalysisComponent = class _SalesAnalysisComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.categoryService = inject(CategoryService);
    this.productService = inject(ProductService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.tabs = TABS;
    this.dimensionOptions = DIMENSION_OPTIONS;
    this.moversModeOptions = MOVERS_MODE_OPTIONS;
    this.zeroSalesOptions = ZERO_SALES_OPTIONS;
    this.activeTab = signal("analysis", ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    ));
    this.dimension = signal("product", ...ngDevMode ? [{ debugName: "dimension" }] : (
      /* istanbul ignore next */
      []
    ));
    this.moversMode = signal("all", ...ngDevMode ? [{ debugName: "moversMode" }] : (
      /* istanbul ignore next */
      []
    ));
    this.includeZeroSales = signal(true, ...ngDevMode ? [{ debugName: "includeZeroSales" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCategory = signal("", ...ngDevMode ? [{ debugName: "selectedCategory" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedProduct = signal("", ...ngDevMode ? [{ debugName: "selectedProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoryOptions = signal([], ...ngDevMode ? [{ debugName: "categoryOptions" }] : (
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
    this.analysisResult = signal(null, ...ngDevMode ? [{ debugName: "analysisResult" }] : (
      /* istanbul ignore next */
      []
    ));
    this.moversResult = signal(null, ...ngDevMode ? [{ debugName: "moversResult" }] : (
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
    this.rows = computed(() => {
      if (this.activeTab() === "movers") {
        return this.moversResult()?.items ?? [];
      }
      return this.analysisResult()?.items ?? [];
    }, ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagination = computed(() => {
      const res = this.activeTab() === "movers" ? this.moversResult() : this.analysisResult();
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
    this.exportDescriptor = computed(() => this.activeTab() === "movers" ? this.moversResult()?.export ?? null : this.analysisResult()?.export ?? null, ...ngDevMode ? [{ debugName: "exportDescriptor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      if (this.activeTab() === "movers") {
        const res2 = this.moversResult();
        if (!res2)
          return [];
        return [
          { label: "Products", value: String(res2.summary.totalProducts) },
          { label: "Total qty sold", value: String(res2.summary.totalQuantitySold) },
          { label: "Total gross sales", value: formatTaka(res2.summary.totalGrossSales) }
        ];
      }
      const res = this.analysisResult();
      if (!res)
        return [];
      const items = [
        { label: "Groups", value: String(res.summary.rowCount) },
        { label: "Cases", value: String(res.summary.caseCount) },
        { label: "Total qty", value: String(res.summary.totalQuantity) },
        { label: "Gross sales", value: formatTaka(res.summary.totalGrossSales) }
      ];
      if (this.canSeeCost()) {
        if (res.summary.totalCost !== void 0) {
          items.push({ label: "Cost of items", value: formatTaka(res.summary.totalCost) });
        }
        if (res.summary.totalGrossMargin !== void 0) {
          items.push({
            label: "Gross margin",
            value: formatTaka(res.summary.totalGrossMargin),
            tone: res.summary.totalGrossMargin >= 0 ? "positive" : "danger"
          });
        }
      }
      return items;
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      if (this.activeTab() === "movers") {
        return [
          { key: "productName", label: "Product", sortable: true },
          { key: "productCode", label: "Code", sortable: true },
          { key: "categoryName", label: "Category", sortable: true },
          { key: "quantitySold", label: "Qty sold", type: "number", sortable: true },
          { key: "grossSales", label: "Gross sales", type: "money", sortable: true, cellTemplate: this.moneyTpl },
          { key: "caseCount", label: "Cases", type: "number", sortable: true },
          { key: "lastSaleDate", label: "Last sale", sortable: true, cellTemplate: this.dateTpl },
          { key: "daysSinceLastSale", label: "Days idle", type: "number", sortable: true }
        ];
      }
      const cols = [
        { key: "label", label: this.dimensionLabel(), sortable: true },
        { key: "caseCount", label: "Cases", type: "number", sortable: true },
        { key: "quantity", label: "Qty", type: "number", sortable: true },
        { key: "grossSales", label: "Gross sales", type: "money", sortable: true, cellTemplate: this.moneyTpl }
      ];
      if (this.canSeeCost()) {
        cols.push({ key: "costOfItems", label: "Cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "grossMargin", label: "Gross margin", type: "money", sortable: true, cellTemplate: this.moneyTpl });
      }
      return cols;
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.categoryService.getAllCategories({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.categoryOptions.set((res.data ?? []).map((c) => ({ label: c.name, value: c._id })));
      }
    });
    this.productService.getAllProducts({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.productOptions.set((res.data ?? []).map((p) => ({ label: p.name, value: p._id })));
      }
    });
  }
  dimensionLabel() {
    switch (this.dimension()) {
      case "size":
        return "Product & size";
      case "category":
        return "Category";
      case "month":
        return "Month";
      default:
        return "Product";
    }
  }
  onTabChange(tabId) {
    this.activeTab.set(tabId);
    this.sortBy.set("");
    this.sortOrder.set("");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1, sortBy: "", sortOrder: "" });
    this.fetchReport();
  }
  onDimensionChange(value) {
    this.dimension.set(value || "product");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onMoversModeChange(value) {
    this.moversMode.set(value || "all");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onZeroSalesChange(value) {
    this.includeZeroSales.set(value !== "false");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onCategoryChange(value) {
    this.selectedCategory.set(value);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onProductChange(value) {
    this.selectedProduct.set(value);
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
      categoryId: this.selectedCategory() || void 0
    };
    if (this.activeTab() === "movers") {
      this.reportService.getMoversReport(__spreadProps(__spreadValues({}, base), {
        mode: this.moversMode(),
        includeZeroSales: this.includeZeroSales()
      })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.moversResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? "Failed to load movers report");
        }
      });
      return;
    }
    this.reportService.getSalesAnalysis(__spreadProps(__spreadValues({}, base), {
      dimension: this.dimension(),
      productId: this.selectedProduct() || void 0
    })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.analysisResult.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load sales analysis report");
      }
    });
  }
  static {
    this.\u0275fac = function SalesAnalysisComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesAnalysisComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalesAnalysisComponent, selectors: [["app-sales-analysis"]], viewQuery: function SalesAnalysisComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dateTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.moneyTpl = _t.first);
      }
    }, decls: 13, vars: 17, consts: [["dateTpl", ""], ["moneyTpl", ""], ["title", "Sales analysis & movers", "subtitle", "Sales breakdown by product, size, category, or month, plus best and slowest moving items", "searchPlaceholder", "Search product, size, category, or month...", "trackByKey", "key", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor", "exportFilename"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Category", "placeholder", "All categories", 3, "valueChange", "allowEmpty", "options", "value"], ["reportExtra", "", 1, "sa-extra"], [3, "tabChange", "tabs", "activeTab"], ["label", "Dimension", 3, "valueChange", "options", "value"], ["label", "Ranking", 3, "valueChange", "options", "value"], ["label", "Zero sales", 3, "valueChange", "options", "value"], ["label", "Product", "placeholder", "All products", 3, "valueChange", "allowEmpty", "options", "value"], [1, "sa-movers-cards"], [1, "sa-mover-card", "sa-mover-card--best"], [1, "sa-mover-card", "sa-mover-card--slow"], [1, "sa-mover-card__tag"], [1, "sa-mover-card__name"], [1, "sa-mover-card__meta"]], template: function SalesAnalysisComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 2);
        \u0275\u0275listener("queryChange", function SalesAnalysisComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275conditionalCreate(1, SalesAnalysisComponent_Conditional_1_Template, 2, 2, "div", 3)(2, SalesAnalysisComponent_Conditional_2_Template, 4, 4);
        \u0275\u0275elementStart(3, "div", 4)(4, "app-select", 5);
        \u0275\u0275listener("valueChange", function SalesAnalysisComponent_Template_app_select_valueChange_4_listener($event) {
          return ctx.onCategoryChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(5, SalesAnalysisComponent_Conditional_5_Template, 2, 3, "div", 4);
        \u0275\u0275elementStart(6, "div", 6)(7, "app-tabs", 7);
        \u0275\u0275listener("tabChange", function SalesAnalysisComponent_Template_app_tabs_tabChange_7_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, SalesAnalysisComponent_Conditional_8_Template, 1, 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, SalesAnalysisComponent_ng_template_9_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, SalesAnalysisComponent_ng_template_11_Template, 2, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_18_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ctx.exportDescriptor())("exportFilename", ctx.activeTab() === "analysis" ? "sales-analysis-report" : "movers-report");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "analysis" ? 1 : 2);
        \u0275\u0275advance(3);
        \u0275\u0275property("allowEmpty", true)("options", ctx.categoryOptions())("value", ctx.selectedCategory());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "analysis" ? 5 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.activeTab());
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_18_0 = ctx.activeTab() === "movers" && ((tmp_18_0 = ctx.moversResult()) == null ? null : tmp_18_0.summary)) ? 8 : -1, tmp_18_0);
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      DatePipe,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 165px;\n}\n.sa-extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sa-movers-cards[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.sa-mover-card[_ngcontent-%COMP%] {\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sa-mover-card__tag[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--color-muted);\n}\n.sa-mover-card--best[_ngcontent-%COMP%]   .sa-mover-card__tag[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n.sa-mover-card--slow[_ngcontent-%COMP%]   .sa-mover-card__tag[_ngcontent-%COMP%] {\n  color: var(--color-warning);\n}\n.sa-mover-card__name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.sa-mover-card__meta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%], \n   .report-filter-slot--sm[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .sa-movers-cards[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=sales-analysis.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesAnalysisComponent, [{
    type: Component,
    args: [{ selector: "app-sales-analysis", standalone: true, imports: [
      CommonModule,
      DatePipe,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Sales analysis & movers"
      subtitle="Sales breakdown by product, size, category, or month, plus best and slowest moving items"
      searchPlaceholder="Search product, size, category, or month..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="activeTab() === 'analysis' ? 'sales-analysis-report' : 'movers-report'"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      @if (activeTab() === 'analysis') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Dimension"
            [options]="dimensionOptions"
            [value]="dimension()"
            (valueChange)="onDimensionChange($event)"
          />
        </div>
      } @else {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Ranking"
            [options]="moversModeOptions"
            [value]="moversMode()"
            (valueChange)="onMoversModeChange($event)"
          />
        </div>

        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Zero sales"
            [options]="zeroSalesOptions"
            [value]="includeZeroSales() ? 'true' : 'false'"
            (valueChange)="onZeroSalesChange($event)"
          />
        </div>
      }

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

      @if (activeTab() === 'analysis') {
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

      <div reportExtra class="sa-extra">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />

        @if (activeTab() === 'movers' && moversResult()?.summary; as ms) {
          @if (ms.bestMoving || ms.slowestMoving) {
            <div class="sa-movers-cards">
              @if (ms.bestMoving; as best) {
                <div class="sa-mover-card sa-mover-card--best">
                  <span class="sa-mover-card__tag">Best mover</span>
                  <span class="sa-mover-card__name">{{ best.productName }}</span>
                  <span class="sa-mover-card__meta">
                    {{ best.quantitySold }} sold \xB7 {{ best.grossSales | taka }}
                  </span>
                </div>
              }
              @if (ms.slowestMoving; as slow) {
                <div class="sa-mover-card sa-mover-card--slow">
                  <span class="sa-mover-card__tag">Slowest mover</span>
                  <span class="sa-mover-card__name">{{ slow.productName }}</span>
                  <span class="sa-mover-card__meta">
                    {{ slow.quantitySold }} sold \xB7 {{ slow.grossSales | taka }}
                  </span>
                </div>
              }
            </div>
          }
        }
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row let-col="column">
      {{ row[col.key] ? (row[col.key] | date: 'dd MMM yyyy') : '\u2014' }}
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '\u2014' }}
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;abd40fa77efe4ea20bc2ddd029b9952f66fbe3d5c0ed0f16fa447f66bbd74a19;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/sales-analysis/sales-analysis.component.ts */\n.report-filter-slot {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 165px;\n}\n.sa-extra {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.sa-movers-cards {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n.sa-mover-card {\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sa-mover-card__tag {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--color-muted);\n}\n.sa-mover-card--best .sa-mover-card__tag {\n  color: var(--color-positive);\n}\n.sa-mover-card--slow .sa-mover-card__tag {\n  color: var(--color-warning);\n}\n.sa-mover-card__name {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.sa-mover-card__meta {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .report-filter-slot,\n  .report-filter-slot--sm {\n    width: 100%;\n  }\n  .sa-movers-cards {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=sales-analysis.component.css.map */\n"] }]
  }], null, { dateTpl: [{
    type: ViewChild,
    args: ["dateTpl", { static: true }]
  }], moneyTpl: [{
    type: ViewChild,
    args: ["moneyTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalesAnalysisComponent, { className: "SalesAnalysisComponent", filePath: "src/app/pages/reports/sales-analysis/sales-analysis.component.ts", lineNumber: 259 });
})();
export {
  SalesAnalysisComponent
};
//# sourceMappingURL=chunk-KNAY2CJO.js.map
