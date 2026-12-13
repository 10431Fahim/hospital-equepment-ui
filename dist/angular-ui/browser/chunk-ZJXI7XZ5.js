import {
  TransactionFormComponent
} from "./chunk-BQUWUMSI.js";
import {
  TRANSACTION_KINDS,
  getAccountNameFromRef,
  getTransactionKindLabel,
  getTransactionStatusLabel,
  getTransactionStatusTone,
  isTransferKind
} from "./chunk-JKKEHDHC.js";
import {
  TransactionService
} from "./chunk-6GZR6CEM.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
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
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BookOpen,
  CircleX,
  FileSpreadsheet,
  LucideAngularComponent,
  LucideAngularModule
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

// src/app/pages/transaction/transaction-cancel-dialog/transaction-cancel-dialog.component.ts
function TransactionCancelDialogComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Both sides of this transfer will be cancelled and reversed. ");
  }
}
function TransactionCancelDialogComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Transactions cannot be deleted. Cancelling reverses its balance effect and keeps an audit log entry. ");
  }
}
function TransactionCancelDialogComponent_Conditional_16_Template(rf, ctx) {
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
var TransactionCancelDialogComponent = class _TransactionCancelDialogComponent {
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
    this.dialogRef.close();
  }
  confirm() {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      this.error.set("Please enter a cancellation reason.");
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
  static {
    this.\u0275fac = function TransactionCancelDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TransactionCancelDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TransactionCancelDialogComponent, selectors: [["app-transaction-cancel-dialog"]], decls: 22, vars: 6, consts: [[1, "ui-dialog"], [1, "ui-dialog__title"], [1, "ui-dialog__message"], [1, "ui-dialog__field"], ["for", "tx-cancel-reason", 1, "ui-dialog__label"], ["aria-hidden", "true", 1, "ui-dialog__required"], ["id", "tx-cancel-reason", "rows", "3", "placeholder", "Enter why this transaction is being cancelled", 1, "ui-dialog__textarea", 3, "ngModelChange", "ngModel"], ["role", "alert", 1, "ui-dialog__error"], [1, "ui-dialog__actions"], ["variant", "secondary", 3, "clicked"], ["variant", "danger", 3, "clicked"]], template: function TransactionCancelDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2, "Cancel transaction");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " Cancel ");
        \u0275\u0275elementStart(5, "strong");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275text(7, "? ");
        \u0275\u0275conditionalCreate(8, TransactionCancelDialogComponent_Conditional_8_Template, 1, 0)(9, TransactionCancelDialogComponent_Conditional_9_Template, 1, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 3)(11, "label", 4);
        \u0275\u0275text(12, " Cancellation reason ");
        \u0275\u0275elementStart(13, "span", 5);
        \u0275\u0275text(14, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "textarea", 6);
        \u0275\u0275twoWayListener("ngModelChange", function TransactionCancelDialogComponent_Template_textarea_ngModelChange_15_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.reason, $event) || (ctx.reason = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function TransactionCancelDialogComponent_Template_textarea_ngModelChange_15_listener() {
          return ctx.onReasonChange();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(16, TransactionCancelDialogComponent_Conditional_16_Template, 2, 1, "p", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 8)(18, "app-button", 9);
        \u0275\u0275listener("clicked", function TransactionCancelDialogComponent_Template_app_button_clicked_18_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(19, " Keep transaction ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "app-button", 10);
        \u0275\u0275listener("clicked", function TransactionCancelDialogComponent_Template_app_button_clicked_20_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(21, " Cancel transaction ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.data.voucherNo);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.data.isTransfer ? 8 : 9);
        \u0275\u0275advance(7);
        \u0275\u0275classProp("ui-dialog__textarea--error", !!ctx.error());
        \u0275\u0275twoWayProperty("ngModel", ctx.reason);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 16 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatDialogModule, ButtonComponent], styles: ["\n.ui-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  min-width: min(320px, 90vw);\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.ui-dialog__textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: inherit;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  background: var(--color-surface);\n  resize: vertical;\n}\n.ui-dialog__textarea--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=transaction-cancel-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TransactionCancelDialogComponent, [{
    type: Component,
    args: [{ selector: "app-transaction-cancel-dialog", standalone: true, imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel transaction</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.voucherNo }}</strong>?
        @if (data.isTransfer) {
          Both sides of this transfer will be cancelled and reversed.
        } @else {
          Transactions cannot be deleted. Cancelling reverses its balance
          effect and keeps an audit log entry.
        }
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="tx-cancel-reason">
          Cancellation reason
          <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="tx-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this transaction is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep transaction
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel transaction
        </app-button>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;fc4318e1764cc5e5bfdf0c0e5abd182bbf22ea21125e86e61a73ab94ebf5b0fe;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/transaction/transaction-cancel-dialog/transaction-cancel-dialog.component.ts */\n.ui-dialog {\n  padding: var(--space-5);\n  min-width: min(320px, 90vw);\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required {\n  color: var(--color-danger);\n}\n.ui-dialog__textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: inherit;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  background: var(--color-surface);\n  resize: vertical;\n}\n.ui-dialog__textarea--error {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=transaction-cancel-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TransactionCancelDialogComponent, { className: "TransactionCancelDialogComponent", filePath: "src/app/pages/transaction/transaction-cancel-dialog/transaction-cancel-dialog.component.ts", lineNumber: 144 });
})();

// src/app/pages/transaction/transaction-list/transaction-list.component.ts
var _c0 = ["kindTpl"];
var _c1 = ["amountTpl"];
var _c2 = ["reconciledTpl"];
var _c3 = ["statusTpl"];
var _c4 = ["actionsTpl"];
var _c5 = () => ["transactions", "create"];
var _c6 = () => ["transactions", "cancel"];
function TransactionListComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 7);
    \u0275\u0275listener("clicked", function TransactionListComponent_Conditional_5_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openStatements());
    });
    \u0275\u0275element(1, "lucide-icon", 8);
    \u0275\u0275text(2, " Statements ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.FileSpreadsheetIcon)("size", 16);
  }
}
function TransactionListComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 7);
    \u0275\u0275listener("clicked", function TransactionListComponent_ng_container_6_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openQuickForm("transfer"));
    });
    \u0275\u0275element(2, "lucide-icon", 8);
    \u0275\u0275text(3, " Transfer ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-button", 7);
    \u0275\u0275listener("clicked", function TransactionListComponent_ng_container_6_Template_app_button_clicked_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openQuickForm("out"));
    });
    \u0275\u0275element(5, "lucide-icon", 8);
    \u0275\u0275text(6, " Cash out ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "app-button", 14);
    \u0275\u0275listener("clicked", function TransactionListComponent_ng_container_6_Template_app_button_clicked_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openQuickForm("in"));
    });
    \u0275\u0275element(8, "lucide-icon", 8);
    \u0275\u0275text(9, " Cash in ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.ArrowLeftRightIcon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r1.ArrowUpRightIcon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r1.ArrowDownLeftIcon)("size", 16);
  }
}
function TransactionListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "app-badge", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("tone", ctx_r1.isTransfer(row_r4.kind) ? "neutral" : row_r4.direction === "in" ? "positive" : "warning");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getKindLabel(row_r4.kind), " ");
  }
}
function TransactionListComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("tx-amount--in", row_r5.direction === "in" && row_r5.status !== "cancelled")("tx-amount--out", row_r5.direction === "out" && row_r5.status !== "cancelled")("tx-amount--cancelled", row_r5.status === "cancelled");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatAmount(row_r5), " ");
  }
}
function TransactionListComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275property("tone", row_r6.reconciled ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r6.reconciled ? "Reconciled" : "Unmatched", " ");
  }
}
function TransactionListComponent_ng_template_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r7.cancelReason);
  }
}
function TransactionListComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "app-badge", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, TransactionListComponent_ng_template_15_Conditional_3_Template, 2, 1, "span", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("tone", ctx_r1.getStatusTone(row_r7.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(row_r7.status), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r7.status === "cancelled" && row_r7.cancelReason ? 3 : -1);
  }
}
function TransactionListComponent_ng_template_17_Conditional_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 22);
    \u0275\u0275listener("click", function TransactionListComponent_ng_template_17_Conditional_1_ng_container_0_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r9 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelTransaction(row_r9, $event));
    });
    \u0275\u0275element(2, "lucide-icon", 8);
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
function TransactionListComponent_ng_template_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TransactionListComponent_ng_template_17_Conditional_1_ng_container_0_Template, 5, 2, "ng-container", 10);
  }
  if (rf & 2) {
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c6));
  }
}
function TransactionListComponent_ng_template_17_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function TransactionListComponent_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275conditionalCreate(1, TransactionListComponent_ng_template_17_Conditional_1_Template, 1, 2, "ng-container")(2, TransactionListComponent_ng_template_17_Conditional_2_Template, 2, 0, "span", 21);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r9.status === "posted" ? 1 : 2);
  }
}
var TransactionListComponent = class _TransactionListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.accountService = inject(AccountService);
    this.transactionService = inject(TransactionService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowDownLeftIcon = ArrowDownLeft;
    this.ArrowUpRightIcon = ArrowUpRight;
    this.ArrowLeftRightIcon = ArrowLeftRight;
    this.BookOpenIcon = BookOpen;
    this.FileSpreadsheetIcon = FileSpreadsheet;
    this.XCircleIcon = CircleX;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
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
    this.filterSelects = signal(this.buildFilterSelects([]), ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeBank = computed(() => this.permissionService.canSeeBank(), ...ngDevMode ? [{ debugName: "canSeeBank" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = "";
    this.startDate = "";
    this.endDate = "";
    this.accountFilter = "";
    this.kindFilter = "";
    this.directionFilter = "";
    this.statusFilter = "";
    this.reconciledFilter = "";
    this.columns = [];
  }
  ngOnInit() {
    this.buildColumns();
    this.loadAccountsForFilter();
    this.loadTransactions();
  }
  buildColumns() {
    this.columns = [
      { key: "voucherNo", label: "Voucher" },
      { key: "date", label: "Date", type: "date" },
      {
        key: "account",
        label: "Account",
        formatter: (row) => getAccountNameFromRef(row.account)
      },
      {
        key: "kind",
        label: "Kind",
        cellTemplate: this.kindTpl
      },
      {
        key: "reference",
        label: "Ref / Note",
        hideOnMobile: true,
        formatter: (row) => {
          const parts = [row.method, row.reference, row.note].filter(Boolean);
          return parts.length ? parts.join(" \xB7 ") : "\u2014";
        }
      },
      {
        key: "amount",
        label: "Amount",
        type: "money",
        align: "right",
        cellTemplate: this.amountTpl
      },
      {
        key: "reconciled",
        label: "Reconciled",
        cellTemplate: this.reconciledTpl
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
  buildFilterSelects(accounts) {
    return [
      {
        key: "account",
        label: "Account",
        placeholder: "All accounts",
        options: [
          { label: "All accounts", value: "" },
          ...accounts.map((a) => ({ label: a.name, value: a._id }))
        ]
      },
      {
        key: "direction",
        label: "Direction",
        placeholder: "All",
        options: [
          { label: "All", value: "" },
          { label: "Cash in", value: "in" },
          { label: "Cash out", value: "out" }
        ]
      },
      {
        key: "kind",
        label: "Kind",
        placeholder: "All kinds",
        options: [
          { label: "All kinds", value: "" },
          ...TRANSACTION_KINDS.map((k) => ({
            label: getTransactionKindLabel(k),
            value: k
          }))
        ]
      },
      {
        key: "reconciled",
        label: "Reconciled",
        placeholder: "All",
        options: [
          { label: "All", value: "" },
          { label: "Reconciled", value: "true" },
          { label: "Unmatched", value: "false" }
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
  }
  loadAccountsForFilter() {
    this.accountService.getAllAccounts({ pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.filterSelects.set(this.buildFilterSelects(res.data ?? []));
      },
      error: () => {
      }
    });
  }
  loadTransactions() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search.trim()) {
      filter.search = this.search.trim();
    }
    if (this.startDate) {
      filter.from = this.startDate;
    }
    if (this.endDate) {
      filter.to = this.endDate;
    }
    if (this.accountFilter) {
      filter.account = this.accountFilter;
    }
    if (this.kindFilter) {
      filter.kind = this.kindFilter;
    }
    if (this.directionFilter) {
      filter.direction = this.directionFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter;
    }
    if (this.reconciledFilter === "true") {
      filter.reconciled = true;
    } else if (this.reconciledFilter === "false") {
      filter.reconciled = false;
    }
    this.transactionService.getAllTransactions(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalCount.set(res.count ?? 0);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Could not load transactions.");
      }
    });
  }
  onFilterChange(state) {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.accountFilter = state.selectValues["account"] || "";
    this.directionFilter = state.selectValues["direction"] || "";
    this.kindFilter = state.selectValues["kind"] || "";
    this.reconciledFilter = state.selectValues["reconciled"] || "";
    this.statusFilter = state.selectValues["status"] || "";
    this.currentPage.set(1);
    this.loadTransactions();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadTransactions();
  }
  openQuickForm(mode) {
    const ref = this.dialog.open(TransactionFormComponent, {
      data: { mode },
      maxWidth: "95vw"
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((saved) => {
      if (saved) {
        this.loadTransactions();
      }
    });
  }
  cancelTransaction(row, event) {
    event.stopPropagation();
    const ref = this.dialog.open(TransactionCancelDialogComponent, {
      data: {
        voucherNo: row.voucherNo,
        isTransfer: isTransferKind(row.kind)
      },
      maxWidth: "95vw"
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.transactionService.cancelTransaction(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(res.message || "Could not cancel transaction.");
            return;
          }
          this.uiService.success("Transaction cancelled.");
          this.loadTransactions();
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Could not cancel transaction.");
        }
      });
    });
  }
  openCashBook() {
    this.router.navigate(["/money/cash-book"]);
  }
  openStatements() {
    this.router.navigate(["/money/statements"]);
  }
  formatAmount(row) {
    const sign = row.direction === "in" ? "+" : "-";
    return `${sign}${formatTaka(row.amount)}`;
  }
  isTransfer(kind) {
    return isTransferKind(kind);
  }
  getKindLabel(kind) {
    return getTransactionKindLabel(kind);
  }
  getStatusLabel(status) {
    return getTransactionStatusLabel(status);
  }
  getStatusTone(status) {
    return getTransactionStatusTone(status);
  }
  static {
    this.\u0275fac = function TransactionListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TransactionListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TransactionListComponent, selectors: [["app-transaction-list"]], viewQuery: function TransactionListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7)(_c4, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.amountTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.reconciledTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 20, vars: 14, consts: [["kindTpl", ""], ["amountTpl", ""], ["reconciledTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Transactions", "subtitle", "Cash in, cash out, and transfers between accounts"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "secondary"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search voucher, reference, method, or note", 3, "filterChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No transactions found", "emptyMessage", "No transactions match the current filters. Record cash in, cash out, or a transfer between accounts.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [1, "tx-kind"], [3, "tone"], [1, "tx-amount"], [1, "tx-status"], [1, "tx-status__reason"], [1, "tx-actions"], [1, "tx-muted"], ["type", "button", "title", "Cancel transaction", "aria-label", "Cancel transaction", 1, "icon-btn", "icon-btn--danger", 3, "click"]], template: function TransactionListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 5)(1, "app-page-header", 6)(2, "app-button", 7);
        \u0275\u0275listener("clicked", function TransactionListComponent_Template_app_button_clicked_2_listener() {
          return ctx.openCashBook();
        });
        \u0275\u0275element(3, "lucide-icon", 8);
        \u0275\u0275text(4, " Cash book ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, TransactionListComponent_Conditional_5_Template, 3, 2, "app-button", 9);
        \u0275\u0275template(6, TransactionListComponent_ng_container_6_Template, 10, 6, "ng-container", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "app-filter-row", 11);
        \u0275\u0275listener("filterChange", function TransactionListComponent_Template_app_filter_row_filterChange_7_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "app-data-table", 12);
        \u0275\u0275template(9, TransactionListComponent_ng_template_9_Template, 3, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, TransactionListComponent_ng_template_11_Template, 2, 7, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(13, TransactionListComponent_ng_template_13_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(15, TransactionListComponent_ng_template_15_Template, 4, 3, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(17, TransactionListComponent_ng_template_17_Template, 3, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(19, "app-pagination", 13);
        \u0275\u0275listener("pageChange", function TransactionListComponent_Template_app_pagination_pageChange_19_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.BookOpenIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canSeeBank() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(13, _c5));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance(11);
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.tx-kind[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.tx-amount[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.tx-amount--in[_ngcontent-%COMP%] {\n  color: var(--color-positive);\n}\n.tx-amount--out[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n}\n.tx-amount--cancelled[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  text-decoration: line-through;\n}\n.tx-status[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.tx-status__reason[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n  max-width: 180px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tx-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n.tx-muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 32px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 12px;\n  cursor: pointer;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-page);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  border-color: rgba(176, 58, 46, 0.35);\n}\n@media (max-width: 768px) {\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 40px;\n  }\n}\n/*# sourceMappingURL=transaction-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TransactionListComponent, [{
    type: Component,
    args: [{ selector: "app-transaction-list", standalone: true, imports: [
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
    title="Transactions"
    subtitle="Cash in, cash out, and transfers between accounts"
  >
    <app-button variant="secondary" (clicked)="openCashBook()">
      <lucide-icon [img]="BookOpenIcon" [size]="16" />
      Cash book
    </app-button>

    @if (canSeeBank()) {
      <app-button variant="secondary" (clicked)="openStatements()">
        <lucide-icon [img]="FileSpreadsheetIcon" [size]="16" />
        Statements
      </app-button>
    }

    <ng-container *appCan="['transactions', 'create']">
      <app-button variant="secondary" (clicked)="openQuickForm('transfer')">
        <lucide-icon [img]="ArrowLeftRightIcon" [size]="16" />
        Transfer
      </app-button>
      <app-button variant="secondary" (clicked)="openQuickForm('out')">
        <lucide-icon [img]="ArrowUpRightIcon" [size]="16" />
        Cash out
      </app-button>
      <app-button variant="primary" (clicked)="openQuickForm('in')">
        <lucide-icon [img]="ArrowDownLeftIcon" [size]="16" />
        Cash in
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search voucher, reference, method, or note"
    [showDateRange]="true"
    [selects]="filterSelects()"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No transactions found"
    emptyMessage="No transactions match the current filters. Record cash in, cash out, or a transfer between accounts."
  />

  <ng-template #kindTpl let-row>
    <div class="tx-kind">
      <app-badge [tone]="isTransfer(row.kind) ? 'neutral' : row.direction === 'in' ? 'positive' : 'warning'">
        {{ getKindLabel(row.kind) }}
      </app-badge>
    </div>
  </ng-template>

  <ng-template #amountTpl let-row>
    <span
      class="tx-amount"
      [class.tx-amount--in]="row.direction === 'in' && row.status !== 'cancelled'"
      [class.tx-amount--out]="row.direction === 'out' && row.status !== 'cancelled'"
      [class.tx-amount--cancelled]="row.status === 'cancelled'"
    >
      {{ formatAmount(row) }}
    </span>
  </ng-template>

  <ng-template #reconciledTpl let-row>
    <app-badge [tone]="row.reconciled ? 'positive' : 'neutral'">
      {{ row.reconciled ? 'Reconciled' : 'Unmatched' }}
    </app-badge>
  </ng-template>

  <ng-template #statusTpl let-row>
    <div class="tx-status">
      <app-badge [tone]="getStatusTone(row.status)">
        {{ getStatusLabel(row.status) }}
      </app-badge>
      @if (row.status === 'cancelled' && row.cancelReason) {
        <span class="tx-status__reason">{{ row.cancelReason }}</span>
      }
    </div>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="tx-actions">
      @if (row.status === 'posted') {
        <ng-container *appCan="['transactions', 'cancel']">
          <button
            type="button"
            class="icon-btn icon-btn--danger"
            title="Cancel transaction"
            aria-label="Cancel transaction"
            (click)="cancelTransaction(row, $event)"
          >
            <lucide-icon [img]="XCircleIcon" [size]="15" />
            <span>Cancel</span>
          </button>
        </ng-container>
      } @else {
        <span class="tx-muted">\u2014</span>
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
`, styles: ["/* src/app/pages/transaction/transaction-list/transaction-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.tx-kind {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-1);\n}\n.tx-amount {\n  font-variant-numeric: tabular-nums;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.tx-amount--in {\n  color: var(--color-positive);\n}\n.tx-amount--out {\n  color: var(--color-ink);\n}\n.tx-amount--cancelled {\n  color: var(--color-muted);\n  text-decoration: line-through;\n}\n.tx-status {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.tx-status__reason {\n  font-size: 11px;\n  color: var(--color-muted);\n  max-width: 180px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.tx-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n}\n.tx-muted {\n  color: var(--color-muted);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 32px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 12px;\n  cursor: pointer;\n}\n.icon-btn:hover {\n  background: var(--color-page);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n  border-color: rgba(176, 58, 46, 0.35);\n}\n@media (max-width: 768px) {\n  .icon-btn {\n    min-height: 40px;\n  }\n}\n/*# sourceMappingURL=transaction-list.component.css.map */\n"] }]
  }], null, { kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], amountTpl: [{
    type: ViewChild,
    args: ["amountTpl", { static: true }]
  }], reconciledTpl: [{
    type: ViewChild,
    args: ["reconciledTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TransactionListComponent, { className: "TransactionListComponent", filePath: "src/app/pages/transaction/transaction-list/transaction-list.component.ts", lineNumber: 86 });
})();
export {
  TransactionListComponent
};
//# sourceMappingURL=chunk-ZJXI7XZ5.js.map
