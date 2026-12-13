import {
  getTransactionKindLabel,
  todayIsoDate
} from "./chunk-JKKEHDHC.js";
import {
  TransactionService
} from "./chunk-6GZR6CEM.js";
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
  NgControlStatus,
  NgModel,
  RequiredValidator,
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
import {
  ArrowLeft,
  LucideAngularComponent,
  LucideAngularModule
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ActivatedRoute,
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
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
  ɵɵpureFunction0,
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

// src/app/pages/transaction/account-statement/account-statement.component.ts
var _c0 = ["kindTpl"];
var _c1 = ["inTpl"];
var _c2 = ["outTpl"];
var _c3 = ["runningTpl"];
var _c4 = ["reconciledTpl"];
var _c5 = () => [];
var _forTrack0 = ($index, $item) => $item._id;
function AccountStatementComponent_Conditional_19_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 27);
  }
}
function AccountStatementComponent_Conditional_19_Conditional_29_For_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatRowNote(row_r2));
  }
}
function AccountStatementComponent_Conditional_19_Conditional_29_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 28)(1, "div", 29)(2, "div")(3, "div", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 31);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 32)(9, "div", 33);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 34);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "div", 35)(16, "app-badge", 36);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "app-badge", 36);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(20, AccountStatementComponent_Conditional_19_Conditional_29_For_1_Conditional_20_Template, 2, 1, "div", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(row_r2.voucherNo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 12, row_r2.date));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("stmt-card__delta--in", row_r2.direction === "in");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", row_r2.direction === "in" ? "+" : "-", "", \u0275\u0275pipeBind1(11, 14, row_r2.amount), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Bal: ", \u0275\u0275pipeBind1(14, 16, row_r2.runningBalance), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", row_r2.isTransfer ? "neutral" : row_r2.direction === "in" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getKindLabel(row_r2), " ");
    \u0275\u0275advance();
    \u0275\u0275property("tone", row_r2.reconciled ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r2.reconciled ? "Reconciled" : "Unmatched", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.formatRowNote(row_r2) ? 20 : -1);
  }
}
function AccountStatementComponent_Conditional_19_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, AccountStatementComponent_Conditional_19_Conditional_29_For_1_Template, 21, 18, "article", 28, _forTrack0);
  }
  if (rf & 2) {
    const stmt_r4 = \u0275\u0275nextContext();
    \u0275\u0275repeater(stmt_r4.rows);
  }
}
function AccountStatementComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "div", 19)(2, "span", 20);
    \u0275\u0275text(3, "Opening balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 21);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 19)(8, "span", 20);
    \u0275\u0275text(9, "Total in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 22);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 19)(14, "span", 20);
    \u0275\u0275text(15, "Total out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 21);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 23)(20, "span", 20);
    \u0275\u0275text(21, "Closing balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 21);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 24);
    \u0275\u0275element(26, "app-data-table", 25);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 26);
    \u0275\u0275conditionalCreate(28, AccountStatementComponent_Conditional_19_Conditional_28_Template, 1, 0, "app-empty-state", 27)(29, AccountStatementComponent_Conditional_19_Conditional_29_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const stmt_r4 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, stmt_r4.openingBalance));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" +", \u0275\u0275pipeBind1(12, 10, stmt_r4.totalIn), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" -", \u0275\u0275pipeBind1(18, 12, stmt_r4.totalOut), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 14, stmt_r4.closingBalance));
    \u0275\u0275advance(3);
    \u0275\u0275property("columns", ctx_r2.columns)("rows", stmt_r4.rows)("loading", ctx_r2.loading());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.loading() && stmt_r4.rows.length === 0 ? 28 : 29);
  }
}
function AccountStatementComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-data-table", 17);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", ctx_r2.columns)("rows", \u0275\u0275pureFunction0(3, _c5))("loading", true);
  }
}
function AccountStatementComponent_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", row_r5.isTransfer ? "neutral" : row_r5.direction === "in" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getKindLabel(row_r5), " ");
  }
}
function AccountStatementComponent_ng_template_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r2.formatTakaValue(row_r6.inAmount));
  }
}
function AccountStatementComponent_ng_template_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AccountStatementComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AccountStatementComponent_ng_template_23_Conditional_0_Template, 2, 1, "span", 38)(1, AccountStatementComponent_ng_template_23_Conditional_1_Template, 2, 0, "span", 39);
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275conditional(row_r6.inAmount > 0 ? 0 : 1);
  }
}
function AccountStatementComponent_ng_template_25_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("-", ctx_r2.formatTakaValue(row_r7.outAmount));
  }
}
function AccountStatementComponent_ng_template_25_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function AccountStatementComponent_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, AccountStatementComponent_ng_template_25_Conditional_0_Template, 2, 1, "span")(1, AccountStatementComponent_ng_template_25_Conditional_1_Template, 2, 0, "span", 39);
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275conditional(row_r7.outAmount > 0 ? 0 : 1);
  }
}
function AccountStatementComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.formatTakaValue(row_r8.runningBalance));
  }
}
function AccountStatementComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    \u0275\u0275property("tone", row_r9.reconciled ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r9.reconciled ? "Reconciled" : "Unmatched", " ");
  }
}
var AccountStatementComponent = class _AccountStatementComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.accountService = inject(AccountService);
    this.transactionService = inject(TransactionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.selectedAccountId = "";
    this.fromDate = this.firstDayOfMonthIso();
    this.toDate = todayIsoDate();
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.statement = signal(null, ...ngDevMode ? [{ debugName: "statement" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.buildColumns();
    const queryAccount = this.route.snapshot.queryParamMap.get("account") || "";
    if (queryAccount) {
      this.selectedAccountId = queryAccount;
    }
    this.loadAccounts();
  }
  buildColumns() {
    this.columns = [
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
        formatter: (row) => this.formatRowNote(row) || "\u2014"
      },
      {
        key: "inAmount",
        label: "In",
        type: "money",
        align: "right",
        cellTemplate: this.inTpl
      },
      {
        key: "outAmount",
        label: "Out",
        type: "money",
        align: "right",
        cellTemplate: this.outTpl
      },
      {
        key: "runningBalance",
        label: "Balance",
        type: "money",
        align: "right",
        cellTemplate: this.runningTpl
      },
      {
        key: "reconciled",
        label: "Reconciled",
        cellTemplate: this.reconciledTpl
      }
    ];
  }
  loadAccounts() {
    this.accountService.getAllAccounts({ pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const items = res.data ?? [];
        this.accountOptions.set(items.map((a) => ({ label: a.name, value: a._id })));
        if (!this.selectedAccountId && items.length > 0) {
          this.selectedAccountId = items[0]._id;
        }
        if (this.selectedAccountId) {
          this.loadStatement();
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not load accounts.");
      }
    });
  }
  loadStatement() {
    if (!this.selectedAccountId) {
      return;
    }
    this.loading.set(true);
    this.transactionService.getAccountStatement({
      account: this.selectedAccountId,
      from: this.fromDate || void 0,
      to: this.toDate || void 0
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not load account statement.");
          return;
        }
        this.statement.set(res.data ?? null);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Could not load account statement.");
      }
    });
  }
  setThisMonth() {
    this.fromDate = this.firstDayOfMonthIso();
    this.toDate = todayIsoDate();
    this.loadStatement();
  }
  setLast30Days() {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - 29);
    this.fromDate = this.toIso(d);
    this.toDate = todayIsoDate();
    this.loadStatement();
  }
  setAllDates() {
    this.fromDate = "";
    this.toDate = "";
    this.loadStatement();
  }
  goToAccounts() {
    this.router.navigate(["/money/accounts"]);
  }
  getKindLabel(row) {
    return getTransactionKindLabel(row.kind);
  }
  formatRowNote(row) {
    return [row.method, row.reference, row.note].filter(Boolean).join(" \xB7 ");
  }
  formatTakaValue(amount) {
    return formatTaka(amount);
  }
  firstDayOfMonthIso() {
    const now = /* @__PURE__ */ new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-01`;
  }
  toIso(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  static {
    this.\u0275fac = function AccountStatementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccountStatementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountStatementComponent, selectors: [["app-account-statement"]], viewQuery: function AccountStatementComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7)(_c4, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.inTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.outTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.runningTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.reconciledTpl = _t.first);
      }
    }, decls: 31, vars: 9, consts: [["kindTpl", ""], ["inTpl", ""], ["outTpl", ""], ["runningTpl", ""], ["reconciledTpl", ""], [1, "page"], ["title", "Account statement", "subtitle", "Opening balance, movements, and running balance for any date range"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "stmt-filters"], [1, "stmt-filters__field", "stmt-filters__field--account"], ["label", "Account", 3, "ngModelChange", "options", "allowEmpty", "required", "ngModel"], [1, "stmt-filters__field"], ["label", "From", 3, "ngModelChange", "ngModel"], ["label", "To", 3, "ngModelChange", "ngModel"], [1, "stmt-filters__presets"], ["variant", "secondary", "size", "sm", 3, "clicked"], [3, "columns", "rows", "loading"], ["aria-label", "Account statement summary", 1, "summary-strip"], [1, "summary-strip__item"], [1, "summary-strip__label"], [1, "summary-strip__value"], [1, "summary-strip__value", "summary-strip__value--in"], [1, "summary-strip__item", "summary-strip__item--primary"], [1, "stmt-desktop"], ["emptyTitle", "No entries in this range", "emptyMessage", "No posted transactions found for this account in the selected date range.", 3, "columns", "rows", "loading"], ["aria-label", "Account statement entries", 1, "stmt-mobile"], ["title", "No entries in this range", "message", "No posted transactions found for this account in the selected date range."], [1, "stmt-card"], [1, "stmt-card__top"], [1, "stmt-card__voucher"], [1, "stmt-card__date"], [1, "stmt-card__amounts"], [1, "stmt-card__delta"], [1, "stmt-card__balance"], [1, "stmt-card__meta"], [3, "tone"], [1, "stmt-card__note"], [1, "stmt-in"], [1, "stmt-muted"], [1, "stmt-running"]], template: function AccountStatementComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "section", 5)(1, "app-page-header", 6)(2, "app-button", 7);
        \u0275\u0275listener("clicked", function AccountStatementComponent_Template_app_button_clicked_2_listener() {
          return ctx.goToAccounts();
        });
        \u0275\u0275element(3, "lucide-icon", 8);
        \u0275\u0275text(4, " Accounts ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 9)(6, "div", 10)(7, "app-select", 11);
        \u0275\u0275twoWayListener("ngModelChange", function AccountStatementComponent_Template_app_select_ngModelChange_7_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.selectedAccountId, $event) || (ctx.selectedAccountId = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function AccountStatementComponent_Template_app_select_ngModelChange_7_listener() {
          return ctx.loadStatement();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "div", 12)(9, "app-date-input", 13);
        \u0275\u0275twoWayListener("ngModelChange", function AccountStatementComponent_Template_app_date_input_ngModelChange_9_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.fromDate, $event) || (ctx.fromDate = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function AccountStatementComponent_Template_app_date_input_ngModelChange_9_listener() {
          return ctx.loadStatement();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 12)(11, "app-date-input", 14);
        \u0275\u0275twoWayListener("ngModelChange", function AccountStatementComponent_Template_app_date_input_ngModelChange_11_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.toDate, $event) || (ctx.toDate = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function AccountStatementComponent_Template_app_date_input_ngModelChange_11_listener() {
          return ctx.loadStatement();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 15)(13, "app-button", 16);
        \u0275\u0275listener("clicked", function AccountStatementComponent_Template_app_button_clicked_13_listener() {
          return ctx.setThisMonth();
        });
        \u0275\u0275text(14, " This month ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "app-button", 16);
        \u0275\u0275listener("clicked", function AccountStatementComponent_Template_app_button_clicked_15_listener() {
          return ctx.setLast30Days();
        });
        \u0275\u0275text(16, " Last 30 days ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "app-button", 16);
        \u0275\u0275listener("clicked", function AccountStatementComponent_Template_app_button_clicked_17_listener() {
          return ctx.setAllDates();
        });
        \u0275\u0275text(18, " All dates ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(19, AccountStatementComponent_Conditional_19_Template, 30, 16)(20, AccountStatementComponent_Conditional_20_Template, 1, 4, "app-data-table", 17);
        \u0275\u0275template(21, AccountStatementComponent_ng_template_21_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(23, AccountStatementComponent_ng_template_23_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(25, AccountStatementComponent_ng_template_25_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(27, AccountStatementComponent_ng_template_27_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(29, AccountStatementComponent_ng_template_29_Template, 2, 2, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_13_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(4);
        \u0275\u0275property("options", ctx.accountOptions())("allowEmpty", false)("required", true);
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedAccountId);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.fromDate);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.toDate);
        \u0275\u0275advance(8);
        \u0275\u0275conditional((tmp_13_0 = ctx.statement()) ? 19 : ctx.loading() ? 20 : -1, tmp_13_0);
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
      SelectComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TakaPipe,
      DateDmyPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.stmt-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.stmt-filters__field[_ngcontent-%COMP%] {\n  min-width: 170px;\n  flex: 1 1 170px;\n  max-width: 240px;\n}\n.stmt-filters__field--account[_ngcontent-%COMP%] {\n  min-width: 220px;\n  max-width: 300px;\n}\n.stmt-filters__presets[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-bottom: 2px;\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--in[_ngcontent-%COMP%], \n.stmt-in[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n  font-variant-numeric: tabular-nums;\n}\n.stmt-running[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.stmt-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.stmt-mobile[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 768px) {\n  .stmt-filters__field[_ngcontent-%COMP%], \n   .stmt-filters__field--account[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .stmt-desktop[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .stmt-mobile[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .stmt-card[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .stmt-card__top[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .stmt-card__voucher[_ngcontent-%COMP%] {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .stmt-card__date[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .stmt-card__amounts[_ngcontent-%COMP%] {\n    text-align: right;\n    font-variant-numeric: tabular-nums;\n  }\n  .stmt-card__delta[_ngcontent-%COMP%] {\n    font-size: 15px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .stmt-card__delta--in[_ngcontent-%COMP%] {\n    color: var(--color-positive);\n  }\n  .stmt-card__balance[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .stmt-card__meta[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: var(--space-2);\n  }\n  .stmt-card__note[_ngcontent-%COMP%] {\n    font-size: 13px;\n    color: var(--color-muted);\n  }\n}\n@media (max-width: 420px) {\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=account-statement.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountStatementComponent, [{
    type: Component,
    args: [{ selector: "app-account-statement", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      SelectComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TakaPipe,
      DateDmyPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Account statement"
    subtitle="Opening balance, movements, and running balance for any date range"
  >
    <app-button variant="secondary" (clicked)="goToAccounts()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Accounts
    </app-button>
  </app-page-header>

  <div class="stmt-filters">
    <div class="stmt-filters__field stmt-filters__field--account">
      <app-select
        label="Account"
        [options]="accountOptions()"
        [allowEmpty]="false"
        [required]="true"
        [(ngModel)]="selectedAccountId"
        (ngModelChange)="loadStatement()"
      />
    </div>

    <div class="stmt-filters__field">
      <app-date-input
        label="From"
        [(ngModel)]="fromDate"
        (ngModelChange)="loadStatement()"
      />
    </div>

    <div class="stmt-filters__field">
      <app-date-input
        label="To"
        [(ngModel)]="toDate"
        (ngModelChange)="loadStatement()"
      />
    </div>

    <div class="stmt-filters__presets">
      <app-button variant="secondary" size="sm" (clicked)="setThisMonth()">
        This month
      </app-button>
      <app-button variant="secondary" size="sm" (clicked)="setLast30Days()">
        Last 30 days
      </app-button>
      <app-button variant="secondary" size="sm" (clicked)="setAllDates()">
        All dates
      </app-button>
    </div>
  </div>

  @if (statement(); as stmt) {
    <div class="summary-strip" aria-label="Account statement summary">
      <div class="summary-strip__item">
        <span class="summary-strip__label">Opening balance</span>
        <span class="summary-strip__value">{{ stmt.openingBalance | taka }}</span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Total in</span>
        <span class="summary-strip__value summary-strip__value--in">
          +{{ stmt.totalIn | taka }}
        </span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Total out</span>
        <span class="summary-strip__value">
          -{{ stmt.totalOut | taka }}
        </span>
      </div>
      <div class="summary-strip__item summary-strip__item--primary">
        <span class="summary-strip__label">Closing balance</span>
        <span class="summary-strip__value">{{ stmt.closingBalance | taka }}</span>
      </div>
    </div>

    <div class="stmt-desktop">
      <app-data-table
        [columns]="columns"
        [rows]="stmt.rows"
        [loading]="loading()"
        emptyTitle="No entries in this range"
        emptyMessage="No posted transactions found for this account in the selected date range."
      />
    </div>

    <div class="stmt-mobile" aria-label="Account statement entries">
      @if (!loading() && stmt.rows.length === 0) {
        <app-empty-state
          title="No entries in this range"
          message="No posted transactions found for this account in the selected date range."
        />
      } @else {
        @for (row of stmt.rows; track row._id) {
          <article class="stmt-card">
            <div class="stmt-card__top">
              <div>
                <div class="stmt-card__voucher">{{ row.voucherNo }}</div>
                <div class="stmt-card__date">{{ row.date | dateDmy }}</div>
              </div>
              <div class="stmt-card__amounts">
                <div
                  class="stmt-card__delta"
                  [class.stmt-card__delta--in]="row.direction === 'in'"
                >
                  {{ row.direction === 'in' ? '+' : '-' }}{{ row.amount | taka }}
                </div>
                <div class="stmt-card__balance">
                  Bal: {{ row.runningBalance | taka }}
                </div>
              </div>
            </div>

            <div class="stmt-card__meta">
              <app-badge [tone]="row.isTransfer ? 'neutral' : row.direction === 'in' ? 'positive' : 'warning'">
                {{ getKindLabel(row) }}
              </app-badge>
              <app-badge [tone]="row.reconciled ? 'positive' : 'neutral'">
                {{ row.reconciled ? 'Reconciled' : 'Unmatched' }}
              </app-badge>
            </div>

            @if (formatRowNote(row)) {
              <div class="stmt-card__note">{{ formatRowNote(row) }}</div>
            }
          </article>
        }
      }
    </div>
  } @else if (loading()) {
    <app-data-table [columns]="columns" [rows]="[]" [loading]="true" />
  }

  <ng-template #kindTpl let-row>
    <app-badge [tone]="row.isTransfer ? 'neutral' : row.direction === 'in' ? 'positive' : 'warning'">
      {{ getKindLabel(row) }}
    </app-badge>
  </ng-template>

  <ng-template #inTpl let-row>
    @if (row.inAmount > 0) {
      <span class="stmt-in">+{{ formatTakaValue(row.inAmount) }}</span>
    } @else {
      <span class="stmt-muted">\u2014</span>
    }
  </ng-template>

  <ng-template #outTpl let-row>
    @if (row.outAmount > 0) {
      <span>-{{ formatTakaValue(row.outAmount) }}</span>
    } @else {
      <span class="stmt-muted">\u2014</span>
    }
  </ng-template>

  <ng-template #runningTpl let-row>
    <span class="stmt-running">{{ formatTakaValue(row.runningBalance) }}</span>
  </ng-template>

  <ng-template #reconciledTpl let-row>
    <app-badge [tone]="row.reconciled ? 'positive' : 'neutral'">
      {{ row.reconciled ? 'Reconciled' : 'Unmatched' }}
    </app-badge>
  </ng-template>
</section>
`, styles: ["/* src/app/pages/transaction/account-statement/account-statement.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.stmt-filters {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.stmt-filters__field {\n  min-width: 170px;\n  flex: 1 1 170px;\n  max-width: 240px;\n}\n.stmt-filters__field--account {\n  min-width: 220px;\n  max-width: 300px;\n}\n.stmt-filters__presets {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-bottom: 2px;\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--in,\n.stmt-in {\n  color: var(--color-positive);\n  font-variant-numeric: tabular-nums;\n}\n.stmt-running {\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.stmt-muted {\n  color: var(--color-muted);\n}\n.stmt-mobile {\n  display: none;\n}\n@media (max-width: 768px) {\n  .stmt-filters__field,\n  .stmt-filters__field--account {\n    max-width: none;\n  }\n  .summary-strip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .stmt-desktop {\n    display: none;\n  }\n  .stmt-mobile {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .stmt-card {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .stmt-card__top {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .stmt-card__voucher {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .stmt-card__date {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .stmt-card__amounts {\n    text-align: right;\n    font-variant-numeric: tabular-nums;\n  }\n  .stmt-card__delta {\n    font-size: 15px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .stmt-card__delta--in {\n    color: var(--color-positive);\n  }\n  .stmt-card__balance {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .stmt-card__meta {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: var(--space-2);\n  }\n  .stmt-card__note {\n    font-size: 13px;\n    color: var(--color-muted);\n  }\n}\n@media (max-width: 420px) {\n  .summary-strip {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=account-statement.component.css.map */\n"] }]
  }], null, { kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], inTpl: [{
    type: ViewChild,
    args: ["inTpl", { static: true }]
  }], outTpl: [{
    type: ViewChild,
    args: ["outTpl", { static: true }]
  }], runningTpl: [{
    type: ViewChild,
    args: ["runningTpl", { static: true }]
  }], reconciledTpl: [{
    type: ViewChild,
    args: ["reconciledTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountStatementComponent, { className: "AccountStatementComponent", filePath: "src/app/pages/transaction/account-statement/account-statement.component.ts", lineNumber: 60 });
})();
export {
  AccountStatementComponent
};
//# sourceMappingURL=chunk-MX5SKWDY.js.map
