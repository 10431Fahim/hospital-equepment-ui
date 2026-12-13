import {
  formatDateDMY,
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  ArrowDownUp,
  LucideAngularComponent,
  LucideAngularModule,
  Plus,
  QrCode,
  Receipt,
  RefreshCw
} from "./chunk-YPDKENCC.js";
import {
  PermissionService,
  environment
} from "./chunk-G4PC66XH.js";
import {
  EmptyStateComponent,
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  HttpClient,
  HttpParams,
  Router,
  RouterLink
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Injectable,
  Input,
  Output,
  catchError,
  computed,
  forkJoin,
  inject,
  of,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-3NNACKLW.js";

// src/app/services/common/dashboard.service.ts
var DashboardService = class _DashboardService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/dashboard`;
  }
  getSummary(options) {
    let params = new HttpParams();
    if (options?.asOfDate) {
      params = params.set("asOfDate", options.asOfDate);
    }
    if (options?.topLimit !== void 0) {
      params = params.set("topLimit", String(options.topLimit));
    }
    return this.http.get(`${this.apiBase}/summary`, { params });
  }
  getCharts(options) {
    let params = new HttpParams();
    if (options?.asOfDate) {
      params = params.set("asOfDate", options.asOfDate);
    }
    if (options?.months !== void 0) {
      params = params.set("months", String(options.months));
    }
    return this.http.get(`${this.apiBase}/charts`, { params });
  }
  static {
    this.\u0275fac = function DashboardService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DashboardService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _DashboardService, factory: _DashboardService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/dashboard/charts/cash-chart.component.ts
var _forTrack0 = ($index, $item) => $item.y;
var _forTrack1 = ($index, $item) => $item.point.month;
function CashChartComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 3)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275text(3);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const sel_r1 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", sel_r1.label, ":");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" In ", ctx_r1.formatMoney(sel_r1.cashIn), " \xB7 Out ", ctx_r1.formatMoney(sel_r1.cashOut), " ");
  }
}
function CashChartComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 4);
    \u0275\u0275text(1, "Tap any month to open cash flow");
    \u0275\u0275domElementEnd();
  }
}
function CashChartComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 9);
    \u0275\u0275text(1, "No cash flow data in this period.");
    \u0275\u0275domElementEnd();
  }
}
function CashChartComponent_Conditional_15_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "line", 16);
    \u0275\u0275domElementStart(1, "text", 17);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const tick_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("x1", ctx_r1.padLeft)("x2", ctx_r1.svgWidth() - ctx_r1.padRight)("y1", tick_r3.y)("y2", tick_r3.y);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", ctx_r1.padLeft - 6)("y", tick_r3.y + 3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tick_r3.label, " ");
  }
}
function CashChartComponent_Conditional_15_For_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "text", 21);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const node_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", node_r5.x)("y", node_r5.inY - 7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", node_r5.inLabel, " ");
  }
}
function CashChartComponent_Conditional_15_For_8_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "text", 23);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const node_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("x", node_r5.x)("y", ctx_r1.Math.abs(node_r5.inY - node_r5.outY) < 14 && node_r5.outY >= node_r5.inY ? node_r5.outY + 13 : node_r5.outY - 7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", node_r5.outLabel, " ");
  }
}
function CashChartComponent_Conditional_15_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "g", 18);
    \u0275\u0275domListener("mouseenter", function CashChartComponent_Conditional_15_For_8_Template_g_mouseenter_0_listener() {
      const node_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectedPoint.set(node_r5.point));
    })("focus", function CashChartComponent_Conditional_15_For_8_Template_g_focus_0_listener() {
      const node_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectedPoint.set(node_r5.point));
    })("click", function CashChartComponent_Conditional_15_For_8_Template_g_click_0_listener() {
      const node_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSelect(node_r5.point));
    })("keydown.enter", function CashChartComponent_Conditional_15_For_8_Template_g_keydown_enter_0_listener() {
      const node_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSelect(node_r5.point));
    });
    \u0275\u0275domElement(1, "rect", 19);
    \u0275\u0275domElementStart(2, "circle", 20)(3, "title");
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(5, CashChartComponent_Conditional_15_For_8_Conditional_5_Template, 2, 3, ":svg:text", 21);
    \u0275\u0275domElementStart(6, "circle", 22)(7, "title");
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(9, CashChartComponent_Conditional_15_For_8_Conditional_9_Template, 2, 3, ":svg:text", 23);
    \u0275\u0275domElementStart(10, "text", 24);
    \u0275\u0275text(11);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const node_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", node_r5.point.label + " cash in " + ctx_r1.formatMoney(node_r5.point.cashIn) + " cash out " + ctx_r1.formatMoney(node_r5.point.cashOut));
    \u0275\u0275advance();
    \u0275\u0275attribute("x", node_r5.slotX)("y", ctx_r1.padTop)("width", node_r5.slotWidth)("height", ctx_r1.plotHeight + 24);
    \u0275\u0275advance();
    \u0275\u0275attribute("cx", node_r5.x)("cy", node_r5.inY);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", node_r5.point.label, " Cash in: ", ctx_r1.formatMoney(node_r5.point.cashIn));
    \u0275\u0275advance();
    \u0275\u0275conditional(node_r5.point.cashIn !== 0 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("cx", node_r5.x)("cy", node_r5.outY);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", node_r5.point.label, " Cash out: ", ctx_r1.formatMoney(node_r5.point.cashOut));
    \u0275\u0275advance();
    \u0275\u0275conditional(node_r5.point.cashOut !== 0 ? 9 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", node_r5.x)("y", ctx_r1.svgHeight - 8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.shortMonth(node_r5.point.label), " ");
  }
}
function CashChartComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(1, "svg", 11);
    \u0275\u0275repeaterCreate(2, CashChartComponent_Conditional_15_For_3_Template, 3, 7, null, null, _forTrack0);
    \u0275\u0275domElement(4, "line", 12)(5, "polyline", 13)(6, "polyline", 14);
    \u0275\u0275repeaterCreate(7, CashChartComponent_Conditional_15_For_8_Template, 12, 18, ":svg:g", 15, _forTrack1);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("min-width", ctx_r1.svgWidth(), "px");
    \u0275\u0275attribute("viewBox", "0 0 " + ctx_r1.svgWidth() + " " + ctx_r1.svgHeight);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.yTicks());
    \u0275\u0275advance(2);
    \u0275\u0275attribute("x1", ctx_r1.padLeft)("x2", ctx_r1.svgWidth() - ctx_r1.padRight)("y1", ctx_r1.baselineY)("y2", ctx_r1.baselineY);
    \u0275\u0275advance();
    \u0275\u0275attribute("points", ctx_r1.inPolyline());
    \u0275\u0275advance();
    \u0275\u0275attribute("points", ctx_r1.outPolyline());
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.nodes());
  }
}
var CashChartComponent = class _CashChartComponent {
  constructor() {
    this.Math = Math;
    this.points = signal([], ...ngDevMode ? [{ debugName: "points" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedPoint = signal(null, ...ngDevMode ? [{ debugName: "selectedPoint" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pointClick = new EventEmitter();
    this.padLeft = 44;
    this.padRight = 14;
    this.padTop = 20;
    this.padBottom = 26;
    this.svgHeight = 220;
    this.plotHeight = this.svgHeight - this.padTop - this.padBottom;
    this.baselineY = this.padTop + this.plotHeight;
    this.svgWidth = computed(() => {
      const count = Math.max(1, this.points().length);
      return Math.max(460, this.padLeft + this.padRight + count * 48);
    }, ...ngDevMode ? [{ debugName: "svgWidth" }] : (
      /* istanbul ignore next */
      []
    ));
    this.maxValue = computed(() => {
      let max = 0;
      for (const p of this.points()) {
        max = Math.max(max, p.cashIn || 0, p.cashOut || 0);
      }
      return max > 0 ? max * 1.15 : 100;
    }, ...ngDevMode ? [{ debugName: "maxValue" }] : (
      /* istanbul ignore next */
      []
    ));
    this.yTicks = computed(() => {
      const max = this.maxValue();
      return [0.25, 0.5, 0.75, 1].map((ratio) => ({
        y: Math.round(this.baselineY - ratio * this.plotHeight),
        label: this.formatCompact(max * ratio)
      }));
    }, ...ngDevMode ? [{ debugName: "yTicks" }] : (
      /* istanbul ignore next */
      []
    ));
    this.nodes = computed(() => {
      const pts = this.points();
      if (!pts.length) {
        return [];
      }
      const plotW = this.svgWidth() - this.padLeft - this.padRight;
      const slotW = plotW / pts.length;
      const max = this.maxValue();
      return pts.map((point, index) => {
        const slotX = this.padLeft + index * slotW;
        const x = slotX + slotW / 2;
        const inVal = Math.max(0, point.cashIn || 0);
        const outVal = Math.max(0, point.cashOut || 0);
        const inY = this.baselineY - inVal / max * this.plotHeight;
        const outY = this.baselineY - outVal / max * this.plotHeight;
        return {
          point,
          x,
          inY,
          outY,
          inLabel: this.formatCompact(inVal),
          outLabel: this.formatCompact(outVal),
          slotX,
          slotWidth: slotW
        };
      });
    }, ...ngDevMode ? [{ debugName: "nodes" }] : (
      /* istanbul ignore next */
      []
    ));
    this.inPolyline = computed(() => this.nodes().map((n) => `${n.x},${n.inY}`).join(" "), ...ngDevMode ? [{ debugName: "inPolyline" }] : (
      /* istanbul ignore next */
      []
    ));
    this.outPolyline = computed(() => this.nodes().map((n) => `${n.x},${n.outY}`).join(" "), ...ngDevMode ? [{ debugName: "outPolyline" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  set data(value) {
    this.points.set(Array.isArray(value) ? value : []);
    this.selectedPoint.set(null);
  }
  onSelect(point) {
    this.selectedPoint.set(point);
    this.pointClick.emit(point);
  }
  formatMoney(value) {
    return formatTaka(value ?? 0);
  }
  shortMonth(label) {
    return label.split(" ")[0] || label;
  }
  formatCompact(value) {
    const abs = Math.abs(value);
    if (abs >= 1e7) {
      return `${(abs / 1e7).toFixed(1)}Cr`;
    }
    if (abs >= 1e5) {
      return `${(abs / 1e5).toFixed(1)}L`;
    }
    if (abs >= 1e3) {
      return `${Math.round(abs / 1e3)}K`;
    }
    return `${Math.round(abs)}`;
  }
  static {
    this.\u0275fac = function CashChartComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CashChartComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CashChartComponent, selectors: [["app-cash-chart"]], inputs: { data: "data" }, outputs: { pointClick: "pointClick" }, decls: 16, vars: 2, consts: [["aria-label", "Monthly cash in versus cash out", 1, "chart-card"], [1, "chart-card__header"], [1, "chart-card__title"], [1, "chart-card__readout"], [1, "chart-card__subtitle"], [1, "chart-legend"], [1, "chart-legend__item"], [1, "chart-legend__swatch", "chart-legend__swatch--in"], [1, "chart-legend__swatch", "chart-legend__swatch--out"], [1, "chart-empty"], [1, "chart-scroll"], ["role", "img", "aria-label", "Line chart of monthly cash in and cash out", 1, "chart-svg"], [1, "chart-baseline"], ["fill", "none", 1, "chart-line", "chart-line--in"], ["fill", "none", 1, "chart-line", "chart-line--out"], ["tabindex", "0", "role", "button", 1, "chart-node-group"], [1, "chart-grid-line"], ["text-anchor", "end", 1, "chart-axis-label"], ["tabindex", "0", "role", "button", 1, "chart-node-group", 3, "mouseenter", "focus", "click", "keydown.enter"], [1, "chart-hit-target"], ["r", "4", 1, "chart-dot", "chart-dot--in"], ["text-anchor", "middle", 1, "chart-value-label", "chart-value-label--in"], ["r", "4", 1, "chart-dot", "chart-dot--out"], ["text-anchor", "middle", 1, "chart-value-label", "chart-value-label--out"], ["text-anchor", "middle", 1, "chart-axis-label"]], template: function CashChartComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "section", 0)(1, "header", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4, "Cash in vs cash out");
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(5, CashChartComponent_Conditional_5_Template, 4, 3, "p", 3)(6, CashChartComponent_Conditional_6_Template, 2, 0, "p", 4);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(7, "div", 5)(8, "span", 6);
        \u0275\u0275domElement(9, "span", 7);
        \u0275\u0275text(10, " Cash in ");
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(11, "span", 6);
        \u0275\u0275domElement(12, "span", 8);
        \u0275\u0275text(13, " Cash out ");
        \u0275\u0275domElementEnd()()();
        \u0275\u0275conditionalCreate(14, CashChartComponent_Conditional_14_Template, 2, 0, "div", 9)(15, CashChartComponent_Conditional_15_Template, 9, 9, "div", 10);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance(5);
        \u0275\u0275conditional((tmp_0_0 = ctx.selectedPoint()) ? 5 : 6, tmp_0_0);
        \u0275\u0275advance(9);
        \u0275\u0275conditional(ctx.points().length === 0 ? 14 : 15);
      }
    }, dependencies: [CommonModule], styles: ["\n.chart-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.chart-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n  margin-bottom: var(--space-3);\n}\n.chart-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.chart-card__subtitle[_ngcontent-%COMP%], \n.chart-card__readout[_ngcontent-%COMP%] {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.chart-card__readout[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.chart-legend[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.chart-legend__item[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.chart-legend__swatch[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 3px;\n  border-radius: 1px;\n  display: inline-block;\n}\n.chart-legend__swatch--in[_ngcontent-%COMP%] {\n  background-color: var(--color-positive);\n}\n.chart-legend__swatch--out[_ngcontent-%COMP%] {\n  background-color: var(--color-danger);\n}\n.chart-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n}\n.chart-svg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.chart-grid-line[_ngcontent-%COMP%] {\n  stroke: var(--color-border);\n  stroke-width: 1;\n  stroke-dasharray: 2 3;\n}\n.chart-baseline[_ngcontent-%COMP%] {\n  stroke: var(--color-border);\n  stroke-width: 1;\n}\n.chart-axis-label[_ngcontent-%COMP%] {\n  fill: var(--color-muted);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n}\n.chart-line[_ngcontent-%COMP%] {\n  stroke-width: 2;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.chart-line--in[_ngcontent-%COMP%] {\n  stroke: var(--color-positive);\n}\n.chart-line--out[_ngcontent-%COMP%] {\n  stroke: var(--color-danger);\n}\n.chart-dot[_ngcontent-%COMP%] {\n  stroke: var(--color-surface);\n  stroke-width: 1.5;\n}\n.chart-dot--in[_ngcontent-%COMP%] {\n  fill: var(--color-positive);\n}\n.chart-dot--out[_ngcontent-%COMP%] {\n  fill: var(--color-danger);\n}\n.chart-value-label[_ngcontent-%COMP%] {\n  font-size: 9px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  pointer-events: none;\n}\n.chart-value-label--in[_ngcontent-%COMP%] {\n  fill: var(--color-positive);\n}\n.chart-value-label--out[_ngcontent-%COMP%] {\n  fill: var(--color-danger);\n}\n.chart-hit-target[_ngcontent-%COMP%] {\n  fill: transparent;\n}\n.chart-node-group[_ngcontent-%COMP%] {\n  cursor: pointer;\n  outline: none;\n}\n.chart-node-group[_ngcontent-%COMP%]:hover   .chart-hit-target[_ngcontent-%COMP%], \n.chart-node-group[_ngcontent-%COMP%]:focus-visible   .chart-hit-target[_ngcontent-%COMP%] {\n  fill: rgba(31, 95, 91, 0.05);\n}\n.chart-empty[_ngcontent-%COMP%] {\n  padding: var(--space-6) 0;\n  text-align: center;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=cash-chart.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CashChartComponent, [{
    type: Component,
    args: [{ selector: "app-cash-chart", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <section class="chart-card" aria-label="Monthly cash in versus cash out">
      <header class="chart-card__header">
        <div>
          <h2 class="chart-card__title">Cash in vs cash out</h2>
          @if (selectedPoint(); as sel) {
            <p class="chart-card__readout">
              <strong>{{ sel.label }}:</strong>
              In {{ formatMoney(sel.cashIn) }} \xB7 Out {{ formatMoney(sel.cashOut) }}
            </p>
          } @else {
            <p class="chart-card__subtitle">Tap any month to open cash flow</p>
          }
        </div>
        <div class="chart-legend">
          <span class="chart-legend__item">
            <span class="chart-legend__swatch chart-legend__swatch--in"></span>
            Cash in
          </span>
          <span class="chart-legend__item">
            <span class="chart-legend__swatch chart-legend__swatch--out"></span>
            Cash out
          </span>
        </div>
      </header>

      @if (points().length === 0) {
        <div class="chart-empty">No cash flow data in this period.</div>
      } @else {
        <div class="chart-scroll">
          <svg
            class="chart-svg"
            [attr.viewBox]="'0 0 ' + svgWidth() + ' ' + svgHeight"
            [style.minWidth.px]="svgWidth()"
            role="img"
            aria-label="Line chart of monthly cash in and cash out"
          >
            @for (tick of yTicks(); track tick.y) {
              <line
                [attr.x1]="padLeft"
                [attr.x2]="svgWidth() - padRight"
                [attr.y1]="tick.y"
                [attr.y2]="tick.y"
                class="chart-grid-line"
              />
              <text
                [attr.x]="padLeft - 6"
                [attr.y]="tick.y + 3"
                text-anchor="end"
                class="chart-axis-label"
              >
                {{ tick.label }}
              </text>
            }

            <line
              [attr.x1]="padLeft"
              [attr.x2]="svgWidth() - padRight"
              [attr.y1]="baselineY"
              [attr.y2]="baselineY"
              class="chart-baseline"
            />

            <!-- Lines -->
            <polyline
              [attr.points]="inPolyline()"
              fill="none"
              class="chart-line chart-line--in"
            />
            <polyline
              [attr.points]="outPolyline()"
              fill="none"
              class="chart-line chart-line--out"
            />

            <!-- Nodes and direct labels -->
            @for (node of nodes(); track node.point.month) {
              <g
                class="chart-node-group"
                tabindex="0"
                role="button"
                [attr.aria-label]="node.point.label + ' cash in ' + formatMoney(node.point.cashIn) + ' cash out ' + formatMoney(node.point.cashOut)"
                (mouseenter)="selectedPoint.set(node.point)"
                (focus)="selectedPoint.set(node.point)"
                (click)="onSelect(node.point)"
                (keydown.enter)="onSelect(node.point)"
              >
                <rect
                  [attr.x]="node.slotX"
                  [attr.y]="padTop"
                  [attr.width]="node.slotWidth"
                  [attr.height]="plotHeight + 24"
                  class="chart-hit-target"
                />

                <circle
                  [attr.cx]="node.x"
                  [attr.cy]="node.inY"
                  r="4"
                  class="chart-dot chart-dot--in"
                >
                  <title>{{ node.point.label }} Cash in: {{ formatMoney(node.point.cashIn) }}</title>
                </circle>
                @if (node.point.cashIn !== 0) {
                  <text
                    [attr.x]="node.x"
                    [attr.y]="node.inY - 7"
                    text-anchor="middle"
                    class="chart-value-label chart-value-label--in"
                  >
                    {{ node.inLabel }}
                  </text>
                }

                <circle
                  [attr.cx]="node.x"
                  [attr.cy]="node.outY"
                  r="4"
                  class="chart-dot chart-dot--out"
                >
                  <title>{{ node.point.label }} Cash out: {{ formatMoney(node.point.cashOut) }}</title>
                </circle>
                @if (node.point.cashOut !== 0) {
                  <text
                    [attr.x]="node.x"
                    [attr.y]="Math.abs(node.inY - node.outY) < 14 && node.outY >= node.inY ? node.outY + 13 : node.outY - 7"
                    text-anchor="middle"
                    class="chart-value-label chart-value-label--out"
                  >
                    {{ node.outLabel }}
                  </text>
                }

                <text
                  [attr.x]="node.x"
                  [attr.y]="svgHeight - 8"
                  text-anchor="middle"
                  class="chart-axis-label"
                >
                  {{ shortMonth(node.point.label) }}
                </text>
              </g>
            }
          </svg>
        </div>
      }
    </section>
  `, styles: ["/* angular:styles/component:scss;ed4fba5b9a136334ae06382ead6d58ed8d60f751cebb0564179887aaed1c6ea1;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/dashboard/charts/cash-chart.component.ts */\n.chart-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.chart-card__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n  margin-bottom: var(--space-3);\n}\n.chart-card__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.chart-card__subtitle,\n.chart-card__readout {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.chart-card__readout strong {\n  color: var(--color-ink);\n}\n.chart-legend {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.chart-legend__item {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.chart-legend__swatch {\n  width: 12px;\n  height: 3px;\n  border-radius: 1px;\n  display: inline-block;\n}\n.chart-legend__swatch--in {\n  background-color: var(--color-positive);\n}\n.chart-legend__swatch--out {\n  background-color: var(--color-danger);\n}\n.chart-scroll {\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n}\n.chart-svg {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.chart-grid-line {\n  stroke: var(--color-border);\n  stroke-width: 1;\n  stroke-dasharray: 2 3;\n}\n.chart-baseline {\n  stroke: var(--color-border);\n  stroke-width: 1;\n}\n.chart-axis-label {\n  fill: var(--color-muted);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n}\n.chart-line {\n  stroke-width: 2;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.chart-line--in {\n  stroke: var(--color-positive);\n}\n.chart-line--out {\n  stroke: var(--color-danger);\n}\n.chart-dot {\n  stroke: var(--color-surface);\n  stroke-width: 1.5;\n}\n.chart-dot--in {\n  fill: var(--color-positive);\n}\n.chart-dot--out {\n  fill: var(--color-danger);\n}\n.chart-value-label {\n  font-size: 9px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  pointer-events: none;\n}\n.chart-value-label--in {\n  fill: var(--color-positive);\n}\n.chart-value-label--out {\n  fill: var(--color-danger);\n}\n.chart-hit-target {\n  fill: transparent;\n}\n.chart-node-group {\n  cursor: pointer;\n  outline: none;\n}\n.chart-node-group:hover .chart-hit-target,\n.chart-node-group:focus-visible .chart-hit-target {\n  fill: rgba(31, 95, 91, 0.05);\n}\n.chart-empty {\n  padding: var(--space-6) 0;\n  text-align: center;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=cash-chart.component.css.map */\n"] }]
  }], null, { data: [{
    type: Input
  }], pointClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CashChartComponent, { className: "CashChartComponent", filePath: "src/app/pages/dashboard/charts/cash-chart.component.ts", lineNumber: 337 });
})();

