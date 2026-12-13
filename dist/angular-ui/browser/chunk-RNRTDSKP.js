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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/purchase-reports/purchase-reports.component.ts
var _c0 = ["dateTpl"];
var _c1 = ["moneyTpl"];
var _forTrack0 = ($index, $item) => $item.supplierId;
function PurchaseReportsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "app-select", 9);
    \u0275\u0275listener("valueChange", function PurchaseReportsComponent_Conditional_3_Template_app_select_valueChange_1_listener($event) {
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
function PurchaseReportsComponent_Conditional_8_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span");
    \u0275\u0275text(2, "Avg landed: ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "taka");
    \u0275\u0275pipe(9, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sup_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, sup_r3.avgLandedUnitCost));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Range: ", \u0275\u0275pipeBind1(8, 5, sup_r3.minLandedUnitCost), " \u2013 ", \u0275\u0275pipeBind1(9, 7, sup_r3.maxLandedUnitCost));
  }
}
function PurchaseReportsComponent_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 12);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, PurchaseReportsComponent_Conditional_8_For_2_Conditional_5_Template, 10, 9, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sup_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sup_r3.supplierName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", sup_r3.lotCount, " lots \xB7 ", sup_r3.receiptCount, " receipts \xB7 ", sup_r3.totalQuantity, " pcs ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 5 : -1);
  }
}
function PurchaseReportsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 8);
    \u0275\u0275repeaterCreate(1, PurchaseReportsComponent_Conditional_8_For_2_Template, 6, 5, "div", 10, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.priceResult().supplierSummary);
  }
}
function PurchaseReportsComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const col_r5 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r4[col_r5.key] ? \u0275\u0275pipeBind2(1, 1, row_r4[col_r5.key], "dd MMM yyyy") : "\u2014", " ");
  }
}
function PurchaseReportsComponent_ng_template_11_Template(rf, ctx) {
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
var TABS = [
  { id: "by-supplier", label: "By supplier" },
  { id: "by-lot", label: "By lot (landed cost)" },
  { id: "price-comparison", label: "Price comparison" }
];
var PurchaseReportsComponent = class _PurchaseReportsComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.supplierService = inject(SupplierService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.tabs = TABS;
    this.activeTab = signal("by-supplier", ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedSupplier = signal("", ...ngDevMode ? [{ debugName: "selectedSupplier" }] : (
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
    this.supplierOptions = signal([], ...ngDevMode ? [{ debugName: "supplierOptions" }] : (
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
    this.supplierResult = signal(null, ...ngDevMode ? [{ debugName: "supplierResult" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lotResult = signal(null, ...ngDevMode ? [{ debugName: "lotResult" }] : (
      /* istanbul ignore next */
      []
    ));
    this.priceResult = signal(null, ...ngDevMode ? [{ debugName: "priceResult" }] : (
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
        case "by-lot":
          return "purchase-by-lot-report";
        case "price-comparison":
          return "price-comparison-report";
        default:
          return "purchase-by-supplier-report";
      }
    }, ...ngDevMode ? [{ debugName: "exportFilename" }] : (
      /* istanbul ignore next */
      []
    ));
    this.rows = computed(() => {
      switch (this.activeTab()) {
        case "by-lot":
          return this.lotResult()?.items ?? [];
        case "price-comparison":
          return this.priceResult()?.items ?? [];
        default:
          return this.supplierResult()?.items ?? [];
      }
    }, ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagination = computed(() => {
      switch (this.activeTab()) {
        case "by-lot":
          return toReportPagination(this.lotResult()?.pagination);
        case "price-comparison":
          return toReportPagination(this.priceResult()?.pagination);
        default:
          return toReportPagination(this.supplierResult()?.pagination);
      }
    }, ...ngDevMode ? [{ debugName: "pagination" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exportDescriptor = computed(() => {
      switch (this.activeTab()) {
        case "by-lot":
          return this.lotResult()?.export ?? null;
        case "price-comparison":
          return this.priceResult()?.export ?? null;
        default:
          return this.supplierResult()?.export ?? null;
      }
    }, ...ngDevMode ? [{ debugName: "exportDescriptor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const showCost = this.canSeeCost();
      if (this.activeTab() === "by-lot") {
        const res2 = this.lotResult();
        if (!res2)
          return [];
        const items2 = [
          { label: "Lot lines", value: String(res2.totals.totalLines) },
          { label: "Total qty", value: String(res2.totals.totalQuantity) }
        ];
        if (showCost) {
          if (res2.totals.totalExtraCost !== void 0) {
            items2.push({ label: "Extra costs", value: formatTaka(res2.totals.totalExtraCost) });
          }
          if (res2.totals.totalLandedCost !== void 0) {
            items2.push({ label: "Total landed cost", value: formatTaka(res2.totals.totalLandedCost) });
          }
        }
        return items2;
      }
      if (this.activeTab() === "price-comparison") {
        const res2 = this.priceResult();
        if (!res2)
          return [];
        return [
          { label: "Purchase lots", value: String(res2.totals.totalLots) },
          { label: "Suppliers", value: String(res2.totals.supplierCount) },
          { label: "Total qty", value: String(res2.totals.totalQuantity) }
        ];
      }
      const res = this.supplierResult();
      if (!res)
        return [];
      const items = [
        { label: "Suppliers", value: String(res.totals.supplierCount) },
        { label: "Receipts", value: String(res.totals.receiptCount) },
        { label: "Total qty", value: String(res.totals.totalQuantity) }
      ];
      if (showCost) {
        if (res.totals.totalLandedCost !== void 0) {
          items.push({ label: "Total landed cost", value: formatTaka(res.totals.totalLandedCost) });
        }
        if (res.totals.payableToSupplier !== void 0) {
          items.push({
            label: "Payable to suppliers",
            value: formatTaka(res.totals.payableToSupplier),
            tone: res.totals.payableToSupplier > 0 ? "warning" : "default"
          });
        }
      }
      return items;
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      const showCost = this.canSeeCost();
      if (this.activeTab() === "by-lot") {
        const cols2 = [
          { key: "receiptNo", label: "Receipt No", sortable: true },
          { key: "date", label: "Date", sortable: true, cellTemplate: this.dateTpl },
          { key: "supplierName", label: "Supplier", sortable: true },
          { key: "lotNumber", label: "Lot No", sortable: true },
          { key: "productName", label: "Product", sortable: true },
          { key: "sizeLabel", label: "Size", sortable: true },
          { key: "quantity", label: "Qty", type: "number", sortable: true }
        ];
        if (showCost) {
          cols2.push({ key: "unitPrice", label: "Unit price", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "lineExtraTotal", label: "Extra cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "landedUnitCost", label: "Landed unit", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "lineLandedTotal", label: "Landed total", type: "money", sortable: true, cellTemplate: this.moneyTpl });
        }
        return cols2;
      }
      if (this.activeTab() === "price-comparison") {
        const cols2 = [
          { key: "supplierName", label: "Supplier", sortable: true },
          { key: "lotNumber", label: "Lot No", sortable: true },
          { key: "receiptNo", label: "Receipt No", sortable: true },
          { key: "date", label: "Date", sortable: true, cellTemplate: this.dateTpl },
          { key: "productName", label: "Product", sortable: true },
          { key: "sizeLabel", label: "Size", sortable: true },
          { key: "quantity", label: "Qty", type: "number", sortable: true }
        ];
        if (showCost) {
          cols2.push({ key: "unitPrice", label: "Unit price", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "landedUnitCost", label: "Landed unit cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "lineLandedTotal", label: "Line total", type: "money", sortable: true, cellTemplate: this.moneyTpl });
        }
        return cols2;
      }
      const cols = [
        { key: "supplierName", label: "Supplier", sortable: true },
        { key: "receiptCount", label: "Receipts", type: "number", sortable: true },
        { key: "totalQuantity", label: "Total qty", type: "number", sortable: true },
        { key: "lastPurchaseDate", label: "Last purchase", sortable: true, cellTemplate: this.dateTpl }
      ];
      if (showCost) {
        cols.push({ key: "invoiceAmount", label: "Invoice amt", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "extraCostTotal", label: "Extra cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "totalLandedCost", label: "Landed cost", type: "money", sortable: true, cellTemplate: this.moneyTpl }, { key: "payableToSupplier", label: "Payable", type: "money", sortable: true, cellTemplate: this.moneyTpl });
      }
      return cols;
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.supplierService.getAllSuppliers({ isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.supplierOptions.set((res.data ?? []).map((s) => ({ label: s.name, value: s._id })));
      }
    });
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
  onTabChange(tabId) {
    this.activeTab.set(tabId);
    this.sortBy.set("");
    this.sortOrder.set("");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1, sortBy: "", sortOrder: "" });
    this.fetchReport();
  }
  onSupplierChange(value) {
    this.selectedSupplier.set(value);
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
    const base = {
      from: this.lastQuery.from || void 0,
      to: this.lastQuery.to || void 0,
      search: this.lastQuery.search || void 0,
      sortBy: this.lastQuery.sortBy || void 0,
      sortOrder: this.lastQuery.sortOrder || void 0,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize,
      supplier: this.selectedSupplier() || void 0,
      warehouse: this.selectedWarehouse() || void 0
    };
    if (this.activeTab() === "by-lot") {
      this.reportService.getPurchaseByLotReport(__spreadProps(__spreadValues({}, base), {
        product: this.selectedProduct() || void 0
      })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.lotResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? "Failed to load purchase by lot report");
        }
      });
      return;
    }
    if (this.activeTab() === "price-comparison") {
      this.reportService.getPriceComparisonReport(__spreadProps(__spreadValues({}, base), {
        product: this.selectedProduct() || void 0
      })).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.priceResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? "Failed to load price comparison report");
        }
      });
      return;
    }
    this.reportService.getPurchaseBySupplierReport(base).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.supplierResult.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load purchase by supplier report");
      }
    });
  }
  static {
    this.\u0275fac = function PurchaseReportsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReportsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseReportsComponent, selectors: [["app-purchase-reports"]], viewQuery: function PurchaseReportsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dateTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.moneyTpl = _t.first);
      }
    }, decls: 13, vars: 20, consts: [["dateTpl", ""], ["moneyTpl", ""], ["title", "Purchase & price comparison", "subtitle", "Purchases by supplier and lot with landed cost breakdown and supplier price comparison", "searchPlaceholder", "Search supplier, receipt, lot, or product...", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor", "exportFilename", "trackByKey"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Supplier", "placeholder", "All suppliers", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Warehouse", "placeholder", "All warehouses", 3, "valueChange", "allowEmpty", "options", "value"], ["reportExtra", "", 1, "pr-extra"], [3, "tabChange", "tabs", "activeTab"], ["aria-label", "Supplier price summary", 1, "pr-summary-grid"], ["label", "Product", "placeholder", "All products", 3, "valueChange", "allowEmpty", "options", "value"], [1, "pr-sup-card"], [1, "pr-sup-card__name"], [1, "pr-sup-card__meta"], [1, "pr-sup-card__prices"]], template: function PurchaseReportsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 2);
        \u0275\u0275listener("queryChange", function PurchaseReportsComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 3)(2, "app-select", 4);
        \u0275\u0275listener("valueChange", function PurchaseReportsComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onSupplierChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(3, PurchaseReportsComponent_Conditional_3_Template, 2, 3, "div", 3);
        \u0275\u0275elementStart(4, "div", 3)(5, "app-select", 5);
        \u0275\u0275listener("valueChange", function PurchaseReportsComponent_Template_app_select_valueChange_5_listener($event) {
          return ctx.onWarehouseChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 6)(7, "app-tabs", 7);
        \u0275\u0275listener("tabChange", function PurchaseReportsComponent_Template_app_tabs_tabChange_7_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, PurchaseReportsComponent_Conditional_8_Template, 3, 0, "section", 8);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, PurchaseReportsComponent_ng_template_9_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, PurchaseReportsComponent_ng_template_11_Template, 2, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_21_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ctx.exportDescriptor())("exportFilename", ctx.exportFilename())("trackByKey", ctx.activeTab() === "by-supplier" ? "supplierId" : ctx.activeTab() === "by-lot" ? "key" : "lotNumber");
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.supplierOptions())("value", ctx.selectedSupplier());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() !== "by-supplier" ? 3 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.warehouseOptions())("value", ctx.selectedWarehouse());
        \u0275\u0275advance(2);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.activeTab());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "price-comparison" && (((tmp_21_0 = ctx.priceResult()) == null ? null : tmp_21_0.supplierSummary == null ? null : tmp_21_0.supplierSummary.length) ?? 0) > 0 ? 8 : -1);
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      DatePipe,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.pr-extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.pr-summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 10px;\n}\n.pr-sup-card[_ngcontent-%COMP%] {\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.pr-sup-card__name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-sup-card__meta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-sup-card__prices[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12px;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=purchase-reports.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReportsComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-reports", standalone: true, imports: [
      CommonModule,
      DatePipe,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Purchase & price comparison"
      subtitle="Purchases by supplier and lot with landed cost breakdown and supplier price comparison"
      searchPlaceholder="Search supplier, receipt, lot, or product..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="exportFilename()"
      [trackByKey]="activeTab() === 'by-supplier' ? 'supplierId' : activeTab() === 'by-lot' ? 'key' : 'lotNumber'"
      (queryChange)="onQueryChange($event)"
    >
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

      @if (activeTab() !== 'by-supplier') {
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

      <div reportExtra class="pr-extra">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />

        @if (activeTab() === 'price-comparison' && (priceResult()?.supplierSummary?.length ?? 0) > 0) {
          <section class="pr-summary-grid" aria-label="Supplier price summary">
            @for (sup of priceResult()!.supplierSummary; track sup.supplierId) {
              <div class="pr-sup-card">
                <div class="pr-sup-card__name">{{ sup.supplierName }}</div>
                <div class="pr-sup-card__meta">
                  {{ sup.lotCount }} lots \xB7 {{ sup.receiptCount }} receipts \xB7 {{ sup.totalQuantity }} pcs
                </div>
                @if (canSeeCost()) {
                  <div class="pr-sup-card__prices">
                    <span>Avg landed: <strong>{{ sup.avgLandedUnitCost | taka }}</strong></span>
                    <span>Range: {{ sup.minLandedUnitCost | taka }} \u2013 {{ sup.maxLandedUnitCost | taka }}</span>
                  </div>
                }
              </div>
            }
          </section>
        }
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row let-col="column">
      {{ row[col.key] ? (row[col.key] | date: 'dd MMM yyyy') : '\u2014' }}
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '\u2014' }}
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;883813052ee6f37144c9037581cf3378b3772c99bee719eb6ccdbcf80228d96f;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/purchase-reports/purchase-reports.component.ts */\n.report-filter-slot {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.pr-extra {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.pr-summary-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 10px;\n}\n.pr-sup-card {\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 10px 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.pr-sup-card__name {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-sup-card__meta {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-sup-card__prices {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12px;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .report-filter-slot {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=purchase-reports.component.css.map */\n"] }]
  }], null, { dateTpl: [{
    type: ViewChild,
    args: ["dateTpl", { static: true }]
  }], moneyTpl: [{
    type: ViewChild,
    args: ["moneyTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseReportsComponent, { className: "PurchaseReportsComponent", filePath: "src/app/pages/reports/purchase-reports/purchase-reports.component.ts", lineNumber: 201 });
})();
export {
  PurchaseReportsComponent
};
//# sourceMappingURL=chunk-RNRTDSKP.js.map
