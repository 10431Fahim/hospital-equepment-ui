import {
  UserService
} from "./chunk-NBFZKCVJ.js";
import {
  PERMISSION_MODULES
} from "./chunk-IPPGWVQD.js";
import {
  BadgeComponent,
  DataTableComponent,
  FilterRowComponent,
  PaginationComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  UiService
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  Eye,
  LucideAngularComponent,
  LucideAngularModule
} from "./chunk-YPDKENCC.js";
import {
  environment
} from "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  HttpClient
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  Injectable,
  ViewChild,
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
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

// src/app/services/common/audit-log.service.ts
var AuditLogService = class _AuditLogService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/audit-log`;
  }
  getAllAuditLogs(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  static {
    this.\u0275fac = function AuditLogService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuditLogService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuditLogService, factory: _AuditLogService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuditLogService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/audit-log/audit-log-detail-dialog.component.ts
var AuditLogDetailDialogComponent = class _AuditLogDetailDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.dialogRef = inject(MatDialogRef);
  }
  close() {
    this.dialogRef.close();
  }
  resolveUser(entry) {
    if (entry.userName) {
      return entry.userName;
    }
    if (entry.userId && typeof entry.userId === "object") {
      return entry.userId.name || entry.userId.email || "System";
    }
    return entry.userEmail || "System";
  }
  formatTime(value) {
    if (!value) {
      return "\u2014";
    }
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) {
      return "\u2014";
    }
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
  }
  formatJson(val) {
    if (!val || typeof val === "object" && Object.keys(val).length === 0) {
      return "\u2014 (none)";
    }
    try {
      return JSON.stringify(val, null, 2);
    } catch (e) {
      return String(val);
    }
  }
  static {
    this.\u0275fac = function AuditLogDetailDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuditLogDetailDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuditLogDetailDialogComponent, selectors: [["app-audit-log-detail-dialog"]], decls: 41, vars: 8, consts: [[1, "audit-detail"], [1, "audit-detail__header"], [1, "audit-detail__title"], [1, "audit-detail__meta"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "audit-detail__summary"], [1, "summary-item"], [1, "summary-item__label"], [1, "summary-item__value"], ["tone", "neutral"], [1, "summary-item", "summary-item--full"], [1, "audit-detail__diff"], [1, "diff-pane"], [1, "diff-pane__title"], [1, "diff-pane__code"]], template: function AuditLogDetailDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4, "Audit log details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "app-button", 4);
        \u0275\u0275listener("clicked", function AuditLogDetailDialogComponent_Template_app_button_clicked_7_listener() {
          return ctx.close();
        });
        \u0275\u0275text(8, " Close ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "span", 7);
        \u0275\u0275text(12, "Module");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "span", 8);
        \u0275\u0275text(14);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "div", 6)(16, "span", 7);
        \u0275\u0275text(17, "Action");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "app-badge", 9);
        \u0275\u0275text(19);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 6)(21, "span", 7);
        \u0275\u0275text(22, "Document no");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "span", 8);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "div", 10)(26, "span", 7);
        \u0275\u0275text(27, "Reason");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "span", 8);
        \u0275\u0275text(29);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(30, "div", 11)(31, "div", 12)(32, "div", 13);
        \u0275\u0275text(33, "Old value");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "pre", 14);
        \u0275\u0275text(35);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "div", 12)(37, "div", 13);
        \u0275\u0275text(38, "New value");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "pre", 14);
        \u0275\u0275text(40);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate2(" ", ctx.formatTime(ctx.data.entry.createdAt || ctx.data.entry.timestamp), " \xB7 ", ctx.resolveUser(ctx.data.entry), " ");
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(ctx.data.entry.module || "\u2014");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.data.entry.action || "\u2014");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.data.entry.documentNo || "\u2014");
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.data.entry.reason || "\u2014");
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.formatJson(ctx.data.entry.oldValue));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.formatJson(ctx.data.entry.newValue));
      }
    }, dependencies: [CommonModule, MatDialogModule, ButtonComponent, BadgeComponent], styles: ["\n.audit-detail[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n}\n.audit-detail__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  margin-bottom: var(--space-4);\n}\n.audit-detail__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.audit-detail__meta[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.audit-detail__summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  margin-bottom: var(--space-4);\n}\n.summary-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  align-items: flex-start;\n}\n.summary-item--full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.summary-item__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-item__value[_ngcontent-%COMP%] {\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.audit-detail__diff[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.diff-pane[_ngcontent-%COMP%] {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n  background-color: var(--color-page);\n}\n.diff-pane__title[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-surface);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.diff-pane__code[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: var(--space-3);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 12px;\n  line-height: 1.45;\n  color: var(--color-ink);\n  max-height: 320px;\n  overflow: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n@media (max-width: 700px) {\n  .audit-detail__summary[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .audit-detail__diff[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=audit-log-detail-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuditLogDetailDialogComponent, [{
    type: Component,
    args: [{ selector: "app-audit-log-detail-dialog", standalone: true, imports: [CommonModule, MatDialogModule, ButtonComponent, BadgeComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="audit-detail">
      <div class="audit-detail__header">
        <div>
          <h2 class="audit-detail__title">Audit log details</h2>
          <p class="audit-detail__meta">
            {{ formatTime(data.entry.createdAt || data.entry.timestamp) }}
            \xB7 {{ resolveUser(data.entry) }}
          </p>
        </div>
        <app-button variant="secondary" size="sm" (clicked)="close()">
          Close
        </app-button>
      </div>

      <div class="audit-detail__summary">
        <div class="summary-item">
          <span class="summary-item__label">Module</span>
          <span class="summary-item__value">{{ data.entry.module || '\u2014' }}</span>
        </div>
        <div class="summary-item">
          <span class="summary-item__label">Action</span>
          <app-badge tone="neutral">{{ data.entry.action || '\u2014' }}</app-badge>
        </div>
        <div class="summary-item">
          <span class="summary-item__label">Document no</span>
          <span class="summary-item__value">{{ data.entry.documentNo || '\u2014' }}</span>
        </div>
        <div class="summary-item summary-item--full">
          <span class="summary-item__label">Reason</span>
          <span class="summary-item__value">{{ data.entry.reason || '\u2014' }}</span>
        </div>
      </div>

      <div class="audit-detail__diff">
        <div class="diff-pane">
          <div class="diff-pane__title">Old value</div>
          <pre class="diff-pane__code">{{ formatJson(data.entry.oldValue) }}</pre>
        </div>
        <div class="diff-pane">
          <div class="diff-pane__title">New value</div>
          <pre class="diff-pane__code">{{ formatJson(data.entry.newValue) }}</pre>
        </div>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;c3bb2ca612468aa862655d4847d3b7d3f2c0592daa751a497ac3068850c1d2c2;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/audit-log/audit-log-detail-dialog.component.ts */\n.audit-detail {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n}\n.audit-detail__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  margin-bottom: var(--space-4);\n}\n.audit-detail__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.audit-detail__meta {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.audit-detail__summary {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-3);\n  padding: var(--space-3);\n  background-color: var(--color-page);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  margin-bottom: var(--space-4);\n}\n.summary-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  align-items: flex-start;\n}\n.summary-item--full {\n  grid-column: 1/-1;\n}\n.summary-item__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-item__value {\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.audit-detail__diff {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.diff-pane {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n  background-color: var(--color-page);\n}\n.diff-pane__title {\n  padding: var(--space-2) var(--space-3);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-surface);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.diff-pane__code {\n  margin: 0;\n  padding: var(--space-3);\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 12px;\n  line-height: 1.45;\n  color: var(--color-ink);\n  max-height: 320px;\n  overflow: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n@media (max-width: 700px) {\n  .audit-detail__summary {\n    grid-template-columns: 1fr;\n  }\n  .audit-detail__diff {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=audit-log-detail-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuditLogDetailDialogComponent, { className: "AuditLogDetailDialogComponent", filePath: "src/app/pages/audit-log/audit-log-detail-dialog.component.ts", lineNumber: 174 });
})();

// src/app/pages/audit-log/audit-log.component.ts
var _c0 = ["actionTpl"];
var _c1 = ["detailBtnTpl"];
function AuditLogComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.actionTone(row_r1.action));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r1.action, " ");
  }
}
function AuditLogComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function AuditLogComponent_ng_template_6_Template_button_click_0_listener($event) {
      const row_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r1.openDetail(row_r4));
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "View diff");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 15);
  }
}
var AuditLogComponent = class _AuditLogComponent {
  constructor() {
    this.auditLogService = inject(AuditLogService);
    this.userService = inject(UserService);
    this.uiService = inject(UiService);
    this.dialog = inject(MatDialog);
    this.EyeIcon = Eye;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageSize = signal(20, ...ngDevMode ? [{ debugName: "pageSize" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = signal([
      {
        key: "userId",
        label: "User",
        placeholder: "All users",
        options: [{ label: "All users", value: "" }]
      },
      {
        key: "module",
        label: "Module",
        placeholder: "All modules",
        options: [
          { label: "All modules", value: "" },
          ...PERMISSION_MODULES.map((m) => ({ label: m.label, value: m.key }))
        ]
      },
      {
        key: "action",
        label: "Action",
        placeholder: "All actions",
        options: [
          { label: "All actions", value: "" },
          { label: "Create", value: "create" },
          { label: "Update", value: "update" },
          { label: "Cancel", value: "cancel" },
          { label: "Reset password", value: "reset_password" },
          { label: "Activate", value: "activate" },
          { label: "Deactivate", value: "deactivate" }
        ]
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterState = {
      search: "",
      fromDate: "",
      toDate: "",
      selectValues: {}
    };
    this.columns = [];
  }
  ngOnInit() {
    this.columns = [
      {
        key: "createdAt",
        label: "Time",
        formatter: (row) => this.formatTime(row.createdAt || row.timestamp)
      },
      {
        key: "userName",
        label: "User",
        formatter: (row) => this.resolveUser(row)
      },
      { key: "module", label: "Module" },
      {
        key: "action",
        label: "Action",
        cellTemplate: this.actionTpl
      },
      {
        key: "documentNo",
        label: "Document no",
        formatter: (row) => row.documentNo || "\u2014"
      },
      {
        key: "reason",
        label: "Reason",
        hideOnMobile: true,
        formatter: (row) => row.reason || "\u2014"
      },
      {
        key: "details",
        label: "Details",
        align: "right",
        cellTemplate: this.detailBtnTpl
      }
    ];
    this.loadUsersForFilter();
    this.loadAuditLogs();
  }
  onFilterChange(state) {
    this.filterState = state;
    this.currentPage.set(1);
    this.loadAuditLogs();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadAuditLogs();
  }
  openDetail(entry) {
    this.dialog.open(AuditLogDetailDialogComponent, {
      data: { entry },
      width: "780px",
      maxWidth: "96vw",
      autoFocus: false
    });
  }
  actionTone(action) {
    const normalized = (action || "").toLowerCase();
    if (normalized === "create" || normalized === "activate") {
      return "positive";
    }
    if (normalized === "cancel" || normalized === "deactivate") {
      return "danger";
    }
    if (normalized === "update" || normalized === "edit") {
      return "accent";
    }
    return "neutral";
  }
  loadUsersForFilter() {
    this.userService.getAllUsers({ page: 1, pageSize: 200 }).subscribe({
      next: (res) => {
        if (res.success && Array.isArray(res.data)) {
          const userOptions = [
            { label: "All users", value: "" },
            ...res.data.map((u) => ({
              label: `${u.name} (${u.role})`,
              value: u._id
            }))
          ];
          this.filterSelects.update((current) => current.map((s) => s.key === "userId" ? __spreadProps(__spreadValues({}, s), { options: userOptions }) : s));
        }
      }
    });
  }
  loadAuditLogs() {
    this.loading.set(true);
    const payload = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.filterState.fromDate) {
      payload.fromDate = this.filterState.fromDate;
    }
    if (this.filterState.toDate) {
      payload.toDate = this.filterState.toDate;
    }
    if (this.filterState.search.trim()) {
      payload.documentNo = this.filterState.search.trim();
      payload.search = this.filterState.search.trim();
    }
    const userId = this.filterState.selectValues["userId"];
    if (userId) {
      payload.userId = userId;
    }
    const mod = this.filterState.selectValues["module"];
    if (mod) {
      payload.module = mod;
    }
    const action = this.filterState.selectValues["action"];
    if (action) {
      payload.action = action;
    }
    this.auditLogService.getAllAuditLogs(payload).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load audit log.");
        }
      },
      error: (err) => {
        this.loading.set(false);
        if (err?.status === 404) {
          this.rows.set([]);
          this.totalCount.set(0);
          return;
        }
        this.uiService.error("Could not load audit log.");
      }
    });
  }
  resolveUser(entry) {
    if (entry.userName) {
      return entry.userName;
    }
    if (entry.userId && typeof entry.userId === "object") {
      return entry.userId.name || entry.userId.email || "System";
    }
    return entry.userEmail || "System";
  }
  formatTime(value) {
    if (!value) {
      return "\u2014";
    }
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) {
      return "\u2014";
    }
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
  }
  static {
    this.\u0275fac = function AuditLogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuditLogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuditLogComponent, selectors: [["app-audit-log"]], viewQuery: function AuditLogComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.detailBtnTpl = _t.first);
      }
    }, decls: 9, vars: 10, consts: [["actionTpl", ""], ["detailBtnTpl", ""], [1, "page"], ["title", "Audit log", "subtitle", "History of creates, updates, cancellations, and security actions"], ["searchLabel", "Document no", "searchPlaceholder", "Search by document no", 3, "filterChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No audit log entries", "emptyMessage", "No audit log entries match the current filters.", 3, "rowClick", "columns", "rows", "loading", "clickable"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], [3, "tone"], ["type", "button", 1, "detail-btn", 3, "click"], [3, "img", "size"]], template: function AuditLogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 2);
        \u0275\u0275element(1, "app-page-header", 3);
        \u0275\u0275elementStart(2, "app-filter-row", 4);
        \u0275\u0275listener("filterChange", function AuditLogComponent_Template_app_filter_row_filterChange_2_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-data-table", 5);
        \u0275\u0275listener("rowClick", function AuditLogComponent_Template_app_data_table_rowClick_3_listener($event) {
          return ctx.openDetail($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(4, AuditLogComponent_ng_template_4_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(6, AuditLogComponent_ng_template_6_Template, 4, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(8, "app-pagination", 6);
        \u0275\u0275listener("pageChange", function AuditLogComponent_Template_app_pagination_pageChange_8_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading())("clickable", true);
        \u0275\u0275advance(5);
        \u0275\u0275property("currentPage", ctx.currentPage())("pageSize", ctx.pageSize())("totalCount", ctx.totalCount());
      }
    }, dependencies: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.detail-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.detail-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n/*# sourceMappingURL=audit-log.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuditLogComponent, [{
    type: Component,
    args: [{ selector: "app-audit-log", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      PageHeaderComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<section class="page">\n  <app-page-header\n    title="Audit log"\n    subtitle="History of creates, updates, cancellations, and security actions"\n  />\n\n  <app-filter-row\n    [showSearch]="true"\n    searchLabel="Document no"\n    searchPlaceholder="Search by document no"\n    [showDateRange]="true"\n    [selects]="filterSelects()"\n    (filterChange)="onFilterChange($event)"\n  />\n\n  <app-data-table\n    [columns]="columns"\n    [rows]="rows()"\n    [loading]="loading()"\n    [clickable]="true"\n    emptyTitle="No audit log entries"\n    emptyMessage="No audit log entries match the current filters."\n    (rowClick)="openDetail($event)"\n  />\n\n  <ng-template #actionTpl let-row>\n    <app-badge [tone]="actionTone(row.action)">\n      {{ row.action }}\n    </app-badge>\n  </ng-template>\n\n  <ng-template #detailBtnTpl let-row>\n    <button\n      type="button"\n      class="detail-btn"\n      (click)="$event.stopPropagation(); openDetail(row)"\n    >\n      <lucide-icon [img]="EyeIcon" [size]="15" />\n      <span>View diff</span>\n    </button>\n  </ng-template>\n\n  <app-pagination\n    [currentPage]="currentPage()"\n    [pageSize]="pageSize()"\n    [totalCount]="totalCount()"\n    (pageChange)="onPageChange($event)"\n  />\n</section>\n', styles: ["/* src/app/pages/audit-log/audit-log.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.detail-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.detail-btn:hover {\n  background-color: var(--color-row-hover);\n}\n/*# sourceMappingURL=audit-log.component.css.map */\n"] }]
  }], null, { actionTpl: [{
    type: ViewChild,
    args: ["actionTpl", { static: true }]
  }], detailBtnTpl: [{
    type: ViewChild,
    args: ["detailBtnTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuditLogComponent, { className: "AuditLogComponent", filePath: "src/app/pages/audit-log/audit-log.component.ts", lineNumber: 53 });
})();
export {
  AuditLogComponent
};
//# sourceMappingURL=chunk-LPVUTR6Q.js.map
