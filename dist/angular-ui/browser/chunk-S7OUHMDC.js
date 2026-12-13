import "./chunk-YNDTGFSZ.js";
import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  InputComponent,
  ReportPageComponent,
  TabsComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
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
  ɵɵpureFunction0,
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

// src/app/pages/reports/traceability/traceability.component.ts
var _c0 = ["dateTpl"];
var _c1 = ["typeTpl"];
var _c2 = ["moneyTpl"];
var _c3 = () => [];
function TraceabilityComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-input", 10);
    \u0275\u0275listener("valueChange", function TraceabilityComponent_Conditional_1_Template_app_input_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.lotNumber.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.lotNumber());
  }
}
function TraceabilityComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-input", 11);
    \u0275\u0275listener("valueChange", function TraceabilityComponent_Conditional_2_Template_app_input_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.patientName.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 4)(3, "app-input", 12);
    \u0275\u0275listener("valueChange", function TraceabilityComponent_Conditional_2_Template_app_input_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.patientId.set($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.patientName());
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.patientId());
  }
}
function TraceabilityComponent_Conditional_8_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 14);
    \u0275\u0275text(2, "Landed cost");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 15);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const lot_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, lot_r4.landedUnitCost));
  }
}
function TraceabilityComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 13)(2, "span", 14);
    \u0275\u0275text(3, "Lot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 13)(7, "span", 14);
    \u0275\u0275text(8, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 15);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 13)(12, "span", 14);
    \u0275\u0275text(13, "Supplier");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 15);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 13)(17, "span", 14);
    \u0275\u0275text(18, "Warehouse");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span", 15);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 13)(22, "span", 14);
    \u0275\u0275text(23, "Qty (Recv / Curr)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span", 15);
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(26, TraceabilityComponent_Conditional_8_Conditional_26_Template, 6, 3, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lot_r4 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(lot_r4.lotNumber);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((lot_r4.product == null ? null : lot_r4.product.name) ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((lot_r4.supplier == null ? null : lot_r4.supplier.name) ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((lot_r4.warehouse == null ? null : lot_r4.warehouse.name) ?? "\u2014");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", lot_r4.receivedQty ?? 0, " / ", lot_r4.currentQty ?? 0, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() && lot_r4.landedUnitCost !== void 0 ? 26 : -1);
  }
}
function TraceabilityComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "date");
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275textInterpolate1(" ", row_r5.date ? \u0275\u0275pipeBind2(1, 1, row_r5.date, "dd MMM yyyy") : "\u2014", " ");
  }
}
function TraceabilityComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r6.type);
  }
}
function TraceabilityComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const col_r8 = ctx.column;
    \u0275\u0275textInterpolate1(" ", row_r7[col_r8.key] !== void 0 && row_r7[col_r8.key] !== null ? \u0275\u0275pipeBind1(1, 1, row_r7[col_r8.key]) : "\u2014", " ");
  }
}
var TABS = [
  { id: "lot", label: "By lot number" },
  { id: "patient", label: "By patient" }
];
var TraceabilityComponent = class _TraceabilityComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.tabs = TABS;
    this.mode = signal("lot", ...ngDevMode ? [{ debugName: "mode" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lotNumber = signal("", ...ngDevMode ? [{ debugName: "lotNumber" }] : (
      /* istanbul ignore next */
      []
    ));
    this.patientName = signal("", ...ngDevMode ? [{ debugName: "patientName" }] : (
      /* istanbul ignore next */
      []
    ));
    this.patientId = signal("", ...ngDevMode ? [{ debugName: "patientId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hasSearched = signal(false, ...ngDevMode ? [{ debugName: "hasSearched" }] : (
      /* istanbul ignore next */
      []
    ));
    this.result = signal(null, ...ngDevMode ? [{ debugName: "result" }] : (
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
    this.emptyMessage = computed(() => this.hasSearched() ? "No matching trace events or cases were found." : this.mode() === "lot" ? "Enter a lot number above and click Trace." : "Enter a patient name or patient ID above and click Trace.", ...ngDevMode ? [{ debugName: "emptyMessage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagination = computed(() => {
      const res = this.result();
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
    this.totals = computed(() => {
      const res = this.result();
      if (!res)
        return [];
      if (res.mode === "patient") {
        return [
          { label: "Cases", value: String(res.summary["totalCases"] ?? 0) },
          { label: "Implant lines", value: String(res.summary["totalLines"] ?? 0) }
        ];
      }
      return [
        { label: "Events", value: String(res.total) }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      if (this.mode() === "patient") {
        const cols = [
          { key: "caseNo", label: "Case No" },
          { key: "date", label: "Date", cellTemplate: this.dateTpl },
          { key: "patientName", label: "Patient" },
          { key: "patientId", label: "Patient ID" },
          { key: "hospitalName", label: "Hospital" },
          { key: "doctorName", label: "Doctor" },
          { key: "productName", label: "Product" },
          { key: "sizeLabel", label: "Size" },
          { key: "lotNumber", label: "Lot No" },
          { key: "quantity", label: "Qty", type: "number" },
          { key: "price", label: "Price", type: "money", cellTemplate: this.moneyTpl }
        ];
        if (this.canSeeCost()) {
          cols.push({
            key: "costOfItems",
            label: "Cost",
            type: "money",
            cellTemplate: this.moneyTpl
          });
        }
        return cols;
      }
      return [
        { key: "type", label: "Event", cellTemplate: this.typeTpl },
        { key: "date", label: "Date", cellTemplate: this.dateTpl },
        { key: "documentNo", label: "Document No" },
        { key: "party", label: "Party / Location" },
        { key: "quantity", label: "Qty", type: "number" },
        { key: "note", label: "Note" }
      ];
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  onModeChange(tabId) {
    this.mode.set(tabId);
    this.result.set(null);
    this.hasSearched.set(false);
  }
  onQueryChange(query) {
    this.lastQuery = query;
    if (this.hasSearched()) {
      this.fetchReport();
    }
  }
  runTrace() {
    if (this.mode() === "lot" && !this.lotNumber().trim()) {
      this.uiService.info("Please enter a lot number to trace");
      return;
    }
    if (this.mode() === "patient" && !this.patientName().trim() && !this.patientId().trim()) {
      this.uiService.info("Please enter a patient name or patient ID");
      return;
    }
    this.hasSearched.set(true);
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  fetchReport() {
    this.loading.set(true);
    this.reportService.getTraceabilityReport({
      mode: this.mode(),
      lotNumber: this.mode() === "lot" ? this.lotNumber().trim() || void 0 : void 0,
      patientName: this.mode() === "patient" ? this.patientName().trim() || void 0 : void 0,
      patientId: this.mode() === "patient" ? this.patientId().trim() || void 0 : void 0,
      from: this.lastQuery.from || void 0,
      to: this.lastQuery.to || void 0,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to trace records");
      }
    });
  }
  static {
    this.\u0275fac = function TraceabilityComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TraceabilityComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TraceabilityComponent, selectors: [["app-traceability"]], viewQuery: function TraceabilityComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dateTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.typeTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.moneyTpl = _t.first);
      }
    }, decls: 15, vars: 17, consts: [["dateTpl", ""], ["typeTpl", ""], ["moneyTpl", ""], ["title", "Lot & patient traceability", "subtitle", "Full lifecycle trace of a lot (receipts, transfers, cases, returns, write-offs) or patient implant history", 3, "queryChange", "showSearch", "totals", "columns", "rows", "loading", "pagination", "exportDescriptor", "exportFilename", "trackByKey", "emptyTitle", "emptyMessage"], ["reportFilters", "", 1, "report-filter-slot"], ["reportFilters", "", 1, "trace-btn-wrap"], ["variant", "primary", "size", "sm", 3, "clicked", "loading"], ["reportExtra", "", 1, "tr-extra"], [3, "tabChange", "tabs", "activeTab"], [1, "tr-lot-banner"], ["label", "Lot number", "placeholder", "e.g. LOT-2026-001", 3, "valueChange", "value"], ["label", "Patient name", "placeholder", "Search patient name...", 3, "valueChange", "value"], ["label", "Patient ID", "placeholder", "Search patient ID...", 3, "valueChange", "value"], [1, "tr-lot-banner__item"], [1, "tr-lot-banner__label"], [1, "tr-lot-banner__val"], ["tone", "neutral"]], template: function TraceabilityComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function TraceabilityComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275conditionalCreate(1, TraceabilityComponent_Conditional_1_Template, 2, 1, "div", 4)(2, TraceabilityComponent_Conditional_2_Template, 4, 2);
        \u0275\u0275elementStart(3, "div", 5)(4, "app-button", 6);
        \u0275\u0275listener("clicked", function TraceabilityComponent_Template_app_button_clicked_4_listener() {
          return ctx.runTrace();
        });
        \u0275\u0275text(5, " Trace ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "div", 7)(7, "app-tabs", 8);
        \u0275\u0275listener("tabChange", function TraceabilityComponent_Template_app_tabs_tabChange_7_listener($event) {
          return ctx.onModeChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, TraceabilityComponent_Conditional_8_Template, 27, 7, "div", 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(9, TraceabilityComponent_ng_template_9_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, TraceabilityComponent_ng_template_11_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(13, TraceabilityComponent_ng_template_13_Template, 2, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_6_0;
        let tmp_9_0;
        let tmp_18_0;
        \u0275\u0275property("showSearch", false)("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_6_0 = ctx.result()) == null ? null : tmp_6_0.items) ?? \u0275\u0275pureFunction0(16, _c3))("loading", ctx.loading())("pagination", ctx.pagination())("exportDescriptor", ((tmp_9_0 = ctx.result()) == null ? null : tmp_9_0.export) ?? null)("exportFilename", ctx.mode() === "lot" ? "lot-traceability-report" : "patient-traceability-report")("trackByKey", ctx.mode() === "lot" ? "documentNo" : "caseId")("emptyTitle", ctx.hasSearched() ? "No trace records found" : "Enter a lot number or patient query")("emptyMessage", ctx.emptyMessage());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mode() === "lot" ? 1 : 2);
        \u0275\u0275advance(3);
        \u0275\u0275property("loading", ctx.loading());
        \u0275\u0275advance(3);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.mode());
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_18_0 = ctx.mode() === "lot" && ((tmp_18_0 = ctx.result()) == null ? null : tmp_18_0.lot)) ? 8 : -1, tmp_18_0);
      }
    }, dependencies: [
      CommonModule,
      ReportPageComponent,
      InputComponent,
      ButtonComponent,
      TabsComponent,
      BadgeComponent,
      DatePipe,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 210px;\n  flex: 0 0 auto;\n}\n.trace-btn-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  padding-bottom: 2px;\n}\n.tr-extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.tr-lot-banner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 12px 14px;\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n}\n.tr-lot-banner__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.tr-lot-banner__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--color-muted);\n}\n.tr-lot-banner__val[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=traceability.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TraceabilityComponent, [{
    type: Component,
    args: [{ selector: "app-traceability", standalone: true, imports: [
      CommonModule,
      DatePipe,
      ReportPageComponent,
      InputComponent,
      ButtonComponent,
      TabsComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Lot & patient traceability"
      subtitle="Full lifecycle trace of a lot (receipts, transfers, cases, returns, write-offs) or patient implant history"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      [exportFilename]="mode() === 'lot' ? 'lot-traceability-report' : 'patient-traceability-report'"
      [trackByKey]="mode() === 'lot' ? 'documentNo' : 'caseId'"
      [emptyTitle]="hasSearched() ? 'No trace records found' : 'Enter a lot number or patient query'"
      [emptyMessage]="emptyMessage()"
      (queryChange)="onQueryChange($event)"
    >
      @if (mode() === 'lot') {
        <div reportFilters class="report-filter-slot">
          <app-input
            label="Lot number"
            placeholder="e.g. LOT-2026-001"
            [value]="lotNumber()"
            (valueChange)="lotNumber.set($event)"
          />
        </div>
      } @else {
        <div reportFilters class="report-filter-slot">
          <app-input
            label="Patient name"
            placeholder="Search patient name..."
            [value]="patientName()"
            (valueChange)="patientName.set($event)"
          />
        </div>

        <div reportFilters class="report-filter-slot">
          <app-input
            label="Patient ID"
            placeholder="Search patient ID..."
            [value]="patientId()"
            (valueChange)="patientId.set($event)"
          />
        </div>
      }

      <div reportFilters class="trace-btn-wrap">
        <app-button variant="primary" size="sm" [loading]="loading()" (clicked)="runTrace()">
          Trace
        </app-button>
      </div>

      <div reportExtra class="tr-extra">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="mode()"
          (tabChange)="onModeChange($event)"
        />

        @if (mode() === 'lot' && result()?.lot; as lot) {
          <div class="tr-lot-banner">
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Lot</span>
              <span class="tr-lot-banner__val">{{ lot.lotNumber }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Product</span>
              <span class="tr-lot-banner__val">{{ lot.product?.name ?? '\u2014' }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Supplier</span>
              <span class="tr-lot-banner__val">{{ lot.supplier?.name ?? '\u2014' }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Warehouse</span>
              <span class="tr-lot-banner__val">{{ lot.warehouse?.name ?? '\u2014' }}</span>
            </div>
            <div class="tr-lot-banner__item">
              <span class="tr-lot-banner__label">Qty (Recv / Curr)</span>
              <span class="tr-lot-banner__val">
                {{ lot.receivedQty ?? 0 }} / {{ lot.currentQty ?? 0 }}
              </span>
            </div>
            @if (canSeeCost() && lot.landedUnitCost !== undefined) {
              <div class="tr-lot-banner__item">
                <span class="tr-lot-banner__label">Landed cost</span>
                <span class="tr-lot-banner__val">{{ lot.landedUnitCost | taka }}</span>
              </div>
            }
          </div>
        }
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row>
      {{ row.date ? (row.date | date: 'dd MMM yyyy') : '\u2014' }}
    </ng-template>

    <ng-template #typeTpl let-row>
      <app-badge tone="neutral">{{ row.type }}</app-badge>
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '\u2014' }}
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;2688488b05dfd25ee97c49c3ec2252f4aeb211e26dd45b8336a8e2f518fcbb6c;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/traceability/traceability.component.ts */\n.report-filter-slot {\n  width: 210px;\n  flex: 0 0 auto;\n}\n.trace-btn-wrap {\n  display: flex;\n  align-items: flex-end;\n  padding-bottom: 2px;\n}\n.tr-extra {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.tr-lot-banner {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 12px 14px;\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n}\n.tr-lot-banner__item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.tr-lot-banner__label {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--color-muted);\n}\n.tr-lot-banner__val {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n@media (max-width: 767px) {\n  .report-filter-slot {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=traceability.component.css.map */\n"] }]
  }], null, { dateTpl: [{
    type: ViewChild,
    args: ["dateTpl", { static: true }]
  }], typeTpl: [{
    type: ViewChild,
    args: ["typeTpl", { static: true }]
  }], moneyTpl: [{
    type: ViewChild,
    args: ["moneyTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TraceabilityComponent, { className: "TraceabilityComponent", filePath: "src/app/pages/reports/traceability/traceability.component.ts", lineNumber: 213 });
})();
export {
  TraceabilityComponent
};
//# sourceMappingURL=chunk-S7OUHMDC.js.map
