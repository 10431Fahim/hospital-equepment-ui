import {
  TransactionFormComponent
} from "./chunk-BQUWUMSI.js";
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
  CanDirective
} from "./chunk-VYXM7MXP.js";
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
  SelectComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  MatDialog,
  MatDialogModule,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  LucideAngularComponent,
  LucideAngularModule
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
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

// src/app/pages/transaction/cash-book/cash-book.component.ts
var _c0 = ["kindTpl"];
var _c1 = ["inAmountTpl"];
var _c2 = ["outAmountTpl"];
var _c3 = ["reconciledTpl"];
var _c4 = () => ["transactions", "create"];
var _c5 = () => [];
var _forTrack0 = ($index, $item) => $item._id;
function CashBookComponent_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 6);
    \u0275\u0275listener("clicked", function CashBookComponent_ng_container_5_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openQuickForm("out"));
    });
    \u0275\u0275element(2, "lucide-icon", 7);
    \u0275\u0275text(3, " Cash out ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-button", 16);
    \u0275\u0275listener("clicked", function CashBookComponent_ng_container_5_Template_app_button_clicked_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.openQuickForm("in"));
    });
    \u0275\u0275element(5, "lucide-icon", 7);
    \u0275\u0275text(6, " Cash in ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r2.ArrowUpRightIcon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r2.ArrowDownLeftIcon)("size", 16);
  }
}
function CashBookComponent_Conditional_16_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-empty-state", 26);
  }
}
function CashBookComponent_Conditional_16_Conditional_29_For_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.formatLineNote(line_r4), " ");
  }
}
function CashBookComponent_Conditional_16_Conditional_29_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 27)(1, "div", 28)(2, "div")(3, "div", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 30);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 31);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 32)(11, "app-badge", 33);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "app-badge", 33);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 34);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(18, CashBookComponent_Conditional_16_Conditional_29_For_1_Conditional_18_Template, 2, 1, "div", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(line_r4.voucherNo);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r4.accountName);
    \u0275\u0275advance();
    \u0275\u0275classProp("cb-card__amount--in", line_r4.direction === "in");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", line_r4.direction === "in" ? "+" : "-", "", \u0275\u0275pipeBind1(9, 12, line_r4.amount), " ");
    \u0275\u0275advance(3);
    \u0275\u0275property("tone", line_r4.isTransfer ? "neutral" : line_r4.direction === "in" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getKindLabel(line_r4), " ");
    \u0275\u0275advance();
    \u0275\u0275property("tone", line_r4.reconciled ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", line_r4.reconciled ? "Reconciled" : "Unmatched", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 14, line_r4.date));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.formatLineNote(line_r4) ? 18 : -1);
  }
}
function CashBookComponent_Conditional_16_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, CashBookComponent_Conditional_16_Conditional_29_For_1_Template, 19, 16, "article", 27, _forTrack0);
  }
  if (rf & 2) {
    const cb_r5 = \u0275\u0275nextContext();
    \u0275\u0275repeater(cb_r5.lines);
  }
}
function CashBookComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "div", 18)(2, "span", 19);
    \u0275\u0275text(3, "Opening balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 18)(8, "span", 19);
    \u0275\u0275text(9, "Total in");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 21);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 18)(14, "span", 19);
    \u0275\u0275text(15, "Total out");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 20);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 22)(20, "span", 19);
    \u0275\u0275text(21, "Closing balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 20);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "taka");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 23);
    \u0275\u0275element(26, "app-data-table", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 25);
    \u0275\u0275conditionalCreate(28, CashBookComponent_Conditional_16_Conditional_28_Template, 1, 0, "app-empty-state", 26)(29, CashBookComponent_Conditional_16_Conditional_29_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cb_r5 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, cb_r5.openingBalance));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" +", \u0275\u0275pipeBind1(12, 10, cb_r5.totalIn), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" -", \u0275\u0275pipeBind1(18, 12, cb_r5.totalOut), " ");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 14, cb_r5.closingBalance));
    \u0275\u0275advance(3);
    \u0275\u0275property("columns", ctx_r2.columns)("rows", cb_r5.lines)("loading", ctx_r2.loading());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r2.loading() && cb_r5.lines.length === 0 ? 28 : 29);
  }
}
function CashBookComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-data-table", 15);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", ctx_r2.columns)("rows", \u0275\u0275pureFunction0(3, _c5))("loading", true);
  }
}
function CashBookComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", row_r6.isTransfer ? "neutral" : row_r6.direction === "in" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.getKindLabel(row_r6), " ");
  }
}
function CashBookComponent_ng_template_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("+", ctx_r2.formatTakaValue(row_r7.amount));
  }
}
function CashBookComponent_ng_template_20_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function CashBookComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CashBookComponent_ng_template_20_Conditional_0_Template, 2, 1, "span", 36)(1, CashBookComponent_ng_template_20_Conditional_1_Template, 2, 0, "span", 37);
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275conditional(row_r7.direction === "in" ? 0 : 1);
  }
}
function CashBookComponent_ng_template_22_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("-", ctx_r2.formatTakaValue(row_r8.amount));
  }
}
function CashBookComponent_ng_template_22_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function CashBookComponent_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CashBookComponent_ng_template_22_Conditional_0_Template, 2, 1, "span")(1, CashBookComponent_ng_template_22_Conditional_1_Template, 2, 0, "span", 37);
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    \u0275\u0275conditional(row_r8.direction === "out" ? 0 : 1);
  }
}
function CashBookComponent_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 33);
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
var CashBookComponent = class _CashBookComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.accountService = inject(AccountService);
    this.transactionService = inject(TransactionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.ArrowDownLeftIcon = ArrowDownLeft;
    this.ArrowUpRightIcon = ArrowUpRight;
    this.selectedDate = todayIsoDate();
    this.selectedAccountId = "";
    this.accountOptions = signal([
      { label: "All accounts", value: "" }
    ], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.cashBook = signal(null, ...ngDevMode ? [{ debugName: "cashBook" }] : (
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
    this.loadAccounts();
    this.loadCashBook();
  }
  buildColumns() {
    this.columns = [
      { key: "voucherNo", label: "Voucher" },
      { key: "accountName", label: "Account" },
      {
        key: "kind",
        label: "Kind",
        cellTemplate: this.kindTpl
      },
      {
        key: "note",
        label: "Ref / Note",
        hideOnMobile: true,
        formatter: (row) => {
          const parts = [row.method, row.reference, row.note].filter(Boolean);
          return parts.length ? parts.join(" \xB7 ") : "\u2014";
        }
      },
      {
        key: "inAmount",
        label: "Cash in",
        type: "money",
        align: "right",
        cellTemplate: this.inAmountTpl
      },
      {
        key: "outAmount",
        label: "Cash out",
        type: "money",
        align: "right",
        cellTemplate: this.outAmountTpl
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
        this.accountOptions.set([
          { label: "All accounts", value: "" },
          ...items.map((a) => ({ label: a.name, value: a._id }))
        ]);
      },
      error: () => {
      }
    });
  }
  loadCashBook() {
    this.loading.set(true);
    this.transactionService.getCashBook({
      date: this.selectedDate || todayIsoDate(),
      account: this.selectedAccountId || void 0
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not load cash book.");
          return;
        }
        this.cashBook.set(res.data ?? null);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Could not load cash book.");
      }
    });
  }
  setToday() {
    this.selectedDate = todayIsoDate();
    this.loadCashBook();
  }
  setYesterday() {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    this.selectedDate = `${y}-${m}-${day}`;
    this.loadCashBook();
  }
  openQuickForm(mode) {
    const ref = this.dialog.open(TransactionFormComponent, {
      data: {
        mode,
        defaultAccountId: this.selectedAccountId || void 0
      },
      maxWidth: "95vw"
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((saved) => {
      if (saved) {
        this.loadCashBook();
      }
    });
  }
  goToTransactions() {
    this.router.navigate(["/money/transactions"]);
  }
  getKindLabel(line) {
    return getTransactionKindLabel(line.kind);
  }
  formatTakaValue(amount) {
    return formatTaka(amount);
  }
  formatLineNote(line) {
    return [line.method, line.reference, line.note].filter(Boolean).join(" \xB7 ");
  }
  static {
    this.\u0275fac = function CashBookComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CashBookComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CashBookComponent, selectors: [["app-cash-book"]], viewQuery: function CashBookComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.inAmountTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.outAmountTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.reconciledTpl = _t.first);
      }
    }, decls: 26, vars: 9, consts: [["kindTpl", ""], ["inAmountTpl", ""], ["outAmountTpl", ""], ["reconciledTpl", ""], [1, "page"], ["title", "Daily cash book", "subtitle", "Opening balance, daily cash movements, and closing balance"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [4, "appCan"], [1, "cb-filters"], [1, "cb-filters__field"], ["label", "Date", 3, "ngModelChange", "ngModel"], ["label", "Account", 3, "ngModelChange", "options", "allowEmpty", "ngModel"], [1, "cb-filters__presets"], ["variant", "secondary", "size", "sm", 3, "clicked"], [3, "columns", "rows", "loading"], ["variant", "primary", 3, "clicked"], ["aria-label", "Cash book summary", 1, "summary-strip"], [1, "summary-strip__item"], [1, "summary-strip__label"], [1, "summary-strip__value"], [1, "summary-strip__value", "summary-strip__value--in"], [1, "summary-strip__item", "summary-strip__item--primary"], [1, "cb-desktop"], ["emptyTitle", "No movements on this date", "emptyMessage", "No posted transactions recorded for the selected date and account.", 3, "columns", "rows", "loading"], ["aria-label", "Daily cash book entries", 1, "cb-mobile"], ["title", "No movements on this date", "message", "No posted transactions recorded for the selected date and account."], [1, "cb-card"], [1, "cb-card__top"], [1, "cb-card__voucher"], [1, "cb-card__account"], [1, "cb-card__amount"], [1, "cb-card__meta"], [3, "tone"], [1, "cb-card__date"], [1, "cb-card__note"], [1, "cb-in"], [1, "cb-muted"]], template: function CashBookComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "section", 4)(1, "app-page-header", 5)(2, "app-button", 6);
        \u0275\u0275listener("clicked", function CashBookComponent_Template_app_button_clicked_2_listener() {
          return ctx.goToTransactions();
        });
        \u0275\u0275element(3, "lucide-icon", 7);
        \u0275\u0275text(4, " Transactions ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, CashBookComponent_ng_container_5_Template, 7, 4, "ng-container", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 9)(7, "div", 10)(8, "app-date-input", 11);
        \u0275\u0275twoWayListener("ngModelChange", function CashBookComponent_Template_app_date_input_ngModelChange_8_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.selectedDate, $event) || (ctx.selectedDate = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function CashBookComponent_Template_app_date_input_ngModelChange_8_listener() {
          return ctx.loadCashBook();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 10)(10, "app-select", 12);
        \u0275\u0275twoWayListener("ngModelChange", function CashBookComponent_Template_app_select_ngModelChange_10_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.selectedAccountId, $event) || (ctx.selectedAccountId = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("ngModelChange", function CashBookComponent_Template_app_select_ngModelChange_10_listener() {
          return ctx.loadCashBook();
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 13)(12, "app-button", 14);
        \u0275\u0275listener("clicked", function CashBookComponent_Template_app_button_clicked_12_listener() {
          return ctx.setToday();
        });
        \u0275\u0275text(13, " Today ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "app-button", 14);
        \u0275\u0275listener("clicked", function CashBookComponent_Template_app_button_clicked_14_listener() {
          return ctx.setYesterday();
        });
        \u0275\u0275text(15, " Yesterday ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(16, CashBookComponent_Conditional_16_Template, 30, 16)(17, CashBookComponent_Conditional_17_Template, 1, 4, "app-data-table", 15);
        \u0275\u0275template(18, CashBookComponent_ng_template_18_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(20, CashBookComponent_ng_template_20_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(22, CashBookComponent_ng_template_22_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(24, CashBookComponent_ng_template_24_Template, 2, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_11_0;
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(8, _c4));
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedDate);
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.accountOptions())("allowEmpty", false);
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedAccountId);
        \u0275\u0275advance(6);
        \u0275\u0275conditional((tmp_11_0 = ctx.cashBook()) ? 16 : ctx.loading() ? 17 : -1, tmp_11_0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgControlStatus,
      NgModel,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      DateInputComponent,
      SelectComponent,
      DataTableComponent,
      EmptyStateComponent,
      BadgeComponent,
      TakaPipe,
      DateDmyPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.cb-filters[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.cb-filters__field[_ngcontent-%COMP%] {\n  min-width: 200px;\n  flex: 1 1 200px;\n  max-width: 280px;\n}\n.cb-filters__presets[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding-bottom: 2px;\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--in[_ngcontent-%COMP%], \n.cb-in[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n  font-variant-numeric: tabular-nums;\n}\n.cb-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.cb-mobile[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 768px) {\n  .cb-filters__field[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .cb-desktop[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .cb-mobile[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .cb-card[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .cb-card__top[_ngcontent-%COMP%] {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .cb-card__voucher[_ngcontent-%COMP%] {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .cb-card__account[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .cb-card__amount[_ngcontent-%COMP%] {\n    font-size: 15px;\n    font-weight: 600;\n    color: var(--color-ink);\n    font-variant-numeric: tabular-nums;\n  }\n  .cb-card__amount--in[_ngcontent-%COMP%] {\n    color: var(--color-positive);\n  }\n  .cb-card__meta[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: var(--space-2);\n  }\n  .cb-card__date[_ngcontent-%COMP%] {\n    font-size: 12px;\n    color: var(--color-muted);\n    margin-left: auto;\n  }\n  .cb-card__note[_ngcontent-%COMP%] {\n    font-size: 13px;\n    color: var(--color-muted);\n  }\n}\n@media (max-width: 420px) {\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=cash-book.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CashBookComponent, [{
    type: Component,
    args: [{ selector: "app-cash-book", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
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
    title="Daily cash book"
    subtitle="Opening balance, daily cash movements, and closing balance"
  >
    <app-button variant="secondary" (clicked)="goToTransactions()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      Transactions
    </app-button>

    <ng-container *appCan="['transactions', 'create']">
      <app-button variant="secondary" (clicked)="openQuickForm('out')">
        <lucide-icon [img]="ArrowUpRightIcon" [size]="16" />
        Cash out
      </app-button>
      <app-button variant="primary" (clicked)="openQuickForm('in')">
        <lucide-icon [img]="ArrowDownLeftIcon" [size]="16" />
        Cash in
      </app-button>
    </ng-container>
  </app-page-header>

  <div class="cb-filters">
    <div class="cb-filters__field">
      <app-date-input
        label="Date"
        [(ngModel)]="selectedDate"
        (ngModelChange)="loadCashBook()"
      />
    </div>

    <div class="cb-filters__field">
      <app-select
        label="Account"
        [options]="accountOptions()"
        [allowEmpty]="false"
        [(ngModel)]="selectedAccountId"
        (ngModelChange)="loadCashBook()"
      />
    </div>

    <div class="cb-filters__presets">
      <app-button variant="secondary" size="sm" (clicked)="setToday()">
        Today
      </app-button>
      <app-button variant="secondary" size="sm" (clicked)="setYesterday()">
        Yesterday
      </app-button>
    </div>
  </div>

  @if (cashBook(); as cb) {
    <div class="summary-strip" aria-label="Cash book summary">
      <div class="summary-strip__item">
        <span class="summary-strip__label">Opening balance</span>
        <span class="summary-strip__value">{{ cb.openingBalance | taka }}</span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Total in</span>
        <span class="summary-strip__value summary-strip__value--in">
          +{{ cb.totalIn | taka }}
        </span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Total out</span>
        <span class="summary-strip__value">
          -{{ cb.totalOut | taka }}
        </span>
      </div>
      <div class="summary-strip__item summary-strip__item--primary">
        <span class="summary-strip__label">Closing balance</span>
        <span class="summary-strip__value">{{ cb.closingBalance | taka }}</span>
      </div>
    </div>

    <div class="cb-desktop">
      <app-data-table
        [columns]="columns"
        [rows]="cb.lines"
        [loading]="loading()"
        emptyTitle="No movements on this date"
        emptyMessage="No posted transactions recorded for the selected date and account."
      />
    </div>

    <div class="cb-mobile" aria-label="Daily cash book entries">
      @if (!loading() && cb.lines.length === 0) {
        <app-empty-state
          title="No movements on this date"
          message="No posted transactions recorded for the selected date and account."
        />
      } @else {
        @for (line of cb.lines; track line._id) {
          <article class="cb-card">
            <div class="cb-card__top">
              <div>
                <div class="cb-card__voucher">{{ line.voucherNo }}</div>
                <div class="cb-card__account">{{ line.accountName }}</div>
              </div>
              <div
                class="cb-card__amount"
                [class.cb-card__amount--in]="line.direction === 'in'"
              >
                {{ line.direction === 'in' ? '+' : '-' }}{{ line.amount | taka }}
              </div>
            </div>

            <div class="cb-card__meta">
              <app-badge [tone]="line.isTransfer ? 'neutral' : line.direction === 'in' ? 'positive' : 'warning'">
                {{ getKindLabel(line) }}
              </app-badge>
              <app-badge [tone]="line.reconciled ? 'positive' : 'neutral'">
                {{ line.reconciled ? 'Reconciled' : 'Unmatched' }}
              </app-badge>
              <span class="cb-card__date">{{ line.date | dateDmy }}</span>
            </div>

            @if (formatLineNote(line)) {
              <div class="cb-card__note">
                {{ formatLineNote(line) }}
              </div>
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

  <ng-template #inAmountTpl let-row>
    @if (row.direction === 'in') {
      <span class="cb-in">+{{ formatTakaValue(row.amount) }}</span>
    } @else {
      <span class="cb-muted">\u2014</span>
    }
  </ng-template>

  <ng-template #outAmountTpl let-row>
    @if (row.direction === 'out') {
      <span>-{{ formatTakaValue(row.amount) }}</span>
    } @else {
      <span class="cb-muted">\u2014</span>
    }
  </ng-template>

  <ng-template #reconciledTpl let-row>
    <app-badge [tone]="row.reconciled ? 'positive' : 'neutral'">
      {{ row.reconciled ? 'Reconciled' : 'Unmatched' }}
    </app-badge>
  </ng-template>
</section>
`, styles: ["/* src/app/pages/transaction/cash-book/cash-book.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.cb-filters {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.cb-filters__field {\n  min-width: 200px;\n  flex: 1 1 200px;\n  max-width: 280px;\n}\n.cb-filters__presets {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding-bottom: 2px;\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.summary-strip__value--in,\n.cb-in {\n  color: var(--color-positive);\n  font-variant-numeric: tabular-nums;\n}\n.cb-muted {\n  color: var(--color-muted);\n}\n.cb-mobile {\n  display: none;\n}\n@media (max-width: 768px) {\n  .cb-filters__field {\n    max-width: none;\n  }\n  .summary-strip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .cb-desktop {\n    display: none;\n  }\n  .cb-mobile {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n  }\n  .cb-card {\n    display: flex;\n    flex-direction: column;\n    gap: var(--space-2);\n    padding: var(--space-3);\n    background: var(--color-surface);\n    border: var(--border-width) solid var(--color-border);\n    border-radius: var(--radius);\n  }\n  .cb-card__top {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: var(--space-2);\n  }\n  .cb-card__voucher {\n    font-size: 13px;\n    font-weight: 600;\n    color: var(--color-ink);\n  }\n  .cb-card__account {\n    font-size: 12px;\n    color: var(--color-muted);\n  }\n  .cb-card__amount {\n    font-size: 15px;\n    font-weight: 600;\n    color: var(--color-ink);\n    font-variant-numeric: tabular-nums;\n  }\n  .cb-card__amount--in {\n    color: var(--color-positive);\n  }\n  .cb-card__meta {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: var(--space-2);\n  }\n  .cb-card__date {\n    font-size: 12px;\n    color: var(--color-muted);\n    margin-left: auto;\n  }\n  .cb-card__note {\n    font-size: 13px;\n    color: var(--color-muted);\n  }\n}\n@media (max-width: 420px) {\n  .summary-strip {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=cash-book.component.css.map */\n"] }]
  }], null, { kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], inAmountTpl: [{
    type: ViewChild,
    args: ["inAmountTpl", { static: true }]
  }], outAmountTpl: [{
    type: ViewChild,
    args: ["outAmountTpl", { static: true }]
  }], reconciledTpl: [{
    type: ViewChild,
    args: ["reconciledTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CashBookComponent, { className: "CashBookComponent", filePath: "src/app/pages/transaction/cash-book/cash-book.component.ts", lineNumber: 73 });
})();
export {
  CashBookComponent
};
//# sourceMappingURL=chunk-DPSWVEWT.js.map
