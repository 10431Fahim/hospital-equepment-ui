import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XHAS3GEB.js";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef
} from "./chunk-2KSLMDII.js";
import {
  ButtonComponent,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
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
  ɵɵnextContext,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-3NNACKLW.js";

// src/app/pages/purchase-order/purchase-order-cancel-dialog/purchase-order-cancel-dialog.component.ts
function PurchaseOrderCancelDialogComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" (", ctx_r0.data.supplierName, ") ");
  }
}
function PurchaseOrderCancelDialogComponent_Conditional_15_Template(rf, ctx) {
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
var PurchaseOrderCancelDialogComponent = class _PurchaseOrderCancelDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.dialogRef = inject(MatDialogRef);
    this.reason = "";
    this.error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  onReasonChange() {
    if (this.error()) {
      this.error.set("");
    }
  }
  cancel() {
    this.dialogRef.close(null);
  }
  confirm() {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      this.error.set("Cancellation reason is required.");
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
  static {
    this.\u0275fac = function PurchaseOrderCancelDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseOrderCancelDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PurchaseOrderCancelDialogComponent, selectors: [["app-purchase-order-cancel-dialog"]], decls: 21, vars: 6, consts: [[1, "ui-dialog"], [1, "ui-dialog__title"], [1, "ui-dialog__message"], [1, "ui-dialog__field"], ["for", "po-cancel-reason", 1, "ui-dialog__label"], ["aria-hidden", "true", 1, "ui-dialog__required"], ["id", "po-cancel-reason", "rows", "3", "placeholder", "Enter why this purchase order is being cancelled", 1, "ui-dialog__textarea", 3, "ngModelChange", "ngModel"], ["role", "alert", 1, "ui-dialog__error"], [1, "ui-dialog__actions"], ["variant", "secondary", 3, "clicked"], ["variant", "danger", 3, "clicked"]], template: function PurchaseOrderCancelDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2, "Cancel purchase order");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " Cancel ");
        \u0275\u0275elementStart(5, "strong");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, PurchaseOrderCancelDialogComponent_Conditional_7_Template, 1, 1);
        \u0275\u0275text(8, " ? Cancelled orders cannot be reopened or received against. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 3)(10, "label", 4);
        \u0275\u0275text(11, " Cancellation reason ");
        \u0275\u0275elementStart(12, "span", 5);
        \u0275\u0275text(13, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "textarea", 6);
        \u0275\u0275twoWayListener("ngModelChange", function PurchaseOrderCancelDialogComponent_Template_textarea_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.reason, $event) || (ctx.reason = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function PurchaseOrderCancelDialogComponent_Template_textarea_ngModelChange_14_listener() {
          return ctx.onReasonChange();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(15, PurchaseOrderCancelDialogComponent_Conditional_15_Template, 2, 1, "p", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 8)(17, "app-button", 9);
        \u0275\u0275listener("clicked", function PurchaseOrderCancelDialogComponent_Template_app_button_clicked_17_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(18, " Keep order ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "app-button", 10);
        \u0275\u0275listener("clicked", function PurchaseOrderCancelDialogComponent_Template_app_button_clicked_19_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(20, " Cancel purchase order ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.data.orderNo);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.data.supplierName ? 7 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275classProp("ui-dialog__textarea--error", !!ctx.error());
        \u0275\u0275twoWayProperty("ngModel", ctx.reason);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 15 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatDialogModule, ButtonComponent], styles: ["\n.ui-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-dialog__textarea--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=purchase-order-cancel-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseOrderCancelDialogComponent, [{
    type: Component,
    args: [{ selector: "app-purchase-order-cancel-dialog", standalone: true, imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel purchase order</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.orderNo }}</strong>
        @if (data.supplierName) {
          ({{ data.supplierName }})
        }
        ? Cancelled orders cannot be reopened or received against.
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="po-cancel-reason">
          Cancellation reason <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="po-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this purchase order is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep order
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel purchase order
        </app-button>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;72cf1aedd681d708e7fb0f502909caf613beb92693037a1ee5b91709c56f1d32;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/purchase-order/purchase-order-cancel-dialog/purchase-order-cancel-dialog.component.ts */\n.ui-dialog {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.ui-dialog__textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-dialog__textarea--error {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=purchase-order-cancel-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PurchaseOrderCancelDialogComponent, { className: "PurchaseOrderCancelDialogComponent", filePath: "src/app/pages/purchase-order/purchase-order-cancel-dialog/purchase-order-cancel-dialog.component.ts", lineNumber: 146 });
})();

// src/app/pages/purchase-order/purchase-order.utils.ts
function getPurchaseOrderStatusLabel(status) {
  switch (status) {
    case "open":
      return "Open";
    case "partly-received":
      return "Partly received";
    case "received":
      return "Received";
    case "cancelled":
      return "Cancelled";
  }
}
function getPurchaseOrderStatusTone(status) {
  switch (status) {
    case "open":
      return "accent";
    case "partly-received":
      return "warning";
    case "received":
      return "positive";
    case "cancelled":
      return "danger";
  }
}
function getPurchaseOrderSupplierName(po) {
  if (typeof po.supplier === "object" && po.supplier !== null) {
    return po.supplier.name;
  }
  return "\u2014";
}
function getPurchaseOrderTotalQty(po) {
  return (po.lines || []).reduce((sum, line) => sum + (line.quantity || 0), 0);
}
function getPurchaseOrderReceivedQty(po) {
  return (po.lines || []).reduce((sum, line) => sum + (line.receivedQuantity || 0), 0);
}
function getPurchaseOrderTotalAmount(po) {
  return (po.lines || []).reduce((sum, line) => sum + (line.quantity || 0) * (line.expectedUnitPrice || 0), 0);
}
function getLineProductName(line) {
  if (typeof line.product === "object" && line.product !== null) {
    return line.product.name;
  }
  return "\u2014";
}
function getLineProductCode(line) {
  if (typeof line.product === "object" && line.product !== null) {
    return line.product.code || "";
  }
  return "";
}
function getLineVariantLabel(line) {
  if (typeof line.variant === "object" && line.variant !== null) {
    return line.variant.sizeLabel || "\u2014";
  }
  return "\u2014";
}

export {
  PurchaseOrderCancelDialogComponent,
  getPurchaseOrderStatusLabel,
  getPurchaseOrderStatusTone,
  getPurchaseOrderSupplierName,
  getPurchaseOrderTotalQty,
  getPurchaseOrderReceivedQty,
  getPurchaseOrderTotalAmount,
  getLineProductName,
  getLineProductCode,
  getLineVariantLabel
};
//# sourceMappingURL=chunk-6A3L2TJY.js.map
