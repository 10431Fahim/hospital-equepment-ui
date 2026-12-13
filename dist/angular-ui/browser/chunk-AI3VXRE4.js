import {
  PurchaseReturnService,
  getPurchaseReturnReceiptLabel,
  getPurchaseReturnStatusLabel,
  getPurchaseReturnStatusTone,
  getPurchaseReturnSupplierName,
  getPurchaseReturnTotalQty
} from "./chunk-YYSENK7S.js";
import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  BadgeComponent,
  DataTableComponent,
  DefaultValueAccessor,
  FilterRowComponent,
  FormsModule,
  NgControlStatus,
  NgModel,
  PaginationComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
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
  ɵɵclassProp,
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
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/purchase-return/purchase-return-cancel-dialog/purchase-return-cancel-dialog.component.ts
function PurchaseReturnCancelDialogComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" (", ctx_r0.data.supplierName, ") ");
  }
}
function PurchaseReturnCancelDialogComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
var PurchaseReturnCancelDialogComponent = class _PurchaseReturnCancelDialogComponent {
  constructor() {
    this.dialogRef = inject(MatDialogRef);
    this.data = inject(MAT_DIALOG_DATA);
    this.reason = "";
    this.error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  onReasonChange() {
    if (this.error() && this.reason.trim()) {
      this.error.set("");
    }
  }
  cancel() {
    this.dialogRef.close(null);
  }
  confirm() {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      this.error.set("Please enter a cancellation reason");
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
  static {
    this.\u0275fac = function PurchaseReturnCancelDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReturnCancelDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseReturnCancelDialogComponent, selectors: [["app-purchase-return-cancel-dialog"]], decls: 21, vars: 6, consts: [[1, "ui-dialog"], [1, "ui-dialog__title"], [1, "ui-dialog__message"], [1, "ui-dialog__field"], ["for", "pr-cancel-reason", 1, "ui-dialog__label"], ["aria-hidden", "true", 1, "ui-dialog__required"], ["id", "pr-cancel-reason", "rows", "3", "placeholder", "Enter why this purchase return is being cancelled", 1, "ui-dialog__textarea", 3, "ngModelChange", "ngModel"], ["role", "alert", 1, "ui-dialog__error"], [1, "ui-dialog__actions"], ["variant", "secondary", 3, "clicked"], ["variant", "danger", 3, "clicked"]], template: function PurchaseReturnCancelDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2, "Cancel purchase return");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " Cancel ");
        \u0275\u0275elementStart(5, "strong");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, PurchaseReturnCancelDialogComponent_Conditional_7_Template, 1, 1);
        \u0275\u0275text(8, " ? Cancelling reverses the stock deduction and restores supplier due. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 3)(10, "label", 4);
        \u0275\u0275text(11, " Cancellation reason ");
        \u0275\u0275elementStart(12, "span", 5);
        \u0275\u0275text(13, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "textarea", 6);
        \u0275\u0275twoWayListener("ngModelChange", function PurchaseReturnCancelDialogComponent_Template_textarea_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.reason, $event) || (ctx.reason = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function PurchaseReturnCancelDialogComponent_Template_textarea_ngModelChange_14_listener() {
          return ctx.onReasonChange();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(15, PurchaseReturnCancelDialogComponent_Conditional_15_Template, 2, 1, "p", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 8)(17, "app-button", 9);
        \u0275\u0275listener("clicked", function PurchaseReturnCancelDialogComponent_Template_app_button_clicked_17_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(18, " Keep return ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "app-button", 10);
        \u0275\u0275listener("clicked", function PurchaseReturnCancelDialogComponent_Template_app_button_clicked_19_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(20, " Cancel purchase return ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.data.returnNo);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.data.supplierName ? 7 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275classProp("ui-dialog__textarea--error", !!ctx.error());
        \u0275\u0275twoWayProperty("ngModel", ctx.reason);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 15 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatDialogModule, ButtonComponent], styles: ["\n.ui-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-dialog__textarea--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=purchase-return-cancel-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReturnCancelDialogComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-return-cancel-dialog", standalone: true, imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel purchase return</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.returnNo }}</strong>
        @if (data.supplierName) {
          ({{ data.supplierName }})
        }
        ? Cancelling reverses the stock deduction and restores supplier due.
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="pr-cancel-reason">
          Cancellation reason
          <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="pr-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this purchase return is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep return
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel purchase return
        </app-button>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;40f8d0b1df09d483316b6f5f9bfb57c985ba18d77b7327b8708b4032a2c1e73c;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/purchase-return/purchase-return-cancel-dialog/purchase-return-cancel-dialog.component.ts */\n.ui-dialog {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.ui-dialog__textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-dialog__textarea--error {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=purchase-return-cancel-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseReturnCancelDialogComponent, { className: "PurchaseReturnCancelDialogComponent", filePath: "src/app/pages/purchase-return/purchase-return-cancel-dialog/purchase-return-cancel-dialog.component.ts", lineNumber: 148 });
})();

// src/app/pages/purchase-return/purchase-return-list/purchase-return-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["purchaseReturns", "create"];
var _c3 = () => ["purchaseReturns", "cancel"];
function PurchaseReturnListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function PurchaseReturnListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNewReturn());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275text(3, " New purchase return ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function PurchaseReturnListComponent_ng_template_5_Template(rf, ctx) {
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
function PurchaseReturnListComponent_ng_template_7_Conditional_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 12);
    \u0275\u0275listener("click", function PurchaseReturnListComponent_ng_template_7_Conditional_1_ng_container_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelReturn(row_r5));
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
function PurchaseReturnListComponent_ng_template_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, PurchaseReturnListComponent_ng_template_7_Conditional_1_ng_container_0_Template, 5, 2, "ng-container", 4);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c3));
  }
}
function PurchaseReturnListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275conditionalCreate(1, PurchaseReturnListComponent_ng_template_7_Conditional_1_Template, 1, 2, "ng-container");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canCancelReturn(row_r5) ? 1 : -1);
  }
}
var PurchaseReturnListComponent = class _PurchaseReturnListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.purchaseReturnService = inject(PurchaseReturnService);
    this.supplierService = inject(SupplierService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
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
    this.loadSuppliers();
    this.loadPurchaseReturns();
  }
  buildColumns() {
    const cols = [
      {
        key: "returnNo",
        label: "Return no"
      },
      {
        key: "date",
        label: "Date",
        type: "date"
      },
      {
        key: "supplier",
        label: "Supplier",
        formatter: (row) => getPurchaseReturnSupplierName(row)
      },
      {
        key: "receipt",
        label: "Receipt",
        hideOnMobile: true,
        formatter: (row) => getPurchaseReturnReceiptLabel(row)
      },
      {
        key: "lines",
        label: "Return qty",
        align: "right",
        formatter: (row) => String(getPurchaseReturnTotalQty(row))
      }
    ];
    if (this.canSeeCost()) {
      cols.push({
        key: "total",
        label: "Total value",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(row.total ?? 0)
      });
    }
    cols.push({
      key: "reason",
      label: "Reason",
      hideOnMobile: true,
      formatter: (row) => row.reason || "\u2014"
    }, {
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
    this.loadPurchaseReturns();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadPurchaseReturns();
  }
  openNewReturn() {
    void this.router.navigate(["/purchase/returns/new"]);
  }
  canCancelReturn(row) {
    return row.status === "posted";
  }
  getStatusLabel(status) {
    return getPurchaseReturnStatusLabel(status);
  }
  getStatusTone(status) {
    return getPurchaseReturnStatusTone(status);
  }
  cancelReturn(row) {
    if (!this.canCancelReturn(row)) {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseReturnCancelDialogComponent, {
      data: {
        returnNo: row.returnNo,
        supplierName: getPurchaseReturnSupplierName(row)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.purchaseReturnService.cancelPurchaseReturn(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(res.message || "Purchase return cancelled");
            this.loadPurchaseReturns();
          } else {
            this.uiService.error(res.message || "Could not cancel purchase return");
          }
        },
        error: () => {
          this.uiService.error("Failed to cancel purchase return. Please try again.");
        }
      });
    });
  }
  loadSuppliers() {
    this.supplierService.getAllSuppliers({ pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && Array.isArray(res.data)) {
          this.suppliers.set(res.data);
        }
      },
      error: () => {
      }
    });
  }
  loadPurchaseReturns() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search.trim()) {
      filter.search = this.search.trim();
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
    this.purchaseReturnService.getAllPurchaseReturns(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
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
        this.uiService.error("Failed to load purchase returns");
      }
    });
  }
  static {
    this.\u0275fac = function PurchaseReturnListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReturnListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseReturnListComponent, selectors: [["app-purchase-return-list"]], viewQuery: function PurchaseReturnListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 11, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Purchase returns", "subtitle", "Return stock to suppliers, track return values, and cancel posted returns"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by return no or reason", 3, "filterChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No purchase returns found", "emptyMessage", "No purchase returns match the current filters. Try clearing filters or create a new return.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "pr-actions"], ["type", "button", "title", "Cancel purchase return", "aria-label", "Cancel purchase return", 1, "icon-btn", "icon-btn--danger", 3, "click"]], template: function PurchaseReturnListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, PurchaseReturnListComponent_ng_container_2_Template, 4, 2, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filterChange", function PurchaseReturnListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-data-table", 6);
        \u0275\u0275template(5, PurchaseReturnListComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, PurchaseReturnListComponent_ng_template_7_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(9, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function PurchaseReturnListComponent_Template_app_pagination_pageChange_9_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(10, _c2));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .pr-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=purchase-return-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReturnListComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-return-list", standalone: true, imports: [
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
    title="Purchase returns"
    subtitle="Return stock to suppliers, track return values, and cancel posted returns"
  >
    <ng-container *appCan="['purchaseReturns', 'create']">
      <app-button variant="primary" (clicked)="openNewReturn()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        New purchase return
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by return no or reason"
    [showDateRange]="true"
    [selects]="filterSelects()"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No purchase returns found"
    emptyMessage="No purchase returns match the current filters. Try clearing filters or create a new return."
  />

  <ng-template #statusTpl let-row>
    <app-badge [tone]="getStatusTone(row.status)">
      {{ getStatusLabel(row.status) }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="pr-actions">
      @if (canCancelReturn(row)) {
        <ng-container *appCan="['purchaseReturns', 'cancel']">
          <button
            type="button"
            class="icon-btn icon-btn--danger"
            title="Cancel purchase return"
            aria-label="Cancel purchase return"
            (click)="cancelReturn(row)"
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
`, styles: ["/* src/app/pages/purchase-return/purchase-return-list/purchase-return-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .pr-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=purchase-return-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseReturnListComponent, { className: "PurchaseReturnListComponent", filePath: "src/app/pages/purchase-return/purchase-return-list/purchase-return-list.component.ts", lineNumber: 71 });
})();
export {
  PurchaseReturnListComponent
};
//# sourceMappingURL=chunk-AI3VXRE4.js.map