// src/app/pages/dashboard/charts/sales-profit-chart.component.ts
var _forTrack02 = ($index, $item) => $item.y;
var _forTrack12 = ($index, $item) => $item.point.month;
function SalesProfitChartComponent_Conditional_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const sel_r1 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 Gross profit ", ctx_r1.formatMoney(sel_r1.grossProfit));
  }
}
function SalesProfitChartComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 3)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, SalesProfitChartComponent_Conditional_5_Conditional_4_Template, 2, 1, "span");
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const sel_r1 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", sel_r1.label, ":");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" Sales ", ctx_r1.formatMoney(sel_r1.sales), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(sel_r1.grossProfit !== void 0 ? 4 : -1);
  }
}
function SalesProfitChartComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 4);
    \u0275\u0275text(1, "Tap any month to open the report");
    \u0275\u0275domElementEnd();
  }
}
function SalesProfitChartComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "span", 6);
    \u0275\u0275domElement(1, "span", 10);
    \u0275\u0275text(2, " Gross profit ");
    \u0275\u0275domElementEnd();
  }
}
function SalesProfitChartComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 8);
    \u0275\u0275text(1, "No monthly sales data in this period.");
    \u0275\u0275domElementEnd();
  }
}
function SalesProfitChartComponent_Conditional_13_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "line", 14);
    \u0275\u0275domElementStart(1, "text", 15);
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const tick_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("x1", ctx_r1.padLeft)("x2", ctx_r1.svgWidth() - ctx_r1.padRight)("y1", tick_r3.y)("y2", tick_r3.y);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", ctx_r1.padLeft - 6)("y", tick_r3.y + 3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tick_r3.label, " ");
  }
}
function SalesProfitChartComponent_Conditional_13_For_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "text", 19);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const bar_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("x", bar_r5.salesX + bar_r5.barWidth / 2)("y", bar_r5.salesY - 4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", bar_r5.salesLabel, " ");
  }
}
function SalesProfitChartComponent_Conditional_13_For_6_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "text", 19);
    \u0275\u0275text(1);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const bar_r5 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275classProp("chart-value-label--loss", bar_r5.profitNegative);
    \u0275\u0275attribute("x", bar_r5.profitX + bar_r5.barWidth / 2)("y", bar_r5.profitNegative ? bar_r5.profitY + bar_r5.profitH + 10 : bar_r5.profitY - 4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", bar_r5.profitLabel, " ");
  }
}
function SalesProfitChartComponent_Conditional_13_For_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "rect", 21)(1, "title");
    \u0275\u0275text(2);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(3, SalesProfitChartComponent_Conditional_13_For_6_Conditional_6_Conditional_3_Template, 2, 5, ":svg:text", 22);
  }
  if (rf & 2) {
    const bar_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("chart-bar--profit", !bar_r5.profitNegative)("chart-bar--loss", bar_r5.profitNegative);
    \u0275\u0275attribute("x", bar_r5.profitX)("y", bar_r5.profitY)("width", bar_r5.barWidth)("height", bar_r5.profitH);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", bar_r5.point.label, " Gross profit: ", ctx_r1.formatMoney(bar_r5.point.grossProfit), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(bar_r5.point.grossProfit !== 0 ? 3 : -1);
  }
}
function SalesProfitChartComponent_Conditional_13_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "g", 16);
    \u0275\u0275domListener("mouseenter", function SalesProfitChartComponent_Conditional_13_For_6_Template_g_mouseenter_0_listener() {
      const bar_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectedPoint.set(bar_r5.point));
    })("focus", function SalesProfitChartComponent_Conditional_13_For_6_Template_g_focus_0_listener() {
      const bar_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.selectedPoint.set(bar_r5.point));
    })("click", function SalesProfitChartComponent_Conditional_13_For_6_Template_g_click_0_listener() {
      const bar_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSelect(bar_r5.point));
    })("keydown.enter", function SalesProfitChartComponent_Conditional_13_For_6_Template_g_keydown_enter_0_listener() {
      const bar_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSelect(bar_r5.point));
    });
    \u0275\u0275domElement(1, "rect", 17);
    \u0275\u0275domElementStart(2, "rect", 18)(3, "title");
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(5, SalesProfitChartComponent_Conditional_13_For_6_Conditional_5_Template, 2, 3, ":svg:text", 19);
    \u0275\u0275conditionalCreate(6, SalesProfitChartComponent_Conditional_13_For_6_Conditional_6_Template, 4, 11);
    \u0275\u0275domElementStart(7, "text", 20);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const bar_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275attribute("aria-label", bar_r5.point.label + " sales " + ctx_r1.formatMoney(bar_r5.point.sales));
    \u0275\u0275advance();
    \u0275\u0275attribute("x", bar_r5.slotX)("y", ctx_r1.padTop)("width", bar_r5.slotWidth)("height", ctx_r1.plotHeight + 24);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", bar_r5.salesX)("y", bar_r5.salesY)("width", bar_r5.barWidth)("height", bar_r5.salesH);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", bar_r5.point.label, " Sales: ", ctx_r1.formatMoney(bar_r5.point.sales));
    \u0275\u0275advance();
    \u0275\u0275conditional(bar_r5.point.sales !== 0 ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasProfit() && bar_r5.point.grossProfit !== void 0 ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275attribute("x", bar_r5.xCenter)("y", ctx_r1.svgHeight - 8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.shortMonth(bar_r5.point.label), " ");
  }
}
function SalesProfitChartComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 9);
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(1, "svg", 11);
    \u0275\u0275repeaterCreate(2, SalesProfitChartComponent_Conditional_13_For_3_Template, 3, 7, null, null, _forTrack02);
    \u0275\u0275domElement(4, "line", 12);
    \u0275\u0275repeaterCreate(5, SalesProfitChartComponent_Conditional_13_For_6_Template, 9, 16, ":svg:g", 13, _forTrack12);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("min-width", ctx_r1.svgWidth(), "px");
    \u0275\u0275attribute("viewBox", "0 0 " + ctx_r1.svgWidth() + " " + ctx_r1.svgHeight);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.yTicks());
    \u0275\u0275advance(2);
    \u0275\u0275attribute("x1", ctx_r1.padLeft)("x2", ctx_r1.svgWidth() - ctx_r1.padRight)("y1", ctx_r1.baselineY)("y2", ctx_r1.baselineY);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.bars());
  }
}
var SalesProfitChartComponent = class _SalesProfitChartComponent {
  constructor() {
    this.points = signal([], ...ngDevMode ? [{ debugName: "points" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedPoint = signal(null, ...ngDevMode ? [{ debugName: "selectedPoint" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pointClick = new EventEmitter();
    this.padLeft = 44;
    this.padRight = 12;
    this.padTop = 20;
    this.padBottom = 26;
    this.svgHeight = 220;
    this.plotHeight = this.svgHeight - this.padTop - this.padBottom;
    this.baselineY = this.padTop + this.plotHeight;
    this.hasProfit = computed(() => this.points().some((p) => p.grossProfit !== void 0), ...ngDevMode ? [{ debugName: "hasProfit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.svgWidth = computed(() => {
      const count = Math.max(1, this.points().length);
      return Math.max(460, this.padLeft + this.padRight + count * 48);
    }, ...ngDevMode ? [{ debugName: "svgWidth" }] : (
      /* istanbul ignore next */
      []
    ));
    this.maxValue = computed(() => {
      let max = 0;
      for (const p of this.points()) {
        max = Math.max(max, Math.abs(p.sales || 0), Math.abs(p.grossProfit || 0));
      }
      return max > 0 ? max * 1.15 : 100;
    }, ...ngDevMode ? [{ debugName: "maxValue" }] : (
      /* istanbul ignore next */
      []
    ));
    this.yTicks = computed(() => {
      const max = this.maxValue();
      return [0.25, 0.5, 0.75, 1].map((ratio) => ({
        y: Math.round(this.baselineY - ratio * this.plotHeight),
        label: this.formatCompact(max * ratio)
      }));
    }, ...ngDevMode ? [{ debugName: "yTicks" }] : (
      /* istanbul ignore next */
      []
    ));
    this.bars = computed(() => {
      const pts = this.points();
      if (!pts.length) {
        return [];
      }
      const plotW = this.svgWidth() - this.padLeft - this.padRight;
      const slotW = plotW / pts.length;
      const showProfit = this.hasProfit();
      const barW = showProfit ? Math.max(10, Math.min(18, (slotW - 14) / 2)) : Math.max(14, Math.min(28, slotW - 16));
      const gap = showProfit ? 3 : 0;
      const max = this.maxValue();
      return pts.map((point, index) => {
        const slotX = this.padLeft + index * slotW;
        const xCenter = slotX + slotW / 2;
        const groupW = showProfit ? barW * 2 + gap : barW;
        const salesX = xCenter - groupW / 2;
        const salesVal = Math.max(0, point.sales || 0);
        const salesH = Math.max(salesVal > 0 ? 2 : 0, salesVal / max * this.plotHeight);
        const salesY = this.baselineY - salesH;
        const rawProfit = point.grossProfit ?? 0;
        const profitNegative = rawProfit < 0;
        const profitAbs = Math.abs(rawProfit);
        const profitH = Math.max(profitAbs > 0 ? 2 : 0, Math.min(this.plotHeight, profitAbs / max * this.plotHeight));
        const profitX = salesX + barW + gap;
        const profitY = profitNegative ? this.baselineY : this.baselineY - profitH;
        return {
          point,
          xCenter,
          salesX,
          salesY,
          salesH,
          salesLabel: this.formatCompact(point.sales || 0),
          profitX,
          profitY,
          profitH,
          profitLabel: this.formatCompact(rawProfit),
          profitNegative,
          barWidth: barW,
          slotWidth: slotW,
          slotX
        };
      });
    }, ...ngDevMode ? [{ debugName: "bars" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  set data(value) {
    this.points.set(Array.isArray(value) ? value : []);
    this.selectedPoint.set(null);
  }
  onSelect(point) {
    this.selectedPoint.set(point);
    this.pointClick.emit(point);
  }
  formatMoney(value) {
    return formatTaka(value ?? 0);
  }
  shortMonth(label) {
    return label.split(" ")[0] || label;
  }
  formatCompact(value) {
    const sign = value < 0 ? "-" : "";
    const abs = Math.abs(value);
    if (abs >= 1e7) {
      return `${sign}${(abs / 1e7).toFixed(1)}Cr`;
    }
    if (abs >= 1e5) {
      return `${sign}${(abs / 1e5).toFixed(1)}L`;
    }
    if (abs >= 1e3) {
      return `${sign}${Math.round(abs / 1e3)}K`;
    }
    return `${sign}${Math.round(abs)}`;
  }
  static {
    this.\u0275fac = function SalesProfitChartComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesProfitChartComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalesProfitChartComponent, selectors: [["app-sales-profit-chart"]], inputs: { data: "data" }, outputs: { pointClick: "pointClick" }, decls: 14, vars: 3, consts: [["aria-label", "Monthly sales versus profit", 1, "chart-card"], [1, "chart-card__header"], [1, "chart-card__title"], [1, "chart-card__readout"], [1, "chart-card__subtitle"], [1, "chart-legend"], [1, "chart-legend__item"], [1, "chart-legend__swatch", "chart-legend__swatch--sales"], [1, "chart-empty"], [1, "chart-scroll"], [1, "chart-legend__swatch", "chart-legend__swatch--profit"], ["role", "img", "aria-label", "Bar chart of monthly sales and gross profit", 1, "chart-svg"], [1, "chart-baseline"], ["tabindex", "0", "role", "button", 1, "chart-bar-group"], [1, "chart-grid-line"], ["text-anchor", "end", 1, "chart-axis-label"], ["tabindex", "0", "role", "button", 1, "chart-bar-group", 3, "mouseenter", "focus", "click", "keydown.enter"], [1, "chart-hit-target"], ["rx", "2", 1, "chart-bar", "chart-bar--sales"], ["text-anchor", "middle", 1, "chart-value-label"], ["text-anchor", "middle", 1, "chart-axis-label"], ["rx", "2", 1, "chart-bar"], ["text-anchor", "middle", 1, "chart-value-label", 3, "chart-value-label--loss"]], template: function SalesProfitChartComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275domElementStart(0, "section", 0)(1, "header", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4, "Monthly sales vs profit");
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(5, SalesProfitChartComponent_Conditional_5_Template, 5, 3, "p", 3)(6, SalesProfitChartComponent_Conditional_6_Template, 2, 0, "p", 4);
        \u0275\u0275domElementEnd();
        \u0275\u0275domElementStart(7, "div", 5)(8, "span", 6);
        \u0275\u0275domElement(9, "span", 7);
        \u0275\u0275text(10, " Sales ");
        \u0275\u0275domElementEnd();
        \u0275\u0275conditionalCreate(11, SalesProfitChartComponent_Conditional_11_Template, 3, 0, "span", 6);
        \u0275\u0275domElementEnd()();
        \u0275\u0275conditionalCreate(12, SalesProfitChartComponent_Conditional_12_Template, 2, 0, "div", 8)(13, SalesProfitChartComponent_Conditional_13_Template, 7, 7, "div", 9);
        \u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275advance(5);
        \u0275\u0275conditional((tmp_0_0 = ctx.selectedPoint()) ? 5 : 6, tmp_0_0);
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.hasProfit() ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.points().length === 0 ? 12 : 13);
      }
    }, dependencies: [CommonModule], styles: ["\n.chart-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.chart-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n  margin-bottom: var(--space-3);\n}\n.chart-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.chart-card__subtitle[_ngcontent-%COMP%], \n.chart-card__readout[_ngcontent-%COMP%] {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.chart-card__readout[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.chart-legend[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.chart-legend__item[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.chart-legend__swatch[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 2px;\n  display: inline-block;\n}\n.chart-legend__swatch--sales[_ngcontent-%COMP%] {\n  background-color: var(--color-accent);\n}\n.chart-legend__swatch--profit[_ngcontent-%COMP%] {\n  background-color: var(--color-positive);\n}\n.chart-scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n}\n.chart-svg[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.chart-grid-line[_ngcontent-%COMP%] {\n  stroke: var(--color-border);\n  stroke-width: 1;\n  stroke-dasharray: 2 3;\n}\n.chart-baseline[_ngcontent-%COMP%] {\n  stroke: var(--color-border);\n  stroke-width: 1;\n}\n.chart-axis-label[_ngcontent-%COMP%] {\n  fill: var(--color-muted);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n}\n.chart-value-label[_ngcontent-%COMP%] {\n  fill: var(--color-ink);\n  font-size: 9px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  pointer-events: none;\n}\n.chart-value-label--loss[_ngcontent-%COMP%] {\n  fill: var(--color-danger);\n}\n.chart-hit-target[_ngcontent-%COMP%] {\n  fill: transparent;\n}\n.chart-bar-group[_ngcontent-%COMP%] {\n  cursor: pointer;\n  outline: none;\n}\n.chart-bar-group[_ngcontent-%COMP%]:hover   .chart-hit-target[_ngcontent-%COMP%], \n.chart-bar-group[_ngcontent-%COMP%]:focus-visible   .chart-hit-target[_ngcontent-%COMP%] {\n  fill: rgba(31, 95, 91, 0.05);\n}\n.chart-bar--sales[_ngcontent-%COMP%] {\n  fill: var(--color-accent);\n}\n.chart-bar--profit[_ngcontent-%COMP%] {\n  fill: var(--color-positive);\n}\n.chart-bar--loss[_ngcontent-%COMP%] {\n  fill: var(--color-danger);\n}\n.chart-empty[_ngcontent-%COMP%] {\n  padding: var(--space-6) 0;\n  text-align: center;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=sales-profit-chart.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesProfitChartComponent, [{
    type: Component,
    args: [{ selector: "app-sales-profit-chart", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <section class="chart-card" aria-label="Monthly sales versus profit">
      <header class="chart-card__header">
        <div>
          <h2 class="chart-card__title">Monthly sales vs profit</h2>
          @if (selectedPoint(); as sel) {
            <p class="chart-card__readout">
              <strong>{{ sel.label }}:</strong>
              Sales {{ formatMoney(sel.sales) }}
              @if (sel.grossProfit !== undefined) {
                <span> \xB7 Gross profit {{ formatMoney(sel.grossProfit) }}</span>
              }
            </p>
          } @else {
            <p class="chart-card__subtitle">Tap any month to open the report</p>
          }
        </div>
        <div class="chart-legend">
          <span class="chart-legend__item">
            <span class="chart-legend__swatch chart-legend__swatch--sales"></span>
            Sales
          </span>
          @if (hasProfit()) {
            <span class="chart-legend__item">
              <span class="chart-legend__swatch chart-legend__swatch--profit"></span>
              Gross profit
            </span>
          }
        </div>
      </header>

      @if (points().length === 0) {
        <div class="chart-empty">No monthly sales data in this period.</div>
      } @else {
        <div class="chart-scroll">
          <svg
            class="chart-svg"
            [attr.viewBox]="'0 0 ' + svgWidth() + ' ' + svgHeight"
            [style.minWidth.px]="svgWidth()"
            role="img"
            aria-label="Bar chart of monthly sales and gross profit"
          >
            <!-- Baseline & horizontal guides -->
            @for (tick of yTicks(); track tick.y) {
              <line
                [attr.x1]="padLeft"
                [attr.x2]="svgWidth() - padRight"
                [attr.y1]="tick.y"
                [attr.y2]="tick.y"
                class="chart-grid-line"
              />
              <text
                [attr.x]="padLeft - 6"
                [attr.y]="tick.y + 3"
                text-anchor="end"
                class="chart-axis-label"
              >
                {{ tick.label }}
              </text>
            }

            <line
              [attr.x1]="padLeft"
              [attr.x2]="svgWidth() - padRight"
              [attr.y1]="baselineY"
              [attr.y2]="baselineY"
              class="chart-baseline"
            />

            <!-- Bar groups -->
            @for (bar of bars(); track bar.point.month) {
              <g
                class="chart-bar-group"
                tabindex="0"
                role="button"
                [attr.aria-label]="bar.point.label + ' sales ' + formatMoney(bar.point.sales)"
                (mouseenter)="selectedPoint.set(bar.point)"
                (focus)="selectedPoint.set(bar.point)"
                (click)="onSelect(bar.point)"
                (keydown.enter)="onSelect(bar.point)"
              >
                <rect
                  [attr.x]="bar.slotX"
                  [attr.y]="padTop"
                  [attr.width]="bar.slotWidth"
                  [attr.height]="plotHeight + 24"
                  class="chart-hit-target"
                />

                <!-- Sales bar -->
                <rect
                  [attr.x]="bar.salesX"
                  [attr.y]="bar.salesY"
                  [attr.width]="bar.barWidth"
                  [attr.height]="bar.salesH"
                  rx="2"
                  class="chart-bar chart-bar--sales"
                >
                  <title>{{ bar.point.label }} Sales: {{ formatMoney(bar.point.sales) }}</title>
                </rect>
                @if (bar.point.sales !== 0) {
                  <text
                    [attr.x]="bar.salesX + bar.barWidth / 2"
                    [attr.y]="bar.salesY - 4"
                    text-anchor="middle"
                    class="chart-value-label"
                  >
                    {{ bar.salesLabel }}
                  </text>
                }

                <!-- Profit bar (if visible) -->
                @if (hasProfit() && bar.point.grossProfit !== undefined) {
                  <rect
                    [attr.x]="bar.profitX"
                    [attr.y]="bar.profitY"
                    [attr.width]="bar.barWidth"
                    [attr.height]="bar.profitH"
                    rx="2"
                    class="chart-bar"
                    [class.chart-bar--profit]="!bar.profitNegative"
                    [class.chart-bar--loss]="bar.profitNegative"
                  >
                    <title>
                      {{ bar.point.label }} Gross profit: {{ formatMoney(bar.point.grossProfit) }}
                    </title>
                  </rect>
                  @if (bar.point.grossProfit !== 0) {
                    <text
                      [attr.x]="bar.profitX + bar.barWidth / 2"
                      [attr.y]="bar.profitNegative ? bar.profitY + bar.profitH + 10 : bar.profitY - 4"
                      text-anchor="middle"
                      class="chart-value-label"
                      [class.chart-value-label--loss]="bar.profitNegative"
                    >
                      {{ bar.profitLabel }}
                    </text>
                  }
                }

                <!-- Month label -->
                <text
                  [attr.x]="bar.xCenter"
                  [attr.y]="svgHeight - 8"
                  text-anchor="middle"
                  class="chart-axis-label"
                >
                  {{ shortMonth(bar.point.label) }}
                </text>
              </g>
            }
          </svg>
        </div>
      }
    </section>
  `, styles: ["/* angular:styles/component:scss;477c035468fe3a1b9c723c704417c3a9b1d3d05cd3f9662bdc6c2e2409b47e3e;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/dashboard/charts/sales-profit-chart.component.ts */\n.chart-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n}\n.chart-card__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n  margin-bottom: var(--space-3);\n}\n.chart-card__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.chart-card__subtitle,\n.chart-card__readout {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.chart-card__readout strong {\n  color: var(--color-ink);\n}\n.chart-legend {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.chart-legend__item {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.chart-legend__swatch {\n  width: 10px;\n  height: 10px;\n  border-radius: 2px;\n  display: inline-block;\n}\n.chart-legend__swatch--sales {\n  background-color: var(--color-accent);\n}\n.chart-legend__swatch--profit {\n  background-color: var(--color-positive);\n}\n.chart-scroll {\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n}\n.chart-svg {\n  display: block;\n  width: 100%;\n  height: auto;\n}\n.chart-grid-line {\n  stroke: var(--color-border);\n  stroke-width: 1;\n  stroke-dasharray: 2 3;\n}\n.chart-baseline {\n  stroke: var(--color-border);\n  stroke-width: 1;\n}\n.chart-axis-label {\n  fill: var(--color-muted);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n}\n.chart-value-label {\n  fill: var(--color-ink);\n  font-size: 9px;\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  pointer-events: none;\n}\n.chart-value-label--loss {\n  fill: var(--color-danger);\n}\n.chart-hit-target {\n  fill: transparent;\n}\n.chart-bar-group {\n  cursor: pointer;\n  outline: none;\n}\n.chart-bar-group:hover .chart-hit-target,\n.chart-bar-group:focus-visible .chart-hit-target {\n  fill: rgba(31, 95, 91, 0.05);\n}\n.chart-bar--sales {\n  fill: var(--color-accent);\n}\n.chart-bar--profit {\n  fill: var(--color-positive);\n}\n.chart-bar--loss {\n  fill: var(--color-danger);\n}\n.chart-empty {\n  padding: var(--space-6) 0;\n  text-align: center;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=sales-profit-chart.component.css.map */\n"] }]
  }], null, { data: [{
    type: Input
  }], pointClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalesProfitChartComponent, { className: "SalesProfitChartComponent", filePath: "src/app/pages/dashboard/charts/sales-profit-chart.component.ts", lineNumber: 333 });
})();

// src/app/pages/dashboard/dashboard.component.ts
var _c0 = () => [1, 2, 3, 4, 5, 6];
var _forTrack03 = ($index, $item) => $item.id;
var _forTrack13 = ($index, $item) => $item.hospitalId;
var _forTrack2 = ($index, $item) => $item.doctorId;
var _forTrack3 = ($index, $item) => $item.key;
var _forTrack4 = ($index, $item) => $item._id || $item.accountId || $item.name;
function DashboardComponent_Conditional_22_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275element(1, "div", 12)(2, "div", 13)(3, "div", 14);
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, DashboardComponent_Conditional_22_For_2_Template, 4, 0, "div", 11, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function DashboardComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-empty-state", 15);
    \u0275\u0275listener("actionClick", function DashboardComponent_Conditional_23_Template_app_empty_state_actionClick_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.loadDashboard());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("message", ctx_r1.error());
  }
}
function DashboardComponent_Conditional_24_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_For_2_Template_button_click_0_listener() {
      const metric_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openDetail(metric_r5.detailQuery));
    });
    \u0275\u0275elementStart(1, "span", 33);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 34);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const metric_r5 = ctx.$implicit;
    \u0275\u0275classProp("kpi-cell--interactive", !!metric_r5.detailQuery);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r5.label);
    \u0275\u0275advance();
    \u0275\u0275classProp("kpi-cell__value--danger", metric_r5.tone === "danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", metric_r5.value, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(metric_r5.subtext);
  }
}
function DashboardComponent_Conditional_24_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" ", s_r6.alerts.lowStockCount, " ", s_r6.alerts.lowStockCount === 1 ? "item" : "items", " low in stock ");
  }
}
function DashboardComponent_Conditional_24_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " No low-stock items ");
  }
}
function DashboardComponent_Conditional_24_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Conditional_17_Template_button_click_0_listener() {
      const cash_r8 = \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openDetail(cash_r8.today.detailQuery));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2, " Today cash in ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " \xB7 out ");
    \u0275\u0275elementStart(6, "strong");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "button", 19);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Conditional_17_Template_button_click_8_listener() {
      const cash_r8 = \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openDetail(cash_r8.thisMonth.detailQuery));
    });
    \u0275\u0275elementStart(9, "span");
    \u0275\u0275text(10, " Month cash in ");
    \u0275\u0275elementStart(11, "strong");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275text(13, " \xB7 out ");
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cash_r8 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(cash_r8.today.cashIn));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(cash_r8.today.cashOut));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(cash_r8.thisMonth.cashIn));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(cash_r8.thisMonth.cashOut));
  }
}
function DashboardComponent_Conditional_24_Conditional_18_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-cash-chart", 36);
    \u0275\u0275listener("pointClick", function DashboardComponent_Conditional_24_Conditional_18_Conditional_2_Template_app_cash_chart_pointClick_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onCashChartClick($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r11 = \u0275\u0275nextContext();
    \u0275\u0275property("data", c_r11.cashInVsOut);
  }
}
function DashboardComponent_Conditional_24_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 20)(1, "app-sales-profit-chart", 36);
    \u0275\u0275listener("pointClick", function DashboardComponent_Conditional_24_Conditional_18_Template_app_sales_profit_chart_pointClick_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onSalesChartClick($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, DashboardComponent_Conditional_24_Conditional_18_Conditional_2_Template, 1, 1, "app-cash-chart", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r11 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("data", c_r11.monthlySalesVsProfit);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeBank() && c_r11.cashInVsOut ? 2 : -1);
  }
}
function DashboardComponent_Conditional_24_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, "No hospital sales recorded this month.");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_24_Conditional_27_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Conditional_27_For_14_Template_tr_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const s_r6 = \u0275\u0275nextContext(2);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.topHospitals.detailQuery));
    });
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 29);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 29);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r13 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r13.shortName || row_r13.hospitalName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r13.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(row_r13.value));
    \u0275\u0275advance();
    \u0275\u0275classProp("text-danger", row_r13.due > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(row_r13.due));
  }
}
function DashboardComponent_Conditional_24_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Hospital");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 29);
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 29);
    \u0275\u0275text(9, "Sales");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 29);
    \u0275\u0275text(11, "Due");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275repeaterCreate(13, DashboardComponent_Conditional_24_Conditional_27_For_14_Template, 9, 6, "tr", 38, _forTrack13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275repeater(s_r6.topHospitals.items);
  }
}
function DashboardComponent_Conditional_24_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, "No doctor sales recorded this month.");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_24_Conditional_35_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Conditional_35_For_14_Template_tr_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const s_r6 = \u0275\u0275nextContext(2);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.topDoctors.detailQuery));
    });
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 29);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 29);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r15 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r15.doctorName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r15.caseCount);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r15.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(row_r15.salesValue));
  }
}
function DashboardComponent_Conditional_24_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Doctor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 29);
    \u0275\u0275text(7, "Cases");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 29);
    \u0275\u0275text(9, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 29);
    \u0275\u0275text(11, "Sales");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "tbody");
    \u0275\u0275repeaterCreate(13, DashboardComponent_Conditional_24_Conditional_35_For_14_Template, 9, 4, "tr", 38, _forTrack2);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(13);
    \u0275\u0275repeater(s_r6.topDoctors.items);
  }
}
function DashboardComponent_Conditional_24_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1, "No product sales recorded this month.");
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_24_Conditional_43_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Conditional_43_For_12_Template_tr_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const s_r6 = \u0275\u0275nextContext(2);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.stentsSoldByProduct.detailQuery));
    });
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 29);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r17 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r17.productName || row_r17.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r17.quantity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(row_r17.grossSales));
  }
}
function DashboardComponent_Conditional_24_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "table", 28)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th", 29);
    \u0275\u0275text(7, "Qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 29);
    \u0275\u0275text(9, "Sales");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "tbody");
    \u0275\u0275repeaterCreate(11, DashboardComponent_Conditional_24_Conditional_43_For_12_Template, 7, 3, "tr", 38, _forTrack3);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275repeater(s_r6.stentsSoldByProduct.items);
  }
}
function DashboardComponent_Conditional_24_Conditional_96_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Conditional_96_For_18_Template_tr_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const s_r6 = \u0275\u0275nextContext(2);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.cashAndBank.detailQuery));
    });
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 29);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const acc_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(acc_r20.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(acc_r20.kind || "account");
    \u0275\u0275advance();
    \u0275\u0275classProp("text-danger", acc_r20.balance < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(acc_r20.balance));
  }
}
function DashboardComponent_Conditional_24_Conditional_96_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 31)(1, "header", 23)(2, "h2", 24);
    \u0275\u0275text(3, "Cash and bank accounts");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 25);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Conditional_96_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r18);
      const s_r6 = \u0275\u0275nextContext();
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.cashAndBank.detailQuery));
    });
    \u0275\u0275text(5, " Account balances ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 27)(7, "table", 28)(8, "thead")(9, "tr")(10, "th");
    \u0275\u0275text(11, "Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th");
    \u0275\u0275text(13, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 29);
    \u0275\u0275text(15, "Balance");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "tbody");
    \u0275\u0275repeaterCreate(17, DashboardComponent_Conditional_24_Conditional_96_For_18_Template, 7, 5, "tr", 38, _forTrack4);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(17);
    \u0275\u0275repeater(s_r6.cashAndBank.accounts);
  }
}
function DashboardComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 16);
    \u0275\u0275repeaterCreate(1, DashboardComponent_Conditional_24_For_2_Template, 7, 7, "button", 17, _forTrack03);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "section", 18)(4, "button", 19);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_button_click_4_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.alerts.expiringDetailQuery));
    });
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 19);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_button_click_7_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.alerts.lowStockDetailQuery));
    });
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275conditionalCreate(9, DashboardComponent_Conditional_24_Conditional_9_Template, 1, 2)(10, DashboardComponent_Conditional_24_Conditional_10_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 19);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_button_click_11_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.expensesThisMonth.detailQuery));
    });
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, " Expenses this month: ");
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(17, DashboardComponent_Conditional_24_Conditional_17_Template, 16, 4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, DashboardComponent_Conditional_24_Conditional_18_Template, 3, 2, "section", 20);
    \u0275\u0275elementStart(19, "section", 21)(20, "div", 22)(21, "header", 23)(22, "h2", 24);
    \u0275\u0275text(23, "Top hospitals (this month)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 25);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_button_click_24_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.topHospitals.detailQuery));
    });
    \u0275\u0275text(25, " View report ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(26, DashboardComponent_Conditional_24_Conditional_26_Template, 2, 0, "p", 26)(27, DashboardComponent_Conditional_24_Conditional_27_Template, 15, 0, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 22)(29, "header", 23)(30, "h2", 24);
    \u0275\u0275text(31, "Top doctors (this month)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "button", 25);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_button_click_32_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.topDoctors.detailQuery));
    });
    \u0275\u0275text(33, " View report ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(34, DashboardComponent_Conditional_24_Conditional_34_Template, 2, 0, "p", 26)(35, DashboardComponent_Conditional_24_Conditional_35_Template, 15, 0, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div", 22)(37, "header", 23)(38, "h2", 24);
    \u0275\u0275text(39, "Stents sold by product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "button", 25);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_button_click_40_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.stentsSoldByProduct.detailQuery));
    });
    \u0275\u0275text(41, " View report ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(42, DashboardComponent_Conditional_24_Conditional_42_Template, 2, 0, "p", 26)(43, DashboardComponent_Conditional_24_Conditional_43_Template, 13, 0, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div", 22)(45, "header", 23)(46, "h2", 24);
    \u0275\u0275text(47, "Expiring lots & dues");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "button", 25);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_button_click_48_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.alerts.expiringDetailQuery));
    });
    \u0275\u0275text(49, " Expiry report ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(50, "div", 27)(51, "table", 28)(52, "thead")(53, "tr")(54, "th");
    \u0275\u0275text(55, "Item");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "th", 29);
    \u0275\u0275text(57, "Count");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "th", 29);
    \u0275\u0275text(59, "Amount / Qty");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(60, "tbody")(61, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_tr_click_61_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.alerts.expiringDetailQuery));
    });
    \u0275\u0275elementStart(62, "td");
    \u0275\u0275text(63, "Expired lots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(64, "td", 29);
    \u0275\u0275text(65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "td", 29);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_tr_click_68_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.alerts.expiringDetailQuery));
    });
    \u0275\u0275elementStart(69, "td");
    \u0275\u0275text(70, "Expiring within 30 days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(71, "td", 29);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "td", 29);
    \u0275\u0275text(74);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_tr_click_75_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.alerts.expiringDetailQuery));
    });
    \u0275\u0275elementStart(76, "td");
    \u0275\u0275text(77, "Expiring within 60 days");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "td", 29);
    \u0275\u0275text(79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(80, "td", 29);
    \u0275\u0275text(81);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_tr_click_82_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.receivableAndPayable.receivableDetailQuery));
    });
    \u0275\u0275elementStart(83, "td");
    \u0275\u0275text(84, "Receivable dues");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(85, "td", 29);
    \u0275\u0275text(86);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(87, "td", 29);
    \u0275\u0275text(88);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(89, "tr", 30);
    \u0275\u0275listener("click", function DashboardComponent_Conditional_24_Template_tr_click_89_listener() {
      const s_r6 = \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(s_r6.receivableAndPayable.payableDetailQuery));
    });
    \u0275\u0275elementStart(90, "td");
    \u0275\u0275text(91, "Payable dues");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "td", 29);
    \u0275\u0275text(93);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "td", 29);
    \u0275\u0275text(95);
    \u0275\u0275elementEnd()()()()()()();
    \u0275\u0275conditionalCreate(96, DashboardComponent_Conditional_24_Conditional_96_Template, 19, 0, "section", 31);
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    const s_r6 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.kpiMetrics());
    \u0275\u0275advance(3);
    \u0275\u0275classProp("status-pill--warning", s_r6.alerts.expiringLotsCount > 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.expiryAlertsText());
    \u0275\u0275advance();
    \u0275\u0275classProp("status-pill--danger", s_r6.alerts.lowStockCount > 0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(s_r6.alerts.lowStockCount > 0 ? 9 : 10);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(s_r6.expensesThisMonth.totalAmount));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", s_r6.expensesThisMonth.expenseCount, ") ");
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_9_0 = s_r6.cashInOut) ? 17 : -1, tmp_9_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = ctx_r1.charts()) ? 18 : -1, tmp_10_0);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(s_r6.topHospitals.items.length === 0 ? 26 : 27);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(s_r6.topDoctors.items.length === 0 ? 34 : 35);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(s_r6.stentsSoldByProduct.items.length === 0 ? 42 : 43);
    \u0275\u0275advance(22);
    \u0275\u0275classProp("text-danger", ((s_r6.alerts.expirySummary == null ? null : s_r6.alerts.expirySummary.expired == null ? null : s_r6.alerts.expirySummary.expired.count) ?? 0) > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (s_r6.alerts.expirySummary == null ? null : s_r6.alerts.expirySummary.expired == null ? null : s_r6.alerts.expirySummary.expired.count) ?? 0, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (s_r6.alerts.expirySummary == null ? null : s_r6.alerts.expirySummary.expired == null ? null : s_r6.alerts.expirySummary.expired.totalQty) ?? 0, " qty");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((s_r6.alerts.expirySummary == null ? null : s_r6.alerts.expirySummary.days30 == null ? null : s_r6.alerts.expirySummary.days30.count) ?? 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (s_r6.alerts.expirySummary == null ? null : s_r6.alerts.expirySummary.days30 == null ? null : s_r6.alerts.expirySummary.days30.totalQty) ?? 0, " qty");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((s_r6.alerts.expirySummary == null ? null : s_r6.alerts.expirySummary.days60 == null ? null : s_r6.alerts.expirySummary.days60.count) ?? 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (s_r6.alerts.expirySummary == null ? null : s_r6.alerts.expirySummary.days60 == null ? null : s_r6.alerts.expirySummary.days60.totalQty) ?? 0, " qty");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", s_r6.receivableAndPayable.receivablePartiesCount, " parties");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(s_r6.receivableAndPayable.receivableTotal));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", s_r6.receivableAndPayable.payablePartiesCount, " parties");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatMoney(s_r6.receivableAndPayable.payableTotal));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeBank() && s_r6.cashAndBank && s_r6.cashAndBank.accounts.length > 0 ? 96 : -1);
  }
}
var ENDPOINT_ROUTE_MAP = {
  "/report-other/sales-analysis": "/reports/sales-analysis",
  "/report-hospital/supply-summary": "/reports/hospital-supply",
  "/report-doctor/doctor-sales": "/reports/doctor-sales",
  "/report-stock/stock": "/reports/stock-report",
  "/report-stock/expiry": "/reports/expiry-report",
  "/report-stock/low-stock": "/reports/low-stock",
  "/ledger/receivable-aging": "/money/aging",
  "/ledger/payable-summary": "/money/aging",
  "/report-other/expenses": "/reports/expense-report",
  "/report-cash/account-balances": "/reports/account-balances",
  "/report-cash/cash-flow": "/reports/cash-flow",
  "/report-profit/profit-loss": "/reports/profit-loss"
};
var DashboardComponent = class _DashboardComponent {
  constructor() {
    this.dashboardService = inject(DashboardService);
    this.permissionService = inject(PermissionService);
    this.router = inject(Router);
    this.canSeeProfit = computed(() => this.permissionService.canSeeProfit(), ...ngDevMode ? [{ debugName: "canSeeProfit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeBank = computed(() => this.permissionService.canSeeBank(), ...ngDevMode ? [{ debugName: "canSeeBank" }] : (
      /* istanbul ignore next */
      []
    ));
    this.plusIcon = Plus;
    this.receiptIcon = Receipt;
    this.cashIcon = ArrowDownUp;
    this.scanIcon = QrCode;
    this.refreshIcon = RefreshCw;
    this.loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    ));
    this.summary = signal(null, ...ngDevMode ? [{ debugName: "summary" }] : (
      /* istanbul ignore next */
      []
    ));
    this.charts = signal(null, ...ngDevMode ? [{ debugName: "charts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.subtitle = computed(() => {
      const s = this.summary();
      if (!s) {
        return "Key figures, expiring lots, dues, and monthly summaries.";
      }
      const asOf = formatDateDMY(s.asOfDate) || s.asOfDate;
      const within60 = s.alerts.expirySummary?.days60?.count ?? 0;
      if (within60 > 0) {
        return `As of ${asOf} \xB7 ${within60} ${within60 === 1 ? "lot expires" : "lots expire"} within 60 days`;
      }
      if (s.alerts.expiringLotsCount > 0) {
        const n = s.alerts.expiringLotsCount;
        return `As of ${asOf} \xB7 ${n} ${n === 1 ? "lot" : "lots"} expiring or expired`;
      }
      return `As of ${asOf} \xB7 No lots expiring soon`;
    }, ...ngDevMode ? [{ debugName: "subtitle" }] : (
      /* istanbul ignore next */
      []
    ));
    this.kpiMetrics = computed(() => {
      const s = this.summary();
      if (!s) {
        return [];
      }
      const metrics = [];
      if (this.canSeeBank() && s.cashAndBank) {
        const accCount = s.cashAndBank.accounts.length;
        metrics.push({
          id: "cash-bank",
          label: "Cash and banks",
          value: formatTaka(s.cashAndBank.totalBalance),
          subtext: `${accCount} ${accCount === 1 ? "account" : "accounts"}`,
          detailQuery: s.cashAndBank.detailQuery
        });
      }
      metrics.push({
        id: "sales-month",
        label: "Sales this month",
        value: formatTaka(s.sales.thisMonth.amount),
        subtext: `Today ${formatTaka(s.sales.today.amount)} (${s.sales.thisMonth.quantity} qty)`,
        detailQuery: s.sales.thisMonth.detailQuery
      });
      if (this.canSeeProfit() && s.profit) {
        const net = s.profit.netProfit;
        const netSign = net > 0 ? "+" : "";
        metrics.push({
          id: "gross-profit",
          label: "Gross profit",
          value: formatTaka(s.profit.grossProfit),
          subtext: `Net ${netSign}${formatTaka(net)}`,
          tone: net < 0 ? "danger" : "default",
          detailQuery: s.profit.detailQuery
        });
      }
      metrics.push({
        id: "receivable",
        label: "Receivable",
        value: formatTaka(s.receivableAndPayable.receivableTotal),
        subtext: `${s.receivableAndPayable.receivablePartiesCount} parties`,
        detailQuery: s.receivableAndPayable.receivableDetailQuery
      });
      metrics.push({
        id: "payable",
        label: "Payable",
        value: formatTaka(s.receivableAndPayable.payableTotal),
        subtext: `${s.receivableAndPayable.payablePartiesCount} parties`,
        detailQuery: s.receivableAndPayable.payableDetailQuery
      });
      metrics.push({
        id: "stock-value",
        label: s.stockInHand.value !== void 0 ? "Stock value" : "Stock in hand",
        value: s.stockInHand.value !== void 0 ? formatTaka(s.stockInHand.value) : `${s.stockInHand.totalQty} units`,
        subtext: `${s.stockInHand.count} products \xB7 ${s.stockInHand.totalQty} units`,
        detailQuery: s.stockInHand.detailQuery
      });
      return metrics;
    }, ...ngDevMode ? [{ debugName: "kpiMetrics" }] : (
      /* istanbul ignore next */
      []
    ));
    this.expiryAlertsText = computed(() => {
      const s = this.summary();
      if (!s) {
        return "";
      }
      const within60 = s.alerts.expirySummary?.days60?.count ?? 0;
      const expired = s.alerts.expirySummary?.expired?.count ?? 0;
      if (within60 > 0) {
        return `${within60} ${within60 === 1 ? "lot expires" : "lots expire"} within 60 days`;
      }
      if (expired > 0) {
        return `${expired} ${expired === 1 ? "lot is" : "lots are"} already expired`;
      }
      if (s.alerts.expiringLotsCount > 0) {
        const n = s.alerts.expiringLotsCount;
        return `${n} ${n === 1 ? "lot" : "lots"} expiring within 90 days`;
      }
      return "No lots expiring within 90 days";
    }, ...ngDevMode ? [{ debugName: "expiryAlertsText" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadDashboard();
  }
  loadDashboard() {
    this.loading.set(true);
    this.error.set("");
    forkJoin({
      summary: this.dashboardService.getSummary({ topLimit: 5 }).pipe(catchError((err) => {
        this.error.set(err?.error?.message || "Could not load dashboard summary.");
        return of(null);
      })),
      charts: this.dashboardService.getCharts({ months: 6 }).pipe(catchError(() => of(null)))
    }).subscribe(({ summary, charts }) => {
      if (summary?.success && summary.data) {
        this.summary.set(summary.data);
      } else if (!this.error()) {
        this.error.set("Could not load dashboard summary.");
      }
      if (charts?.success && charts.data) {
        this.charts.set(charts.data);
      }
      this.loading.set(false);
    });
  }
  openDetail(detailQuery) {
    if (!detailQuery) {
      return;
    }
    const route = ENDPOINT_ROUTE_MAP[detailQuery.endpoint];
    if (!route) {
      return;
    }
    const queryParams = {};
    if (detailQuery.filter) {
      for (const [key, val] of Object.entries(detailQuery.filter)) {
        if (val !== void 0 && val !== null && val !== "") {
          queryParams[key] = String(val);
        }
      }
    }
    if (detailQuery.endpoint === "/ledger/receivable-aging") {
      queryParams["tab"] = "receivable";
    } else if (detailQuery.endpoint === "/ledger/payable-summary") {
      queryParams["tab"] = "payable";
    }
    void this.router.navigate([route], { queryParams });
  }
  onSalesChartClick(point) {
    this.openDetail(point.detailQuery);
  }
  onCashChartClick(point) {
    this.openDetail(point.detailQuery);
  }
  formatMoney(value) {
    return formatTaka(value ?? 0);
  }
  static {
    this.\u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 25, vars: 18, consts: [[1, "dashboard"], ["title", "Dashboard", 3, "subtitle"], ["variant", "secondary", "size", "sm", 3, "clicked", "loading"], [3, "img", "size", "strokeWidth"], ["aria-label", "Quick actions", 1, "quick-actions"], ["routerLink", "/sales/cases/new", 1, "quick-action"], ["routerLink", "/money/expenses/new", 1, "quick-action"], ["routerLink", "/money/collections-payments/new", 1, "quick-action"], ["routerLink", "/stock/lots", 1, "quick-action"], ["aria-busy", "true", 1, "kpi-strip", "kpi-strip--loading"], ["title", "Could not load dashboard", "actionLabel", "Retry", 3, "message"], [1, "kpi-cell", "kpi-cell--skeleton"], [1, "skeleton-line", "skeleton-line--sm"], [1, "skeleton-line", "skeleton-line--lg"], [1, "skeleton-line", "skeleton-line--md"], ["title", "Could not load dashboard", "actionLabel", "Retry", 3, "actionClick", "message"], ["aria-label", "Key figures", 1, "kpi-strip"], ["type", "button", 1, "kpi-cell", 3, "kpi-cell--interactive"], ["aria-label", "Operational alerts and cash summary", 1, "status-strip"], ["type", "button", 1, "status-pill", 3, "click"], ["aria-label", "Monthly charts", 1, "charts-grid"], ["aria-label", "Summary tables", 1, "tables-grid"], [1, "panel"], [1, "panel__header"], [1, "panel__title"], ["type", "button", 1, "panel__link", 3, "click"], [1, "panel__empty"], [1, "compact-table-wrap"], [1, "compact-table"], [1, "num"], [1, "clickable-row", 3, "click"], ["aria-label", "Cash and bank accounts", 1, "panel"], ["type", "button", 1, "kpi-cell", 3, "click"], [1, "kpi-cell__label"], [1, "kpi-cell__value"], [1, "kpi-cell__subtext"], [3, "pointClick", "data"], [3, "data"], [1, "clickable-row"], [1, "text-muted"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function DashboardComponent_Template_app_button_clicked_2_listener() {
          return ctx.loadDashboard();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Refresh ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "nav", 4)(6, "a", 5);
        \u0275\u0275element(7, "lucide-icon", 3);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "New case");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "a", 6);
        \u0275\u0275element(11, "lucide-icon", 3);
        \u0275\u0275elementStart(12, "span");
        \u0275\u0275text(13, "New expense");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "a", 7);
        \u0275\u0275element(15, "lucide-icon", 3);
        \u0275\u0275elementStart(16, "span");
        \u0275\u0275text(17, "Cash in/out");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "a", 8);
        \u0275\u0275element(19, "lucide-icon", 3);
        \u0275\u0275elementStart(20, "span");
        \u0275\u0275text(21, "Scan lot");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(22, DashboardComponent_Conditional_22_Template, 3, 1, "div", 9)(23, DashboardComponent_Conditional_23_Template, 1, 1, "app-empty-state", 10)(24, DashboardComponent_Conditional_24_Template, 97, 26);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_17_0;
        \u0275\u0275advance();
        \u0275\u0275property("subtitle", ctx.subtitle());
        \u0275\u0275advance();
        \u0275\u0275property("loading", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.refreshIcon)("size", 15)("strokeWidth", 1.75);
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.plusIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.receiptIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.cashIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.scanIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.loading() && !ctx.summary() ? 22 : ctx.error() && !ctx.summary() ? 23 : (tmp_17_0 = ctx.summary()) ? 24 : -1, tmp_17_0);
      }
    }, dependencies: [
      CommonModule,
      RouterLink,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      EmptyStateComponent,
      SalesProfitChartComponent,
      CashChartComponent
    ], styles: ["\n.dashboard[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.quick-actions[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.quick-action[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  min-height: var(--touch-target-min);\n  padding: 0 var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-accent);\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: none;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.quick-action[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n  border-color: var(--color-accent);\n}\n.kpi-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.kpi-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  padding: var(--space-3) var(--space-4);\n  background: transparent;\n  border: 0;\n  border-right: var(--border-width) solid var(--color-border);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  font-family: inherit;\n  min-width: 0;\n}\n.kpi-cell--interactive[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.kpi-cell--interactive[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.kpi-cell__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.kpi-cell__value[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.25;\n}\n.kpi-cell__value--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.kpi-cell__subtext[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.status-strip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  min-height: 36px;\n  padding: var(--space-1) var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  text-align: left;\n}\n.status-pill[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.status-pill--warning[_ngcontent-%COMP%] {\n  border-color: rgba(183, 121, 31, 0.4);\n  color: var(--color-warning);\n}\n.status-pill--danger[_ngcontent-%COMP%] {\n  border-color: rgba(176, 58, 46, 0.4);\n  color: var(--color-danger);\n}\n.charts-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.tables-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.panel[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  min-width: 0;\n}\n.panel__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  margin-bottom: var(--space-3);\n}\n.panel__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.panel__link[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 0;\n  padding: 0;\n  color: var(--color-accent);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.panel__link[_ngcontent-%COMP%]:hover {\n  color: var(--color-accent-hover);\n  text-decoration: underline;\n}\n.panel__empty[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: var(--space-4) 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.compact-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n}\n.compact-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.compact-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.compact-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-2);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.compact-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.compact-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.compact-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.clickable-row[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.clickable-row[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background-color: var(--color-row-hover);\n}\n.text-danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.text-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  text-transform: capitalize;\n}\n.kpi-cell--skeleton[_ngcontent-%COMP%] {\n  gap: var(--space-2);\n}\n.skeleton-line[_ngcontent-%COMP%] {\n  background-color: var(--color-row-hover);\n  border-radius: 2px;\n  height: 12px;\n}\n.skeleton-line--sm[_ngcontent-%COMP%] {\n  width: 55%;\n}\n.skeleton-line--lg[_ngcontent-%COMP%] {\n  width: 75%;\n  height: 22px;\n}\n.skeleton-line--md[_ngcontent-%COMP%] {\n  width: 65%;\n}\n@media (max-width: 1024px) {\n  .charts-grid[_ngcontent-%COMP%], \n   .tables-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .quick-actions[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .kpi-strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .kpi-cell[_ngcontent-%COMP%] {\n    padding: var(--space-3);\n  }\n  .kpi-cell__value[_ngcontent-%COMP%] {\n    font-size: 17px;\n  }\n  .status-pill[_ngcontent-%COMP%] {\n    width: 100%;\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=dashboard.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{ standalone: true, selector: "app-dashboard", imports: [
      CommonModule,
      RouterLink,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      EmptyStateComponent,
      SalesProfitChartComponent,
      CashChartComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="dashboard">
  <app-page-header title="Dashboard" [subtitle]="subtitle()">
    <app-button
      variant="secondary"
      size="sm"
      [loading]="loading()"
      (clicked)="loadDashboard()"
    >
      <lucide-icon [img]="refreshIcon" [size]="15" [strokeWidth]="1.75" />
      Refresh
    </app-button>
  </app-page-header>

  <!-- Quick actions row (44px touch targets on mobile) -->
  <nav class="quick-actions" aria-label="Quick actions">
    <a class="quick-action" routerLink="/sales/cases/new">
      <lucide-icon [img]="plusIcon" [size]="16" [strokeWidth]="1.75" />
      <span>New case</span>
    </a>
    <a class="quick-action" routerLink="/money/expenses/new">
      <lucide-icon [img]="receiptIcon" [size]="16" [strokeWidth]="1.75" />
      <span>New expense</span>
    </a>
    <a class="quick-action" routerLink="/money/collections-payments/new">
      <lucide-icon [img]="cashIcon" [size]="16" [strokeWidth]="1.75" />
      <span>Cash in/out</span>
    </a>
    <a class="quick-action" routerLink="/stock/lots">
      <lucide-icon [img]="scanIcon" [size]="16" [strokeWidth]="1.75" />
      <span>Scan lot</span>
    </a>
  </nav>

  @if (loading() && !summary()) {
    <div class="kpi-strip kpi-strip--loading" aria-busy="true">
      @for (item of [1, 2, 3, 4, 5, 6]; track item) {
        <div class="kpi-cell kpi-cell--skeleton">
          <div class="skeleton-line skeleton-line--sm"></div>
          <div class="skeleton-line skeleton-line--lg"></div>
          <div class="skeleton-line skeleton-line--md"></div>
        </div>
      }
    </div>
  } @else if (error() && !summary()) {
    <app-empty-state
      title="Could not load dashboard"
      [message]="error()"
      actionLabel="Retry"
      (actionClick)="loadDashboard()"
    />
  } @else if (summary(); as s) {
    <!-- Top strip of 5 to 6 key figures -->
    <section class="kpi-strip" aria-label="Key figures">
      @for (metric of kpiMetrics(); track metric.id) {
        <button
          type="button"
          class="kpi-cell"
          [class.kpi-cell--interactive]="!!metric.detailQuery"
          (click)="openDetail(metric.detailQuery)"
        >
          <span class="kpi-cell__label">{{ metric.label }}</span>
          <span
            class="kpi-cell__value"
            [class.kpi-cell__value--danger]="metric.tone === 'danger'"
          >
            {{ metric.value }}
          </span>
          <span class="kpi-cell__subtext">{{ metric.subtext }}</span>
        </button>
      }
    </section>

    <!-- Status & cash/expense strip -->
    <section class="status-strip" aria-label="Operational alerts and cash summary">
      <button
        type="button"
        class="status-pill"
        [class.status-pill--warning]="s.alerts.expiringLotsCount > 0"
        (click)="openDetail(s.alerts.expiringDetailQuery)"
      >
        <span>{{ expiryAlertsText() }}</span>
      </button>

      <button
        type="button"
        class="status-pill"
        [class.status-pill--danger]="s.alerts.lowStockCount > 0"
        (click)="openDetail(s.alerts.lowStockDetailQuery)"
      >
        <span>
          @if (s.alerts.lowStockCount > 0) {
            {{ s.alerts.lowStockCount }} {{ s.alerts.lowStockCount === 1 ? 'item' : 'items' }} low in stock
          } @else {
            No low-stock items
          }
        </span>
      </button>

      <button
        type="button"
        class="status-pill"
        (click)="openDetail(s.expensesThisMonth.detailQuery)"
      >
        <span>
          Expenses this month: <strong>{{ formatMoney(s.expensesThisMonth.totalAmount) }}</strong>
          ({{ s.expensesThisMonth.expenseCount }})
        </span>
      </button>

      @if (s.cashInOut; as cash) {
        <button
          type="button"
          class="status-pill"
          (click)="openDetail(cash.today.detailQuery)"
        >
          <span>
            Today cash in <strong>{{ formatMoney(cash.today.cashIn) }}</strong> \xB7 out
            <strong>{{ formatMoney(cash.today.cashOut) }}</strong>
          </span>
        </button>

        <button
          type="button"
          class="status-pill"
          (click)="openDetail(cash.thisMonth.detailQuery)"
        >
          <span>
            Month cash in <strong>{{ formatMoney(cash.thisMonth.cashIn) }}</strong> \xB7 out
            <strong>{{ formatMoney(cash.thisMonth.cashOut) }}</strong>
          </span>
        </button>
      }
    </section>

    <!-- Two simple charts -->
    @if (charts(); as c) {
      <section class="charts-grid" aria-label="Monthly charts">
        <app-sales-profit-chart
          [data]="c.monthlySalesVsProfit"
          (pointClick)="onSalesChartClick($event)"
        />
        @if (canSeeBank() && c.cashInVsOut) {
          <app-cash-chart
            [data]="c.cashInVsOut"
            (pointClick)="onCashChartClick($event)"
          />
        }
      </section>
    }

    <!-- Compact tables -->
    <section class="tables-grid" aria-label="Summary tables">
      <!-- Top hospitals -->
      <div class="panel">
        <header class="panel__header">
          <h2 class="panel__title">Top hospitals (this month)</h2>
          <button
            type="button"
            class="panel__link"
            (click)="openDetail(s.topHospitals.detailQuery)"
          >
            View report
          </button>
        </header>
        @if (s.topHospitals.items.length === 0) {
          <p class="panel__empty">No hospital sales recorded this month.</p>
        } @else {
          <div class="compact-table-wrap">
            <table class="compact-table">
              <thead>
                <tr>
                  <th>Hospital</th>
                  <th class="num">Qty</th>
                  <th class="num">Sales</th>
                  <th class="num">Due</th>
                </tr>
              </thead>
              <tbody>
                @for (row of s.topHospitals.items; track row.hospitalId) {
                  <tr class="clickable-row" (click)="openDetail(s.topHospitals.detailQuery)">
                    <td>{{ row.shortName || row.hospitalName }}</td>
                    <td class="num">{{ row.quantity }}</td>
                    <td class="num">{{ formatMoney(row.value) }}</td>
                    <td class="num" [class.text-danger]="row.due > 0">{{ formatMoney(row.due) }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>

      <!-- Top doctors -->
      <div class="panel">
        <header class="panel__header">
          <h2 class="panel__title">Top doctors (this month)</h2>
          <button
            type="button"
            class="panel__link"
            (click)="openDetail(s.topDoctors.detailQuery)"
          >
            View report
          </button>
        </header>
        @if (s.topDoctors.items.length === 0) {
          <p class="panel__empty">No doctor sales recorded this month.</p>
        } @else {
          <div class="compact-table-wrap">
            <table class="compact-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th class="num">Cases</th>
                  <th class="num">Qty</th>
                  <th class="num">Sales</th>
                </tr>
              </thead>
              <tbody>
                @for (row of s.topDoctors.items; track row.doctorId) {
                  <tr class="clickable-row" (click)="openDetail(s.topDoctors.detailQuery)">
                    <td>{{ row.doctorName }}</td>
                    <td class="num">{{ row.caseCount }}</td>
                    <td class="num">{{ row.quantity }}</td>
                    <td class="num">{{ formatMoney(row.salesValue) }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>

      <!-- Stents sold by product -->
      <div class="panel">
        <header class="panel__header">
          <h2 class="panel__title">Stents sold by product</h2>
          <button
            type="button"
            class="panel__link"
            (click)="openDetail(s.stentsSoldByProduct.detailQuery)"
          >
            View report
          </button>
        </header>
        @if (s.stentsSoldByProduct.items.length === 0) {
          <p class="panel__empty">No product sales recorded this month.</p>
        } @else {
          <div class="compact-table-wrap">
            <table class="compact-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th class="num">Qty</th>
                  <th class="num">Sales</th>
                </tr>
              </thead>
              <tbody>
                @for (row of s.stentsSoldByProduct.items; track row.key) {
                  <tr class="clickable-row" (click)="openDetail(s.stentsSoldByProduct.detailQuery)">
                    <td>{{ row.productName || row.label }}</td>
                    <td class="num">{{ row.quantity }}</td>
                    <td class="num">{{ formatMoney(row.grossSales) }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>

      <!-- Expiring lots & dues -->
      <div class="panel">
        <header class="panel__header">
          <h2 class="panel__title">Expiring lots &amp; dues</h2>
          <button
            type="button"
            class="panel__link"
            (click)="openDetail(s.alerts.expiringDetailQuery)"
          >
            Expiry report
          </button>
        </header>
        <div class="compact-table-wrap">
          <table class="compact-table">
            <thead>
              <tr>
                <th>Item</th>
                <th class="num">Count</th>
                <th class="num">Amount / Qty</th>
              </tr>
            </thead>
            <tbody>
              <tr class="clickable-row" (click)="openDetail(s.alerts.expiringDetailQuery)">
                <td>Expired lots</td>
                <td class="num" [class.text-danger]="(s.alerts.expirySummary?.expired?.count ?? 0) > 0">
                  {{ s.alerts.expirySummary?.expired?.count ?? 0 }}
                </td>
                <td class="num">{{ s.alerts.expirySummary?.expired?.totalQty ?? 0 }} qty</td>
              </tr>
              <tr class="clickable-row" (click)="openDetail(s.alerts.expiringDetailQuery)">
                <td>Expiring within 30 days</td>
                <td class="num">{{ s.alerts.expirySummary?.days30?.count ?? 0 }}</td>
                <td class="num">{{ s.alerts.expirySummary?.days30?.totalQty ?? 0 }} qty</td>
              </tr>
              <tr class="clickable-row" (click)="openDetail(s.alerts.expiringDetailQuery)">
                <td>Expiring within 60 days</td>
                <td class="num">{{ s.alerts.expirySummary?.days60?.count ?? 0 }}</td>
                <td class="num">{{ s.alerts.expirySummary?.days60?.totalQty ?? 0 }} qty</td>
              </tr>
              <tr class="clickable-row" (click)="openDetail(s.receivableAndPayable.receivableDetailQuery)">
                <td>Receivable dues</td>
                <td class="num">{{ s.receivableAndPayable.receivablePartiesCount }} parties</td>
                <td class="num">{{ formatMoney(s.receivableAndPayable.receivableTotal) }}</td>
              </tr>
              <tr class="clickable-row" (click)="openDetail(s.receivableAndPayable.payableDetailQuery)">
                <td>Payable dues</td>
                <td class="num">{{ s.receivableAndPayable.payablePartiesCount }} parties</td>
                <td class="num">{{ formatMoney(s.receivableAndPayable.payableTotal) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Per-account cash and bank balances (when visible) -->
    @if (canSeeBank() && s.cashAndBank && s.cashAndBank.accounts.length > 0) {
      <section class="panel" aria-label="Cash and bank accounts">
        <header class="panel__header">
          <h2 class="panel__title">Cash and bank accounts</h2>
          <button
            type="button"
            class="panel__link"
            (click)="openDetail(s.cashAndBank.detailQuery)"
          >
            Account balances
          </button>
        </header>
        <div class="compact-table-wrap">
          <table class="compact-table">
            <thead>
              <tr>
                <th>Account</th>
                <th>Type</th>
                <th class="num">Balance</th>
              </tr>
            </thead>
            <tbody>
              @for (acc of s.cashAndBank.accounts; track acc._id || acc.accountId || acc.name) {
                <tr class="clickable-row" (click)="openDetail(s.cashAndBank.detailQuery)">
                  <td>{{ acc.name }}</td>
                  <td class="text-muted">{{ acc.kind || 'account' }}</td>
                  <td class="num" [class.text-danger]="acc.balance < 0">{{ formatMoney(acc.balance) }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    }
  }
</div>
`, styles: ["/* src/app/pages/dashboard/dashboard.component.scss */\n.dashboard {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.quick-actions {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.quick-action {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  min-height: var(--touch-target-min);\n  padding: 0 var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-accent);\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: none;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.quick-action:hover {\n  background-color: var(--color-row-hover);\n  border-color: var(--color-accent);\n}\n.kpi-strip {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n}\n.kpi-cell {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  padding: var(--space-3) var(--space-4);\n  background: transparent;\n  border: 0;\n  border-right: var(--border-width) solid var(--color-border);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  font-family: inherit;\n  min-width: 0;\n}\n.kpi-cell--interactive {\n  cursor: pointer;\n}\n.kpi-cell--interactive:hover {\n  background-color: var(--color-row-hover);\n}\n.kpi-cell__label {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-weight: 500;\n}\n.kpi-cell__value {\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.25;\n}\n.kpi-cell__value--danger {\n  color: var(--color-danger);\n}\n.kpi-cell__subtext {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.status-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.status-pill {\n  display: inline-flex;\n  align-items: center;\n  min-height: 36px;\n  padding: var(--space-1) var(--space-3);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  text-align: left;\n}\n.status-pill:hover {\n  background-color: var(--color-row-hover);\n}\n.status-pill--warning {\n  border-color: rgba(183, 121, 31, 0.4);\n  color: var(--color-warning);\n}\n.status-pill--danger {\n  border-color: rgba(176, 58, 46, 0.4);\n  color: var(--color-danger);\n}\n.charts-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.tables-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.panel {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  min-width: 0;\n}\n.panel__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  margin-bottom: var(--space-3);\n}\n.panel__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.panel__link {\n  background: transparent;\n  border: 0;\n  padding: 0;\n  color: var(--color-accent);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.panel__link:hover {\n  color: var(--color-accent-hover);\n  text-decoration: underline;\n}\n.panel__empty {\n  margin: 0;\n  padding: var(--space-4) 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.compact-table-wrap {\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n}\n.compact-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.compact-table th,\n.compact-table td {\n  padding: var(--space-2) var(--space-2);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.compact-table th {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-muted);\n  white-space: nowrap;\n}\n.compact-table tbody tr:last-child td {\n  border-bottom: 0;\n}\n.compact-table .num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.clickable-row {\n  cursor: pointer;\n}\n.clickable-row:hover td {\n  background-color: var(--color-row-hover);\n}\n.text-danger {\n  color: var(--color-danger);\n}\n.text-muted {\n  color: var(--color-muted);\n  text-transform: capitalize;\n}\n.kpi-cell--skeleton {\n  gap: var(--space-2);\n}\n.skeleton-line {\n  background-color: var(--color-row-hover);\n  border-radius: 2px;\n  height: 12px;\n}\n.skeleton-line--sm {\n  width: 55%;\n}\n.skeleton-line--lg {\n  width: 75%;\n  height: 22px;\n}\n.skeleton-line--md {\n  width: 65%;\n}\n@media (max-width: 1024px) {\n  .charts-grid,\n  .tables-grid {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .quick-actions {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .kpi-strip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .kpi-cell {\n    padding: var(--space-3);\n  }\n  .kpi-cell__value {\n    font-size: 17px;\n  }\n  .status-pill {\n    width: 100%;\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=dashboard.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src/app/pages/dashboard/dashboard.component.ts", lineNumber: 78 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-YYE6JELP.js.map
