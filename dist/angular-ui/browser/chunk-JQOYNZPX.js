import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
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
  CommonModule,
  RouterLink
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/cash-flow/cash-flow.component.ts
var _c0 = ["kindTpl"];
var _c1 = ["closingTpl"];
var _c2 = () => [];
var _forTrack0 = ($index, $item) => $item.categoryId ?? $item.categoryName;
function CashFlowComponent_Conditional_15_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "No cash in transactions in this period.");
    \u0275\u0275elementEnd();
  }
}
function CashFlowComponent_Conditional_15_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "span", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 23);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 24);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", cat_r1.categoryName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", cat_r1.count, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 3, cat_r1.amount));
  }
}
function CashFlowComponent_Conditional_15_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275repeaterCreate(1, CashFlowComponent_Conditional_15_Conditional_9_For_2_Template, 8, 5, "div", 21, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(res_r2.cashIn);
  }
}
function CashFlowComponent_Conditional_15_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 17);
    \u0275\u0275text(1, "No cash out transactions in this period.");
    \u0275\u0275elementEnd();
  }
}
function CashFlowComponent_Conditional_15_Conditional_18_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "span", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 23);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 24);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", cat_r3.categoryName, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", cat_r3.count, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 3, cat_r3.amount));
  }
}
function CashFlowComponent_Conditional_15_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275repeaterCreate(1, CashFlowComponent_Conditional_15_Conditional_18_For_2_Template, 8, 5, "div", 21, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(res_r2.cashOut);
  }
}
function CashFlowComponent_Conditional_15_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275pipe(3, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const res_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" Internal transfers (", res_r2.transfers.count, "): In ", \u0275\u0275pipeBind1(2, 3, res_r2.transfers.transferIn), ", Out ", \u0275\u0275pipeBind1(3, 5, res_r2.transfers.transferOut), " \u2014 excluded from cash in/out totals. ");
  }
}
function CashFlowComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "section", 13)(2, "header", 14)(3, "span", 15);
    \u0275\u0275text(4, "Cash in by category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 16);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, CashFlowComponent_Conditional_15_Conditional_8_Template, 2, 0, "p", 17)(9, CashFlowComponent_Conditional_15_Conditional_9_Template, 3, 0, "div", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "section", 19)(11, "header", 14)(12, "span", 15);
    \u0275\u0275text(13, "Cash out by category");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 16);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, CashFlowComponent_Conditional_15_Conditional_17_Template, 2, 0, "p", 17)(18, CashFlowComponent_Conditional_15_Conditional_18_Template, 3, 0, "div", 18);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(19, CashFlowComponent_Conditional_15_Conditional_19_Template, 4, 7, "div", 20);
  }
  if (rf & 2) {
    const res_r2 = ctx;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, res_r2.totals.totalCashIn));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(res_r2.cashIn.length === 0 ? 8 : 9);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 7, res_r2.totals.totalCashOut));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(res_r2.cashOut.length === 0 ? 17 : 18);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(res_r2.transfers.count > 0 ? 19 : -1);
  }
}
function CashFlowComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r4.kindTone(row_r4.kind));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r4.kindLabel(row_r4.kind));
  }
}
function CashFlowComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275classProp("amount-num--negative", row_r6.closingBalance < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, row_r6.closingBalance), " ");
  }
}
function formatSignedTaka(value) {
  if (value === null || value === void 0 || Number.isNaN(value)) {
    return "\u09F3 0";
  }
  const rounded = Math.round(value);
  return rounded > 0 ? `+${formatTaka(rounded)}` : formatTaka(rounded);
}
var CashFlowComponent = class _CashFlowComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.accountService = inject(AccountService);
    this.uiService = inject(UiService);
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.result = signal(null, ...ngDevMode ? [{ debugName: "result" }] : (
      /* istanbul ignore next */
      []
    ));
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedAccount = signal("", ...ngDevMode ? [{ debugName: "selectedAccount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lastQuery = null;
    this.totals = computed(() => {
      const t = this.result()?.totals;
      if (!t) {
        return [];
      }
      return [
        { label: "Opening balance", value: formatTaka(t.openingBalance) },
        { label: "Total cash in", value: formatTaka(t.totalCashIn), tone: "positive" },
        { label: "Total cash out", value: formatTaka(t.totalCashOut) },
        {
          label: "Net cash flow",
          value: formatSignedTaka(t.netCashFlow),
          tone: t.netCashFlow < 0 ? "danger" : "default"
        },
        {
          label: "Closing balance",
          value: formatTaka(t.closingBalance),
          tone: t.closingBalance < 0 ? "danger" : "default"
        }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      { key: "name", label: "Account" },
      { key: "kind", label: "Type", cellTemplate: this.kindTpl },
      { key: "openingBalance", label: "Opening", type: "money" },
      { key: "cashIn", label: "Cash in", type: "money" },
      { key: "cashOut", label: "Cash out", type: "money" },
      { key: "transferIn", label: "Transfer in", type: "money" },
      { key: "transferOut", label: "Transfer out", type: "money" },
      {
        key: "closingBalance",
        label: "Closing",
        type: "money",
        cellTemplate: this.closingTpl
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.accountService.getAllAccounts({ page: 1, pageSize: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const items = res.data ?? [];
        this.accountOptions.set(items.map((a) => ({ label: a.name, value: a._id })));
      }
    });
  }
  kindLabel(kind) {
    switch (kind) {
      case "cash":
        return "Cash";
      case "bank":
        return "Bank";
      case "mobile":
        return "Mobile";
      default:
        return kind;
    }
  }
  kindTone(kind) {
    switch (kind) {
      case "bank":
        return "accent";
      case "mobile":
        return "warning";
      default:
        return "neutral";
    }
  }
  onQueryChange(query) {
    this.lastQuery = query;
    this.loadReport(query);
  }
  onAccountChange(value) {
    this.selectedAccount.set(value || "");
    if (this.lastQuery) {
      this.loadReport(this.lastQuery);
    }
  }
  loadReport(query) {
    this.loading.set(true);
    this.reportService.getCashFlow({
      from: query.from || void 0,
      to: query.to || void 0,
      account: this.selectedAccount() || void 0
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load cash flow report");
      }
    });
  }
  static {
    this.\u0275fac = function CashFlowComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CashFlowComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CashFlowComponent, selectors: [["app-cash-flow"]], viewQuery: function CashFlowComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.closingTpl = _t.first);
      }
    }, decls: 20, vars: 11, consts: [["kindTpl", ""], ["closingTpl", ""], ["title", "Cash flow", "subtitle", "Cash in and out by category, transfers, and opening/closing balance per account", "exportFilename", "cash-flow-report", "trackByKey", "accountId", "emptyTitle", "No cash flow data", "emptyMessage", "No posted transactions found for the selected period.", 3, "queryChange", "showSearch", "totals", "columns", "rows", "loading", "exportDescriptor"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Account", "placeholder", "All accounts", 3, "valueChange", "allowEmpty", "options", "value"], ["reportExtra", "", 1, "cf-extra"], ["aria-label", "Related cash and aging reports", 1, "cf-links"], [1, "cf-links__label"], ["routerLink", "/money/aging", 1, "cf-link"], ["routerLink", "/money/cash-book", 1, "cf-link"], ["routerLink", "/money/statements", 1, "cf-link"], ["routerLink", "/reports/account-balances", 1, "cf-link"], [1, "cf-categories"], ["aria-label", "Cash in by category", 1, "cf-panel"], [1, "cf-panel__header"], [1, "cf-panel__title"], [1, "cf-panel__total"], [1, "cf-panel__empty"], [1, "cf-panel__list"], ["aria-label", "Cash out by category", 1, "cf-panel"], [1, "cf-transfers-note"], [1, "cf-cat-row"], [1, "cf-cat-row__name"], [1, "cf-cat-row__count"], [1, "cf-cat-row__amount"], [3, "tone"], [1, "amount-num"]], template: function CashFlowComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 2);
        \u0275\u0275listener("queryChange", function CashFlowComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 3)(2, "app-select", 4);
        \u0275\u0275listener("valueChange", function CashFlowComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onAccountChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(3, "div", 5)(4, "div", 6)(5, "span", 7);
        \u0275\u0275text(6, "Related:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "a", 8);
        \u0275\u0275text(8, "Receivable & payable aging");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "a", 9);
        \u0275\u0275text(10, "Daily cash book");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "a", 10);
        \u0275\u0275text(12, "Account statements");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "a", 11);
        \u0275\u0275text(14, "Account balances");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(15, CashFlowComponent_Conditional_15_Template, 20, 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(16, CashFlowComponent_ng_template_16_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(18, CashFlowComponent_ng_template_18_Template, 3, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_5_0;
        let tmp_7_0;
        let tmp_11_0;
        \u0275\u0275property("showSearch", false)("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_5_0 = ctx.result()) == null ? null : tmp_5_0.accounts) ?? \u0275\u0275pureFunction0(10, _c2))("loading", ctx.loading())("exportDescriptor", ((tmp_7_0 = ctx.result()) == null ? null : tmp_7_0.export) ?? null);
        \u0275\u0275advance(2);
        \u0275\u0275property("allowEmpty", true)("options", ctx.accountOptions())("value", ctx.selectedAccount());
        \u0275\u0275advance(13);
        \u0275\u0275conditional((tmp_11_0 = ctx.result()) ? 15 : -1, tmp_11_0);
      }
    }, dependencies: [
      CommonModule,
      RouterLink,
      ReportPageComponent,
      SelectComponent,
      BadgeComponent,
      TakaPipe
    ], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 210px;\n  flex: 0 0 auto;\n}\n.cf-extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cf-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n  font-size: 13px;\n}\n.cf-links__label[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.cf-link[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.cf-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.cf-categories[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n.cf-panel[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 12px 14px;\n}\n.cf-panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  padding-bottom: 8px;\n  margin-bottom: 8px;\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.cf-panel__title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.cf-panel__total[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.cf-panel__empty[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.cf-panel__list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.cf-cat-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 12px;\n  font-size: 13px;\n}\n.cf-cat-row__name[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.cf-cat-row__count[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 12px;\n}\n.cf-cat-row__amount[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.cf-transfers-note[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.amount-num[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n}\n.amount-num--negative[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 768px) {\n  .cf-categories[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=cash-flow.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CashFlowComponent, [{
    type: Component,
    args: [{ selector: "app-cash-flow", standalone: true, imports: [
      CommonModule,
      RouterLink,
      ReportPageComponent,
      SelectComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Cash flow"
      subtitle="Cash in and out by category, transfers, and opening/closing balance per account"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.accounts ?? []"
      [loading]="loading()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="cash-flow-report"
      trackByKey="accountId"
      emptyTitle="No cash flow data"
      emptyMessage="No posted transactions found for the selected period."
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Account"
          placeholder="All accounts"
          [allowEmpty]="true"
          [options]="accountOptions()"
          [value]="selectedAccount()"
          (valueChange)="onAccountChange($event)"
        />
      </div>

      <div reportExtra class="cf-extra">
        <div class="cf-links" aria-label="Related cash and aging reports">
          <span class="cf-links__label">Related:</span>
          <a routerLink="/money/aging" class="cf-link">Receivable &amp; payable aging</a>
          <a routerLink="/money/cash-book" class="cf-link">Daily cash book</a>
          <a routerLink="/money/statements" class="cf-link">Account statements</a>
          <a routerLink="/reports/account-balances" class="cf-link">Account balances</a>
        </div>

        @if (result(); as res) {
          <div class="cf-categories">
            <section class="cf-panel" aria-label="Cash in by category">
              <header class="cf-panel__header">
                <span class="cf-panel__title">Cash in by category</span>
                <span class="cf-panel__total">{{ res.totals.totalCashIn | taka }}</span>
              </header>
              @if (res.cashIn.length === 0) {
                <p class="cf-panel__empty">No cash in transactions in this period.</p>
              } @else {
                <div class="cf-panel__list">
                  @for (cat of res.cashIn; track cat.categoryId ?? cat.categoryName) {
                    <div class="cf-cat-row">
                      <span class="cf-cat-row__name">
                        {{ cat.categoryName }}
                        <span class="cf-cat-row__count">({{ cat.count }})</span>
                      </span>
                      <span class="cf-cat-row__amount">{{ cat.amount | taka }}</span>
                    </div>
                  }
                </div>
              }
            </section>

            <section class="cf-panel" aria-label="Cash out by category">
              <header class="cf-panel__header">
                <span class="cf-panel__title">Cash out by category</span>
                <span class="cf-panel__total">{{ res.totals.totalCashOut | taka }}</span>
              </header>
              @if (res.cashOut.length === 0) {
                <p class="cf-panel__empty">No cash out transactions in this period.</p>
              } @else {
                <div class="cf-panel__list">
                  @for (cat of res.cashOut; track cat.categoryId ?? cat.categoryName) {
                    <div class="cf-cat-row">
                      <span class="cf-cat-row__name">
                        {{ cat.categoryName }}
                        <span class="cf-cat-row__count">({{ cat.count }})</span>
                      </span>
                      <span class="cf-cat-row__amount">{{ cat.amount | taka }}</span>
                    </div>
                  }
                </div>
              }
            </section>
          </div>

          @if (res.transfers.count > 0) {
            <div class="cf-transfers-note">
              Internal transfers ({{ res.transfers.count }}):
              In {{ res.transfers.transferIn | taka }},
              Out {{ res.transfers.transferOut | taka }} \u2014 excluded from cash in/out totals.
            </div>
          }
        }
      </div>
    </app-report-page>

    <ng-template #kindTpl let-row>
      <app-badge [tone]="kindTone(row.kind)">{{ kindLabel(row.kind) }}</app-badge>
    </ng-template>

    <ng-template #closingTpl let-row>
      <span class="amount-num" [class.amount-num--negative]="row.closingBalance < 0">
        {{ row.closingBalance | taka }}
      </span>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;5cebd58e46f32052d4da6d6effc0c5bd75006ef7cc163577025aecc29b7c7afa;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/cash-flow/cash-flow.component.ts */\n.report-filter-slot {\n  width: 210px;\n  flex: 0 0 auto;\n}\n.cf-extra {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.cf-links {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n  font-size: 13px;\n}\n.cf-links__label {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.cf-link {\n  color: var(--color-accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.cf-link:hover {\n  text-decoration: underline;\n}\n.cf-categories {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n.cf-panel {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  padding: 12px 14px;\n}\n.cf-panel__header {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  padding-bottom: 8px;\n  margin-bottom: 8px;\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.cf-panel__title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.cf-panel__total {\n  font-size: 14px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.cf-panel__empty {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.cf-panel__list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.cf-cat-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 12px;\n  font-size: 13px;\n}\n.cf-cat-row__name {\n  color: var(--color-ink);\n}\n.cf-cat-row__count {\n  color: var(--color-muted);\n  font-size: 12px;\n}\n.cf-cat-row__amount {\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.cf-transfers-note {\n  padding: 8px 12px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.amount-num {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n}\n.amount-num--negative {\n  color: var(--color-danger);\n}\n@media (max-width: 768px) {\n  .cf-categories {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=cash-flow.component.css.map */\n"] }]
  }], null, { kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], closingTpl: [{
    type: ViewChild,
    args: ["closingTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CashFlowComponent, { className: "CashFlowComponent", filePath: "src/app/pages/reports/cash-flow/cash-flow.component.ts", lineNumber: 287 });
})();
export {
  CashFlowComponent
};
//# sourceMappingURL=chunk-JQOYNZPX.js.map
