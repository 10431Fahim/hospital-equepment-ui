import {
  ReportService
} from "./chunk-RETJP4NI.js";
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

// src/app/pages/reports/business-position/business-position.component.ts
var _c0 = ["sectionTpl"];
var _c1 = ["itemTpl"];
var _c2 = ["amountTpl"];
var _c3 = () => ({ tab: "payable" });
function BusinessPositionComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("As of ", ctx.slice(0, 10));
  }
}
function BusinessPositionComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275classProp("bp-strong", row_r1.kind !== "item");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r1.section, " ");
  }
}
function BusinessPositionComponent_ng_template_19_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 15);
    \u0275\u0275text(1, "View aging");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", row_r2.link);
  }
}
function BusinessPositionComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, BusinessPositionComponent_ng_template_19_Conditional_3_Template, 2, 1, "a", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275classProp("bp-strong", row_r2.kind !== "item");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r2.item);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r2.link ? 3 : -1);
  }
}
function BusinessPositionComponent_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bp-strong", row_r3.kind !== "item")("bp-negative", row_r3.isNet && row_r3.amount < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r3.isNet ? ctx_r3.formatSigned(row_r3.amount) : ctx_r3.formatMoney(row_r3.amount), " ");
  }
}
function formatSignedTaka(value) {
  if (value === null || value === void 0 || Number.isNaN(value)) {
    return "\u09F3 0";
  }
  const rounded = Math.round(value);
  return rounded > 0 ? `+${formatTaka(rounded)}` : formatTaka(rounded);
}
var BusinessPositionComponent = class _BusinessPositionComponent {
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
        { label: "Cash & bank", value: formatTaka(res.cashAndBank.totalCashAndBank) },
        { label: "Receivables", value: formatTaka(res.receivables.totalReceivables) },
        { label: "Stock value", value: formatTaka(res.stock.totalValue) },
        { label: "Payables", value: formatTaka(res.payables.totalPayables) },
        {
          label: "Net business position",
          value: formatSignedTaka(res.netBusinessPosition),
          tone: res.netBusinessPosition < 0 ? "danger" : "default"
        }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      { key: "section", label: "Section", cellTemplate: this.sectionTpl, width: "160px" },
      { key: "item", label: "Item", cellTemplate: this.itemTpl },
      { key: "amount", label: "Amount", align: "right", cellTemplate: this.amountTpl }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
    this.positionRows = computed(() => {
      const res = this.result();
      if (!res) {
        return [];
      }
      return [
        {
          key: "cash",
          section: "Cash & bank",
          item: "Cash in hand",
          amount: res.cashAndBank.cashBalance,
          kind: "item"
        },
        {
          key: "bank",
          section: "Cash & bank",
          item: "Bank accounts",
          amount: res.cashAndBank.bankBalance,
          kind: "item"
        },
        {
          key: "mobile",
          section: "Cash & bank",
          item: "Mobile banking",
          amount: res.cashAndBank.mobileBalance,
          kind: "item"
        },
        {
          key: "cashTotal",
          section: "Cash & bank",
          item: "Total cash & bank",
          amount: res.cashAndBank.totalCashAndBank,
          kind: "subtotal"
        },
        {
          key: "receivables",
          section: "Receivables",
          item: "Hospital receivables",
          amount: res.receivables.hospitals,
          kind: "item",
          link: "/money/aging"
        },
        {
          key: "stock",
          section: "Stock",
          item: `Stock value (${res.stock.lotCount} lots, ${res.stock.totalUnits} units)`,
          amount: res.stock.totalValue,
          kind: "item"
        },
        {
          key: "totalAssets",
          section: "Assets",
          item: "Total assets (cash + receivables + stock)",
          amount: res.totalAssets,
          kind: "subtotal"
        },
        {
          key: "supPayable",
          section: "Payables",
          item: "Supplier payables",
          amount: -res.payables.suppliers,
          kind: "item",
          link: "/money/aging"
        },
        {
          key: "docPayable",
          section: "Payables",
          item: "Doctor payables",
          amount: -res.payables.doctors,
          kind: "item"
        },
        {
          key: "techPayable",
          section: "Payables",
          item: "Technician payables",
          amount: -res.payables.technicians,
          kind: "item"
        },
        {
          key: "totalPayables",
          section: "Payables",
          item: "Total payables",
          amount: -res.totalLiabilities,
          kind: "subtotal"
        },
        {
          key: "netPosition",
          section: "Summary",
          item: "Net business position (management summary)",
          amount: res.netBusinessPosition,
          kind: "total",
          isNet: true
        }
      ];
    }, ...ngDevMode ? [{ debugName: "positionRows" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  formatMoney(value) {
    return formatTaka(value);
  }
  formatSigned(value) {
    return formatSignedTaka(value);
  }
  onQueryChange(query) {
    this.loading.set(true);
    this.reportService.getBusinessPosition(query.to || void 0).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load business position summary");
      }
    });
  }
  static {
    this.\u0275fac = function BusinessPositionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BusinessPositionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BusinessPositionComponent, selectors: [["app-business-position"]], viewQuery: function BusinessPositionComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sectionTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.itemTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.amountTpl = _t.first);
      }
    }, decls: 23, vars: 9, consts: [["sectionTpl", ""], ["itemTpl", ""], ["amountTpl", ""], ["title", "Business position", "subtitle", "Management summary, not an audited balance sheet", "defaultPreset", "today", "exportFilename", "business-position-summary", "trackByKey", "key", "emptyTitle", "No position data", "emptyMessage", "Unable to calculate business position for the selected date.", 3, "queryChange", "showSearch", "totals", "columns", "rows", "loading", "exportDescriptor"], ["reportExtra", "", 1, "bp-extra"], ["role", "note", 1, "bp-disclaimer"], [1, "bp-disclaimer__date"], ["aria-label", "Aging and cash detail links", 1, "bp-links"], [1, "bp-links__label"], ["routerLink", "/money/aging", 1, "bp-link"], ["routerLink", "/money/aging", 1, "bp-link", 3, "queryParams"], ["routerLink", "/reports/account-balances", 1, "bp-link"], ["routerLink", "/stock/lots", 1, "bp-link"], [1, "bp-section"], [1, "bp-item"], [1, "bp-inline-link", 3, "routerLink"], [1, "bp-amount"]], template: function BusinessPositionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 3);
        \u0275\u0275listener("queryChange", function BusinessPositionComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 4)(2, "div", 5)(3, "strong");
        \u0275\u0275text(4, "Management summary, not an audited balance sheet.");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, BusinessPositionComponent_Conditional_5_Template, 2, 1, "span", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 7)(7, "span", 8);
        \u0275\u0275text(8, "Drill down:");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "a", 9);
        \u0275\u0275text(10, "Receivable aging");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "a", 10);
        \u0275\u0275text(12, "Payable aging");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "a", 11);
        \u0275\u0275text(14, "Account balances");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "a", 12);
        \u0275\u0275text(16, "Stock lots");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(17, BusinessPositionComponent_ng_template_17_Template, 2, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(19, BusinessPositionComponent_ng_template_19_Template, 4, 4, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(21, BusinessPositionComponent_ng_template_21_Template, 2, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        let tmp_8_0;
        let tmp_9_0;
        \u0275\u0275property("showSearch", false)("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.positionRows())("loading", ctx.loading())("exportDescriptor", ((tmp_8_0 = ctx.result()) == null ? null : tmp_8_0.export) ?? null);
        \u0275\u0275advance(5);
        \u0275\u0275conditional((tmp_9_0 = (tmp_9_0 = ctx.result()) == null ? null : tmp_9_0.asOfDate) ? 5 : -1, tmp_9_0);
        \u0275\u0275advance(6);
        \u0275\u0275property("queryParams", \u0275\u0275pureFunction0(8, _c3));
      }
    }, dependencies: [CommonModule, RouterLink, ReportPageComponent], styles: ["\n.bp-extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.bp-disclaimer[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.bp-disclaimer__date[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.bp-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n  font-size: 13px;\n}\n.bp-links__label[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.bp-link[_ngcontent-%COMP%], \n.bp-inline-link[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.bp-inline-link[_ngcontent-%COMP%] {\n  font-size: 12px;\n  margin-left: 8px;\n}\n.bp-link[_ngcontent-%COMP%]:hover, \n.bp-inline-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.bp-section[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.bp-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  color: var(--color-ink);\n}\n.bp-amount[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.bp-strong[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.bp-negative[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=business-position.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BusinessPositionComponent, [{
    type: Component,
    args: [{ selector: "app-business-position", standalone: true, imports: [CommonModule, RouterLink, ReportPageComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <app-report-page
      title="Business position"
      subtitle="Management summary, not an audited balance sheet"
      defaultPreset="today"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="positionRows()"
      [loading]="loading()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="business-position-summary"
      trackByKey="key"
      emptyTitle="No position data"
      emptyMessage="Unable to calculate business position for the selected date."
      (queryChange)="onQueryChange($event)"
    >
      <div reportExtra class="bp-extra">
        <div class="bp-disclaimer" role="note">
          <strong>Management summary, not an audited balance sheet.</strong>
          @if (result()?.asOfDate; as asOf) {
            <span class="bp-disclaimer__date">As of {{ asOf.slice(0, 10) }}</span>
          }
        </div>

        <div class="bp-links" aria-label="Aging and cash detail links">
          <span class="bp-links__label">Drill down:</span>
          <a routerLink="/money/aging" class="bp-link">Receivable aging</a>
          <a routerLink="/money/aging" [queryParams]="{ tab: 'payable' }" class="bp-link">Payable aging</a>
          <a routerLink="/reports/account-balances" class="bp-link">Account balances</a>
          <a routerLink="/stock/lots" class="bp-link">Stock lots</a>
        </div>
      </div>
    </app-report-page>

    <ng-template #sectionTpl let-row>
      <span class="bp-section" [class.bp-strong]="row.kind !== 'item'">
        {{ row.section }}
      </span>
    </ng-template>

    <ng-template #itemTpl let-row>
      <div class="bp-item" [class.bp-strong]="row.kind !== 'item'">
        <span>{{ row.item }}</span>
        @if (row.link) {
          <a [routerLink]="row.link" class="bp-inline-link">View aging</a>
        }
      </div>
    </ng-template>

    <ng-template #amountTpl let-row>
      <span
        class="bp-amount"
        [class.bp-strong]="row.kind !== 'item'"
        [class.bp-negative]="row.isNet && row.amount < 0"
      >
        {{ row.isNet ? formatSigned(row.amount) : formatMoney(row.amount) }}
      </span>
    </ng-template>
  `, styles: ["/* angular:styles/component:scss;7dbd0f4981d45f3e3ea2450a3d15ae43c1ef620b9638998be4997a0503164de5;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/business-position/business-position.component.ts */\n.bp-extra {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.bp-disclaimer {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-sm);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.bp-disclaimer__date {\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.bp-links {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n  font-size: 13px;\n}\n.bp-links__label {\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.bp-link,\n.bp-inline-link {\n  color: var(--color-accent);\n  text-decoration: none;\n  font-weight: 500;\n}\n.bp-inline-link {\n  font-size: 12px;\n  margin-left: 8px;\n}\n.bp-link:hover,\n.bp-inline-link:hover {\n  text-decoration: underline;\n}\n.bp-section {\n  color: var(--color-muted);\n}\n.bp-item {\n  display: flex;\n  align-items: baseline;\n  color: var(--color-ink);\n}\n.bp-amount {\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.bp-strong {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.bp-negative {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=business-position.component.css.map */\n"] }]
  }], null, { sectionTpl: [{
    type: ViewChild,
    args: ["sectionTpl", { static: true }]
  }], itemTpl: [{
    type: ViewChild,
    args: ["itemTpl", { static: true }]
  }], amountTpl: [{
    type: ViewChild,
    args: ["amountTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BusinessPositionComponent, { className: "BusinessPositionComponent", filePath: "src/app/pages/reports/business-position/business-position.component.ts", lineNumber: 188 });
})();
export {
  BusinessPositionComponent
};
//# sourceMappingURL=chunk-4PFCDM2U.js.map
