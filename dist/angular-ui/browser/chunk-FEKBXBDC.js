import {
  ReportService
} from "./chunk-RETJP4NI.js";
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
import "./chunk-W4OCWDZP.js";
import "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  CommonModule,
  DatePipe,
  RouterLink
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

// src/app/pages/reports/missing-data/missing-data.component.ts
var _c0 = ["dateTpl"];
var _c1 = ["issueTpl"];
var _c2 = ["actionTpl"];
function MissingDataComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "app-select", 10);
    \u0275\u0275listener("valueChange", function MissingDataComponent_Conditional_1_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onIssueTypeChange($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 4)(3, "app-select", 11);
    \u0275\u0275listener("valueChange", function MissingDataComponent_Conditional_1_Template_app_select_valueChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onInStockLotsChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.issueTypeOptions)("value", ctx_r1.selectedIssueType());
    \u0275\u0275advance(2);
    \u0275\u0275property("options", ctx_r1.inStockLotsOptions)("value", ctx_r1.onlyInStockLots() ? "true" : "false");
  }
}
function MissingDataComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "app-select", 12);
    \u0275\u0275listener("valueChange", function MissingDataComponent_Conditional_2_Template_app_select_valueChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onActionChange($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.auditActionOptions)("value", ctx_r1.selectedAction());
  }
}
function MissingDataComponent_ng_template_8_Template(rf, ctx) {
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
function MissingDataComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.issueTone(row_r6.issueType));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.issueLabel(row_r6.issueType));
  }
}
function MissingDataComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r7.action);
  }
}
var TABS = [
  { id: "missing-data", label: "Missing data" },
  { id: "audit-log", label: "Audit log report" }
];
var ISSUE_TYPE_OPTIONS = [
  { label: "All issues", value: "all" },
  { label: "Missing patient info", value: "missing-patient-info" },
  { label: "Missing lot", value: "missing-lot" },
  { label: "Missing expiry", value: "missing-expiry" },
  { label: "Unknown lot cost", value: "unknown-lot-cost" }
];
var IN_STOCK_LOTS_OPTIONS = [
  { label: "In-stock lots only", value: "true" },
  { label: "All lots", value: "false" }
];
var AUDIT_ACTION_OPTIONS = [
  { label: "Create", value: "CREATE" },
  { label: "Update", value: "UPDATE" },
  { label: "Delete", value: "DELETE" },
  { label: "Cancel", value: "CANCEL" },
  { label: "Approve", value: "APPROVE" }
];
var MissingDataComponent = class _MissingDataComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.uiService = inject(UiService);
    this.tabs = TABS;
    this.issueTypeOptions = ISSUE_TYPE_OPTIONS;
    this.inStockLotsOptions = IN_STOCK_LOTS_OPTIONS;
    this.auditActionOptions = AUDIT_ACTION_OPTIONS;
    this.activeTab = signal("missing-data", ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedIssueType = signal("all", ...ngDevMode ? [{ debugName: "selectedIssueType" }] : (
      /* istanbul ignore next */
      []
    ));
    this.onlyInStockLots = signal(true, ...ngDevMode ? [{ debugName: "onlyInStockLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedAction = signal("", ...ngDevMode ? [{ debugName: "selectedAction" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.missingResult = signal(null, ...ngDevMode ? [{ debugName: "missingResult" }] : (
      /* istanbul ignore next */
      []
    ));
    this.auditResult = signal(null, ...ngDevMode ? [{ debugName: "auditResult" }] : (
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
      if (this.activeTab() === "audit-log") {
        return this.auditResult()?.items ?? [];
      }
      return this.missingResult()?.items ?? [];
    }, ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagination = computed(() => {
      const res = this.activeTab() === "audit-log" ? this.auditResult() : this.missingResult();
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
    this.exportDescriptor = computed(() => this.activeTab() === "audit-log" ? this.auditResult()?.export ?? null : this.missingResult()?.export ?? null, ...ngDevMode ? [{ debugName: "exportDescriptor" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      if (this.activeTab() === "audit-log") {
        const res2 = this.auditResult();
        if (!res2)
          return [];
        return [{ label: "Audit entries", value: String(res2.total) }];
      }
      const res = this.missingResult();
      if (!res)
        return [];
      const s = res.summary;
      return [
        {
          label: "Total issues",
          value: String(s.totalIssues),
          tone: s.totalIssues > 0 ? "warning" : "positive"
        },
        { label: "Missing patient", value: String(s["missing-patient-info"] ?? 0) },
        { label: "Missing lot", value: String(s["missing-lot"] ?? 0) },
        { label: "Missing expiry", value: String(s["missing-expiry"] ?? 0) },
        { label: "Unknown cost", value: String(s["unknown-lot-cost"] ?? 0) }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      if (this.activeTab() === "audit-log") {
        return [
          { key: "createdAt", label: "Date", sortable: true, cellTemplate: this.dateTpl },
          { key: "userName", label: "User" },
          { key: "module", label: "Module", sortable: true },
          { key: "action", label: "Action", sortable: true, cellTemplate: this.actionTpl },
          { key: "documentNo", label: "Document No", sortable: true },
          { key: "summary", label: "Summary" }
        ];
      }
      return [
        { key: "issueType", label: "Issue", sortable: true, cellTemplate: this.issueTpl },
        { key: "documentNo", label: "Document / Lot", sortable: true },
        { key: "date", label: "Date", sortable: true, cellTemplate: this.dateTpl },
        { key: "productName", label: "Product", sortable: true },
        { key: "lotNumber", label: "Lot No", sortable: true },
        { key: "detail", label: "Detail" }
      ];
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  issueTone(t) {
    if (t === "missing-lot" || t === "missing-patient-info")
      return "danger";
    if (t === "missing-expiry" || t === "unknown-lot-cost")
      return "warning";
    return "neutral";
  }
  issueLabel(t) {
    switch (t) {
      case "missing-patient-info":
        return "Missing patient";
      case "missing-lot":
        return "Missing lot";
      case "missing-expiry":
        return "Missing expiry";
      case "unknown-lot-cost":
        return "Unknown cost";
      default:
        return String(t ?? "");
    }
  }
  onTabChange(tabId) {
    this.activeTab.set(tabId);
    this.sortBy.set("");
    this.sortOrder.set("");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1, sortBy: "", sortOrder: "" });
    this.fetchReport();
  }
  onIssueTypeChange(value) {
    this.selectedIssueType.set(value || "all");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onInStockLotsChange(value) {
    this.onlyInStockLots.set(value !== "false");
    this.lastQuery = __spreadProps(__spreadValues({}, this.lastQuery), { page: 1 });
    this.fetchReport();
  }
  onActionChange(value) {
    this.selectedAction.set(value);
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
    if (this.activeTab() === "audit-log") {
      const sortBy = ["createdAt", "module", "action", "documentNo"].includes(this.lastQuery.sortBy) ? this.lastQuery.sortBy : void 0;
      this.reportService.getAuditReport({
        from: this.lastQuery.from || void 0,
        to: this.lastQuery.to || void 0,
        search: this.lastQuery.search || void 0,
        action: this.selectedAction() || void 0,
        sortBy,
        sortOrder: this.lastQuery.sortOrder || void 0,
        page: this.lastQuery.page,
        pageSize: this.lastQuery.pageSize
      }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.auditResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? "Failed to load audit log report");
        }
      });
      return;
    }
    this.reportService.getMissingDataReport({
      type: this.selectedIssueType(),
      onlyInStockLots: this.onlyInStockLots(),
      from: this.lastQuery.from || void 0,
      to: this.lastQuery.to || void 0,
      search: this.lastQuery.search || void 0,
      sortBy: this.lastQuery.sortBy || void 0,
      sortOrder: this.lastQuery.sortOrder || void 0,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.missingResult.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load missing data report");
      }
    });
  }
  static {
    this.\u0275fac = function MissingDataComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MissingDataComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MissingDataComponent, selectors: [["app-missing-data"]], viewQuery: function MissingDataComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.dateTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.issueTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionTpl = _t.first);
      }
    }, decls: 14, vars: 13, consts: [["dateTpl", ""], ["issueTpl", ""], ["actionTpl", ""], ["title", "Data quality & audit report", "subtitle", "Cases or lots with missing patient info, lot numbers, expiry dates, or cost, plus audit log", "searchPlaceholder", "Search document, product, lot, or detail...", "emptyTitle", "No issues found", "emptyMessage", "No records match the selected filters.", 3, "queryChange", "totals", "columns", "rows", "loading", "sortActive", "sortDirection", "pagination", "exportDescriptor", "exportFilename", "trackByKey"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["reportExtra", "", 1, "md-extra"], [1, "md-top-row"], [3, "tabChange", "tabs", "activeTab"], ["routerLink", "/setup/audit-log", 1, "md-audit-link"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Issue type", 3, "valueChange", "options", "value"], ["label", "Lot scope", 3, "valueChange", "options", "value"], ["label", "Action", "placeholder", "All actions", 3, "valueChange", "allowEmpty", "options", "value"], [3, "tone"], ["tone", "neutral"]], template: function MissingDataComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function MissingDataComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275conditionalCreate(1, MissingDataComponent_Conditional_1_Template, 4, 4)(2, MissingDataComponent_Conditional_2_Template, 2, 3, "div", 4);
        \u0275\u0275elementStart(3, "div", 5)(4, "div", 6)(5, "app-tabs", 7);
        \u0275\u0275listener("tabChange", function MissingDataComponent_Template_app_tabs_tabChange_5_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "a", 8);
        \u0275\u0275text(7, " Open full Audit Log page \u2192 ");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(8, MissingDataComponent_ng_template_8_Template, 2, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(10, MissingDataComponent_ng_template_10_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(12, MissingDataComponent_ng_template_12_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275property("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading())("sortActive", ctx.sortBy())("sortDirection", ctx.sortOrder())("pagination", ctx.pagination())("exportDescriptor", ctx.exportDescriptor())("exportFilename", ctx.activeTab() === "missing-data" ? "missing-data-report" : "audit-log-report")("trackByKey", ctx.activeTab() === "missing-data" ? "key" : "_id");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "missing-data" ? 1 : 2);
        \u0275\u0275advance(4);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.activeTab());
      }
    }, dependencies: [
      CommonModule,
      RouterLink,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      BadgeComponent,
      DatePipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 200px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 170px;\n}\n.md-extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.md-top-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.md-audit-link[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-accent);\n  text-decoration: none;\n}\n.md-audit-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n@media (max-width: 767px) {\n  .report-filter-slot[_ngcontent-%COMP%], \n   .report-filter-slot--sm[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=missing-data.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MissingDataComponent, [{
    type: Component,
    args: [{ selector: "app-missing-data", standalone: true, imports: [
      CommonModule,
      DatePipe,
      RouterLink,
      ReportPageComponent,
      SelectComponent,
      TabsComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Data quality & audit report"
      subtitle="Cases or lots with missing patient info, lot numbers, expiry dates, or cost, plus audit log"
      searchPlaceholder="Search document, product, lot, or detail..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="activeTab() === 'missing-data' ? 'missing-data-report' : 'audit-log-report'"
      [trackByKey]="activeTab() === 'missing-data' ? 'key' : '_id'"
      emptyTitle="No issues found"
      emptyMessage="No records match the selected filters."
      (queryChange)="onQueryChange($event)"
    >
      @if (activeTab() === 'missing-data') {
        <div reportFilters class="report-filter-slot">
          <app-select
            label="Issue type"
            [options]="issueTypeOptions"
            [value]="selectedIssueType()"
            (valueChange)="onIssueTypeChange($event)"
          />
        </div>

        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Lot scope"
            [options]="inStockLotsOptions"
            [value]="onlyInStockLots() ? 'true' : 'false'"
            (valueChange)="onInStockLotsChange($event)"
          />
        </div>
      } @else {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Action"
            placeholder="All actions"
            [allowEmpty]="true"
            [options]="auditActionOptions"
            [value]="selectedAction()"
            (valueChange)="onActionChange($event)"
          />
        </div>
      }

      <div reportExtra class="md-extra">
        <div class="md-top-row">
          <app-tabs
            [tabs]="tabs"
            [activeTab]="activeTab()"
            (tabChange)="onTabChange($event)"
          />
          <a routerLink="/setup/audit-log" class="md-audit-link">
            Open full Audit Log page \u2192
          </a>
        </div>
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row let-col="column">
      {{ row[col.key] ? (row[col.key] | date: 'dd MMM yyyy') : '\u2014' }}
    </ng-template>

    <ng-template #issueTpl let-row>
      <app-badge [tone]="issueTone(row.issueType)">{{ issueLabel(row.issueType) }}</app-badge>
    </ng-template>

    <ng-template #actionTpl let-row>
      <app-badge tone="neutral">{{ row.action }}</app-badge>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;36588270081f0970594ef40a02c19c14458b222a46f07087cfd6ccb93f3c2464;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/missing-data/missing-data.component.ts */\n.report-filter-slot {\n  width: 200px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 170px;\n}\n.md-extra {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.md-top-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.md-audit-link {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-accent);\n  text-decoration: none;\n}\n.md-audit-link:hover {\n  text-decoration: underline;\n}\n@media (max-width: 767px) {\n  .report-filter-slot,\n  .report-filter-slot--sm {\n    width: 100%;\n  }\n}\n/*# sourceMappingURL=missing-data.component.css.map */\n"] }]
  }], null, { dateTpl: [{
    type: ViewChild,
    args: ["dateTpl", { static: true }]
  }], issueTpl: [{
    type: ViewChild,
    args: ["issueTpl", { static: true }]
  }], actionTpl: [{
    type: ViewChild,
    args: ["actionTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MissingDataComponent, { className: "MissingDataComponent", filePath: "src/app/pages/reports/missing-data/missing-data.component.ts", lineNumber: 193 });
})();
export {
  MissingDataComponent
};
//# sourceMappingURL=chunk-FEKBXBDC.js.map
