import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/hospital-supply/hospital-supply.component.ts
var _c0 = ["rankTpl"];
var _c1 = ["dueTpl"];
var _c2 = ["breakdownTpl"];
var _c3 = () => [];
function HospitalSupplyComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("#", row_r1.rank);
  }
}
function HospitalSupplyComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275classProp("text-danger", row_r2.due > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, row_r2.due));
  }
}
function HospitalSupplyComponent_ng_template_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3);
  }
}
function HospitalSupplyComponent_ng_template_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function HospitalSupplyComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275repeaterCreate(1, HospitalSupplyComponent_ng_template_7_For_2_Template, 2, 1, "span", 8, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275conditionalCreate(3, HospitalSupplyComponent_ng_template_7_Conditional_3_Template, 2, 0, "span", 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r4.getTopBreakdown(row_r4));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(((row_r4.breakdown == null ? null : row_r4.breakdown.length) ?? 0) === 0 ? 3 : -1);
  }
}
var GROUP_BY_OPTIONS = [
  { label: "By product", value: "product" },
  { label: "By month", value: "month" }
];
var HospitalSupplyComponent = class _HospitalSupplyComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.uiService = inject(UiService);
    this.groupByOptions = GROUP_BY_OPTIONS;
    this.groupBy = signal("product", ...ngDevMode ? [{ debugName: "groupBy" }] : (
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
    this.totals = computed(() => {
      const t = this.result()?.totals;
      if (!t) {
        return [];
      }
      return [
        { label: "Hospitals", value: String(t.totalHospitals) },
        { label: "Items supplied", value: String(t.totalQuantity) },
        { label: "Supply value", value: formatTaka(t.totalValue) },
        { label: "Billed", value: formatTaka(t.totalBilled) },
        { label: "Collected", value: formatTaka(t.totalCollected), tone: "positive" },
        { label: "Due", value: formatTaka(t.totalDue), tone: t.totalDue > 0 ? "danger" : "default" }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      { key: "rank", label: "Rank", sortable: true, cellTemplate: this.rankTpl, width: "70px" },
      { key: "hospitalName", label: "Hospital", sortable: true },
      { key: "quantity", label: "Items", type: "number", sortable: true },
      { key: "value", label: "Value", type: "money", sortable: true },
      { key: "billed", label: "Billed", type: "money", sortable: true },
      { key: "collected", label: "Collected", type: "money", sortable: true, hideOnMobile: true },
      { key: "due", label: "Due", type: "money", sortable: true, cellTemplate: this.dueTpl },
      {
        key: "breakdown",
        label: this.groupBy() === "month" ? "By month" : "By product",
        cellTemplate: this.breakdownTpl,
        hideOnMobile: true
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  onQueryChange(query) {
    this.latestQuery = query;
    this.sortBy.set(query.sortBy || "rank");
    this.sortOrder.set(query.sortOrder);
    this.loadReport();
  }
  onGroupByChange(value) {
    this.groupBy.set(value || "product");
    if (this.latestQuery) {
      this.latestQuery = __spreadProps(__spreadValues({}, this.latestQuery), { page: 1 });
    }
    this.loadReport();
  }
  getTopBreakdown(row) {
    if (this.groupBy() === "month") {
      return (row.byMonth ?? []).slice(0, 3).map((m) => `${m.month}: ${m.quantity} (${formatTaka(m.value)})`);
    }
    return (row.byProduct ?? []).slice(0, 3).map((p) => `${p.productName}: ${p.quantity}`);
  }
  loadReport() {
    if (!this.latestQuery) {
      return;
    }
    this.loading.set(true);
    this.reportService.getHospitalSupplySummary({
      from: this.latestQuery.from || void 0,
      to: this.latestQuery.to || void 0,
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
        this.uiService.error(err?.error?.message ?? "Failed to load hospital supply summary");
      }
    });
  }
  static {
    this.\u0275fac = function HospitalSupplyComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HospitalSupplyComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HospitalSupplyComponent, selectors: [["app-hospital-supply"]], viewQuery: function HospitalSupplyComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rankTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dueTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.breakdownTpl = _t.first);
      }
    }, decls: 9, vars: 11, consts: [["rankTpl", ""], ["dueTpl", ""], ["breakdownTpl", ""], ["title", "Hospital supply & sales summary", "subtitle", "Ranking of hospitals by supply value, billing, collections, and due", "searchPlaceholder", "Search hospital name...", "exportFilename", "hospital-supply-summary", "trackByKey", "hospitalId", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Breakdown", 3, "valueChange", "options", "value"], [1, "rank-badge"], [1, "breakdown-list"], [1, "breakdown-chip"], [1, "text-muted"]], template: function HospitalSupplyComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function HospitalSupplyComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 4)(2, "app-select", 5);
        \u0275\u0275listener("valueChange", function HospitalSupplyComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onGroupByChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(3, HospitalSupplyComponent_ng_template_3_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(5, HospitalSupplyComponent_ng_template_5_Template, 3, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(7, HospitalSupplyComponent_ng_template_7_Template, 4, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_5_0;
        let tmp_9_0;
        let tmp_10_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_5_0 = ctx.result()) == null ? null : tmp_5_0.items) ?? \u0275\u0275pureFunction0(10, _c3))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ((tmp_9_0 = ctx.result()) == null ? null : tmp_9_0.pagination) ?? null)("exportDescriptor", ((tmp_10_0 = ctx.result()) == null ? null : tmp_10_0.export) ?? null);
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.groupByOptions)("value", ctx.groupBy());
      }
    }, dependencies: [CommonModule, ReportPageComponent, SelectComponent, TakaPipe], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 170px;\n  flex: 0 0 auto;\n}\n.rank-badge[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  font-weight: 500;\n}\n.text-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.breakdown-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n.breakdown-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 6px;\n  font-size: 11px;\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-ink);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%] {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n}\n/*# sourceMappingURL=hospital-supply.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HospitalSupplyComponent, [{
    type: Component,
    args: [{ selector: "app-hospital-supply", standalone: true, imports: [CommonModule, ReportPageComponent, SelectComponent, TakaPipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Hospital supply & sales summary"
      subtitle="Ranking of hospitals by supply value, billing, collections, and due"
      searchPlaceholder="Search hospital name..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="hospital-supply-summary"
      trackByKey="hospitalId"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Breakdown"
          [options]="groupByOptions"
          [value]="groupBy()"
          (valueChange)="onGroupByChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #rankTpl let-row>
      <span class="rank-badge">#{{ row.rank }}</span>
    </ng-template>

    <ng-template #dueTpl let-row>
      <span [class.text-danger]="row.due > 0">{{ row.due | taka }}</span>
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
  `, styles: ["/* angular:styles/component:scss;c75cd3a76a7d35f3f486d1f0652408bd359cbcc06bfec09e4749a2981e95430a;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/hospital-supply/hospital-supply.component.ts */\n.report-filter-slot {\n  width: 170px;\n  flex: 0 0 auto;\n}\n.rank-badge {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.text-danger {\n  color: var(--color-danger);\n  font-weight: 500;\n}\n.text-muted {\n  color: var(--color-muted);\n}\n.breakdown-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n.breakdown-chip {\n  display: inline-block;\n  padding: 2px 6px;\n  font-size: 11px;\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-ink);\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n@media (max-width: 767px) {\n  .report-filter-slot {\n    width: 100%;\n    flex: 1 1 100%;\n  }\n}\n/*# sourceMappingURL=hospital-supply.component.css.map */\n"] }]
  }], null, { rankTpl: [{
    type: ViewChild,
    args: ["rankTpl", { static: true }]
  }], dueTpl: [{
    type: ViewChild,
    args: ["dueTpl", { static: true }]
  }], breakdownTpl: [{
    type: ViewChild,
    args: ["breakdownTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HospitalSupplyComponent, { className: "HospitalSupplyComponent", filePath: "src/app/pages/reports/hospital-supply/hospital-supply.component.ts", lineNumber: 135 });
})();
export {
  HospitalSupplyComponent
};
//# sourceMappingURL=chunk-JOJPMT4Z.js.map
