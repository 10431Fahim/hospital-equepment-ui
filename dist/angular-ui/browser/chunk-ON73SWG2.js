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
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/doctor-commission/doctor-commission.component.ts
var _c0 = ["rankTpl"];
var _c1 = ["doctorTpl"];
var _c2 = ["dueTpl"];
var _c3 = () => [];
function DoctorCommissionComponent_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("#", row_r1.rank);
  }
}
function DoctorCommissionComponent_ng_template_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r2.speciality);
  }
}
function DoctorCommissionComponent_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "span", 6);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, DoctorCommissionComponent_ng_template_3_Conditional_3_Template, 2, 1, "span", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", row_r2.title ? row_r2.title + " " : "", "", row_r2.doctorName);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r2.speciality ? 3 : -1);
  }
}
function DoctorCommissionComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275classProp("text-danger", row_r3.due > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 3, row_r3.due));
  }
}
var DoctorCommissionComponent = class _DoctorCommissionComponent {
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
        { label: "Doctors", value: String(t.totalDoctors) },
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
      { key: "doctorName", label: "Doctor", sortable: true, cellTemplate: this.doctorTpl },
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
    this.reportService.getDoctorCommission({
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
        this.uiService.error(err?.error?.message ?? "Failed to load doctor commission report");
      }
    });
  }
  static {
    this.\u0275fac = function DoctorCommissionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DoctorCommissionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorCommissionComponent, selectors: [["app-doctor-commission"]], viewQuery: function DoctorCommissionComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.rankTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.doctorTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dueTpl = _t.first);
      }
    }, decls: 7, vars: 9, consts: [["rankTpl", ""], ["doctorTpl", ""], ["dueTpl", ""], ["title", "Doctor commission", "subtitle", "Commission earned, paid, and due per doctor", "searchPlaceholder", "Search doctor name or speciality...", "exportFilename", "doctor-commission-report", "trackByKey", "doctorId", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor"], [1, "rank-badge"], [1, "doctor-cell"], [1, "doctor-cell__name"], [1, "doctor-cell__sub"]], template: function DoctorCommissionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function DoctorCommissionComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(1, DoctorCommissionComponent_ng_template_1_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, DoctorCommissionComponent_ng_template_3_Template, 4, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(5, DoctorCommissionComponent_ng_template_5_Template, 3, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_5_0;
        let tmp_9_0;
        let tmp_10_0;
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_5_0 = ctx.result()) == null ? null : tmp_5_0.items) ?? \u0275\u0275pureFunction0(8, _c3))("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ((tmp_9_0 = ctx.result()) == null ? null : tmp_9_0.pagination) ?? null)("exportDescriptor", ((tmp_10_0 = ctx.result()) == null ? null : tmp_10_0.export) ?? null);
      }
    }, dependencies: [CommonModule, ReportPageComponent, TakaPipe], styles: ["\n.rank-badge[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.doctor-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.doctor-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.doctor-cell__sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  font-weight: 500;\n}\n/*# sourceMappingURL=doctor-commission.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorCommissionComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-commission", standalone: true, imports: [CommonModule, ReportPageComponent, TakaPipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Doctor commission"
      subtitle="Commission earned, paid, and due per doctor"
      searchPlaceholder="Search doctor name or speciality..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="doctor-commission-report"
      trackByKey="doctorId"
      (queryChange)="onQueryChange($event)"
    />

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

    <ng-template #dueTpl let-row>
      <span [class.text-danger]="row.due > 0">{{ row.due | taka }}</span>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;a912cfe43a44c13a277abed37a5af8c106287a9168d5b9cf88bcd8f5784af08e;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/doctor-commission/doctor-commission.component.ts */\n.rank-badge {\n  font-weight: 600;\n  color: var(--color-accent);\n  font-variant-numeric: tabular-nums;\n}\n.doctor-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.doctor-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.doctor-cell__sub {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.text-danger {\n  color: var(--color-danger);\n  font-weight: 500;\n}\n/*# sourceMappingURL=doctor-commission.component.css.map */\n"] }]
  }], null, { rankTpl: [{
    type: ViewChild,
    args: ["rankTpl", { static: true }]
  }], doctorTpl: [{
    type: ViewChild,
    args: ["doctorTpl", { static: true }]
  }], dueTpl: [{
    type: ViewChild,
    args: ["dueTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorCommissionComponent, { className: "DoctorCommissionComponent", filePath: "src/app/pages/reports/doctor-commission/doctor-commission.component.ts", lineNumber: 96 });
})();
export {
  DoctorCommissionComponent
};
//# sourceMappingURL=chunk-ON73SWG2.js.map
