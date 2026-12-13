import {
  ReportService
} from "./chunk-RETJP4NI.js";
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
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/profit-by/profit-by.component.ts
var _c0 = ["labelTpl"];
var _c1 = ["profitTpl"];
var _c2 = ["marginTpl"];
var _c3 = () => [];
function ProfitByComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.warningCount());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.warningCount() === 1 ? "case has" : "cases have", " missing lot cost and ", ctx_r0.warningCount() === 1 ? "is" : "are", " excluded from cost totals. ");
  }
}
function ProfitByComponent_ng_template_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r2.secondaryLabel);
  }
}
function ProfitByComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ProfitByComponent_ng_template_4_Conditional_3_Template, 2, 1, "span", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r2.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r2.secondaryLabel ? 3 : -1);
  }
}
function ProfitByComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("profit-val--negative", row_r3.grossProfit < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatProfit(row_r3.grossProfit), " ");
  }
}
function ProfitByComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275classProp("profit-val--negative", row_r4.marginPercent < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.marginPercent.toFixed(1), "% ");
  }
}
var DIMENSION_OPTIONS = [
  { label: "Lot", value: "lot" },
  { label: "Product", value: "product" },
  { label: "Size", value: "size" },
  { label: "Category", value: "category" },
  { label: "Hospital", value: "hospital" },
  { label: "Doctor", value: "doctor" },
  { label: "Technician", value: "technician" },
  { label: "Case", value: "case" }
];
var DIMENSION_LABELS = {
  lot: "Lot",
  product: "Product",
  size: "Size",
  category: "Category",
  hospital: "Hospital",
  doctor: "Doctor",
  technician: "Technician",
  case: "Case"
};
function formatSignedTaka(value) {
  if (value === null || value === void 0 || Number.isNaN(value)) {
    return "\u09F3 0";
  }
  const rounded = Math.round(value);
  return rounded > 0 ? `+${formatTaka(rounded)}` : formatTaka(rounded);
}
var ProfitByComponent = class _ProfitByComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.uiService = inject(UiService);
    this.dimensionOptions = DIMENSION_OPTIONS;
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.result = signal(null, ...ngDevMode ? [{ debugName: "result" }] : (
      /* istanbul ignore next */
      []
    ));
    this.dimension = signal("product", ...ngDevMode ? [{ debugName: "dimension" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortBy = signal("grossProfit", ...ngDevMode ? [{ debugName: "sortBy" }] : (
      /* istanbul ignore next */
      []
    ));
    this.sortOrder = signal("desc", ...ngDevMode ? [{ debugName: "sortOrder" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lastQuery = null;
    this.warningCount = computed(() => this.result()?.casesWithoutCostCount ?? 0, ...ngDevMode ? [{ debugName: "warningCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagination = computed(() => {
      const p = this.result()?.pagination;
      if (!p) {
        return null;
      }
      return {
        page: p.page,
        pageSize: p.pageSize,
        totalCount: p.total,
        totalPages: p.totalPages
      };
    }, ...ngDevMode ? [{ debugName: "pagination" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const t = this.result()?.totals;
      if (!t) {
        return [];
      }
      return [
        { label: "Cases", value: String(t.caseCount) },
        { label: "Items", value: String(t.quantity) },
        { label: "Net sales", value: formatTaka(t.sales) },
        { label: "Cost", value: formatTaka(t.cost) },
        {
          label: "Gross profit",
          value: formatSignedTaka(t.grossProfit),
          sublabel: `${t.marginPercent.toFixed(1)}% margin`,
          tone: t.grossProfit < 0 ? "danger" : "default"
        }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      {
        key: "label",
        label: DIMENSION_LABELS[this.dimension()],
        sortable: true,
        cellTemplate: this.labelTpl
      },
      { key: "caseCount", label: "Cases", type: "number", sortable: true },
      { key: "quantity", label: "Qty", type: "number", sortable: true },
      { key: "grossSales", label: "Gross sales", type: "money", sortable: true },
      { key: "sales", label: "Net sales", type: "money", sortable: true },
      { key: "cost", label: "Cost", type: "money", sortable: true },
      {
        key: "grossProfit",
        label: "Gross profit",
        type: "money",
        sortable: true,
        cellTemplate: this.profitTpl
      },
      {
        key: "marginPercent",
        label: "Margin",
        align: "right",
        sortable: true,
        cellTemplate: this.marginTpl
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exportDescriptor = computed(() => {
      const res = this.result();
      if (!res) {
        return null;
      }
      const dimLabel = DIMENSION_LABELS[res.dimension];
      return {
        title: `Profit by ${dimLabel}`,
        subtitle: `${res.range.from.slice(0, 10)} to ${res.range.to.slice(0, 10)}`,
        columns: [
          { key: "label", label: dimLabel, type: "text", align: "left" },
          { key: "secondaryLabel", label: "Details", type: "text", align: "left" },
          { key: "caseCount", label: "Cases", type: "number", align: "right" },
          { key: "quantity", label: "Qty", type: "number", align: "right" },
          { key: "grossSales", label: "Gross sales", type: "currency", align: "right" },
          { key: "sales", label: "Net sales", type: "currency", align: "right" },
          { key: "cost", label: "Cost", type: "currency", align: "right" },
          { key: "grossProfit", label: "Gross profit", type: "currency", align: "right" },
          { key: "marginPercent", label: "Margin %", type: "number", align: "right" }
        ],
        rows: res.items.map((item) => __spreadValues({}, item)),
        totals: {
          label: "Total",
          caseCount: res.totals.caseCount,
          quantity: res.totals.quantity,
          grossSales: res.totals.grossSales,
          sales: res.totals.sales,
          cost: res.totals.cost,
          grossProfit: res.totals.grossProfit,
          marginPercent: res.totals.marginPercent
        }
      };
    }, ...ngDevMode ? [{ debugName: "exportDescriptor" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  formatProfit(value) {
    return formatSignedTaka(value);
  }
  onQueryChange(query) {
    this.lastQuery = query;
    this.sortBy.set(query.sortBy || "grossProfit");
    this.sortOrder.set(query.sortOrder || "desc");
    this.loadReport(query);
  }
  onDimensionChange(value) {
    this.dimension.set(value || "product");
    if (this.lastQuery) {
      this.loadReport(__spreadProps(__spreadValues({}, this.lastQuery), { page: 1 }));
    }
  }
  loadReport(query) {
    this.loading.set(true);
    this.reportService.getProfitBy({
      from: query.from || void 0,
      to: query.to || void 0,
      dimension: this.dimension(),
      search: query.search || void 0,
      sortBy: query.sortBy || "grossProfit",
      sortOrder: query.sortOrder || "desc",
      page: query.page,
      pageSize: query.pageSize
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load profit by dimension report");
      }
    });
  }
  static {
    this.\u0275fac = function ProfitByComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProfitByComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfitByComponent, selectors: [["app-profit-by"]], viewQuery: function ProfitByComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.labelTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.profitTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.marginTpl = _t.first);
      }
    }, decls: 10, vars: 13, consts: [["labelTpl", ""], ["profitTpl", ""], ["marginTpl", ""], ["title", "Profit by dimension", "subtitle", "Sales, cost, gross profit, and margin across lots, products, sizes, categories, hospitals, doctors, technicians, and cases", "searchPlaceholder", "Search by name, code, or lot...", "trackByKey", "key", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor", "exportFilename"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Dimension", 3, "valueChange", "options", "value"], ["reportExtra", "", "role", "status", 1, "pb-warning"], [1, "label-cell"], [1, "label-cell__main"], [1, "label-cell__sub"], [1, "profit-val"], [1, "margin-val"]], template: function ProfitByComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function ProfitByComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 4)(2, "app-select", 5);
        \u0275\u0275listener("valueChange", function ProfitByComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onDimensionChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(3, ProfitByComponent_Conditional_3_Template, 4, 3, "div", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, ProfitByComponent_ng_template_4_Template, 4, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(6, ProfitByComponent_ng_template_6_Template, 2, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(8, ProfitByComponent_ng_template_8_Template, 2, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_5_0 = ctx.result()) == null ? null : tmp_5_0.items) ?? \u0275\u0275pureFunction0(12, _c3))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ctx.exportDescriptor())("exportFilename", "profit-by-" + ctx.dimension());
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.dimensionOptions)("value", ctx.dimension());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.warningCount() > 0 ? 3 : -1);
      }
    }, dependencies: [CommonModule, ReportPageComponent, SelectComponent], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 170px;\n  flex: 0 0 auto;\n}\n.pb-warning[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-warning);\n  border-radius: var(--radius-sm);\n  color: var(--color-ink);\n  font-size: 13px;\n}\n.label-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.label-cell__main[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.label-cell__sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.profit-val[_ngcontent-%COMP%], \n.margin-val[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.profit-val--negative[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=profit-by.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfitByComponent, [{
    type: Component,
    args: [{ selector: "app-profit-by", standalone: true, imports: [CommonModule, ReportPageComponent, SelectComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Profit by dimension"
      subtitle="Sales, cost, gross profit, and margin across lots, products, sizes, categories, hospitals, doctors, technicians, and cases"
      searchPlaceholder="Search by name, code, or lot..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="'profit-by-' + dimension()"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Dimension"
          [options]="dimensionOptions"
          [value]="dimension()"
          (valueChange)="onDimensionChange($event)"
        />
      </div>

      @if (warningCount() > 0) {
        <div reportExtra class="pb-warning" role="status">
          <strong>{{ warningCount() }}</strong>
          {{ warningCount() === 1 ? 'case has' : 'cases have' }} missing lot cost and
          {{ warningCount() === 1 ? 'is' : 'are' }} excluded from cost totals.
        </div>
      }
    </app-report-page>

    <ng-template #labelTpl let-row>
      <div class="label-cell">
        <span class="label-cell__main">{{ row.label }}</span>
        @if (row.secondaryLabel) {
          <span class="label-cell__sub">{{ row.secondaryLabel }}</span>
        }
      </div>
    </ng-template>

    <ng-template #profitTpl let-row>
      <span class="profit-val" [class.profit-val--negative]="row.grossProfit < 0">
        {{ formatProfit(row.grossProfit) }}
      </span>
    </ng-template>

    <ng-template #marginTpl let-row>
      <span class="margin-val" [class.profit-val--negative]="row.marginPercent < 0">
        {{ row.marginPercent.toFixed(1) }}%
      </span>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;e61699dd239a72e62a748cb4347ef205f91442b13a021de6244d5fc8366d3e3d;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/profit-by/profit-by.component.ts */\n.report-filter-slot {\n  width: 170px;\n  flex: 0 0 auto;\n}\n.pb-warning {\n  padding: 10px 14px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-warning);\n  border-radius: var(--radius-sm);\n  color: var(--color-ink);\n  font-size: 13px;\n}\n.label-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.label-cell__main {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.label-cell__sub {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.profit-val,\n.margin-val {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.profit-val--negative {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=profit-by.component.css.map */\n"] }]
  }], null, { labelTpl: [{
    type: ViewChild,
    args: ["labelTpl", { static: true }]
  }], profitTpl: [{
    type: ViewChild,
    args: ["profitTpl", { static: true }]
  }], marginTpl: [{
    type: ViewChild,
    args: ["marginTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfitByComponent, { className: "ProfitByComponent", filePath: "src/app/pages/reports/profit-by/profit-by.component.ts", lineNumber: 166 });
})();
export {
  ProfitByComponent
};
//# sourceMappingURL=chunk-M4DVD2X4.js.map
