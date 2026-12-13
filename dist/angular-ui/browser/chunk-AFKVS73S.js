import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
import {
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
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/doctor-sales/doctor-sales.component.ts
var _c0 = ["rankTpl"];
var _c1 = ["doctorTpl"];
var _c2 = ["breakdownTpl"];
var _c3 = () => [];
var _forTrack0 = ($index, $item) => $item.month;
function DoctorSalesComponent_Conditional_7_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14);
    \u0275\u0275element(4, "div", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementStart(7, "strong");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.month);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", ctx_r1.getTrendPercent(item_r1.salesValue), "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", item_r1.caseCount, " cases \xB7 ", item_r1.quantity, " pcs \xB7 ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 6, item_r1.salesValue));
  }
}
function DoctorSalesComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 9)(1, "div", 10);
    \u0275\u0275text(2, "Monthly trend");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 11);
    \u0275\u0275repeaterCreate(4, DoctorSalesComponent_Conditional_7_For_5_Template, 10, 8, "div", 12, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.trend());
  }
}
function DoctorSalesComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("#", row_r3.rank);
  }
}
function DoctorSalesComponent_ng_template_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r4.speciality);
  }
}
function DoctorSalesComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DoctorSalesComponent_ng_template_10_Conditional_3_Template, 2, 1, "span", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", row_r4.title ? row_r4.title + " " : "", "", row_r4.doctorName);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.speciality ? 3 : -1);
  }
}
function DoctorSalesComponent_ng_template_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r5);
  }
}
function DoctorSalesComponent_ng_template_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function DoctorSalesComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, DoctorSalesComponent_ng_template_12_For_2_Template, 2, 1, "span", 22, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275conditionalCreate(3, DoctorSalesComponent_ng_template_12_Conditional_3_Template, 2, 0, "span", 23);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.getTopBreakdown(row_r6));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((row_r6.breakdown == null ? null : row_r6.breakdown.length) ?? 0) === 0 ? 3 : -1);
  }
}
var GROUP_BY_OPTIONS = [
  { label: "By hospital", value: "hospital" },
  { label: "By product", value: "product" },
  { label: "By month", value: "month" }
];
var DoctorSalesComponent = class _DoctorSalesComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.hospitalService = inject(HospitalService);
    this.productService = inject(ProductService);
    this.uiService = inject(UiService);
    this.groupByOptions = GROUP_BY_OPTIONS;
    this.hospitalOptions = signal([], ...ngDevMode ? [{ debugName: "hospitalOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productOptions = signal([], ...ngDevMode ? [{ debugName: "productOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedHospital = signal("", ...ngDevMode ? [{ debugName: "selectedHospital" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedProduct = signal("", ...ngDevMode ? [{ debugName: "selectedProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.groupBy = signal("hospital", ...ngDevMode ? [{ debugName: "groupBy" }] : (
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
    this.sortBy = signal("rank", ...ngDevMode ? [{ debugName: "sortBy" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortOrder = signal("asc", ...ngDevMode ? [{ debugName: "sortOrder" }] : (
      /* istanbul ignore next */
      []
    ));
    this.latestQuery = null;
    this.trend = computed(() => this.result()?.trend ?? [], ...ngDevMode ? [{ debugName: "trend" }] : (
      /* istanbul ignore next */
      []
    ));
    this.maxTrendSales = computed(() => Math.max(1, ...this.trend().map((t) => t.salesValue)), ...ngDevMode ? [{ debugName: "maxTrendSales" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const t = this.result()?.totals;
      if (!t) {
        return [];
      }
      return [
        { label: "Doctors", value: String(t.totalDoctors) },
        { label: "Cases", value: String(t.totalCases) },
        { label: "Stents / items", value: String(t.totalQuantity) },
        { label: "Sales value", value: formatTaka(t.totalSalesValue) },
        { label: "Office amount", value: formatTaka(t.totalOfficeAmount), tone: "positive" }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      { key: "rank", label: "Rank", sortable: true, cellTemplate: this.rankTpl, width: "70px" },
      { key: "doctorName", label: "Doctor", sortable: true, cellTemplate: this.doctorTpl },
      { key: "caseCount", label: "Cases", type: "number", sortable: true },
      { key: "quantity", label: "Items", type: "number", sortable: true },
      { key: "salesValue", label: "Sales value", type: "money", sortable: true },
      { key: "officeAmount", label: "Office amount", type: "money", sortable: true, hideOnMobile: true },
      {
        key: "breakdown",
        label: this.groupBy() === "product" ? "By product" : this.groupBy() === "month" ? "By month" : "By hospital",
        cellTemplate: this.breakdownTpl,
        hideOnMobile: true
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.hospitalService.getAllHospitals({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.hospitalOptions.set((res.data ?? []).map((h) => ({
          label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
          value: h._id
        })));
      }
    });
    this.productService.getAllProducts({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.productOptions.set((res.data ?? []).map((p) => ({
          label: p.name,
          value: p._id
        })));
      }
    });
  }
  onQueryChange(query) {
    this.latestQuery = query;
    this.sortBy.set(query.sortBy || "rank");
    this.sortOrder.set(query.sortOrder);
    this.loadReport();
  }
  onHospitalChange(value) {
    this.selectedHospital.set(value);
    this.resetPageAndLoad();
  }
  onProductChange(value) {
    this.selectedProduct.set(value);
    this.resetPageAndLoad();
  }
  onGroupByChange(value) {
    this.groupBy.set(value || "hospital");
    this.resetPageAndLoad();
  }
  getTrendPercent(salesValue) {
    return Math.round(salesValue / this.maxTrendSales() * 100);
  }
  getTopBreakdown(row) {
    if (this.groupBy() === "product") {
      return (row.byProduct ?? []).slice(0, 3).map((p) => `${p.productName}: ${p.quantity}`);
    }
    if (this.groupBy() === "month") {
      return (row.byMonth ?? []).slice(0, 3).map((m) => `${m.month}: ${m.caseCount}c (${formatTaka(m.salesValue)})`);
    }
    return (row.byHospital ?? []).slice(0, 3).map((h) => `${h.shortName || h.hospitalName}: ${h.caseCount}c`);
  }
  resetPageAndLoad() {
    if (this.latestQuery) {
      this.latestQuery = __spreadProps(__spreadValues({}, this.latestQuery), { page: 1 });
    }
    this.loadReport();
  }
  loadReport() {
    if (!this.latestQuery) {
      return;
    }
    this.loading.set(true);
    this.reportService.getDoctorSales({
      from: this.latestQuery.from || void 0,
      to: this.latestQuery.to || void 0,
      hospital: this.selectedHospital() || void 0,
      product: this.selectedProduct() || void 0,
      groupBy: this.groupBy(),
      search: this.latestQuery.search || void 0,
      sortBy: this.latestQuery.sortBy || void 0,
      sortOrder: this.latestQuery.sortOrder || void 0,
      page: this.latestQuery.page,
      pageSize: this.latestQuery.pageSize
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.result.set(res.data);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load doctor sales report");
      }
    });
  }
  static {
    this.\u0275fac = function DoctorSalesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DoctorSalesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorSalesComponent, selectors: [["app-doctor-sales"]], viewQuery: function DoctorSalesComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rankTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.doctorTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.breakdownTpl = _t.first);
      }
    }, decls: 14, vars: 18, consts: [["rankTpl", ""], ["doctorTpl", ""], ["breakdownTpl", ""], ["title", "Doctor-wise sales", "subtitle", "Doctor ranking, breakdown, and monthly sales trend", "searchPlaceholder", "Search doctor name or speciality...", "exportFilename", "doctor-sales-report", "trackByKey", "doctorId", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Hospital", "placeholder", "All hospitals", 3, "valueChange", "allowEmpty", "options", "value"], ["label", "Product", "placeholder", "All products", 3, "valueChange", "allowEmpty", "options", "value"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["label", "Breakdown", 3, "valueChange", "options", "value"], ["reportExtra", "", "aria-label", "Monthly sales trend", 1, "trend-card"], [1, "trend-card__header"], [1, "trend-bars"], [1, "trend-row"], [1, "trend-row__month"], [1, "trend-row__track"], [1, "trend-row__fill"], [1, "trend-row__meta"], [1, "rank-badge"], [1, "doctor-cell"], [1, "doctor-cell__name"], [1, "doctor-cell__sub"], [1, "breakdown-list"], [1, "breakdown-chip"], [1, "text-muted"]], template: function DoctorSalesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function DoctorSalesComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 4)(2, "app-select", 5);
        \u0275\u0275listener("valueChange", function DoctorSalesComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onHospitalChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(3, "div", 4)(4, "app-select", 6);
        \u0275\u0275listener("valueChange", function DoctorSalesComponent_Template_app_select_valueChange_4_listener($event) {
          return ctx.onProductChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 7)(6, "app-select", 8);
        \u0275\u0275listener("valueChange", function DoctorSalesComponent_Template_app_select_valueChange_6_listener($event) {
          return ctx.onGroupByChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(7, DoctorSalesComponent_Conditional_7_Template, 6, 0, "section", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275template(8, DoctorSalesComponent_ng_template_8_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(10, DoctorSalesComponent_ng_template_10_Template, 4, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(12, DoctorSalesComponent_ng_template_12_Template, 4, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_5_0;
        let tmp_9_0;
        let tmp_10_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_5_0 = ctx.result()) == null ? null : tmp_5_0.items) ?? \u0275\u0275pureFunction0(17, _c3))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ((tmp_9_0 = ctx.result()) == null ? null : tmp_9_0.pagination) ?? null)("exportDescriptor", ((tmp_10_0 = ctx.result()) == null ? null : tmp_10_0.export) ?? null);
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.hospitalOptions())("value", ctx.selectedHospital());
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.productOptions())("value", ctx.selectedProduct());
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.groupByOptions)("value", ctx.groupBy());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.trend().length > 0 ? 7 : -1);
      }
    }, dependencies: [CommonModule, ReportPageComponent, SelectComponent, TakaPipe], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 200px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 155px;\n}\n.trend-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.trend-card__header[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.trend-bars[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.trend-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 76px 1fr auto;\n  align-items: center;\n  gap: var(--space-3);\n  font-size: 13px;\n  font-variant-numeric: tabular-nums;\n}\n.trend-row__month[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.trend-row__track[_ngcontent-%COMP%] {\n  height: 8px;\n  background-color: var(--color-page);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.trend-row__fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background-color: var(--color-accent);\n  border-radius: var(--radius);\n}\n.trend-row__meta[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  text-align: right;\n  white-space: nowrap;\n}\n.trend-row__meta[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.rank-badge[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.doctor-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.doctor-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.doctor-cell__sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.breakdown-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n.breakdown-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 6px;\n  font-size: 11px;\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-ink);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.text-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%], \n   .report-filter-slot--sm[_ngcontent-%COMP%] {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n  .trend-row[_ngcontent-%COMP%] {\n    grid-template-columns: 70px 1fr;\n  }\n  .trend-row__meta[_ngcontent-%COMP%] {\n    grid-column: 1/-1;\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=doctor-sales.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorSalesComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-sales", standalone: true, imports: [CommonModule, ReportPageComponent, SelectComponent, TakaPipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Doctor-wise sales"
      subtitle="Doctor ranking, breakdown, and monthly sales trend"
      searchPlaceholder="Search doctor name or speciality..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="doctor-sales-report"
      trackByKey="doctorId"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Hospital"
          placeholder="All hospitals"
          [allowEmpty]="true"
          [options]="hospitalOptions()"
          [value]="selectedHospital()"
          (valueChange)="onHospitalChange($event)"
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

      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Breakdown"
          [options]="groupByOptions"
          [value]="groupBy()"
          (valueChange)="onGroupByChange($event)"
        />
      </div>

      @if (trend().length > 0) {
        <section reportExtra class="trend-card" aria-label="Monthly sales trend">
          <div class="trend-card__header">Monthly trend</div>
          <div class="trend-bars">
            @for (item of trend(); track item.month) {
              <div class="trend-row">
                <span class="trend-row__month">{{ item.month }}</span>
                <div class="trend-row__track">
                  <div
                    class="trend-row__fill"
                    [style.width.%]="getTrendPercent(item.salesValue)"
                  ></div>
                </div>
                <span class="trend-row__meta">
                  {{ item.caseCount }} cases \xB7 {{ item.quantity }} pcs \xB7
                  <strong>{{ item.salesValue | taka }}</strong>
                </span>
              </div>
            }
          </div>
        </section>
      }
    </app-report-page>

    <ng-template #rankTpl let-row>
      <span class="rank-badge">#{{ row.rank }}</span>
    </ng-template>

    <ng-template #doctorTpl let-row>
      <div class="doctor-cell">
        <span class="doctor-cell__name">{{ row.title ? row.title + ' ' : '' }}{{ row.doctorName }}</span>
        @if (row.speciality) {
          <span class="doctor-cell__sub">{{ row.speciality }}</span>
        }
      </div>
    </ng-template>

    <ng-template #breakdownTpl let-row>
      <div class="breakdown-list">
        @for (item of getTopBreakdown(row); track $index) {
          <span class="breakdown-chip">{{ item }}</span>
        }
        @if ((row.breakdown?.length ?? 0) === 0) {
          <span class="text-muted">\u2014</span>
        }
      </div>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;f04848d5993cb44c4c249e5c6dc40ffa6c8c1cbf58875a943fde1ee96a9c5e0a;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/doctor-sales/doctor-sales.component.ts */\n.report-filter-slot {\n  width: 200px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 155px;\n}\n.trend-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.trend-card__header {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.trend-bars {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.trend-row {\n  display: grid;\n  grid-template-columns: 76px 1fr auto;\n  align-items: center;\n  gap: var(--space-3);\n  font-size: 13px;\n  font-variant-numeric: tabular-nums;\n}\n.trend-row__month {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.trend-row__track {\n  height: 8px;\n  background-color: var(--color-page);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.trend-row__fill {\n  height: 100%;\n  background-color: var(--color-accent);\n  border-radius: var(--radius);\n}\n.trend-row__meta {\n  color: var(--color-muted);\n  text-align: right;\n  white-space: nowrap;\n}\n.trend-row__meta strong {\n  color: var(--color-ink);\n}\n.rank-badge {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.doctor-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.doctor-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.doctor-cell__sub {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.breakdown-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n.breakdown-chip {\n  display: inline-block;\n  padding: 2px 6px;\n  font-size: 11px;\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-ink);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.text-muted {\n  color: var(--color-muted);\n}\n@media (max-width: 767px) {\n  .report-filter-slot,\n  .report-filter-slot--sm {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n  .trend-row {\n    grid-template-columns: 70px 1fr;\n  }\n  .trend-row__meta {\n    grid-column: 1/-1;\n    text-align: left;\n  }\n}\n/*# sourceMappingURL=doctor-sales.component.css.map */\n"] }]
  }], null, { rankTpl: [{
    type: ViewChild,
    args: ["rankTpl", { static: true }]
  }], doctorTpl: [{
    type: ViewChild,
    args: ["doctorTpl", { static: true }]
  }], breakdownTpl: [{
    type: ViewChild,
    args: ["breakdownTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorSalesComponent, { className: "DoctorSalesComponent", filePath: "src/app/pages/reports/doctor-sales/doctor-sales.component.ts", lineNumber: 274 });
})();
export {
  DoctorSalesComponent
};
//# sourceMappingURL=chunk-AFKVS73S.js.map
