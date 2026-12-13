import {
  ReportService
} from "./chunk-RETJP4NI.js";
import {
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
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
  __spreadValues,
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
  ɵɵqueryRefresh,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/reports/profit-loss/profit-loss.component.ts
var _c0 = ["lineTpl"];
var _c1 = ["currentTpl"];
var _c2 = ["previousTpl"];
var _c3 = ["varianceTpl"];
var _c4 = ["ytdTpl"];
var _c5 = ["monthTpl"];
function ProfitLossComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.warningCount());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", ctx_r0.warningCount() === 1 ? "case has" : "cases have", " missing lot cost and ", ctx_r0.warningCount() === 1 ? "is" : "are", " excluded from cost of items sold. ");
  }
}
function ProfitLossComponent_ng_template_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r2.note);
  }
}
function ProfitLossComponent_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ProfitLossComponent_ng_template_6_Conditional_3_Template, 2, 1, "span", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275classProp("pl-line--indent", row_r2.kind === "expense")("pl-line--subtotal", row_r2.kind === "subtotal")("pl-line--total", row_r2.kind === "total");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r2.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r2.note ? 3 : -1);
  }
}
function ProfitLossComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("pl-amount--bold", row_r3.kind === "subtotal" || row_r3.kind === "total")("pl-amount--negative", ctx_r0.isNegativeProfit(row_r3, row_r3.current));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatRowAmount(row_r3, row_r3.current), " ");
  }
}
function ProfitLossComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("pl-amount--bold", row_r4.kind === "subtotal" || row_r4.kind === "total")("pl-amount--negative", ctx_r0.isNegativeProfit(row_r4, row_r4.previous));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatRowAmount(row_r4, row_r4.previous), " ");
  }
}
function ProfitLossComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("pl-amount--bold", row_r5.kind === "subtotal" || row_r5.kind === "total")("pl-amount--negative", (row_r5.variance ?? 0) < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatSignedAmount(row_r5.variance), " ");
  }
}
function ProfitLossComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("pl-amount--bold", row_r6.kind === "subtotal" || row_r6.kind === "total")("pl-amount--negative", ctx_r0.isNegativeProfit(row_r6, row_r6.ytd));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatRowAmount(row_r6, row_r6.ytd), " ");
  }
}
function ProfitLossComponent_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const col_r8 = ctx.column;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("pl-amount--bold", row_r7.kind === "subtotal" || row_r7.kind === "total")("pl-amount--negative", ctx_r0.isNegativeProfit(row_r7, row_r7[col_r8.key]));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.formatRowAmount(row_r7, row_r7[col_r8.key]), " ");
  }
}
var COMPARE_OPTIONS = [
  { label: "Month by month", value: "month-by-month" },
  { label: "Previous period", value: "previous-period" },
  { label: "No comparison", value: "none" }
];
var YTD_OPTIONS = [
  { label: "Include YTD", value: "yes" },
  { label: "Hide YTD", value: "no" }
];
function formatSignedTaka(value) {
  if (value === null || value === void 0 || Number.isNaN(value)) {
    return "\u2014";
  }
  const rounded = Math.round(value);
  if (rounded > 0) {
    return `+${formatTaka(rounded)}`;
  }
  return formatTaka(rounded);
}
var ProfitLossComponent = class _ProfitLossComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.reportService = inject(ReportService);
    this.uiService = inject(UiService);
    this.compareOptions = COMPARE_OPTIONS;
    this.ytdOptions = YTD_OPTIONS;
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.result = signal(null, ...ngDevMode ? [{ debugName: "result" }] : (
      /* istanbul ignore next */
      []
    ));
    this.compareMode = signal("month-by-month", ...ngDevMode ? [{ debugName: "compareMode" }] : (
      /* istanbul ignore next */
      []
    ));
    this.includeYtd = signal(true, ...ngDevMode ? [{ debugName: "includeYtd" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lastQuery = null;
    this.warningCount = computed(() => this.result()?.current.casesWithoutCostCount ?? 0, ...ngDevMode ? [{ debugName: "warningCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totals = computed(() => {
      const cur = this.result()?.current;
      if (!cur) {
        return [];
      }
      return [
        { label: "Sales (gross)", value: formatTaka(cur.salesGross) },
        { label: "Net sales", value: formatTaka(cur.netSales) },
        {
          label: "Gross profit",
          value: formatSignedTaka(cur.grossProfit),
          sublabel: `${cur.grossMarginPercent.toFixed(1)}% margin`,
          tone: cur.grossProfit < 0 ? "danger" : "default"
        },
        {
          label: "Contribution",
          value: formatSignedTaka(cur.contribution),
          tone: cur.contribution < 0 ? "danger" : "default"
        },
        {
          label: cur.netProfit < 0 ? "Net loss" : "Net profit",
          value: formatSignedTaka(cur.netProfit),
          sublabel: `${cur.netMarginPercent.toFixed(1)}% margin`,
          tone: cur.netProfit < 0 ? "danger" : "default"
        }
      ];
    }, ...ngDevMode ? [{ debugName: "totals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.monthEntries = computed(() => {
      const res = this.result();
      if (!res || res.compare !== "month-by-month") {
        return [];
      }
      return res.months ?? [];
    }, ...ngDevMode ? [{ debugName: "monthEntries" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => {
      const res = this.result();
      const cols = [
        { key: "label", label: "Line item", cellTemplate: this.lineTpl },
        {
          key: "current",
          label: "Selected period",
          align: "right",
          cellTemplate: this.currentTpl
        }
      ];
      if (res?.compare === "previous-period" && res.previous) {
        cols.push({
          key: "previous",
          label: "Previous period",
          align: "right",
          cellTemplate: this.previousTpl
        }, {
          key: "variance",
          label: "Change",
          align: "right",
          cellTemplate: this.varianceTpl
        });
      }
      for (const month of this.monthEntries()) {
        cols.push({
          key: `month_${month.key}`,
          label: month.label,
          align: "right",
          cellTemplate: this.monthTpl
        });
      }
      if (res?.ytd) {
        cols.push({
          key: "ytd",
          label: "Year to date",
          align: "right",
          cellTemplate: this.ytdTpl
        });
      }
      return cols;
    }, ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
    this.waterfallRows = computed(() => {
      const res = this.result();
      if (!res) {
        return [];
      }
      const cur = res.current;
      const prev = res.previous;
      const ytd = res.ytd?.statement;
      const months = this.monthEntries();
      const makeRow = (key, label, kind, getter, options) => {
        const sign = options?.negate ? -1 : 1;
        const curVal = sign * getter(cur);
        const prevVal = prev ? sign * getter(prev) : void 0;
        const row = __spreadValues(__spreadValues({
          key,
          label,
          note: options?.note,
          kind,
          isProfitLine: options?.isProfitLine ?? false,
          current: curVal
        }, prevVal !== void 0 ? { previous: prevVal, variance: curVal - prevVal } : {}), ytd ? { ytd: sign * getter(ytd) } : {});
        for (const m of months) {
          row[`month_${m.key}`] = sign * getter(m.statement);
        }
        return row;
      };
      const expenseCategories = /* @__PURE__ */ new Map();
      const collectExpenses = (s) => {
        if (!s)
          return;
        for (const line of s.expensesByCategory) {
          if (!expenseCategories.has(line.categoryId)) {
            expenseCategories.set(line.categoryId, line.categoryName);
          }
        }
      };
      collectExpenses(cur);
      collectExpenses(prev);
      collectExpenses(ytd);
      for (const m of months) {
        collectExpenses(m.statement);
      }
      const getExpenseAmount = (s, categoryId) => s.expensesByCategory.find((e) => e.categoryId === categoryId)?.amount ?? 0;
      const rows = [
        makeRow("salesGross", "Sales (gross)", "item", (s) => s.salesGross, {
          note: `${cur.caseCount} cases`
        }),
        makeRow("doctorDiscount", "Less: Discounts", "deduction", (s) => s.doctorDiscount, {
          negate: true
        }),
        makeRow("patientPartyLess", "Less: Patient party less", "deduction", (s) => s.patientPartyLess, { negate: true }),
        makeRow("hospitalCharges", "Less: Hospital charges", "deduction", (s) => s.hospitalCharges, { negate: true }),
        makeRow("netSales", "Net sales", "subtotal", (s) => s.netSales),
        makeRow("costOfItemsSold", "Less: Cost of items sold", "deduction", (s) => s.costOfItemsSold, { negate: true }),
        makeRow("grossProfit", "Gross profit", "subtotal", (s) => s.grossProfit, {
          isProfitLine: true,
          note: `${cur.grossMarginPercent.toFixed(1)}%`
        }),
        makeRow("doctorPay", "Less: Doctor pay", "deduction", (s) => s.doctorPay, {
          negate: true
        }),
        makeRow("technicianPay", "Less: Technician pay", "deduction", (s) => s.technicianPay, { negate: true }),
        makeRow("contribution", "Contribution", "subtotal", (s) => s.contribution, {
          isProfitLine: true
        })
      ];
      for (const [catId, catName] of expenseCategories.entries()) {
        rows.push(makeRow(`exp_${catId}`, catName, "expense", (s) => getExpenseAmount(s, catId), { negate: true }));
      }
      const hasWriteOffs = cur.writeOffLoss > 0 || (prev?.writeOffLoss ?? 0) > 0 || (ytd?.writeOffLoss ?? 0) > 0 || months.some((m) => m.statement.writeOffLoss > 0);
      if (hasWriteOffs) {
        rows.push(makeRow("writeOffLoss", "Stock write-off loss", "expense", (s) => s.writeOffLoss, {
          negate: true
        }));
      }
      rows.push(makeRow("totalExpenses", "Less: Total expenses", "deduction", (s) => s.totalExpenses + s.writeOffLoss, { negate: true }), makeRow("netProfit", "Net profit or loss", "total", (s) => s.netProfit, {
        isProfitLine: true,
        note: `${cur.netMarginPercent.toFixed(1)}%`
      }));
      return rows;
    }, ...ngDevMode ? [{ debugName: "waterfallRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.exportDescriptor = computed(() => {
      const res = this.result();
      const rows = this.waterfallRows();
      if (!res || rows.length === 0) {
        return null;
      }
      const exportCols = this.columns().map((c) => ({
        key: c.key,
        label: c.label,
        type: c.key === "label" ? "text" : "currency",
        align: c.key === "label" ? "left" : "right"
      }));
      return {
        title: "Profit and Loss Statement",
        subtitle: `${res.range.from.slice(0, 10)} to ${res.range.to.slice(0, 10)}`,
        columns: exportCols,
        rows: rows.map((row) => {
          const out = { label: row.label };
          for (const col of exportCols) {
            if (col.key !== "label") {
              out[col.key] = row[col.key] ?? 0;
            }
          }
          return out;
        })
      };
    }, ...ngDevMode ? [{ debugName: "exportDescriptor" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  onQueryChange(query) {
    this.lastQuery = query;
    this.loadReport(query);
  }
  onCompareChange(value) {
    this.compareMode.set(value || "month-by-month");
    if (this.lastQuery) {
      this.loadReport(this.lastQuery);
    }
  }
  onYtdChange(value) {
    this.includeYtd.set(value !== "no");
    if (this.lastQuery) {
      this.loadReport(this.lastQuery);
    }
  }
  formatRowAmount(row, value) {
    const num = typeof value === "number" ? value : Number(value);
    if (Number.isNaN(num)) {
      return "\u2014";
    }
    if (row.isProfitLine) {
      return formatSignedTaka(num);
    }
    return formatTaka(num);
  }
  formatSignedAmount(value) {
    const num = typeof value === "number" ? value : Number(value);
    return formatSignedTaka(Number.isNaN(num) ? null : num);
  }
  isNegativeProfit(row, value) {
    const num = typeof value === "number" ? value : Number(value);
    return !Number.isNaN(num) && row.isProfitLine === true && num < 0;
  }
  loadReport(query) {
    this.loading.set(true);
    this.reportService.getProfitLoss({
      from: query.from || void 0,
      to: query.to || void 0,
      compare: this.compareMode(),
      ytd: this.includeYtd()
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.result.set(res.data ?? null);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message ?? "Failed to load profit and loss report");
      }
    });
  }
  static {
    this.\u0275fac = function ProfitLossComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProfitLossComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfitLossComponent, selectors: [["app-profit-loss"]], viewQuery: function ProfitLossComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7)(_c4, 7)(_c5, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.lineTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.currentTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.previousTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.varianceTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.ytdTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.monthTpl = _t.first);
      }
    }, decls: 18, vars: 11, consts: [["lineTpl", ""], ["currentTpl", ""], ["previousTpl", ""], ["varianceTpl", ""], ["ytdTpl", ""], ["monthTpl", ""], ["title", "Profit and loss", "subtitle", "Waterfall statement from gross sales to net profit or loss", "exportFilename", "profit-and-loss-report", "trackByKey", "key", "emptyTitle", "No profit and loss data", "emptyMessage", "No posted cases or expenses found in the selected date range.", 3, "queryChange", "showSearch", "totals", "columns", "rows", "loading", "exportDescriptor"], ["reportFilters", "", 1, "report-filter-slot"], ["label", "Comparison", 3, "valueChange", "options", "value"], ["reportFilters", "", 1, "report-filter-slot", "report-filter-slot--sm"], ["label", "Year to date", 3, "valueChange", "options", "value"], ["reportExtra", "", "role", "status", 1, "pl-warning"], [1, "pl-line"], [1, "pl-line__note"], [1, "pl-amount"]], template: function ProfitLossComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "app-report-page", 6);
        \u0275\u0275listener("queryChange", function ProfitLossComponent_Template_app_report_page_queryChange_0_listener($event) {
          return ctx.onQueryChange($event);
        });
        \u0275\u0275elementStart(1, "div", 7)(2, "app-select", 8);
        \u0275\u0275listener("valueChange", function ProfitLossComponent_Template_app_select_valueChange_2_listener($event) {
          return ctx.onCompareChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(3, "div", 9)(4, "app-select", 10);
        \u0275\u0275listener("valueChange", function ProfitLossComponent_Template_app_select_valueChange_4_listener($event) {
          return ctx.onYtdChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(5, ProfitLossComponent_Conditional_5_Template, 4, 3, "div", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, ProfitLossComponent_ng_template_6_Template, 4, 8, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(8, ProfitLossComponent_ng_template_8_Template, 2, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(10, ProfitLossComponent_ng_template_10_Template, 2, 5, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(12, ProfitLossComponent_ng_template_12_Template, 2, 5, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(14, ProfitLossComponent_ng_template_14_Template, 2, 5, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(16, ProfitLossComponent_ng_template_16_Template, 2, 5, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275property("showSearch", false)("totals", ctx.totals())("columns", ctx.columns())("rows", ctx.waterfallRows())("loading", ctx.loading())("exportDescriptor", ctx.exportDescriptor());
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.compareOptions)("value", ctx.compareMode());
        \u0275\u0275advance(2);
        \u0275\u0275property("options", ctx.ytdOptions)("value", ctx.includeYtd() ? "yes" : "no");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.warningCount() > 0 ? 5 : -1);
      }
    }, dependencies: [CommonModule, ReportPageComponent, SelectComponent], styles: ["\n.report-filter-slot[_ngcontent-%COMP%] {\n  width: 175px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm[_ngcontent-%COMP%] {\n  width: 145px;\n}\n.pl-warning[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-warning);\n  border-radius: var(--radius-sm);\n  color: var(--color-ink);\n  font-size: 13px;\n}\n.pl-line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  color: var(--color-ink);\n}\n.pl-line--indent[_ngcontent-%COMP%] {\n  padding-left: 16px;\n  color: var(--color-muted);\n}\n.pl-line--subtotal[_ngcontent-%COMP%], \n.pl-line--total[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pl-line__note[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 400;\n}\n.pl-amount[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.pl-amount--bold[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.pl-amount--negative[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=profit-loss.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfitLossComponent, [{
    type: Component,
    args: [{ selector: "app-profit-loss", standalone: true, imports: [CommonModule, ReportPageComponent, SelectComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<app-report-page
  title="Profit and loss"
  subtitle="Waterfall statement from gross sales to net profit or loss"
  [showSearch]="false"
  [totals]="totals()"
  [columns]="columns()"
  [rows]="waterfallRows()"
  [loading]="loading()"
  [exportDescriptor]="exportDescriptor()"
  exportFilename="profit-and-loss-report"
  trackByKey="key"
  emptyTitle="No profit and loss data"
  emptyMessage="No posted cases or expenses found in the selected date range."
  (queryChange)="onQueryChange($event)"
>
  <div reportFilters class="report-filter-slot">
    <app-select
      label="Comparison"
      [options]="compareOptions"
      [value]="compareMode()"
      (valueChange)="onCompareChange($event)"
    />
  </div>

  <div reportFilters class="report-filter-slot report-filter-slot--sm">
    <app-select
      label="Year to date"
      [options]="ytdOptions"
      [value]="includeYtd() ? 'yes' : 'no'"
      (valueChange)="onYtdChange($event)"
    />
  </div>

  @if (warningCount() > 0) {
    <div reportExtra class="pl-warning" role="status">
      <strong>{{ warningCount() }}</strong>
      {{ warningCount() === 1 ? 'case has' : 'cases have' }} missing lot cost and
      {{ warningCount() === 1 ? 'is' : 'are' }} excluded from cost of items sold.
    </div>
  }
</app-report-page>

<ng-template #lineTpl let-row>
  <div
    class="pl-line"
    [class.pl-line--indent]="row.kind === 'expense'"
    [class.pl-line--subtotal]="row.kind === 'subtotal'"
    [class.pl-line--total]="row.kind === 'total'"
  >
    <span>{{ row.label }}</span>
    @if (row.note) {
      <span class="pl-line__note">{{ row.note }}</span>
    }
  </div>
</ng-template>

<ng-template #currentTpl let-row>
  <span
    class="pl-amount"
    [class.pl-amount--bold]="row.kind === 'subtotal' || row.kind === 'total'"
    [class.pl-amount--negative]="isNegativeProfit(row, row.current)"
  >
    {{ formatRowAmount(row, row.current) }}
  </span>
</ng-template>

<ng-template #previousTpl let-row>
  <span
    class="pl-amount"
    [class.pl-amount--bold]="row.kind === 'subtotal' || row.kind === 'total'"
    [class.pl-amount--negative]="isNegativeProfit(row, row.previous)"
  >
    {{ formatRowAmount(row, row.previous) }}
  </span>
</ng-template>

<ng-template #varianceTpl let-row>
  <span
    class="pl-amount"
    [class.pl-amount--bold]="row.kind === 'subtotal' || row.kind === 'total'"
    [class.pl-amount--negative]="(row.variance ?? 0) < 0"
  >
    {{ formatSignedAmount(row.variance) }}
  </span>
</ng-template>

<ng-template #ytdTpl let-row>
  <span
    class="pl-amount"
    [class.pl-amount--bold]="row.kind === 'subtotal' || row.kind === 'total'"
    [class.pl-amount--negative]="isNegativeProfit(row, row.ytd)"
  >
    {{ formatRowAmount(row, row.ytd) }}
  </span>
</ng-template>

<ng-template #monthTpl let-row let-col="column">
  <span
    class="pl-amount"
    [class.pl-amount--bold]="row.kind === 'subtotal' || row.kind === 'total'"
    [class.pl-amount--negative]="isNegativeProfit(row, row[col.key])"
  >
    {{ formatRowAmount(row, row[col.key]) }}
  </span>
</ng-template>
`, styles: ["/* angular:styles/component:scss;99e07b42d7f39bab325ef905e9825810571ca3386cdc0cc7ce76e7590707c733;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/reports/profit-loss/profit-loss.component.ts */\n.report-filter-slot {\n  width: 175px;\n  flex: 0 0 auto;\n}\n.report-filter-slot--sm {\n  width: 145px;\n}\n.pl-warning {\n  padding: 10px 14px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-warning);\n  border-radius: var(--radius-sm);\n  color: var(--color-ink);\n  font-size: 13px;\n}\n.pl-line {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  color: var(--color-ink);\n}\n.pl-line--indent {\n  padding-left: 16px;\n  color: var(--color-muted);\n}\n.pl-line--subtotal,\n.pl-line--total {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pl-line__note {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 400;\n}\n.pl-amount {\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.pl-amount--bold {\n  font-weight: 600;\n}\n.pl-amount--negative {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=profit-loss.component.css.map */\n"] }]
  }], null, { lineTpl: [{
    type: ViewChild,
    args: ["lineTpl", { static: true }]
  }], currentTpl: [{
    type: ViewChild,
    args: ["currentTpl", { static: true }]
  }], previousTpl: [{
    type: ViewChild,
    args: ["previousTpl", { static: true }]
  }], varianceTpl: [{
    type: ViewChild,
    args: ["varianceTpl", { static: true }]
  }], ytdTpl: [{
    type: ViewChild,
    args: ["ytdTpl", { static: true }]
  }], monthTpl: [{
    type: ViewChild,
    args: ["monthTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfitLossComponent, { className: "ProfitLossComponent", filePath: "src/app/pages/reports/profit-loss/profit-loss.component.ts", lineNumber: 132 });
})();
export {
  ProfitLossComponent
};
//# sourceMappingURL=chunk-V77UDE53.js.map
