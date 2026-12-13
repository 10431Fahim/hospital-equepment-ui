import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  DataTableComponent,
  DateInputComponent,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgModel,
  RequiredValidator,
  SelectComponent,
  TabsComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  ConfirmDialogComponent,
  MatDialog,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  CircleCheck,
  LucideAngularComponent,
  LucideAngularModule,
  Plus
} from "./chunk-YPDKENCC.js";
import {
  environment
} from "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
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
  DestroyRef,
  Injectable,
  ViewChild,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/services/common/reconciliation.service.ts
var ReconciliationService = class _ReconciliationService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/reconciliation`;
  }
  start(payload) {
    return this.http.post(`${this.apiBase}/start`, payload);
  }
  toggle(id, transactionId) {
    return this.http.put(`${this.apiBase}/toggle/${id}/${transactionId}`, {});
  }
  getById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  complete(id) {
    return this.http.put(`${this.apiBase}/complete/${id}`, {});
  }
  getAll(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  static {
    this.\u0275fac = function ReconciliationService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReconciliationService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ReconciliationService, factory: _ReconciliationService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReconciliationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/reconciliation/reconciliation/reconciliation.component.ts
var _c0 = ["kindTpl"];
var _c1 = ["amountTpl"];
var _c2 = ["actionTpl"];
var _c3 = ["recAccountTpl"];
var _c4 = ["recStatusTpl"];
var _forTrack0 = ($index, $item) => $item._id;
function ReconciliationComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 8);
    \u0275\u0275listener("clicked", function ReconciliationComponent_Conditional_2_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeDetail());
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275text(2, " All reconciliations ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.ArrowLeftIcon)("size", 16);
  }
}
function ReconciliationComponent_Conditional_3_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 27);
    \u0275\u0275listener("clicked", function ReconciliationComponent_Conditional_3_Conditional_12_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.confirmComplete());
    });
    \u0275\u0275element(1, "lucide-icon", 9);
    \u0275\u0275text(2, " Complete reconciliation ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.completing());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CheckCircle2Icon)("size", 16);
  }
}
function ReconciliationComponent_Conditional_3_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 26);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("title", ctx_r1.activeTab === "unmatched" ? "No unmatched transactions" : "No matched transactions")("message", ctx_r1.activeTab === "unmatched" ? "All posted transactions up to the statement date are reconciled." : "Tick transactions from the Unmatched tab to match them with the statement.");
  }
}
function ReconciliationComponent_Conditional_3_Conditional_43_For_1_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tx_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatTxNote(tx_r5));
  }
}
function ReconciliationComponent_Conditional_3_Conditional_43_For_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 36);
    \u0275\u0275listener("clicked", function ReconciliationComponent_Conditional_3_Conditional_43_For_1_Conditional_15_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r6);
      const tx_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleTransaction(tx_r5));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tx_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("variant", ctx_r1.activeTab === "unmatched" ? "primary" : "secondary")("disabled", ctx_r1.togglingId() === tx_r5._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.activeTab === "unmatched" ? "Tick" : "Untick", " ");
  }
}
function ReconciliationComponent_Conditional_3_Conditional_43_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 28)(1, "div", 29)(2, "div")(3, "div", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 31);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 32);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, ReconciliationComponent_Conditional_3_Conditional_43_For_1_Conditional_11_Template, 2, 1, "div", 33);
    \u0275\u0275elementStart(12, "div", 34)(13, "app-badge", 15);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, ReconciliationComponent_Conditional_3_Conditional_43_For_1_Conditional_15_Template, 2, 3, "app-button", 35);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tx_r5 = ctx.$implicit;
    const summary_r7 = \u0275\u0275nextContext(2);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(tx_r5.voucherNo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 10, tx_r5.date));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("rec-in", tx_r5.direction === "in");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", tx_r5.direction === "in" ? "+" : "-", "", \u0275\u0275pipeBind1(10, 12, tx_r5.amount), " ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.formatTxNote(tx_r5) ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", tx_r5.direction === "in" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tx_r5.kind, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(summary_r7.reconciliation.status === "open" ? 15 : -1);
  }
}
function ReconciliationComponent_Conditional_3_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReconciliationComponent_Conditional_3_Conditional_43_For_1_Template, 16, 14, "article", 28, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.visibleTransactions);
  }
}
function ReconciliationComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "div")(2, "div", 11);
    \u0275\u0275text(3, "Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 12);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 13);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 14)(10, "app-badge", 15);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, ReconciliationComponent_Conditional_3_Conditional_12_Template, 3, 3, "app-button", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 17)(14, "div", 18)(15, "span", 19);
    \u0275\u0275text(16, "Statement closing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 20);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 18)(21, "span", 19);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 21);
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div", 18)(27, "span", 19);
    \u0275\u0275text(28, "Book balance (ticked)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 20);
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 18)(33, "span", 19);
    \u0275\u0275text(34, "Difference");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span", 20);
    \u0275\u0275text(36);
    \u0275\u0275pipe(37, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(38, "app-tabs", 22);
    \u0275\u0275listener("tabChange", function ReconciliationComponent_Conditional_3_Template_app_tabs_tabChange_38_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onTabChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "div", 23);
    \u0275\u0275element(40, "app-data-table", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "div", 25);
    \u0275\u0275conditionalCreate(42, ReconciliationComponent_Conditional_3_Conditional_42_Template, 1, 2, "app-empty-state", 26)(43, ReconciliationComponent_Conditional_3_Conditional_43_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const summary_r7 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getAccountLabel(summary_r7.reconciliation.account), " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Statement date: ", \u0275\u0275pipeBind1(8, 26, summary_r7.reconciliation.statementDate), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", summary_r7.reconciliation.status === "completed" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", summary_r7.reconciliation.status === "completed" ? "Completed" : "Open", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(summary_r7.reconciliation.status === "open" ? 12 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(19, 28, summary_r7.reconciliation.statementClosingBalance), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Matched net (", summary_r7.tickedCount, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(25, 30, summary_r7.matchedTotal), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(31, 32, summary_r7.bookBalanceOfTicked), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("summary-strip__item--primary", summary_r7.difference === 0)("summary-strip__item--warn", summary_r7.difference !== 0);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("summary-strip__value--positive", summary_r7.difference === 0)("summary-strip__value--warn", summary_r7.difference !== 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(37, 34, summary_r7.difference), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("tabs", ctx_r1.detailTabs)("activeTab", ctx_r1.activeTab);
    \u0275\u0275advance(2);
    \u0275\u0275property("columns", ctx_r1.txColumns)("rows", ctx_r1.visibleTransactions)("loading", ctx_r1.detailLoading())("emptyTitle", ctx_r1.activeTab === "unmatched" ? "No unmatched transactions" : "No matched transactions")("emptyMessage", ctx_r1.activeTab === "unmatched" ? "All posted transactions up to the statement date are reconciled." : "Tick transactions from the Unmatched tab to match them with the statement.");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.detailLoading() && ctx_r1.visibleTransactions.length === 0 ? 42 : 43);
  }
}
function ReconciliationComponent_Conditional_4_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 47);
  }
}
function ReconciliationComponent_Conditional_4_Conditional_18_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function ReconciliationComponent_Conditional_4_Conditional_18_For_1_Template_button_click_0_listener() {
      const rec_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openReconciliation(rec_r10._id));
    });
    \u0275\u0275elementStart(1, "div", 29)(2, "div")(3, "div", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 31);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 32);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 34)(12, "span", 31);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "app-badge", 15);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rec_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getAccountLabel(rec_r10.account));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 6, rec_r10.statementDate));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(10, 8, rec_r10.statementClosingBalance), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("Matched: ", \u0275\u0275pipeBind1(14, 10, rec_r10.matchedTotal));
    \u0275\u0275advance(2);
    \u0275\u0275property("tone", rec_r10.status === "completed" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", rec_r10.status === "completed" ? "Completed" : "Open", " ");
  }
}
function ReconciliationComponent_Conditional_4_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ReconciliationComponent_Conditional_4_Conditional_18_For_1_Template, 17, 12, "button", 48, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275repeater(ctx_r1.reconciliations());
  }
}
function ReconciliationComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "h2", 38);
    \u0275\u0275text(2, "Start a reconciliation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39)(4, "div", 40)(5, "app-select", 41);
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_4_Template_app_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.startAccountId, $event) || (ctx_r1.startAccountId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 42)(7, "app-date-input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_4_Template_app_date_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.startStatementDate, $event) || (ctx_r1.startStatementDate = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 42)(9, "app-input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function ReconciliationComponent_Conditional_4_Template_app_input_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.startClosingBalance, $event) || (ctx_r1.startClosingBalance = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 45)(11, "app-button", 27);
    \u0275\u0275listener("clicked", function ReconciliationComponent_Conditional_4_Template_app_button_clicked_11_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.startReconciliation());
    });
    \u0275\u0275element(12, "lucide-icon", 9);
    \u0275\u0275text(13, " Start reconciliation ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div", 23)(15, "app-data-table", 46);
    \u0275\u0275listener("rowClick", function ReconciliationComponent_Conditional_4_Template_app_data_table_rowClick_15_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openReconciliation($event._id));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 25);
    \u0275\u0275conditionalCreate(17, ReconciliationComponent_Conditional_4_Conditional_17_Template, 1, 0, "app-empty-state", 47)(18, ReconciliationComponent_Conditional_4_Conditional_18_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("options", ctx_r1.accountOptions())("allowEmpty", false)("required", true);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.startAccountId);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.startStatementDate);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.startClosingBalance);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r1.starting());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("columns", ctx_r1.listColumns)("rows", ctx_r1.reconciliations())("loading", ctx_r1.listLoading())("clickable", true);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.listLoading() && ctx_r1.reconciliations().length === 0 ? 17 : 18);
  }
}
function ReconciliationComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r11 = ctx.$implicit;
    \u0275\u0275property("tone", row_r11.direction === "in" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r11.kind, " ");
  }
}
function ReconciliationComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("rec-in", row_r12.direction === "in");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", row_r12.direction === "in" ? "+" : "-", "", ctx_r1.formatTakaValue(row_r12.amount), " ");
  }
}
function ReconciliationComponent_ng_template_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 36);
    \u0275\u0275listener("clicked", function ReconciliationComponent_ng_template_9_Conditional_0_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r13);
      const row_r14 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleTransaction(row_r14));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r14 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("variant", ctx_r1.activeTab === "unmatched" ? "primary" : "secondary")("disabled", ctx_r1.togglingId() === row_r14._id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.activeTab === "unmatched" ? "Tick" : "Untick", " ");
  }
}
function ReconciliationComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ReconciliationComponent_ng_template_9_Conditional_0_Template, 2, 3, "app-button", 35);
  }
  if (rf & 2) {
    let tmp_7_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(((tmp_7_0 = ctx_r1.activeSummary()) == null ? null : tmp_7_0.reconciliation == null ? null : tmp_7_0.reconciliation.status) === "open" ? 0 : -1);
  }
}
function ReconciliationComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getAccountLabel(row_r15.account));
  }
}
function ReconciliationComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r16 = ctx.$implicit;
    \u0275\u0275property("tone", row_r16.status === "completed" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r16.status === "completed" ? "Completed" : "Open", " ");
  }
}
var ReconciliationComponent = class _ReconciliationComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.dialog = inject(MatDialog);
    this.accountService = inject(AccountService);
    this.reconciliationService = inject(ReconciliationService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.CheckCircle2Icon = CircleCheck;
    this.ArrowLeftIcon = ArrowLeft;
    this.startAccountId = "";
    this.startStatementDate = this.todayIso();
    this.startClosingBalance = "";
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.reconciliations = signal([], ...ngDevMode ? [{ debugName: "reconciliations" }] : (
      /* istanbul ignore next */
      []
    ));
    this.listLoading = signal(false, ...ngDevMode ? [{ debugName: "listLoading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.starting = signal(false, ...ngDevMode ? [{ debugName: "starting" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeSummary = signal(null, ...ngDevMode ? [{ debugName: "activeSummary" }] : (
      /* istanbul ignore next */
      []
    ));
    this.detailLoading = signal(false, ...ngDevMode ? [{ debugName: "detailLoading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.togglingId = signal(null, ...ngDevMode ? [{ debugName: "togglingId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.completing = signal(false, ...ngDevMode ? [{ debugName: "completing" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeTab = "unmatched";
    this.txColumns = [];
    this.listColumns = [];
  }
  ngOnInit() {
    this.buildColumns();
    this.loadAccounts();
    this.loadReconciliations();
  }
  buildColumns() {
    this.listColumns = [
      {
        key: "account",
        label: "Account",
        cellTemplate: this.recAccountTpl
      },
      { key: "statementDate", label: "Statement date", type: "date" },
      {
        key: "statementClosingBalance",
        label: "Statement closing",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(row.statementClosingBalance)
      },
      {
        key: "matchedTotal",
        label: "Matched net",
        type: "money",
        align: "right",
        hideOnMobile: true,
        formatter: (row) => formatTaka(row.matchedTotal)
      },
      {
        key: "status",
        label: "Status",
        cellTemplate: this.recStatusTpl
      }
    ];
    this.txColumns = [
      { key: "date", label: "Date", type: "date" },
      { key: "voucherNo", label: "Voucher" },
      {
        key: "kind",
        label: "Kind",
        cellTemplate: this.kindTpl
      },
      {
        key: "note",
        label: "Ref / Note",
        hideOnMobile: true,
        formatter: (row) => [row.reference, row.note].filter(Boolean).join(" \u2014 ") || "\u2014"
      },
      {
        key: "amount",
        label: "Amount",
        type: "money",
        align: "right",
        cellTemplate: this.amountTpl
      },
      {
        key: "actions",
        label: "",
        align: "right",
        cellTemplate: this.actionTpl
      }
    ];
  }
  get detailTabs() {
    const summary = this.activeSummary();
    return [
      {
        id: "unmatched",
        label: "Unmatched",
        count: summary?.unmatchedCount ?? 0
      },
      {
        id: "ticked",
        label: "Matched (ticked)",
        count: summary?.tickedCount ?? 0
      }
    ];
  }
  get visibleTransactions() {
    const summary = this.activeSummary();
    if (!summary) {
      return [];
    }
    return this.activeTab === "unmatched" ? summary.unmatched : summary.ticked;
  }
  onTabChange(tabId) {
    if (tabId === "unmatched" || tabId === "ticked") {
      this.activeTab = tabId;
    }
  }
  startReconciliation() {
    if (!this.startAccountId || !this.startStatementDate) {
      this.uiService.error("Select an account and statement date");
      return;
    }
    const parsedBalance = Math.round(Number(this.startClosingBalance));
    if (!Number.isFinite(parsedBalance)) {
      this.uiService.error("Enter a valid statement closing balance");
      return;
    }
    this.starting.set(true);
    this.reconciliationService.start({
      account: this.startAccountId,
      statementDate: this.startStatementDate,
      statementClosingBalance: parsedBalance
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.starting.set(false);
        if (res.success && res.data?._id) {
          this.uiService.success("Reconciliation started");
          this.startClosingBalance = "";
          this.loadReconciliations();
          this.openReconciliation(res.data._id);
        } else {
          this.uiService.error(res.message || "Failed to start reconciliation");
        }
      },
      error: (err) => {
        this.starting.set(false);
        this.uiService.error(err?.error?.message || "Failed to start reconciliation");
      }
    });
  }
  openReconciliation(id) {
    this.detailLoading.set(true);
    this.reconciliationService.getById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.detailLoading.set(false);
        if (res.success && res.data) {
          this.activeSummary.set(res.data);
        } else {
          this.uiService.error(res.message || "Failed to load reconciliation");
        }
      },
      error: (err) => {
        this.detailLoading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load reconciliation");
      }
    });
  }
  closeDetail() {
    this.activeSummary.set(null);
    this.loadReconciliations();
  }
  toggleTransaction(tx) {
    const summary = this.activeSummary();
    if (!summary || summary.reconciliation.status === "completed") {
      return;
    }
    const recId = summary.reconciliation._id;
    this.togglingId.set(tx._id);
    this.reconciliationService.toggle(recId, tx._id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.togglingId.set(null);
        if (res.success) {
          this.openReconciliation(recId);
        } else {
          this.uiService.error(res.message || "Failed to update transaction");
        }
      },
      error: (err) => {
        this.togglingId.set(null);
        this.uiService.error(err?.error?.message || "Failed to update transaction");
      }
    });
  }
  confirmComplete() {
    const summary = this.activeSummary();
    if (!summary || summary.reconciliation.status === "completed") {
      return;
    }
    const diff = summary.difference;
    const message = diff === 0 ? "Difference is \u09F30. Complete this reconciliation? Completed reconciliations cannot be edited." : `There is still a difference of ${formatTaka(diff)} between the statement closing balance and the book balance of ticked items. Complete anyway?`;
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: "Complete reconciliation",
        message,
        confirmLabel: "Complete",
        tone: diff === 0 ? "primary" : "danger"
      }
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
      if (confirmed) {
        this.completeReconciliation(summary.reconciliation._id);
      }
    });
  }
  completeReconciliation(id) {
    this.completing.set(true);
    this.reconciliationService.complete(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.completing.set(false);
        if (res.success) {
          this.uiService.success("Reconciliation completed");
          this.openReconciliation(id);
          this.loadReconciliations();
        } else {
          this.uiService.error(res.message || "Failed to complete reconciliation");
        }
      },
      error: (err) => {
        this.completing.set(false);
        this.uiService.error(err?.error?.message || "Failed to complete reconciliation");
      }
    });
  }
  getAccountLabel(account) {
    if (!account) {
      return "\u2014";
    }
    if (typeof account === "string") {
      return account;
    }
    return account.lastDigits ? `${account.name} (\u2022\u2022${account.lastDigits})` : account.name;
  }
  formatTakaValue(value) {
    return formatTaka(value);
  }
  formatTxNote(tx) {
    return [tx.reference, tx.note].filter(Boolean).join(" \u2014 ");
  }
  loadAccounts() {
    this.accountService.getAllAccounts({ page: 1, pageSize: 200, isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const items = res.data || [];
        const opts = items.map((acc) => ({
          value: acc._id,
          label: acc.lastDigits ? `${acc.name} (\u2022\u2022${acc.lastDigits})` : acc.name
        }));
        this.accountOptions.set(opts);
        if (opts.length > 0 && !this.startAccountId) {
          this.startAccountId = opts[0].value;
        }
      }
    });
  }
  loadReconciliations() {
    this.listLoading.set(true);
    this.reconciliationService.getAll({ page: 1, pageSize: 50 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.listLoading.set(false);
        this.reconciliations.set(res.data || []);
      },
      error: () => {
        this.listLoading.set(false);
        this.uiService.error("Failed to load reconciliations");
      }
    });
  }
  todayIso() {
    const now = /* @__PURE__ */ new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  static {
    this.\u0275fac = function ReconciliationComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReconciliationComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReconciliationComponent, selectors: [["app-reconciliation"]], viewQuery: function ReconciliationComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7)(_c4, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.amountTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.recAccountTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.recStatusTpl = _t.first);
      }
    }, decls: 15, vars: 2, consts: [["kindTpl", ""], ["amountTpl", ""], ["actionTpl", ""], ["recAccountTpl", ""], ["recStatusTpl", ""], [1, "page"], ["title", "Bank & cash reconciliation", "subtitle", "Match posted transactions against your bank statement and track unmatched items"], ["variant", "secondary"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "rec-header-card"], [1, "rec-header-card__label"], [1, "rec-header-card__title"], [1, "rec-header-card__meta"], [1, "rec-header-card__actions"], [3, "tone"], ["variant", "primary", 3, "disabled"], ["aria-label", "Reconciliation summary", 1, "summary-strip"], [1, "summary-strip__item"], [1, "summary-strip__label"], [1, "summary-strip__value"], [1, "summary-strip__value", "summary-strip__value--positive"], [3, "tabChange", "tabs", "activeTab"], [1, "rec-desktop"], [3, "columns", "rows", "loading", "emptyTitle", "emptyMessage"], [1, "rec-mobile"], [3, "title", "message"], ["variant", "primary", 3, "clicked", "disabled"], [1, "rec-tx-card"], [1, "rec-tx-card__top"], [1, "rec-tx-card__voucher"], [1, "rec-tx-card__date"], [1, "rec-tx-card__amount"], [1, "rec-tx-card__note"], [1, "rec-tx-card__footer"], ["size", "sm", 3, "variant", "disabled"], ["size", "sm", 3, "clicked", "variant", "disabled"], [1, "rec-start-card"], [1, "rec-start-card__title"], [1, "rec-start-form"], [1, "rec-start-form__field", "rec-start-form__field--account"], ["label", "Account", 3, "ngModelChange", "options", "allowEmpty", "required", "ngModel"], [1, "rec-start-form__field"], ["label", "Statement date", 3, "ngModelChange", "required", "ngModel"], ["label", "Statement closing balance", "type", "number", "align", "right", "placeholder", "0", 3, "ngModelChange", "required", "ngModel"], [1, "rec-start-form__action"], ["emptyTitle", "No reconciliations yet", "emptyMessage", "Start a reconciliation above to match bank statement transactions.", 3, "rowClick", "columns", "rows", "loading", "clickable"], ["title", "No reconciliations yet", "message", "Start a reconciliation above to match bank statement transactions."], ["type", "button", 1, "rec-tx-card", "rec-tx-card--btn"], ["type", "button", 1, "rec-tx-card", "rec-tx-card--btn", 3, "click"], [1, "rec-num"], [1, "rec-account-name"]], template: function ReconciliationComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 5)(1, "app-page-header", 6);
        \u0275\u0275conditionalCreate(2, ReconciliationComponent_Conditional_2_Template, 3, 2, "app-button", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(3, ReconciliationComponent_Conditional_3_Template, 44, 36)(4, ReconciliationComponent_Conditional_4_Template, 19, 16);
        \u0275\u0275template(5, ReconciliationComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, ReconciliationComponent_ng_template_7_Template, 2, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(9, ReconciliationComponent_ng_template_9_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(11, ReconciliationComponent_ng_template_11_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(13, ReconciliationComponent_ng_template_13_Template, 2, 2, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_6_0;
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.activeSummary() ? 2 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional((tmp_6_0 = ctx.activeSummary()) ? 3 : 4, tmp_6_0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgControlStatus,
      RequiredValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      InputComponent,
      SelectComponent,
      TabsComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TakaPipe,
      DateDmyPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.rec-start-card[_ngcontent-%COMP%], \n.rec-header-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.rec-header-card[_ngcontent-%COMP%] {\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.rec-header-card__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.rec-header-card__title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.rec-header-card__meta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  margin-top: 2px;\n}\n.rec-header-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.rec-start-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.rec-start-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n}\n.rec-start-form__field[_ngcontent-%COMP%] {\n  min-width: 170px;\n  flex: 1 1 170px;\n  max-width: 230px;\n}\n.rec-start-form__field--account[_ngcontent-%COMP%] {\n  min-width: 220px;\n  max-width: 300px;\n}\n.rec-start-form__action[_ngcontent-%COMP%] {\n  padding-bottom: 2px;\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-positive);\n}\n.summary-strip__item--warn[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-danger, #b42318);\n}\n.summary-strip__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--positive[_ngcontent-%COMP%], \n.rec-in[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n.summary-strip__value--warn[_ngcontent-%COMP%] {\n  color: var(--color-danger, #b42318);\n}\n.rec-num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n}\n.rec-account-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.rec-mobile[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 768px) {\n  .rec-start-form__field[_ngcontent-%COMP%], \n   .rec-start-form__field--account[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .rec-desktop[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .rec-mobile[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .rec-tx-card[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .rec-tx-card--btn[_ngcontent-%COMP%] {\n    width: 100%;\n    text-align: left;\n    cursor: pointer;\n  }\n  .rec-tx-card__top[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .rec-tx-card__voucher[_ngcontent-%COMP%] {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .rec-tx-card__date[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .rec-tx-card__amount[_ngcontent-%COMP%] {\n    font-size: 14px;\n    font-weight: 600;\n    font-variant-numeric: tabular-nums;\n  }\n  .rec-tx-card__note[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .rec-tx-card__footer[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: var(--space-2);\n  }\n}\n/*# sourceMappingURL=reconciliation.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReconciliationComponent, [{
    type: Component,
    args: [{ selector: "app-reconciliation", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      InputComponent,
      SelectComponent,
      TabsComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TakaPipe,
      DateDmyPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Bank & cash reconciliation"
    subtitle="Match posted transactions against your bank statement and track unmatched items"
  >
    @if (activeSummary()) {
      <app-button variant="secondary" (clicked)="closeDetail()">
        <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
        All reconciliations
      </app-button>
    }
  </app-page-header>

  @if (activeSummary(); as summary) {
    <div class="rec-header-card">
      <div>
        <div class="rec-header-card__label">Account</div>
        <div class="rec-header-card__title">
          {{ getAccountLabel(summary.reconciliation.account) }}
        </div>
        <div class="rec-header-card__meta">
          Statement date: {{ summary.reconciliation.statementDate | dateDmy }}
        </div>
      </div>

      <div class="rec-header-card__actions">
        <app-badge
          [tone]="summary.reconciliation.status === 'completed' ? 'positive' : 'warning'"
        >
          {{ summary.reconciliation.status === 'completed' ? 'Completed' : 'Open' }}
        </app-badge>

        @if (summary.reconciliation.status === 'open') {
          <app-button
            variant="primary"
            [disabled]="completing()"
            (clicked)="confirmComplete()"
          >
            <lucide-icon [img]="CheckCircle2Icon" [size]="16" />
            Complete reconciliation
          </app-button>
        }
      </div>
    </div>

    <div class="summary-strip" aria-label="Reconciliation summary">
      <div class="summary-strip__item">
        <span class="summary-strip__label">Statement closing</span>
        <span class="summary-strip__value">
          {{ summary.reconciliation.statementClosingBalance | taka }}
        </span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Matched net ({{ summary.tickedCount }})</span>
        <span class="summary-strip__value summary-strip__value--positive">
          {{ summary.matchedTotal | taka }}
        </span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Book balance (ticked)</span>
        <span class="summary-strip__value">
          {{ summary.bookBalanceOfTicked | taka }}
        </span>
      </div>
      <div
        class="summary-strip__item"
        [class.summary-strip__item--primary]="summary.difference === 0"
        [class.summary-strip__item--warn]="summary.difference !== 0"
      >
        <span class="summary-strip__label">Difference</span>
        <span
          class="summary-strip__value"
          [class.summary-strip__value--positive]="summary.difference === 0"
          [class.summary-strip__value--warn]="summary.difference !== 0"
        >
          {{ summary.difference | taka }}
        </span>
      </div>
    </div>

    <app-tabs
      [tabs]="detailTabs"
      [activeTab]="activeTab"
      (tabChange)="onTabChange($event)"
    />

    <div class="rec-desktop">
      <app-data-table
        [columns]="txColumns"
        [rows]="visibleTransactions"
        [loading]="detailLoading()"
        [emptyTitle]="activeTab === 'unmatched' ? 'No unmatched transactions' : 'No matched transactions'"
        [emptyMessage]="
          activeTab === 'unmatched'
            ? 'All posted transactions up to the statement date are reconciled.'
            : 'Tick transactions from the Unmatched tab to match them with the statement.'
        "
      />
    </div>

    <div class="rec-mobile">
      @if (!detailLoading() && visibleTransactions.length === 0) {
        <app-empty-state
          [title]="activeTab === 'unmatched' ? 'No unmatched transactions' : 'No matched transactions'"
          [message]="
            activeTab === 'unmatched'
              ? 'All posted transactions up to the statement date are reconciled.'
              : 'Tick transactions from the Unmatched tab to match them with the statement.'
          "
        />
      } @else {
        @for (tx of visibleTransactions; track tx._id) {
          <article class="rec-tx-card">
            <div class="rec-tx-card__top">
              <div>
                <div class="rec-tx-card__voucher">{{ tx.voucherNo }}</div>
                <div class="rec-tx-card__date">{{ tx.date | dateDmy }}</div>
              </div>
              <div
                class="rec-tx-card__amount"
                [class.rec-in]="tx.direction === 'in'"
              >
                {{ tx.direction === 'in' ? '+' : '-' }}{{ tx.amount | taka }}
              </div>
            </div>
            @if (formatTxNote(tx)) {
              <div class="rec-tx-card__note">{{ formatTxNote(tx) }}</div>
            }
            <div class="rec-tx-card__footer">
              <app-badge [tone]="tx.direction === 'in' ? 'positive' : 'warning'">
                {{ tx.kind }}
              </app-badge>
              @if (summary.reconciliation.status === 'open') {
                <app-button
                  [variant]="activeTab === 'unmatched' ? 'primary' : 'secondary'"
                  size="sm"
                  [disabled]="togglingId() === tx._id"
                  (clicked)="toggleTransaction(tx)"
                >
                  {{ activeTab === 'unmatched' ? 'Tick' : 'Untick' }}
                </app-button>
              }
            </div>
          </article>
        }
      }
    </div>
  } @else {
    <div class="rec-start-card">
      <h2 class="rec-start-card__title">Start a reconciliation</h2>
      <div class="rec-start-form">
        <div class="rec-start-form__field rec-start-form__field--account">
          <app-select
            label="Account"
            [options]="accountOptions()"
            [allowEmpty]="false"
            [required]="true"
            [(ngModel)]="startAccountId"
          />
        </div>
        <div class="rec-start-form__field">
          <app-date-input
            label="Statement date"
            [required]="true"
            [(ngModel)]="startStatementDate"
          />
        </div>
        <div class="rec-start-form__field">
          <app-input
            label="Statement closing balance"
            type="number"
            align="right"
            placeholder="0"
            [required]="true"
            [(ngModel)]="startClosingBalance"
          />
        </div>
        <div class="rec-start-form__action">
          <app-button
            variant="primary"
            [disabled]="starting()"
            (clicked)="startReconciliation()"
          >
            <lucide-icon [img]="PlusIcon" [size]="16" />
            Start reconciliation
          </app-button>
        </div>
      </div>
    </div>

    <div class="rec-desktop">
      <app-data-table
        [columns]="listColumns"
        [rows]="reconciliations()"
        [loading]="listLoading()"
        [clickable]="true"
        emptyTitle="No reconciliations yet"
        emptyMessage="Start a reconciliation above to match bank statement transactions."
        (rowClick)="openReconciliation($event._id)"
      />
    </div>

    <div class="rec-mobile">
      @if (!listLoading() && reconciliations().length === 0) {
        <app-empty-state
          title="No reconciliations yet"
          message="Start a reconciliation above to match bank statement transactions."
        />
      } @else {
        @for (rec of reconciliations(); track rec._id) {
          <button
            type="button"
            class="rec-tx-card rec-tx-card--btn"
            (click)="openReconciliation(rec._id)"
          >
            <div class="rec-tx-card__top">
              <div>
                <div class="rec-tx-card__voucher">{{ getAccountLabel(rec.account) }}</div>
                <div class="rec-tx-card__date">{{ rec.statementDate | dateDmy }}</div>
              </div>
              <div class="rec-tx-card__amount">
                {{ rec.statementClosingBalance | taka }}
              </div>
            </div>
            <div class="rec-tx-card__footer">
              <span class="rec-tx-card__date">Matched: {{ rec.matchedTotal | taka }}</span>
              <app-badge [tone]="rec.status === 'completed' ? 'positive' : 'warning'">
                {{ rec.status === 'completed' ? 'Completed' : 'Open' }}
              </app-badge>
            </div>
          </button>
        }
      }
    </div>
  }

  <ng-template #kindTpl let-row>
    <app-badge [tone]="row.direction === 'in' ? 'positive' : 'warning'">
      {{ row.kind }}
    </app-badge>
  </ng-template>

  <ng-template #amountTpl let-row>
    <span class="rec-num" [class.rec-in]="row.direction === 'in'">
      {{ row.direction === 'in' ? '+' : '-' }}{{ formatTakaValue(row.amount) }}
    </span>
  </ng-template>

  <ng-template #actionTpl let-row>
    @if (activeSummary()?.reconciliation?.status === 'open') {
      <app-button
        [variant]="activeTab === 'unmatched' ? 'primary' : 'secondary'"
        size="sm"
        [disabled]="togglingId() === row._id"
        (clicked)="toggleTransaction(row)"
      >
        {{ activeTab === 'unmatched' ? 'Tick' : 'Untick' }}
      </app-button>
    }
  </ng-template>

  <ng-template #recAccountTpl let-row>
    <span class="rec-account-name">{{ getAccountLabel(row.account) }}</span>
  </ng-template>

  <ng-template #recStatusTpl let-row>
    <app-badge [tone]="row.status === 'completed' ? 'positive' : 'warning'">
      {{ row.status === 'completed' ? 'Completed' : 'Open' }}
    </app-badge>
  </ng-template>
</section>
`, styles: ["/* src/app/pages/reconciliation/reconciliation/reconciliation.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.rec-start-card,\n.rec-header-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.rec-header-card {\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.rec-header-card__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.rec-header-card__title {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.rec-header-card__meta {\n  font-size: 12px;\n  color: var(--color-muted);\n  margin-top: 2px;\n}\n.rec-header-card__actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.rec-start-card__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.rec-start-form {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n}\n.rec-start-form__field {\n  min-width: 170px;\n  flex: 1 1 170px;\n  max-width: 230px;\n}\n.rec-start-form__field--account {\n  min-width: 220px;\n  max-width: 300px;\n}\n.rec-start-form__action {\n  padding-bottom: 2px;\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary {\n  border-left: 3px solid var(--color-positive);\n}\n.summary-strip__item--warn {\n  border-left: 3px solid var(--color-danger, #b42318);\n}\n.summary-strip__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--positive,\n.rec-in {\n  color: var(--color-positive);\n}\n.summary-strip__value--warn {\n  color: var(--color-danger, #b42318);\n}\n.rec-num {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n}\n.rec-account-name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.rec-mobile {\n  display: none;\n}\n@media (max-width: 768px) {\n  .rec-start-form__field,\n  .rec-start-form__field--account {\n    max-width: none;\n  }\n  .summary-strip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .rec-desktop {\n    display: none;\n  }\n  .rec-mobile {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .rec-tx-card {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .rec-tx-card--btn {\n    width: 100%;\n    text-align: left;\n    cursor: pointer;\n  }\n  .rec-tx-card__top {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .rec-tx-card__voucher {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .rec-tx-card__date {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .rec-tx-card__amount {\n    font-size: 14px;\n    font-weight: 600;\n    font-variant-numeric: tabular-nums;\n  }\n  .rec-tx-card__note {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .rec-tx-card__footer {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: var(--space-2);\n  }\n}\n/*# sourceMappingURL=reconciliation.component.css.map */\n"] }]
  }], null, { kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], amountTpl: [{
    type: ViewChild,
    args: ["amountTpl", { static: true }]
  }], actionTpl: [{
    type: ViewChild,
    args: ["actionTpl", { static: true }]
  }], recAccountTpl: [{
    type: ViewChild,
    args: ["recAccountTpl", { static: true }]
  }], recStatusTpl: [{
    type: ViewChild,
    args: ["recStatusTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReconciliationComponent, { className: "ReconciliationComponent", filePath: "src/app/pages/reconciliation/reconciliation/reconciliation.component.ts", lineNumber: 75 });
})();
export {
  ReconciliationComponent
};
//# sourceMappingURL=chunk-4C7DWKE6.js.map
