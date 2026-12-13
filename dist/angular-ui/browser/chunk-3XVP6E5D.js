import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  ReportPageComponent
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
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/technician-summary/technician-summary.component.ts
var _c0 = ["rankTpl"];
var _c1 = ["dueTpl"];
var _c2 = () => [];
function TechnicianSummaryComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("#", row_r1.rank);
  }
}
function TechnicianSummaryComponent_ng_template_3_Template(rf, ctx) {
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
var TechnicianSummaryComponent = class _TechnicianSummaryComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.uiService = inject(UiService);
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
    this.totals = computed(() => {
      const t = this.result()?.totals;
      if (!t) {
        return [];
      }
      return [
        { label: "Technicians", value: String(t.totalTechnicians) },
        { label: "Cases", value: String(t.totalCases) },
        { label: "Earned", value: formatTaka(t.totalEarned) },
        { label: "Paid", value: formatTaka(t.totalPaid), tone: "positive" },
        { label: "Due", value: formatTaka(t.totalDue), tone: t.totalDue > 0 ? "danger" : "default" }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      { key: "rank", label: "Rank", sortable: true, cellTemplate: this.rankTpl, width: "70px" },
      { key: "technicianName", label: "Technician", sortable: true },
      { key: "phone", label: "Phone", hideOnMobile: true },
      { key: "caseCount", label: "Cases", type: "number", sortable: true },
      { key: "earned", label: "Earned", type: "money", sortable: true },
      { key: "paid", label: "Paid", type: "money", sortable: true },
      { key: "due", label: "Due", type: "money", sortable: true, cellTemplate: this.dueTpl }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  onQueryChange(query) {
    this.sortBy.set(query.sortBy || "rank");
    this.sortOrder.set(query.sortOrder);
    this.loadReport(query);
  }
  loadReport(query) {
    this.loading.set(true);
    this.reportService.getTechnicianSummary({
      from: query.from || void 0,
      to: query.to || void 0,
      search: query.search || void 0,
      sortBy: query.sortBy || void 0,
      sortOrder: query.sortOrder || void 0,
      page: query.page,
      pageSize: query.pageSize
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.result.set(res.data);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load technician summary");
      }
    });
  }
  static {
    this.\u0275fac = function TechnicianSummaryComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TechnicianSummaryComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TechnicianSummaryComponent, selectors: [["app-technician-summary"]], viewQuery: function TechnicianSummaryComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rankTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dueTpl = _t.first);
      }
    }, decls: 5, vars: 9, consts: [["rankTpl", ""], ["dueTpl", ""], ["title", "Technician summary", "subtitle", "Cases attended, pay earned, paid, and due per technician", "searchPlaceholder", "Search technician name or phone...", "exportFilename", "technician-pay-summary", "trackByKey", "technicianId", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor"], [1, "rank-badge"]], template: function TechnicianSummaryComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 2);
        \u0275\u0275listener("queryChange", function TechnicianSummaryComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(1, TechnicianSummaryComponent_ng_template_1_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, TechnicianSummaryComponent_ng_template_3_Template, 3, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_4_0;
        let tmp_8_0;
        let tmp_9_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_4_0 = ctx.result()) == null ? null : tmp_4_0.items) ?? \u0275\u0275pureFunction0(8, _c2))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ((tmp_8_0 = ctx.result()) == null ? null : tmp_8_0.pagination) ?? null)("exportDescriptor", ((tmp_9_0 = ctx.result()) == null ? null : tmp_9_0.export) ?? null);
      }
    }, dependencies: [CommonModule, ReportPageComponent, TakaPipe], styles: ["\n.rank-badge[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  font-weight: 500;\n}\n/*# sourceMappingURL=technician-summary.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TechnicianSummaryComponent, [{
    type: Component,
    args: [{ selector: "app-technician-summary", standalone: true, imports: [CommonModule, ReportPageComponent, TakaPipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Technician summary"
      subtitle="Cases attended, pay earned, paid, and due per technician"
      searchPlaceholder="Search technician name or phone..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="technician-pay-summary"
      trackByKey="technicianId"
      (queryChange)="onQueryChange($event)"
    />

    <ng-template #rankTpl let-row>
      <span class="rank-badge">#{{ row.rank }}</span>
    </ng-template>

    <ng-template #dueTpl let-row>
      <span [class.text-danger]="row.due > 0">{{ row.due | taka }}</span>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;7d608f1aedd02542fe5723e62438e328e80b5fd5efcba6c589fb547d5a4c40a0;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/technician-summary/technician-summary.component.ts */\n.rank-badge {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.text-danger {\n  color: var(--color-danger);\n  font-weight: 500;\n}\n/*# sourceMappingURL=technician-summary.component.css.map */\n"] }]
  }], null, { rankTpl: [{
    type: ViewChild,
    args: ["rankTpl", { static: true }]
  }], dueTpl: [{
    type: ViewChild,
    args: ["dueTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TechnicianSummaryComponent, { className: "TechnicianSummaryComponent", filePath: "src/app/pages/reports/technician-summary/technician-summary.component.ts", lineNumber: 71 });
})();
export {
  TechnicianSummaryComponent
};
//# sourceMappingURL=chunk-3XVP6E5D.js.map
