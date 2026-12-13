import {
  toReportPagination
} from "./chunk-TFLDXCAH.js";
import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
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
import "./chunk-W4OCWDZP.js";
import "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  CommonModule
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
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/low-stock/low-stock.component.ts
var _c0 = ["availTpl"];
var _c1 = () => [];
function LowStockComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275property("tone", row_r1.availableQty <= 0 ? "danger" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r1.availableQty, " ");
  }
}
var ZERO_FILTER_OPTIONS = [
  { label: "All below reorder", value: "false" },
  { label: "Out of stock (0) only", value: "true" }
];
var LowStockComponent = class _LowStockComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.productService = inject(ProductService);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.zeroFilterOptions = ZERO_FILTER_OPTIONS;
    this.selectedProduct = signal("", ...ngDevMode ? [{ debugName: "selectedProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedWarehouse = signal("", ...ngDevMode ? [{ debugName: "selectedWarehouse" }] : (
      /* istanbul ignore next */
      []
    ));
    this.onlyZero = signal(false, ...ngDevMode ? [{ debugName: "onlyZero" }] : (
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
      return [
        {
          label: "Low stock items",
          value: String(res.totals.totalItems),
          tone: res.totals.totalItems > 0 ? "warning" : "default"
        },
        {
          label: "Total shortage",
          value: String(res.totals.totalShortage),
          tone: res.totals.totalShortage > 0 ? "danger" : "default"
        }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      { key: "productName", label: "Product", sortable: true },
      { key: "productCode", label: "Code", sortable: true },
      { key: "sizeLabel", label: "Size", sortable: true },
      { key: "availableQty", label: "Available", type: "number", sortable: true, cellTemplate: this.availTpl },
      { key: "reorderLevel", label: "Reorder level", type: "number", sortable: true },
      { key: "shortage", label: "Shortage", type: "number", sortable: true },
      { key: "lotCount", label: "Active lots", type: "number", sortable: true }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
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
  onOnlyZeroChange(value) {
    this.onlyZero.set(value === "true");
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
    this.reportService.getLowStockReport({
      search: this.lastQuery.search || void 0,
      sortBy: this.lastQuery.sortBy || void 0,
      sortOrder: this.lastQuery.sortOrder || void 0,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize,
      product: this.selectedProduct() || void 0,
      warehouse: this.selectedWarehouse() || void 0,
      onlyZero: this.onlyZero()
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load low stock report");
      }
    });
  }
  static {
    this.\u0275fac = function LowStockComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LowStockComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LowStockComponent, selectors: [["app-low-stock"]], viewQuery: function LowStockComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.availTpl = _t.first);
      }
    }, decls: 9, vars: 17, consts: [["availTpl", ""], ["title", "Low stock report", "subtitle", "Products and sizes at or below their reorder level", "defaultPreset", "today", "searchPlaceholder", "Search product, code, or size...", "exportFilename", "low-stock-report", "trackByKey", "key", "emptyTitle", "Stock levels healthy", "emptyMessage", "No products or sizes are currently below their reorder level.", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Product", "placeholder", "All products", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Warehouse", "placeholder", "All warehouses", 3, "valueChange", "allowEmpty", "options", "value"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["label", "Threshold", 3, "valueChange", "options", "value"], [3, "tone"]], template: function LowStockComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 1);
        \u0275\u0275listener("queryChange", function LowStockComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 2)(2, "app-select", 3);
        \u0275\u0275listener("valueChange", function LowStockComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onProductChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(3, "div", 2)(4, "app-select", 4);
        \u0275\u0275listener("valueChange", function LowStockComponent_Template_app_select_valueChange_4_listener($event) {
          return ctx.onWarehouseChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 5)(6, "app-select", 6);
        \u0275\u0275listener("valueChange", function LowStockComponent_Template_app_select_valueChange_6_listener($event) {
          return ctx.onOnlyZeroChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(7, LowStockComponent_ng_template_7_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_3_0;
        let tmp_8_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_3_0 = ctx.result()) == null ? null : tmp_3_0.items) ?? \u0275\u0275pureFunction0(16, _c1))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ((tmp_8_0 = ctx.result()) == null ? null : tmp_8_0.export) ?? null);
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.productOptions())("value", ctx.selectedProduct());
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.warehouseOptions())("value", ctx.selectedWarehouse());
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.zeroFilterOptions)("value", ctx.onlyZero() ? "true" : "false");
      }
    }, dependencies: [CommonModule, ReportPageComponent, SelectComponent, BadgeComponent], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 175px;\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%], \n   .report-filter-slot--sm[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=low-stock.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LowStockComponent, [{
    type: Component,
    args: [{ selector: "app-low-stock", standalone: true, imports: [CommonModule, ReportPageComponent, SelectComponent, BadgeComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Low stock report"
      subtitle="Products and sizes at or below their reorder level"
      defaultPreset="today"
      searchPlaceholder="Search product, code, or size..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="low-stock-report"
      trackByKey="key"
      emptyTitle="Stock levels healthy"
      emptyMessage="No products or sizes are currently below their reorder level."
      (queryChange)="onQueryChange($event)"
    >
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

      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Threshold"
          [options]="zeroFilterOptions"
          [value]="onlyZero() ? 'true' : 'false'"
          (valueChange)="onOnlyZeroChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #availTpl let-row>
      <app-badge [tone]="row.availableQty <= 0 ? 'danger' : 'warning'">
        {{ row.availableQty }}
      </app-badge>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;d03e37026d24e97088d8b4f81e2c02eb0e681cd9b6162c704f4f1e2c399d05f6;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/low-stock/low-stock.component.ts */\n.report-filter-slot {\n  width: 195px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 175px;\n}\n@media (max-width: 767px) {\n  .report-filter-slot,\n  .report-filter-slot--sm {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=low-stock.component.css.map */\n"] }]
  }], null, { availTpl: [{
    type: ViewChild,
    args: ["availTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LowStockComponent, { className: "LowStockComponent", filePath: "src/app/pages/reports/low-stock/low-stock.component.ts", lineNumber: 118 });
})();
export {
  LowStockComponent
};
//# sourceMappingURL=chunk-Y4AJXWQF.js.map
