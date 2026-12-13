import {
  PurchaseOrderCancelDialogComponent,
  getPurchaseOrderReceivedQty,
  getPurchaseOrderStatusLabel,
  getPurchaseOrderStatusTone,
  getPurchaseOrderSupplierName,
  getPurchaseOrderTotalAmount,
  getPurchaseOrderTotalQty
} from "./chunk-6A3L2TJY.js";
import {
  PurchaseOrderService
} from "./chunk-X265Q72D.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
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
import {
  formatDateDMY,
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  CircleX,
  Eye,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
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

// src/app/pages/purchase-order/purchase-order-list/purchase-order-list.component.ts
var _c0 = ["orderNoTpl"];
var _c1 = ["statusTpl"];
var _c2 = ["actionsTpl"];
var _c3 = () => ["purchaseOrders", "create"];
var _c4 = () => ["purchaseOrders", "edit"];
var _c5 = () => ["purchaseOrders", "cancel"];
function PurchaseOrderListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 9);
    \u0275\u0275listener("clicked", function PurchaseOrderListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNewOrder());
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275text(3, " New purchase order ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function PurchaseOrderListComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function PurchaseOrderListComponent_ng_template_5_Template_button_click_0_listener() {
      const row_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(row_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.orderNo, " ");
  }
}
function PurchaseOrderListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getStatusTone(row_r5.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(row_r5.status), " ");
  }
}
function PurchaseOrderListComponent_ng_template_9_Conditional_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 15);
    \u0275\u0275listener("click", function PurchaseOrderListComponent_ng_template_9_Conditional_5_ng_container_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r8);
      const row_r7 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r7));
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 15);
  }
}
function PurchaseOrderListComponent_ng_template_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseOrderListComponent_ng_template_9_Conditional_5_ng_container_0_Template, 5, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c4));
  }
}
function PurchaseOrderListComponent_ng_template_9_Conditional_6_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 16);
    \u0275\u0275listener("click", function PurchaseOrderListComponent_ng_template_9_Conditional_6_ng_container_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r9);
      const row_r7 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelOrder(row_r7));
    });
    \u0275\u0275element(2, "lucide-icon", 10);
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
function PurchaseOrderListComponent_ng_template_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseOrderListComponent_ng_template_9_Conditional_6_ng_container_0_Template, 5, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c5));
  }
}
function PurchaseOrderListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "button", 14);
    \u0275\u0275listener("click", function PurchaseOrderListComponent_ng_template_9_Template_button_click_1_listener() {
      const row_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(row_r7));
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "View");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, PurchaseOrderListComponent_ng_template_9_Conditional_5_Template, 1, 2, "ng-container");
    \u0275\u0275conditionalCreate(6, PurchaseOrderListComponent_ng_template_9_Conditional_6_Template, 1, 2, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.canEditOrder(row_r7) ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCancelOrder(row_r7) ? 6 : -1);
  }
}
var PurchaseOrderListComponent = class _PurchaseOrderListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.purchaseOrderService = inject(PurchaseOrderService);
    this.supplierService = inject(SupplierService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.EyeIcon = Eye;
    this.PencilIcon = Pencil;
    this.XCircleIcon = CircleX;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.suppliers = signal([], ...ngDevMode ? [{ debugName: "suppliers" }] : (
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
    this.supplierFilter = "";
    this.statusFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = computed(() => {
      const sortedSuppliers = [...this.suppliers()].sort((a, b) => a.name.localeCompare(b.name));
      return [
        {
          key: "supplier",
          label: "Supplier",
          placeholder: "All suppliers",
          options: [
            { label: "All suppliers", value: "" },
            ...sortedSuppliers.map((s) => ({
              label: s.isActive ? s.name : `${s.name} (Inactive)`,
              value: s._id
            }))
          ]
        },
        {
          key: "status",
          label: "Status",
          placeholder: "All statuses",
          options: [
            { label: "All statuses", value: "" },
            { label: "Open", value: "open" },
            { label: "Partly received", value: "partly-received" },
            { label: "Received", value: "received" },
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
    this.loadSuppliers();
    this.loadPurchaseOrders();
  }
  buildColumns() {
    const cols = [
      {
        key: "orderNo",
        label: "Order no",
        cellTemplate: this.orderNoTpl
      },
      {
        key: "date",
        label: "Date",
        type: "date"
      },
      {
        key: "supplier",
        label: "Supplier",
        formatter: (row) => getPurchaseOrderSupplierName(row)
      },
      {
        key: "expectedDate",
        label: "Expected date",
        hideOnMobile: true,
        formatter: (row) => row.expectedDate ? formatDateDMY(row.expectedDate) : "\u2014"
      },
      {
        key: "lines",
        label: "Qty (Recv / Ord)",
        align: "right",
        formatter: (row) => `${getPurchaseOrderReceivedQty(row)} / ${getPurchaseOrderTotalQty(row)}`
      }
    ];
    if (this.canSeeCost()) {
      cols.push({
        key: "totalAmount",
        label: "Expected total",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(getPurchaseOrderTotalAmount(row))
      });
    }
    cols.push({
      key: "status",
      label: "Status",
      cellTemplate: this.statusTpl
    }, {
      key: "actions",
      label: "Actions",
      align: "right",
      cellTemplate: this.actionsTpl
    });
    this.columns = cols;
  }
  onFilterChange(state) {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.supplierFilter = state.selectValues["supplier"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.currentPage.set(1);
    this.loadPurchaseOrders();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadPurchaseOrders();
  }
  openNewOrder() {
    void this.router.navigate(["/purchase/orders/new"]);
  }
  openDetail(row) {
    void this.router.navigate(["/purchase/orders", row._id]);
  }
  openEdit(row) {
    void this.router.navigate(["/purchase/orders", row._id, "edit"]);
  }
  canEditOrder(row) {
    return row.status === "open";
  }
  canCancelOrder(row) {
    return row.status === "open" || row.status === "partly-received";
  }
  getStatusLabel(status) {
    return getPurchaseOrderStatusLabel(status);
  }
  getStatusTone(status) {
    return getPurchaseOrderStatusTone(status);
  }
  getSupplierName(row) {
    return getPurchaseOrderSupplierName(row);
  }
  cancelOrder(row) {
    if (!this.canCancelOrder(row)) {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseOrderCancelDialogComponent, {
      data: {
        orderNo: row.orderNo,
        supplierName: getPurchaseOrderSupplierName(row)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.purchaseOrderService.cancelPurchaseOrder(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Purchase order cancelled");
            this.loadPurchaseOrders();
          } else {
            this.uiService.error(res.message || "Could not cancel purchase order");
          }
        },
        error: () => {
          this.uiService.error("Failed to cancel purchase order. Please try again.");
        }
      });
    });
  }
  loadSuppliers() {
    this.supplierService.getAllSuppliers({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && Array.isArray(res.data)) {
          this.suppliers.set(res.data);
        }
      }
    });
  }
  loadPurchaseOrders() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.supplierFilter) {
      filter.supplier = this.supplierFilter;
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
    this.purchaseOrderService.getAllPurchaseOrders(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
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
        this.uiService.error("Failed to load purchase orders");
      }
    });
  }
  static {
    this.\u0275fac = function PurchaseOrderListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseOrderListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseOrderListComponent, selectors: [["app-purchase-order-list"]], viewQuery: function PurchaseOrderListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.orderNoTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 12, vars: 11, consts: [["orderNoTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Purchase orders", "subtitle", "Create supplier purchase orders, track receiving status, and cancel open orders"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by order no or note", 3, "filterChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No purchase orders found", "emptyMessage", "No purchase orders match the current filters. Try clearing filters or create a new order.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], ["type", "button", 1, "order-link", 3, "click"], [3, "tone"], [1, "po-actions"], ["type", "button", "title", "View purchase order", "aria-label", "View purchase order", 1, "icon-btn", 3, "click"], ["type", "button", "title", "Edit purchase order", "aria-label", "Edit purchase order", 1, "icon-btn", 3, "click"], ["type", "button", "title", "Cancel purchase order", "aria-label", "Cancel purchase order", 1, "icon-btn", "icon-btn--danger", 3, "click"]], template: function PurchaseOrderListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 3)(1, "app-page-header", 4);
        \u0275\u0275template(2, PurchaseOrderListComponent_ng_container_2_Template, 4, 2, "ng-container", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 6);
        \u0275\u0275listener("filterChange", function PurchaseOrderListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-data-table", 7);
        \u0275\u0275template(5, PurchaseOrderListComponent_ng_template_5_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, PurchaseOrderListComponent_ng_template_7_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(9, PurchaseOrderListComponent_ng_template_9_Template, 7, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(11, "app-pagination", 8);
        \u0275\u0275listener("pageChange", function PurchaseOrderListComponent_Template_app_pagination_pageChange_11_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(10, _c3));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance(7);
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.order-link[_ngcontent-%COMP%] {\n  padding: 0;\n  border: none;\n  background: none;\n  color: var(--color-accent);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  text-decoration: none;\n}\n.order-link[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.po-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .po-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=purchase-order-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseOrderListComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-order-list", standalone: true, imports: [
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
    title="Purchase orders"
    subtitle="Create supplier purchase orders, track receiving status, and cancel open orders"
  >
    <ng-container *appCan="['purchaseOrders', 'create']">
      <app-button variant="primary" (clicked)="openNewOrder()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        New purchase order
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by order no or note"
    [showDateRange]="true"
    [selects]="filterSelects()"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No purchase orders found"
    emptyMessage="No purchase orders match the current filters. Try clearing filters or create a new order."
  />

  <ng-template #orderNoTpl let-row>
    <button
      type="button"
      class="order-link"
      (click)="openDetail(row)"
    >
      {{ row.orderNo }}
    </button>
  </ng-template>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="getStatusTone(row.status)">
      {{ getStatusLabel(row.status) }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="po-actions">
      <button
        type="button"
        class="icon-btn"
        title="View purchase order"
        aria-label="View purchase order"
        (click)="openDetail(row)"
      >
        <lucide-icon [img]="EyeIcon" [size]="15" />
        <span>View</span>
      </button>

      @if (canEditOrder(row)) {
        <ng-container *appCan="['purchaseOrders', 'edit']">
          <button
            type="button"
            class="icon-btn"
            title="Edit purchase order"
            aria-label="Edit purchase order"
            (click)="openEdit(row)"
          >
            <lucide-icon [img]="PencilIcon" [size]="15" />
            <span>Edit</span>
          </button>
        </ng-container>
      }

      @if (canCancelOrder(row)) {
        <ng-container *appCan="['purchaseOrders', 'cancel']">
          <button
            type="button"
            class="icon-btn icon-btn--danger"
            title="Cancel purchase order"
            aria-label="Cancel purchase order"
            (click)="cancelOrder(row)"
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
`, styles: ["/* src/app/pages/purchase-order/purchase-order-list/purchase-order-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.order-link {\n  padding: 0;\n  border: none;\n  background: none;\n  color: var(--color-accent);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  cursor: pointer;\n  text-decoration: none;\n}\n.order-link:hover {\n  text-decoration: underline;\n}\n.po-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .po-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=purchase-order-list.component.css.map */\n"] }]
  }], null, { orderNoTpl: [{
    type: ViewChild,
    args: ["orderNoTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseOrderListComponent, { className: "PurchaseOrderListComponent", filePath: "src/app/pages/purchase-order/purchase-order-list/purchase-order-list.component.ts", lineNumber: 78 });
})();
export {
  PurchaseOrderListComponent
};
//# sourceMappingURL=chunk-WJNOUNWU.js.map
