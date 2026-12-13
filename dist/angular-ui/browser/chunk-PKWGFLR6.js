import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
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
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/account-balances/account-balances.component.ts
var _c0 = ["nameTpl"];
var _c1 = ["kindTpl"];
var _c2 = ["statusTpl"];
var _c3 = ["balanceTpl"];
var _c4 = () => [];
function AccountBalancesComponent_ng_template_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", row_r1.bankName, "", row_r1.bankName && row_r1.accountNumber ? " \xB7 " : "", "", row_r1.accountNumber, " ");
  }
}
function AccountBalancesComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, AccountBalancesComponent_ng_template_12_Conditional_3_Template, 2, 3, "span", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r1.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r1.bankName || row_r1.accountNumber ? 3 : -1);
  }
}
function AccountBalancesComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r2.kindTone(row_r2.kind));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.kindLabel(row_r2.kind));
  }
}
function AccountBalancesComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275property("tone", row_r4.isActive === false ? "neutral" : "positive");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.isActive === false ? "Inactive" : "Active", " ");
  }
}
function AccountBalancesComponent_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275classProp("balance-val--negative", row_r5.balance < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, row_r5.balance), " ");
  }
}
var AccountBalancesComponent = class _AccountBalancesComponent {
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
    this.totals = computed(() => {
      const res = this.result();
      if (!res) {
        return [];
      }
      return [
        { label: "Cash in hand", value: formatTaka(res.summaryByKind.cash) },
        { label: "Bank accounts", value: formatTaka(res.summaryByKind.bank) },
        { label: "Mobile banking", value: formatTaka(res.summaryByKind.mobile) },
        {
          label: "Total balance",
          value: formatTaka(res.totalBalance),
          tone: res.totalBalance < 0 ? "danger" : "default"
        }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      { key: "name", label: "Account", cellTemplate: this.nameTpl },
      { key: "kind", label: "Type", cellTemplate: this.kindTpl },
      { key: "isActive", label: "Status", cellTemplate: this.statusTpl },
      { key: "balance", label: "Balance", type: "money", cellTemplate: this.balanceTpl }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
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
    this.loading.set(true);
    this.reportService.getAccountBalances(query.to || void 0).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load account balances report");
      }
    });
  }
  static {
    this.\u0275fac = function AccountBalancesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccountBalancesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountBalancesComponent, selectors: [["app-account-balances"]], viewQuery: function AccountBalancesComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.nameTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.balanceTpl = _t.first);
      }
    }, decls: 20, vars: 7, consts: [["nameTpl", ""], ["kindTpl", ""], ["statusTpl", ""], ["balanceTpl", ""], ["title", "Account balances", "subtitle", "Cash, bank, and mobile account balances as of the selected end date", "defaultPreset", "today", "exportFilename", "account-balances-report", "trackByKey", "accountId", "emptyTitle", "No accounts found", "emptyMessage", "No cash, bank, or mobile accounts are configured.", 3, "queryChange", "showSearch", "totals", "columns", "rows", "loading", "exportDescriptor"], ["reportExtra", "", "aria-label", "Related cash and aging links", 1, "ab-links"], [1, "ab-links__label"], ["routerLink", "/money/aging", 1, "ab-link"], ["routerLink", "/reports/cash-flow", 1, "ab-link"], ["routerLink", "/money/statements", 1, "ab-link"], ["routerLink", "/money/reconciliation", 1, "ab-link"], [1, "acc-cell"], [1, "acc-cell__name"], [1, "acc-cell__sub"], [3, "tone"], [1, "balance-val"]], template: function AccountBalancesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 4);
        \u0275\u0275listener("queryChange", function AccountBalancesComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 5)(2, "span", 6);
        \u0275\u0275text(3, "Related:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "a", 7);
        \u0275\u0275text(5, "Receivable & payable aging");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "a", 8);
        \u0275\u0275text(7, "Cash flow");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "a", 9);
        \u0275\u0275text(9, "Account statements");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "a", 10);
        \u0275\u0275text(11, "Reconciliation");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(12, AccountBalancesComponent_ng_template_12_Template, 4, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(14, AccountBalancesComponent_ng_template_14_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(16, AccountBalancesComponent_ng_template_16_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(18, AccountBalancesComponent_ng_template_18_Template, 3, 5, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_7_0;
        let tmp_9_0;
        \u0275\u0275property("showSearch", false)("totals", ctx.totals())("columns", ctx.columns())("rows", ((tmp_7_0 = ctx.result()) == null ? null : tmp_7_0.accounts) ?? \u0275\u0275pureFunction0(6, _c4))("loading", ctx.loading())("exportDescriptor", ((tmp_9_0 = ctx.result()) == null ? null : tmp_9_0.export) ?? null);
      }
    }, dependencies: [CommonModule, RouterLink, ReportPageComponent, BadgeComponent, TakaPipe], styles: ["\n.ab-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n  font-size: 13px;\n}\n.ab-links__label[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.ab-link[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.ab-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.acc-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.acc-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.acc-cell__sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.balance-val[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.balance-val--negative[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=account-balances.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountBalancesComponent, [{
    type: Component,
    args: [{ selector: "app-account-balances", standalone: true, imports: [CommonModule, RouterLink, ReportPageComponent, BadgeComponent, TakaPipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Account balances"
      subtitle="Cash, bank, and mobile account balances as of the selected end date"
      defaultPreset="today"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.accounts ?? []"
      [loading]="loading()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="account-balances-report"
      trackByKey="accountId"
      emptyTitle="No accounts found"
      emptyMessage="No cash, bank, or mobile accounts are configured."
      (queryChange)="onQueryChange($event)"
    >
      <div reportExtra class="ab-links" aria-label="Related cash and aging links">
        <span class="ab-links__label">Related:</span>
        <a routerLink="/money/aging" class="ab-link">Receivable &amp; payable aging</a>
        <a routerLink="/reports/cash-flow" class="ab-link">Cash flow</a>
        <a routerLink="/money/statements" class="ab-link">Account statements</a>
        <a routerLink="/money/reconciliation" class="ab-link">Reconciliation</a>
      </div>
    </app-report-page>

    <ng-template #nameTpl let-row>
      <div class="acc-cell">
        <span class="acc-cell__name">{{ row.name }}</span>
        @if (row.bankName || row.accountNumber) {
          <span class="acc-cell__sub">
            {{ row.bankName }}{{ row.bankName && row.accountNumber ? ' \xB7 ' : '' }}{{ row.accountNumber }}
          </span>
        }
      </div>
    </ng-template>

    <ng-template #kindTpl let-row>
      <app-badge [tone]="kindTone(row.kind)">{{ kindLabel(row.kind) }}</app-badge>
    </ng-template>

    <ng-template #statusTpl let-row>
      <app-badge [tone]="row.isActive === false ? 'neutral' : 'positive'">
        {{ row.isActive === false ? 'Inactive' : 'Active' }}
      </app-badge>
    </ng-template>

    <ng-template #balanceTpl let-row>
      <span class="balance-val" [class.balance-val--negative]="row.balance < 0">
        {{ row.balance | taka }}
      </span>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;abff711b41bf2be50bb66082af1a3ab6af7725ea7a25850c3f92b67bba297dfa;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/account-balances/account-balances.component.ts */\n.ab-links {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n  font-size: 13px;\n}\n.ab-links__label {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.ab-link {\n  color: var(--color-accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.ab-link:hover {\n  text-decoration: underline;\n}\n.acc-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.acc-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.acc-cell__sub {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.balance-val {\n  font-variant-numeric: tabular-nums;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.balance-val--negative {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=account-balances.component.css.map */\n"] }]
  }], null, { nameTpl: [{
    type: ViewChild,
    args: ["nameTpl", { static: true }]
  }], kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], balanceTpl: [{
    type: ViewChild,
    args: ["balanceTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountBalancesComponent, { className: "AccountBalancesComponent", filePath: "src/app/pages/reports/account-balances/account-balances.component.ts", lineNumber: 139 });
})();
export {
  AccountBalancesComponent
};
//# sourceMappingURL=chunk-PKWGFLR6.js.map
