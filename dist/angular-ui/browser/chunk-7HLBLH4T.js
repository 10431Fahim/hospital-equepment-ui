import {
  StockInsightService
} from "./chunk-OANCA3OM.js";
import {
  BadgeComponent,
  DataTableComponent,
  TabsComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatDateDMY
} from "./chunk-W4OCWDZP.js";
import {
  Boxes,
  LucideAngularComponent,
  LucideAngularModule,
  RefreshCw
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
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
  __spreadProps,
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

// src/app/pages/stock/alerts/alerts.component.ts
var _c0 = ["expiringLotTpl"];
var _c1 = ["expiringWindowTpl"];
var _c2 = ["expiredLotTpl"];
var _c3 = ["expiredDaysTpl"];
var _c4 = ["lowStockDeficitTpl"];
function AlertsComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-data-table", 20);
    \u0275\u0275listener("rowClick", function AlertsComponent_Conditional_27_Template_app_data_table_rowClick_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openLot($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", ctx_r1.expiringColumns)("rows", ctx_r1.expiringRows())("loading", ctx_r1.loading())("clickable", true);
  }
}
function AlertsComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-data-table", 21);
    \u0275\u0275listener("rowClick", function AlertsComponent_Conditional_28_Template_app_data_table_rowClick_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openLot($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", ctx_r1.expiredColumns)("rows", ctx_r1.expiredRows())("loading", ctx_r1.loading())("clickable", true);
  }
}
function AlertsComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-data-table", 22);
    \u0275\u0275listener("rowClick", function AlertsComponent_Conditional_29_Template_app_data_table_rowClick_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openProductLots($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", ctx_r1.lowStockColumns)("rows", ctx_r1.lowStockRows())("loading", ctx_r1.loading())("clickable", true);
  }
}
function AlertsComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r5.lotNumber);
  }
}
function AlertsComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getExpiringTone(row_r6));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", row_r6.daysRemaining ?? row_r6.windowDays, "d (", row_r6.windowDays, "d window) ");
  }
}
function AlertsComponent_ng_template_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r7.lotNumber);
  }
}
function AlertsComponent_ng_template_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", row_r8.daysExpired, "d ago");
  }
}
function AlertsComponent_ng_template_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("-", row_r9.deficit);
  }
}
var AlertsComponent = class _AlertsComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.stockInsightService = inject(StockInsightService);
    this.uiService = inject(UiService);
    this.BoxesIcon = Boxes;
    this.RefreshCwIcon = RefreshCw;
    this.alertsData = signal(null, ...ngDevMode ? [{ debugName: "alertsData" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeTab = signal("expiring", ...ngDevMode ? [{ debugName: "activeTab" }] : (
      /* istanbul ignore next */
      []
    ));
    this.expiringRows = computed(() => {
      const buckets = this.alertsData()?.expiringSoon ?? [];
      return buckets.flatMap((b) => b.lots.map((lot) => __spreadProps(__spreadValues({}, lot), {
        windowDays: b.windowDays
      })));
    }, ...ngDevMode ? [{ debugName: "expiringRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.expiredRows = computed(() => this.alertsData()?.expired ?? [], ...ngDevMode ? [{ debugName: "expiredRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lowStockRows = computed(() => this.alertsData()?.lowStock ?? [], ...ngDevMode ? [{ debugName: "lowStockRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.expiringCount = computed(() => this.alertsData()?.summary?.expiringSoonCount ?? this.expiringRows().length, ...ngDevMode ? [{ debugName: "expiringCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.expiredCount = computed(() => this.alertsData()?.summary?.expiredCount ?? this.expiredRows().length, ...ngDevMode ? [{ debugName: "expiredCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lowStockCount = computed(() => this.alertsData()?.summary?.lowStockCount ?? this.lowStockRows().length, ...ngDevMode ? [{ debugName: "lowStockCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.tabs = computed(() => [
      {
        id: "expiring",
        label: "Expiring in 30/60/90 days",
        count: this.expiringCount()
      },
      {
        id: "expired",
        label: "Expired with stock",
        count: this.expiredCount()
      },
      {
        id: "lowStock",
        label: "Below reorder level",
        count: this.lowStockCount()
      }
    ], ...ngDevMode ? [{ debugName: "tabs" }] : (
      /* istanbul ignore next */
      []
    ));
    this.expiringColumns = [];
    this.expiredColumns = [];
    this.lowStockColumns = [];
  }
  ngOnInit() {
    this.expiringColumns = [
      {
        key: "product",
        label: "Product",
        formatter: (row) => row.product?.name || "\u2014"
      },
      {
        key: "sizeLabel",
        label: "Size",
        formatter: (row) => row.sizeLabel || row.variant?.sizeLabel || "\u2014"
      },
      {
        key: "lotNumber",
        label: "Lot",
        cellTemplate: this.expiringLotTpl
      },
      {
        key: "warehouse",
        label: "Warehouse",
        hideOnMobile: true,
        formatter: (row) => row.warehouse?.name || "\u2014"
      },
      {
        key: "expiry",
        label: "Expiry",
        type: "date",
        formatter: (row) => formatDateDMY(row.expiry)
      },
      {
        key: "window",
        label: "Remaining",
        cellTemplate: this.expiringWindowTpl
      },
      {
        key: "currentQty",
        label: "Stock",
        type: "number",
        align: "right"
      }
    ];
    this.expiredColumns = [
      {
        key: "product",
        label: "Product",
        formatter: (row) => row.product?.name || "\u2014"
      },
      {
        key: "sizeLabel",
        label: "Size",
        formatter: (row) => row.sizeLabel || row.variant?.sizeLabel || "\u2014"
      },
      {
        key: "lotNumber",
        label: "Lot",
        cellTemplate: this.expiredLotTpl
      },
      {
        key: "warehouse",
        label: "Warehouse",
        hideOnMobile: true,
        formatter: (row) => row.warehouse?.name || "\u2014"
      },
      {
        key: "expiry",
        label: "Expiry",
        type: "date",
        formatter: (row) => formatDateDMY(row.expiry)
      },
      {
        key: "daysExpired",
        label: "Expired",
        cellTemplate: this.expiredDaysTpl
      },
      {
        key: "currentQty",
        label: "Stock",
        type: "number",
        align: "right"
      }
    ];
    this.lowStockColumns = [
      {
        key: "product",
        label: "Product",
        formatter: (row) => row.product?.name || "\u2014"
      },
      {
        key: "sizeLabel",
        label: "Size",
        formatter: (row) => row.sizeLabel || row.variant?.sizeLabel || "\u2014"
      },
      {
        key: "availableQty",
        label: "Available",
        type: "number",
        align: "right"
      },
      {
        key: "reorderLevel",
        label: "Reorder level",
        type: "number",
        align: "right"
      },
      {
        key: "deficit",
        label: "Short by",
        type: "number",
        align: "right",
        cellTemplate: this.lowStockDeficitTpl
      }
    ];
    this.loadAlerts();
  }
  loadAlerts() {
    this.loading.set(true);
    this.stockInsightService.getAlerts().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.alertsData.set(res.data ?? null);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load stock alerts");
      }
    });
  }
  onTabChange(tabId) {
    if (tabId === "expiring" || tabId === "expired" || tabId === "lowStock") {
      this.activeTab.set(tabId);
    }
  }
  openLot(row) {
    this.router.navigate(["/stock/lots"], {
      queryParams: { lot: row.lotId, search: row.lotNumber }
    });
  }
  openProductLots(row) {
    this.router.navigate(["/stock/lots"], {
      queryParams: { product: row.product?._id }
    });
  }
  openAllLots() {
    this.router.navigate(["/stock/lots"]);
  }
  getExpiringTone(row) {
    const days = row.daysRemaining ?? row.windowDays;
    if (days <= 30) {
      return "danger";
    }
    return "warning";
  }
  static {
    this.\u0275fac = function AlertsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AlertsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AlertsComponent, selectors: [["app-alerts"]], viewQuery: function AlertsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7)(_c4, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.expiringLotTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.expiringWindowTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.expiredLotTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.expiredDaysTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.lowStockDeficitTpl = _t.first);
      }
    }, decls: 40, vars: 19, consts: [["expiringLotTpl", ""], ["expiringWindowTpl", ""], ["expiredLotTpl", ""], ["expiredDaysTpl", ""], ["lowStockDeficitTpl", ""], [1, "alerts-page"], ["title", "Stock alerts", "subtitle", "Lots expiring soon, expired stock still on hand, and items below reorder level"], ["variant", "secondary", 3, "clicked", "disabled"], [3, "img", "size"], ["variant", "secondary", 3, "clicked"], [1, "alerts-summary-strip"], ["type", "button", 1, "alerts-summary-card", 3, "click"], [1, "alerts-summary-card__label"], [1, "alerts-summary-card__value", "alerts-summary-card__value--warn", "num"], [1, "alerts-summary-card__value", "alerts-summary-card__value--danger", "num"], [1, "alerts-summary-card__value", "num"], [3, "tabChange", "tabs", "activeTab"], ["trackByKey", "lotId", "emptyTitle", "No expiring lots", "emptyMessage", "No in-stock lots are expiring within the configured 30/60/90 day windows.", 3, "columns", "rows", "loading", "clickable"], ["trackByKey", "lotId", "emptyTitle", "No expired stock", "emptyMessage", "There are no expired lots with remaining stock.", 3, "columns", "rows", "loading", "clickable"], ["emptyTitle", "No low stock items", "emptyMessage", "All tracked products and sizes are at or above their reorder levels.", 3, "columns", "rows", "loading", "clickable"], ["trackByKey", "lotId", "emptyTitle", "No expiring lots", "emptyMessage", "No in-stock lots are expiring within the configured 30/60/90 day windows.", 3, "rowClick", "columns", "rows", "loading", "clickable"], ["trackByKey", "lotId", "emptyTitle", "No expired stock", "emptyMessage", "There are no expired lots with remaining stock.", 3, "rowClick", "columns", "rows", "loading", "clickable"], ["emptyTitle", "No low stock items", "emptyMessage", "All tracked products and sizes are at or above their reorder levels.", 3, "rowClick", "columns", "rows", "loading", "clickable"], [1, "alert-lot-link", "num"], [3, "tone"], ["tone", "danger"], ["tone", "warning"]], template: function AlertsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 5)(1, "app-page-header", 6)(2, "app-button", 7);
        \u0275\u0275listener("clicked", function AlertsComponent_Template_app_button_clicked_2_listener() {
          return ctx.loadAlerts();
        });
        \u0275\u0275element(3, "lucide-icon", 8);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Refresh");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "app-button", 9);
        \u0275\u0275listener("clicked", function AlertsComponent_Template_app_button_clicked_6_listener() {
          return ctx.openAllLots();
        });
        \u0275\u0275element(7, "lucide-icon", 8);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Lots and stock");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "div", 10)(11, "button", 11);
        \u0275\u0275listener("click", function AlertsComponent_Template_button_click_11_listener() {
          return ctx.onTabChange("expiring");
        });
        \u0275\u0275elementStart(12, "span", 12);
        \u0275\u0275text(13, "Expiring in 30/60/90 days");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "span", 13);
        \u0275\u0275text(15);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "button", 11);
        \u0275\u0275listener("click", function AlertsComponent_Template_button_click_16_listener() {
          return ctx.onTabChange("expired");
        });
        \u0275\u0275elementStart(17, "span", 12);
        \u0275\u0275text(18, "Expired with stock");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "span", 14);
        \u0275\u0275text(20);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "button", 11);
        \u0275\u0275listener("click", function AlertsComponent_Template_button_click_21_listener() {
          return ctx.onTabChange("lowStock");
        });
        \u0275\u0275elementStart(22, "span", 12);
        \u0275\u0275text(23, "Below reorder level");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "span", 15);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(26, "app-tabs", 16);
        \u0275\u0275listener("tabChange", function AlertsComponent_Template_app_tabs_tabChange_26_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(27, AlertsComponent_Conditional_27_Template, 1, 4, "app-data-table", 17);
        \u0275\u0275conditionalCreate(28, AlertsComponent_Conditional_28_Template, 1, 4, "app-data-table", 18);
        \u0275\u0275conditionalCreate(29, AlertsComponent_Conditional_29_Template, 1, 4, "app-data-table", 19);
        \u0275\u0275template(30, AlertsComponent_ng_template_30_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(32, AlertsComponent_ng_template_32_Template, 2, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(34, AlertsComponent_ng_template_34_Template, 2, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(36, AlertsComponent_ng_template_36_Template, 2, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(38, AlertsComponent_ng_template_38_Template, 2, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.RefreshCwIcon)("size", 16);
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.BoxesIcon)("size", 16);
        \u0275\u0275advance(4);
        \u0275\u0275classProp("alerts-summary-card--active", ctx.activeTab() === "expiring");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.expiringCount(), " ");
        \u0275\u0275advance();
        \u0275\u0275classProp("alerts-summary-card--active", ctx.activeTab() === "expired");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.expiredCount(), " ");
        \u0275\u0275advance();
        \u0275\u0275classProp("alerts-summary-card--active", ctx.activeTab() === "lowStock");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.lowStockCount(), " ");
        \u0275\u0275advance();
        \u0275\u0275property("tabs", ctx.tabs())("activeTab", ctx.activeTab());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "expiring" ? 27 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "expired" ? 28 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.activeTab() === "lowStock" ? 29 : -1);
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      TabsComponent,
      DataTableComponent,
      BadgeComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.alerts-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.alerts-summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3);\n}\n.alerts-summary-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.12s ease;\n}\n.alerts-summary-card[_ngcontent-%COMP%]:hover, \n.alerts-summary-card--active[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n}\n.alerts-summary-card__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.alerts-summary-card__value[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--color-ink);\n}\n.alerts-summary-card__value--warn[_ngcontent-%COMP%] {\n  color: var(--color-warn, #b45309);\n}\n.alerts-summary-card__value--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger, #b91c1c);\n}\n.alert-lot-link[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-accent);\n}\n/*# sourceMappingURL=alerts.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AlertsComponent, [{
    type: Component,
    args: [{ selector: "app-alerts", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      TabsComponent,
      DataTableComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="alerts-page">
  <app-page-header
    title="Stock alerts"
    subtitle="Lots expiring soon, expired stock still on hand, and items below reorder level"
  >
    <app-button variant="secondary" (clicked)="loadAlerts()" [disabled]="loading()">
      <lucide-icon [img]="RefreshCwIcon" [size]="16"></lucide-icon>
      <span>Refresh</span>
    </app-button>
    <app-button variant="secondary" (clicked)="openAllLots()">
      <lucide-icon [img]="BoxesIcon" [size]="16"></lucide-icon>
      <span>Lots and stock</span>
    </app-button>
  </app-page-header>

  <div class="alerts-summary-strip">
    <button
      type="button"
      class="alerts-summary-card"
      [class.alerts-summary-card--active]="activeTab() === 'expiring'"
      (click)="onTabChange('expiring')"
    >
      <span class="alerts-summary-card__label">Expiring in 30/60/90 days</span>
      <span class="alerts-summary-card__value alerts-summary-card__value--warn num">
        {{ expiringCount() }}
      </span>
    </button>

    <button
      type="button"
      class="alerts-summary-card"
      [class.alerts-summary-card--active]="activeTab() === 'expired'"
      (click)="onTabChange('expired')"
    >
      <span class="alerts-summary-card__label">Expired with stock</span>
      <span class="alerts-summary-card__value alerts-summary-card__value--danger num">
        {{ expiredCount() }}
      </span>
    </button>

    <button
      type="button"
      class="alerts-summary-card"
      [class.alerts-summary-card--active]="activeTab() === 'lowStock'"
      (click)="onTabChange('lowStock')"
    >
      <span class="alerts-summary-card__label">Below reorder level</span>
      <span class="alerts-summary-card__value num">
        {{ lowStockCount() }}
      </span>
    </button>
  </div>

  <app-tabs
    [tabs]="tabs()"
    [activeTab]="activeTab()"
    (tabChange)="onTabChange($event)"
  ></app-tabs>

  @if (activeTab() === 'expiring') {
    <app-data-table
      [columns]="expiringColumns"
      [rows]="expiringRows()"
      [loading]="loading()"
      [clickable]="true"
      trackByKey="lotId"
      emptyTitle="No expiring lots"
      emptyMessage="No in-stock lots are expiring within the configured 30/60/90 day windows."
      (rowClick)="openLot($event)"
    ></app-data-table>
  }

  @if (activeTab() === 'expired') {
    <app-data-table
      [columns]="expiredColumns"
      [rows]="expiredRows()"
      [loading]="loading()"
      [clickable]="true"
      trackByKey="lotId"
      emptyTitle="No expired stock"
      emptyMessage="There are no expired lots with remaining stock."
      (rowClick)="openLot($event)"
    ></app-data-table>
  }

  @if (activeTab() === 'lowStock') {
    <app-data-table
      [columns]="lowStockColumns"
      [rows]="lowStockRows()"
      [loading]="loading()"
      [clickable]="true"
      emptyTitle="No low stock items"
      emptyMessage="All tracked products and sizes are at or above their reorder levels."
      (rowClick)="openProductLots($event)"
    ></app-data-table>
  }

  <ng-template #expiringLotTpl let-row>
    <span class="alert-lot-link num">{{ row.lotNumber }}</span>
  </ng-template>

  <ng-template #expiringWindowTpl let-row>
    <app-badge [tone]="getExpiringTone(row)">
      {{ row.daysRemaining ?? row.windowDays }}d ({{ row.windowDays }}d window)
    </app-badge>
  </ng-template>

  <ng-template #expiredLotTpl let-row>
    <span class="alert-lot-link num">{{ row.lotNumber }}</span>
  </ng-template>

  <ng-template #expiredDaysTpl let-row>
    <app-badge tone="danger">{{ row.daysExpired }}d ago</app-badge>
  </ng-template>

  <ng-template #lowStockDeficitTpl let-row>
    <app-badge tone="warning">-{{ row.deficit }}</app-badge>
  </ng-template>
</div>
`, styles: ["/* src/app/pages/stock/alerts/alerts.component.scss */\n:host {\n  display: block;\n}\n.alerts-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.alerts-summary-strip {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: var(--space-3);\n}\n.alerts-summary-card {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.12s ease;\n}\n.alerts-summary-card:hover,\n.alerts-summary-card--active {\n  border-color: var(--color-accent);\n}\n.alerts-summary-card__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.alerts-summary-card__value {\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--color-ink);\n}\n.alerts-summary-card__value--warn {\n  color: var(--color-warn, #b45309);\n}\n.alerts-summary-card__value--danger {\n  color: var(--color-danger, #b91c1c);\n}\n.alert-lot-link {\n  font-weight: 600;\n  color: var(--color-accent);\n}\n/*# sourceMappingURL=alerts.component.css.map */\n"] }]
  }], null, { expiringLotTpl: [{
    type: ViewChild,
    args: ["expiringLotTpl", { static: true }]
  }], expiringWindowTpl: [{
    type: ViewChild,
    args: ["expiringWindowTpl", { static: true }]
  }], expiredLotTpl: [{
    type: ViewChild,
    args: ["expiredLotTpl", { static: true }]
  }], expiredDaysTpl: [{
    type: ViewChild,
    args: ["expiredDaysTpl", { static: true }]
  }], lowStockDeficitTpl: [{
    type: ViewChild,
    args: ["lowStockDeficitTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AlertsComponent, { className: "AlertsComponent", filePath: "src/app/pages/stock/alerts/alerts.component.ts", lineNumber: 54 });
})();
export {
  AlertsComponent
};
//# sourceMappingURL=chunk-7HLBLH4T.js.map
