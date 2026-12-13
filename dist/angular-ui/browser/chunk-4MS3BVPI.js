import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  PurchaseReceiptCancelDialogComponent
} from "./chunk-GT22NL4S.js";
import {
  PurchaseReceiptService
} from "./chunk-N3BMBAEI.js";
import {
  getPurchaseReceiptStatusLabel,
  getPurchaseReceiptStatusTone,
  getPurchaseReceiptSupplierName,
  getPurchaseReceiptTotalQty,
  getPurchaseReceiptWarehouseName
} from "./chunk-B2J5PBM5.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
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
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  CircleX,
  Eye,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus,
  Upload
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
  forkJoin,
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
  ɵɵpipe,
  ɵɵpipeBind1,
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

// src/app/pages/purchase-receipt/purchase-receipt-list/purchase-receipt-list.component.ts
var _c0 = ["receiptNoTpl"];
var _c1 = ["statusTpl"];
var _c2 = ["actionsTpl"];
function PurchaseReceiptListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 10);
    \u0275\u0275listener("clicked", function PurchaseReceiptListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openBulkUpload());
    });
    \u0275\u0275element(2, "lucide-icon", 11);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Bulk upload");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "app-button", 12);
    \u0275\u0275listener("clicked", function PurchaseReceiptListComponent_ng_container_2_Template_app_button_clicked_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openCreate());
    });
    \u0275\u0275element(6, "lucide-icon", 11);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8, "New receipt");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.UploadIcon)("size", 16);
    \u0275\u0275advance(4);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function PurchaseReceiptListComponent_Conditional_4_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 14);
    \u0275\u0275text(2, "Page invoice total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 15);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 13)(7, "span", 14);
    \u0275\u0275text(8, "Page extra costs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 15);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 13)(13, "span", 14);
    \u0275\u0275text(14, "Page payable");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 15);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 3, ctx_r1.pageInvoiceTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 5, ctx_r1.pageExtraCostTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(17, 7, ctx_r1.pagePayableTotal()));
  }
}
function PurchaseReceiptListComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 13)(2, "span", 14);
    \u0275\u0275text(3, "Showing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 13)(7, "span", 14);
    \u0275\u0275text(8, "Page qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 15);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(11, PurchaseReceiptListComponent_Conditional_4_Conditional_11_Template, 18, 9);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r1.rows().length, " of ", ctx_r1.totalCount());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.pageTotalQty());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() ? 11 : -1);
  }
}
function PurchaseReceiptListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r3.receiptNo);
  }
}
function PurchaseReceiptListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.statusTone(row_r4.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.statusLabel(row_r4.status), " ");
  }
}
function PurchaseReceiptListComponent_ng_template_11_Conditional_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 20);
    \u0275\u0275listener("clicked", function PurchaseReceiptListComponent_ng_template_11_Conditional_3_ng_container_0_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r7);
      const row_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEdit(row_r6));
    });
    \u0275\u0275element(2, "lucide-icon", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 15);
  }
}
function PurchaseReceiptListComponent_ng_template_11_Conditional_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 21);
    \u0275\u0275listener("clicked", function PurchaseReceiptListComponent_ng_template_11_Conditional_3_ng_container_1_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r8);
      const row_r6 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelReceipt(row_r6));
    });
    \u0275\u0275element(2, "lucide-icon", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 15);
  }
}
function PurchaseReceiptListComponent_ng_template_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseReceiptListComponent_ng_template_11_Conditional_3_ng_container_0_Template, 3, 2, "ng-container", 5)(1, PurchaseReceiptListComponent_ng_template_11_Conditional_3_ng_container_1_Template, 3, 2, "ng-container", 5);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", "purchaseReceipts:edit");
    \u0275\u0275advance();
    \u0275\u0275property("appCan", "purchaseReceipts:cancel");
  }
}
function PurchaseReceiptListComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275listener("click", function PurchaseReceiptListComponent_ng_template_11_Template_div_click_0_listener($event) {
      return $event.stopPropagation();
    });
    \u0275\u0275elementStart(1, "app-button", 19);
    \u0275\u0275listener("clicked", function PurchaseReceiptListComponent_ng_template_11_Template_app_button_clicked_1_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openDetail(row_r6));
    });
    \u0275\u0275element(2, "lucide-icon", 11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, PurchaseReceiptListComponent_ng_template_11_Conditional_3_Template, 2, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.EyeIcon)("size", 15);
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r6.status === "posted" ? 3 : -1);
  }
}
var PurchaseReceiptListComponent = class _PurchaseReceiptListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.purchaseReceiptService = inject(PurchaseReceiptService);
    this.supplierService = inject(SupplierService);
    this.setupService = inject(SetupService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.UploadIcon = Upload;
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
    this.supplierFilter = "";
    this.warehouseFilter = "";
    this.statusFilter = "";
    this.startDate = "";
    this.endDate = "";
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageTotalQty = computed(() => this.rows().reduce((sum, r) => sum + getPurchaseReceiptTotalQty(r), 0), ...ngDevMode ? [{ debugName: "pageTotalQty" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageInvoiceTotal = computed(() => this.rows().reduce((sum, r) => sum + (Number(r.totalAmount) || 0), 0), ...ngDevMode ? [{ debugName: "pageInvoiceTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageExtraCostTotal = computed(() => this.rows().reduce((sum, r) => sum + (Number(r.extraCostTotal) || 0), 0), ...ngDevMode ? [{ debugName: "pageExtraCostTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagePayableTotal = computed(() => this.rows().reduce((sum, r) => sum + (Number(r.payableToSupplier) || 0), 0), ...ngDevMode ? [{ debugName: "pagePayableTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = computed(() => {
      const sortedSuppliers = [...this.suppliers()].sort((a, b) => a.name.localeCompare(b.name));
      const sortedWarehouses = [...this.warehouses()].sort((a, b) => a.name.localeCompare(b.name));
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
          key: "warehouse",
          label: "Warehouse",
          placeholder: "All warehouses",
          options: [
            { label: "All warehouses", value: "" },
            ...sortedWarehouses.map((w) => ({
              label: w.name,
              value: w._id
            }))
          ]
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
    this.loadLookups();
    this.loadPurchaseReceipts();
  }
  buildColumns() {
    const cols = [
      {
        key: "receiptNo",
        label: "Receipt no",
        cellTemplate: this.receiptNoTpl
      },
      {
        key: "date",
        label: "Date",
        type: "date"
      },
      {
        key: "supplier",
        label: "Supplier",
        formatter: (row) => getPurchaseReceiptSupplierName(row)
      },
      {
        key: "supplierInvoiceNo",
        label: "Invoice no",
        hideOnMobile: true
      },
      {
        key: "warehouse",
        label: "Warehouse",
        hideOnMobile: true,
        formatter: (row) => getPurchaseReceiptWarehouseName(row)
      },
      {
        key: "qty",
        label: "Lots / qty",
        align: "right",
        formatter: (row) => `${row.lines?.length ?? 0} / ${getPurchaseReceiptTotalQty(row)}`
      }
    ];
    if (this.canSeeCost()) {
      cols.push({
        key: "totalAmount",
        label: "Invoice total",
        align: "right",
        formatter: (row) => formatTaka(row.totalAmount ?? 0)
      }, {
        key: "extraCostTotal",
        label: "Extra costs",
        align: "right",
        hideOnMobile: true,
        formatter: (row) => formatTaka(row.extraCostTotal ?? 0)
      });
    }
    cols.push({
      key: "status",
      label: "Status",
      cellTemplate: this.statusTpl
    }, {
      key: "actions",
      label: "",
      align: "right",
      width: "120px",
      cellTemplate: this.actionsTpl
    });
    this.columns = cols;
  }
  onFiltersChanged(state) {
    this.search = state.search;
    this.supplierFilter = state.selectValues["supplier"] ?? "";
    this.warehouseFilter = state.selectValues["warehouse"] ?? "";
    this.statusFilter = state.selectValues["status"] ?? "";
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadPurchaseReceipts();
  }
  onPageChanged(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadPurchaseReceipts();
  }
  onRowClick(row) {
    this.openDetail(row);
  }
  openCreate() {
    void this.router.navigate(["/purchase/receipts/new"]);
  }
  openBulkUpload() {
    void this.router.navigate(["/purchase/receipts/bulk-upload"]);
  }
  openDetail(row) {
    void this.router.navigate(["/purchase/receipts", row._id]);
  }
  openEdit(row) {
    if (row.status === "cancelled") {
      return;
    }
    void this.router.navigate(["/purchase/receipts", row._id, "edit"]);
  }
  cancelReceipt(row) {
    if (row.status === "cancelled") {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseReceiptCancelDialogComponent, {
      data: {
        receiptNo: row.receiptNo,
        supplierName: getPurchaseReceiptSupplierName(row)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.purchaseReceiptService.cancelPurchaseReceipt(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Purchase receipt cancelled");
            this.loadPurchaseReceipts();
          } else {
            this.uiService.error(res.message || "Could not cancel purchase receipt");
          }
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Failed to cancel purchase receipt. Please try again.");
        }
      });
    });
  }
  statusLabel(status) {
    return getPurchaseReceiptStatusLabel(status);
  }
  statusTone(status) {
    return getPurchaseReceiptStatusTone(status);
  }
  loadLookups() {
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({
        page: 1,
        pageSize: 200
      }),
      warehouses: this.setupService.getWarehouses({ page: 1, pageSize: 100 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ suppliers, warehouses }) => {
        this.suppliers.set(suppliers.data ?? []);
        this.warehouses.set(warehouses.data ?? []);
      }
    });
  }
  loadPurchaseReceipts() {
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
    if (this.warehouseFilter) {
      filter.warehouse = this.warehouseFilter;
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
    this.purchaseReceiptService.getAllPurchaseReceipts(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? res.data?.length ?? 0);
        } else {
          this.uiService.error(res.message || "Could not load purchase receipts");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load purchase receipts. Please try again.");
      }
    });
  }
  static {
    this.\u0275fac = function PurchaseReceiptListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReceiptListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseReceiptListComponent, selectors: [["app-purchase-receipt-list"]], viewQuery: function PurchaseReceiptListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.receiptNoTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 13, vars: 11, consts: [["receiptNoTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "pr-list-page"], ["title", "Purchase receipts", "subtitle", "Goods received by lot, extra costs, and supplier invoices"], [4, "appCan"], ["searchPlaceholder", "Search receipt no., invoice no., lot no...", 3, "filtersChanged", "selects", "showDateRange"], [1, "pr-totals-strip"], ["emptyTitle", "No purchase receipts found", "emptyDescription", "Create a purchase receipt to receive stock by lot.", 3, "rowClick", "columns", "rows", "loading", "clickable"], [3, "pageChange", "total", "page", "pageSize"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary", 3, "clicked"], [1, "pr-totals-strip__item"], [1, "pr-totals-strip__label"], [1, "pr-totals-strip__value", "num"], [1, "pr-code", "num"], [3, "tone"], [1, "pr-actions", 3, "click"], ["variant", "ghost", "size", "sm", "title", "View receipt", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Edit receipt", 3, "clicked"], ["variant", "ghost", "size", "sm", "title", "Cancel receipt", 3, "clicked"]], template: function PurchaseReceiptListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "app-page-header", 4);
        \u0275\u0275template(2, PurchaseReceiptListComponent_ng_container_2_Template, 9, 4, "ng-container", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 6);
        \u0275\u0275listener("filtersChanged", function PurchaseReceiptListComponent_Template_app_filter_row_filtersChanged_3_listener($event) {
          return ctx.onFiltersChanged($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, PurchaseReceiptListComponent_Conditional_4_Template, 12, 4, "div", 7);
        \u0275\u0275elementStart(5, "app-data-table", 8);
        \u0275\u0275listener("rowClick", function PurchaseReceiptListComponent_Template_app_data_table_rowClick_5_listener($event) {
          return ctx.onRowClick($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "app-pagination", 9);
        \u0275\u0275listener("pageChange", function PurchaseReceiptListComponent_Template_app_pagination_pageChange_6_listener($event) {
          return ctx.onPageChanged($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(7, PurchaseReceiptListComponent_ng_template_7_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(9, PurchaseReceiptListComponent_ng_template_9_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(11, PurchaseReceiptListComponent_ng_template_11_Template, 4, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", "purchaseReceipts:create");
        \u0275\u0275advance();
        \u0275\u0275property("selects", ctx.filterSelects())("showDateRange", true);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.rows().length > 0 ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading())("clickable", true);
        \u0275\u0275advance();
        \u0275\u0275property("total", ctx.totalCount())("page", ctx.currentPage())("pageSize", ctx.pageSize());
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
      BadgeComponent,
      TakaPipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.pr-list-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-totals-strip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.pr-totals-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.pr-totals-strip__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.pr-totals-strip__value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-code[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-accent);\n}\n.pr-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=purchase-receipt-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReceiptListComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-receipt-list", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="pr-list-page">
  <app-page-header
    title="Purchase receipts"
    subtitle="Goods received by lot, extra costs, and supplier invoices"
  >
    <ng-container *appCan="'purchaseReceipts:create'">
      <app-button variant="secondary" (clicked)="openBulkUpload()">
        <lucide-icon [img]="UploadIcon" [size]="16"></lucide-icon>
        <span>Bulk upload</span>
      </app-button>
      <app-button variant="primary" (clicked)="openCreate()">
        <lucide-icon [img]="PlusIcon" [size]="16"></lucide-icon>
        <span>New receipt</span>
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    searchPlaceholder="Search receipt no., invoice no., lot no..."
    [selects]="filterSelects()"
    [showDateRange]="true"
    (filtersChanged)="onFiltersChanged($event)"
  ></app-filter-row>

  @if (rows().length > 0) {
    <div class="pr-totals-strip">
      <div class="pr-totals-strip__item">
        <span class="pr-totals-strip__label">Showing</span>
        <span class="pr-totals-strip__value num"
          >{{ rows().length }} of {{ totalCount() }}</span
        >
      </div>
      <div class="pr-totals-strip__item">
        <span class="pr-totals-strip__label">Page qty</span>
        <span class="pr-totals-strip__value num">{{ pageTotalQty() }}</span>
      </div>
      @if (canSeeCost()) {
        <div class="pr-totals-strip__item">
          <span class="pr-totals-strip__label">Page invoice total</span>
          <span class="pr-totals-strip__value num">{{
            pageInvoiceTotal() | taka
          }}</span>
        </div>
        <div class="pr-totals-strip__item">
          <span class="pr-totals-strip__label">Page extra costs</span>
          <span class="pr-totals-strip__value num">{{
            pageExtraCostTotal() | taka
          }}</span>
        </div>
        <div class="pr-totals-strip__item">
          <span class="pr-totals-strip__label">Page payable</span>
          <span class="pr-totals-strip__value num">{{
            pagePayableTotal() | taka
          }}</span>
        </div>
      }
    </div>
  }

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    [clickable]="true"
    emptyTitle="No purchase receipts found"
    emptyDescription="Create a purchase receipt to receive stock by lot."
    (rowClick)="onRowClick($event)"
  ></app-data-table>

  <app-pagination
    [total]="totalCount()"
    [page]="currentPage()"
    [pageSize]="pageSize()"
    (pageChange)="onPageChanged($event)"
  ></app-pagination>

  <ng-template #receiptNoTpl let-row>
    <span class="pr-code num">{{ row.receiptNo }}</span>
  </ng-template>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="statusTone(row.status)">
      {{ statusLabel(row.status) }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="pr-actions" (click)="$event.stopPropagation()">
      <app-button
        variant="ghost"
        size="sm"
        title="View receipt"
        (clicked)="openDetail(row)"
      >
        <lucide-icon [img]="EyeIcon" [size]="15"></lucide-icon>
      </app-button>

      @if (row.status === 'posted') {
        <ng-container *appCan="'purchaseReceipts:edit'">
          <app-button
            variant="ghost"
            size="sm"
            title="Edit receipt"
            (clicked)="openEdit(row)"
          >
            <lucide-icon [img]="PencilIcon" [size]="15"></lucide-icon>
          </app-button>
        </ng-container>
        <ng-container *appCan="'purchaseReceipts:cancel'">
          <app-button
            variant="ghost"
            size="sm"
            title="Cancel receipt"
            (clicked)="cancelReceipt(row)"
          >
            <lucide-icon [img]="XCircleIcon" [size]="15"></lucide-icon>
          </app-button>
        </ng-container>
      }
    </div>
  </ng-template>
</div>
`, styles: ["/* src/app/pages/purchase-receipt/purchase-receipt-list/purchase-receipt-list.component.scss */\n:host {\n  display: block;\n}\n.pr-list-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-totals-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.pr-totals-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.pr-totals-strip__label {\n  font-size: 11px;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.pr-totals-strip__value {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-code {\n  font-weight: 600;\n  color: var(--color-accent);\n}\n.pr-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n/*# sourceMappingURL=purchase-receipt-list.component.css.map */\n"] }]
  }], null, { receiptNoTpl: [{
    type: ViewChild,
    args: ["receiptNoTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseReceiptListComponent, { className: "PurchaseReceiptListComponent", filePath: "src/app/pages/purchase-receipt/purchase-receipt-list/purchase-receipt-list.component.ts", lineNumber: 83 });
})();
export {
  PurchaseReceiptListComponent
};
//# sourceMappingURL=chunk-4MS3BVPI.js.map
