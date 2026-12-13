import {
  StockService
} from "./chunk-DMGSLFKB.js";
import {
  BadgeComponent,
  DataTableComponent,
  FilterRowComponent,
  PaginationComponent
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
  ArrowLeft,
  LucideAngularComponent,
  LucideAngularModule
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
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
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/stock/movements/movements.component.ts
var _c0 = ["typeTpl"];
var _c1 = ["qtyTpl"];
var _c2 = ["docTpl"];
function MovementsComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getTypeTone(row_r1.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getTypeLabel(row_r1.type), " ");
  }
}
function MovementsComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("movement-qty--in", row_r3.quantity > 0)("movement-qty--out", row_r3.quantity < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatSignedQty(row_r3.quantity), " ");
  }
}
function MovementsComponent_ng_template_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r4.refNo);
  }
}
function MovementsComponent_ng_template_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r4.refModule);
  }
}
function MovementsComponent_ng_template_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function MovementsComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275conditionalCreate(1, MovementsComponent_ng_template_13_Conditional_1_Template, 2, 1, "span", 13);
    \u0275\u0275conditionalCreate(2, MovementsComponent_ng_template_13_Conditional_2_Template, 2, 1, "span", 14);
    \u0275\u0275conditionalCreate(3, MovementsComponent_ng_template_13_Conditional_3_Template, 2, 0, "span");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.refNo ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.refModule ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!row_r4.refNo && !row_r4.refModule ? 3 : -1);
  }
}
var MOVEMENT_TYPE_LABELS = {
  opening: "Opening",
  "purchase-in": "Purchase in",
  "case-out": "Case out",
  "sales-return-in": "Sales return",
  "purchase-return-out": "Purchase return",
  "write-off": "Write-off",
  "transfer-out": "Transfer out",
  "transfer-in": "Transfer in",
  adjustment: "Adjustment"
};
var MOVEMENT_TYPE_TONES = {
  opening: "accent",
  "purchase-in": "positive",
  "case-out": "warning",
  "sales-return-in": "positive",
  "purchase-return-out": "warning",
  "write-off": "danger",
  "transfer-out": "neutral",
  "transfer-in": "accent",
  adjustment: "neutral"
};
var MovementsComponent = class _MovementsComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.route = inject(ActivatedRoute);
    this.stockService = inject(StockService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lots = signal([], ...ngDevMode ? [{ debugName: "lots" }] : (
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
    this.pageSize = signal(25, ...ngDevMode ? [{ debugName: "pageSize" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = "";
    this.lotFilter = "";
    this.typeFilter = "";
    this.refModuleFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.filterSelects = computed(() => [
      {
        key: "lot",
        label: "Lot",
        placeholder: "All lots",
        value: this.lotFilter,
        options: [...this.lots()].sort((a, b) => a.lotNumber.localeCompare(b.lotNumber)).map((l) => ({ label: l.lotNumber, value: l._id }))
      },
      {
        key: "type",
        label: "Type",
        placeholder: "All types",
        value: this.typeFilter,
        options: Object.entries(MOVEMENT_TYPE_LABELS).map(([value, label]) => ({
          label,
          value
        }))
      },
      {
        key: "refModule",
        label: "Document",
        placeholder: "All documents",
        value: this.refModuleFilter,
        options: [
          { label: "Opening stock", value: "opening" },
          { label: "Purchase receipt", value: "purchase-receipt" },
          { label: "Purchase return", value: "purchase-return" },
          { label: "Sales case", value: "sales-case" },
          { label: "Sales return", value: "sales-return" },
          { label: "Write-off", value: "write-off" },
          { label: "Stock transfer", value: "stock-transfer" },
          { label: "Stock count", value: "stock-count" }
        ]
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.columns = [
      {
        key: "date",
        label: "Date",
        type: "date",
        formatter: (row) => formatDateDMY(row.date || row.createdAt)
      },
      {
        key: "lot",
        label: "Lot",
        formatter: (row) => this.getLotNumber(row)
      },
      {
        key: "type",
        label: "Type",
        cellTemplate: this.typeTpl
      },
      {
        key: "quantity",
        label: "Quantity",
        type: "number",
        align: "right",
        cellTemplate: this.qtyTpl
      },
      {
        key: "document",
        label: "Document",
        cellTemplate: this.docTpl
      },
      {
        key: "warehouse",
        label: "Warehouse",
        hideOnMobile: true,
        formatter: (row) => this.getWarehouseName(row) || "\u2014"
      },
      {
        key: "createdBy",
        label: "By",
        hideOnMobile: true,
        formatter: (row) => this.getCreatedByName(row) || "\u2014"
      },
      {
        key: "note",
        label: "Note",
        hideOnMobile: true,
        formatter: (row) => row.note || "\u2014"
      }
    ];
    this.route.queryParams.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.lotFilter = params["lot"] || "";
      this.currentPage.set(1);
      this.loadMovements();
    });
    this.loadLotsLookup();
  }
  loadLotsLookup() {
    this.stockService.getAllLots({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => this.lots.set(res.data ?? [])
    });
  }
  loadMovements() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.lotFilter) {
      filter.lot = this.lotFilter;
    }
    if (this.typeFilter) {
      filter.type = this.typeFilter;
    }
    if (this.refModuleFilter) {
      filter.refModule = this.refModuleFilter;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }
    if (this.search) {
      filter.search = this.search;
    }
    this.stockService.getMovements(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalCount.set(res.count ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load stock movements");
      }
    });
  }
  onFiltersChanged(state) {
    this.search = state.search.trim();
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.lotFilter = state.selectValues["lot"] ?? "";
    this.typeFilter = state.selectValues["type"] ?? "";
    this.refModuleFilter = state.selectValues["refModule"] ?? "";
    this.currentPage.set(1);
    this.loadMovements();
  }
  onPageChanged(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadMovements();
  }
  goBack() {
    this.router.navigate(["/stock/lots"]);
  }
  getTypeLabel(type) {
    return MOVEMENT_TYPE_LABELS[type] ?? type;
  }
  getTypeTone(type) {
    return MOVEMENT_TYPE_TONES[type] ?? "neutral";
  }
  formatSignedQty(qty) {
    const num = Number(qty) || 0;
    return num > 0 ? `+${num}` : `${num}`;
  }
  getLotNumber(row) {
    if (typeof row.lot === "object" && row.lot) {
      return row.lot.lotNumber || "\u2014";
    }
    return "\u2014";
  }
  getWarehouseName(row) {
    if (typeof row.warehouse === "object" && row.warehouse) {
      return row.warehouse.name;
    }
    return "";
  }
  getCreatedByName(row) {
    if (typeof row.createdBy === "object" && row.createdBy) {
      return row.createdBy.name || row.createdBy.username || "";
    }
    return "";
  }
  static {
    this.\u0275fac = function MovementsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MovementsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MovementsComponent, selectors: [["app-movements"]], viewQuery: function MovementsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.typeTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.qtyTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.docTpl = _t.first);
      }
    }, decls: 15, vars: 10, consts: [["typeTpl", ""], ["qtyTpl", ""], ["docTpl", ""], [1, "movements-page"], ["title", "Stock movements", "subtitle", "Immutable ledger of every stock in, out, transfer, write-off, and adjustment"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["searchPlaceholder", "Search document no. or note...", 3, "filterChange", "showDateRange", "selects"], ["emptyTitle", "No stock movements found", "emptyMessage", "Adjust your filters or record opening stock / purchase receipts.", 3, "columns", "rows", "loading"], [3, "pageChange", "totalCount", "currentPage", "pageSize"], [3, "tone"], [1, "num", "movement-qty"], [1, "movement-doc"], [1, "movement-doc__no", "num"], [1, "movement-doc__mod"]], template: function MovementsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "app-page-header", 4)(2, "app-button", 5);
        \u0275\u0275listener("clicked", function MovementsComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 6);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back to lots");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(6, "app-filter-row", 7);
        \u0275\u0275listener("filterChange", function MovementsComponent_Template_app_filter_row_filterChange_6_listener($event) {
          return ctx.onFiltersChanged($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(7, "app-data-table", 8);
        \u0275\u0275elementStart(8, "app-pagination", 9);
        \u0275\u0275listener("pageChange", function MovementsComponent_Template_app_pagination_pageChange_8_listener($event) {
          return ctx.onPageChanged($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(9, MovementsComponent_ng_template_9_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, MovementsComponent_ng_template_11_Template, 2, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(13, MovementsComponent_ng_template_13_Template, 4, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275property("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("totalCount", ctx.totalCount())("currentPage", ctx.currentPage())("pageSize", ctx.pageSize());
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.movements-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.movement-qty[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n.movement-qty--in[_ngcontent-%COMP%] {\n  color: var(--color-success, #15803d);\n}\n.movement-qty--out[_ngcontent-%COMP%] {\n  color: var(--color-danger, #b91c1c);\n}\n.movement-doc[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.movement-doc__no[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.movement-doc__mod[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=movements.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MovementsComponent, [{
    type: Component,
    args: [{ selector: "app-movements", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="movements-page">\n  <app-page-header\n    title="Stock movements"\n    subtitle="Immutable ledger of every stock in, out, transfer, write-off, and adjustment"\n  >\n    <app-button variant="secondary" (clicked)="goBack()">\n      <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>\n      <span>Back to lots</span>\n    </app-button>\n  </app-page-header>\n\n  <app-filter-row\n    searchPlaceholder="Search document no. or note..."\n    [showDateRange]="true"\n    [selects]="filterSelects()"\n    (filterChange)="onFiltersChanged($event)"\n  ></app-filter-row>\n\n  <app-data-table\n    [columns]="columns"\n    [rows]="rows()"\n    [loading]="loading()"\n    emptyTitle="No stock movements found"\n    emptyMessage="Adjust your filters or record opening stock / purchase receipts."\n  ></app-data-table>\n\n  <app-pagination\n    [totalCount]="totalCount()"\n    [currentPage]="currentPage()"\n    [pageSize]="pageSize()"\n    (pageChange)="onPageChanged($event)"\n  ></app-pagination>\n\n  <ng-template #typeTpl let-row>\n    <app-badge [tone]="getTypeTone(row.type)">\n      {{ getTypeLabel(row.type) }}\n    </app-badge>\n  </ng-template>\n\n  <ng-template #qtyTpl let-row>\n    <span\n      class="num movement-qty"\n      [class.movement-qty--in]="row.quantity > 0"\n      [class.movement-qty--out]="row.quantity < 0"\n    >\n      {{ formatSignedQty(row.quantity) }}\n    </span>\n  </ng-template>\n\n  <ng-template #docTpl let-row>\n    <div class="movement-doc">\n      @if (row.refNo) {\n        <span class="movement-doc__no num">{{ row.refNo }}</span>\n      }\n      @if (row.refModule) {\n        <span class="movement-doc__mod">{{ row.refModule }}</span>\n      }\n      @if (!row.refNo && !row.refModule) {\n        <span>\u2014</span>\n      }\n    </div>\n  </ng-template>\n</div>\n', styles: ["/* src/app/pages/stock/movements/movements.component.scss */\n:host {\n  display: block;\n}\n.movements-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.movement-qty {\n  font-weight: 600;\n}\n.movement-qty--in {\n  color: var(--color-success, #15803d);\n}\n.movement-qty--out {\n  color: var(--color-danger, #b91c1c);\n}\n.movement-doc {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.movement-doc__no {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.movement-doc__mod {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=movements.component.css.map */\n"] }]
  }], null, { typeTpl: [{
    type: ViewChild,
    args: ["typeTpl", { static: true }]
  }], qtyTpl: [{
    type: ViewChild,
    args: ["qtyTpl", { static: true }]
  }], docTpl: [{
    type: ViewChild,
    args: ["docTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MovementsComponent, { className: "MovementsComponent", filePath: "src/app/pages/stock/movements/movements.component.ts", lineNumber: 79 });
})();
export {
  MovementsComponent
};
//# sourceMappingURL=chunk-EZL3CBMQ.js.map
