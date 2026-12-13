import {
  StockTransferCancelDialogComponent
} from "./chunk-QW7VMHFQ.js";
import {
  StockTransferService,
  getStockTransferStatusLabel,
  getStockTransferStatusTone,
  getStockTransferTotalQty,
  getStockTransferWarehouseName
} from "./chunk-5JI3MYUQ.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  BadgeComponent,
  DataTableComponent,
  FilterRowComponent,
  PaginationComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  MatDialog,
  MatDialogModule,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  CircleX,
  Eye,
  LucideAngularComponent,
  LucideAngularModule,
  Plus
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
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/stock-transfer/stock-transfer-list/stock-transfer-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["stock", "create"];
var _c3 = () => ["stock", "cancel"];
function StockTransferListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function StockTransferListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNewTransfer());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275text(3, " New transfer ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function StockTransferListComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getStatusTone(row_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(row_r3.status), " ");
  }
}
function StockTransferListComponent_ng_template_7_Conditional_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 13);
    \u0275\u0275listener("click", function StockTransferListComponent_ng_template_7_Conditional_5_ng_container_0_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const row_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelTransfer(row_r5, $event));
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 15);
  }
}
function StockTransferListComponent_ng_template_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StockTransferListComponent_ng_template_7_Conditional_5_ng_container_0_Template, 5, 2, "ng-container", 4);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c3));
  }
}
function StockTransferListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "button", 12);
    \u0275\u0275listener("click", function StockTransferListComponent_ng_template_7_Template_button_click_1_listener($event) {
      const row_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.openDetail(row_r5);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "View");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, StockTransferListComponent_ng_template_7_Conditional_5_Template, 1, 2, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.canCancelTransfer(row_r5) ? 5 : -1);
  }
}
var StockTransferListComponent = class _StockTransferListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.stockTransferService = inject(StockTransferService);
    this.setupService = inject(SetupService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.EyeIcon = Eye;
    this.XCircleIcon = CircleX;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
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
    this.pageSize = signal(20, ...ngDevMode ? [{ debugName: "pageSize" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = "";
    this.fromWarehouseFilter = "";
    this.toWarehouseFilter = "";
    this.statusFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.filterSelects = computed(() => {
      const sorted = [...this.warehouses()].sort((a, b) => a.name.localeCompare(b.name));
      const warehouseOptions = sorted.map((w) => ({
        label: w.isActive ? w.name : `${w.name} (Inactive)`,
        value: w._id
      }));
      return [
        {
          key: "fromWarehouse",
          label: "From warehouse",
          placeholder: "All warehouses",
          options: [{ label: "All warehouses", value: "" }, ...warehouseOptions]
        },
        {
          key: "toWarehouse",
          label: "To warehouse",
          placeholder: "All warehouses",
          options: [{ label: "All warehouses", value: "" }, ...warehouseOptions]
        },
        {
          key: "status",
          label: "Status",
          placeholder: "All statuses",
          options: [
            { label: "All statuses", value: "" },
            { label: "Posted", value: "posted" },
            { label: "Cancelled", value: "cancelled" }
          ]
        }
      ];
    }, ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.buildColumns();
    this.loadWarehouses();
    this.loadTransfers();
  }
  buildColumns() {
    this.columns = [
      {
        key: "transferNo",
        label: "Transfer no"
      },
      {
        key: "date",
        label: "Date",
        type: "date"
      },
      {
        key: "fromWarehouse",
        label: "From warehouse",
        formatter: (row) => getStockTransferWarehouseName(row.fromWarehouse)
      },
      {
        key: "toWarehouse",
        label: "To warehouse",
        formatter: (row) => getStockTransferWarehouseName(row.toWarehouse)
      },
      {
        key: "lines",
        label: "Qty",
        align: "right",
        formatter: (row) => String(getStockTransferTotalQty(row))
      },
      {
        key: "note",
        label: "Note",
        hideOnMobile: true,
        formatter: (row) => row.note || "\u2014"
      },
      {
        key: "status",
        label: "Status",
        cellTemplate: this.statusTpl
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        cellTemplate: this.actionsTpl
      }
    ];
  }
  loadTransfers() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.fromWarehouseFilter) {
      filter.fromWarehouse = this.fromWarehouseFilter;
    }
    if (this.toWarehouseFilter) {
      filter.toWarehouse = this.toWarehouseFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }
    this.stockTransferService.getAllTransfers(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.rows.set(res.data);
          this.totalCount.set(res.count ?? res.data.length);
        } else {
          this.rows.set([]);
          this.totalCount.set(0);
        }
      },
      error: () => {
        this.loading.set(false);
        this.rows.set([]);
        this.totalCount.set(0);
        this.uiService.error("Could not load stock transfers");
      }
    });
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.fromWarehouseFilter = state.selectValues["fromWarehouse"] ?? "";
    this.toWarehouseFilter = state.selectValues["toWarehouse"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadTransfers();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadTransfers();
  }
  openNewTransfer() {
    void this.router.navigate(["/stock/transfers/new"]);
  }
  openDetail(row) {
    void this.router.navigate(["/stock/transfers", row._id]);
  }
  canCancelTransfer(row) {
    return row.status === "posted";
  }
  cancelTransfer(row, event) {
    event.stopPropagation();
    if (!this.canCancelTransfer(row)) {
      return;
    }
    const dialogRef = this.dialog.open(StockTransferCancelDialogComponent, {
      data: {
        transferNo: row.transferNo,
        fromWarehouseName: getStockTransferWarehouseName(row.fromWarehouse),
        toWarehouseName: getStockTransferWarehouseName(row.toWarehouse)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.stockTransferService.cancelTransfer(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Stock transfer cancelled");
            this.loadTransfers();
          } else {
            this.uiService.error(res.message || "Could not cancel stock transfer");
          }
        },
        error: () => {
          this.uiService.error("Failed to cancel stock transfer. Please try again.");
        }
      });
    });
  }
  getStatusLabel(status) {
    return getStockTransferStatusLabel(status);
  }
  getStatusTone(status) {
    return getStockTransferStatusTone(status);
  }
  loadWarehouses() {
    this.setupService.getWarehouses({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && Array.isArray(res.data)) {
          this.warehouses.set(res.data);
        }
      },
      error: () => {
      }
    });
  }
  static {
    this.\u0275fac = function StockTransferListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockTransferListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockTransferListComponent, selectors: [["app-stock-transfer-list"]], viewQuery: function StockTransferListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 12, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Stock transfers", "subtitle", "Move lot stock between warehouses and cancel posted transfers"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by transfer no or note", 3, "filterChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No stock transfers found", "emptyMessage", "No stock transfers match the current filters. Try clearing filters or create a new transfer.", 3, "rowClick", "columns", "rows", "loading", "clickableRows"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "st-actions"], ["type", "button", "title", "View transfer", "aria-label", "View transfer", 1, "icon-btn", 3, "click"], ["type", "button", "title", "Cancel transfer", "aria-label", "Cancel transfer", 1, "icon-btn", "icon-btn--danger", 3, "click"]], template: function StockTransferListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, StockTransferListComponent_ng_container_2_Template, 4, 2, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filterChange", function StockTransferListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "app-data-table", 6);
        \u0275\u0275listener("rowClick", function StockTransferListComponent_Template_app_data_table_rowClick_4_listener($event) {
          return ctx.openDetail($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, StockTransferListComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, StockTransferListComponent_ng_template_7_Template, 6, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(9, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function StockTransferListComponent_Template_app_pagination_pageChange_9_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(11, _c2));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading())("clickableRows", true);
        \u0275\u0275advance(5);
        \u0275\u0275property("currentPage", ctx.currentPage())("pageSize", ctx.pageSize())("totalCount", ctx.totalCount());
      }
    }, dependencies: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.st-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.icon-btn--danger[_ngcontent-%COMP%]:hover {\n  background-color: rgba(176, 58, 46, 0.08);\n}\n/*# sourceMappingURL=stock-transfer-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockTransferListComponent, [{
    type: Component,
    args: [{ selector: "app-stock-transfer-list", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Stock transfers"
    subtitle="Move lot stock between warehouses and cancel posted transfers"
  >
    <ng-container *appCan="['stock', 'create']">
      <app-button variant="primary" (clicked)="openNewTransfer()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        New transfer
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by transfer no or note"
    [showDateRange]="true"
    [selects]="filterSelects()"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    [clickableRows]="true"
    emptyTitle="No stock transfers found"
    emptyMessage="No stock transfers match the current filters. Try clearing filters or create a new transfer."
    (rowClick)="openDetail($event)"
  />

  <ng-template #statusTpl let-row>
    <app-badge [tone]="getStatusTone(row.status)">
      {{ getStatusLabel(row.status) }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="st-actions">
      <button
        type="button"
        class="icon-btn"
        title="View transfer"
        aria-label="View transfer"
        (click)="openDetail(row); $event.stopPropagation()"
      >
        <lucide-icon [img]="EyeIcon" [size]="15" />
        <span>View</span>
      </button>

      @if (canCancelTransfer(row)) {
        <ng-container *appCan="['stock', 'cancel']">
          <button
            type="button"
            class="icon-btn icon-btn--danger"
            title="Cancel transfer"
            aria-label="Cancel transfer"
            (click)="cancelTransfer(row, $event)"
          >
            <lucide-icon [img]="XCircleIcon" [size]="15" />
            <span>Cancel</span>
          </button>
        </ng-container>
      }
    </div>
  </ng-template>

  <app-pagination
    [currentPage]="currentPage()"
    [pageSize]="pageSize()"
    [totalCount]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</section>
`, styles: ["/* src/app/pages/stock-transfer/stock-transfer-list/stock-transfer-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.st-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  transition: background-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n.icon-btn--danger:hover {\n  background-color: rgba(176, 58, 46, 0.08);\n}\n/*# sourceMappingURL=stock-transfer-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockTransferListComponent, { className: "StockTransferListComponent", filePath: "src/app/pages/stock-transfer/stock-transfer-list/stock-transfer-list.component.ts", lineNumber: 68 });
})();
export {
  StockTransferListComponent
};
//# sourceMappingURL=chunk-S3CHWTQF.js.map
