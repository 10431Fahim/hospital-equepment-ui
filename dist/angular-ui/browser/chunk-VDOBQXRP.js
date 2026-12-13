import {
  ExpenseNavComponent
} from "./chunk-6SVG7V24.js";
import {
  ExpenseService
} from "./chunk-YHWGELFD.js";
import {
  EXPENSE_STATUS_OPTIONS,
  currentMonthKey,
  getAccountName,
  getCategoryName,
  getExpenseStatusLabel,
  getExpenseStatusTone
} from "./chunk-FLNT5QYW.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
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
import "./chunk-W4OCWDZP.js";
import {
  BellRing,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  Paperclip,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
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

// src/app/pages/expense/expense-cancel-dialog/expense-cancel-dialog.component.ts
function ExpenseCancelDialogComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" (", ctx_r0.data.categoryName, ") ");
  }
}
function ExpenseCancelDialogComponent_Conditional_15_Template(rf, ctx) {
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
var ExpenseCancelDialogComponent = class _ExpenseCancelDialogComponent {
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
    this.\u0275fac = function ExpenseCancelDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseCancelDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpenseCancelDialogComponent, selectors: [["app-expense-cancel-dialog"]], decls: 21, vars: 6, consts: [[1, "ui-dialog"], [1, "ui-dialog__title"], [1, "ui-dialog__message"], [1, "ui-dialog__field"], ["for", "expense-cancel-reason", 1, "ui-dialog__label"], ["aria-hidden", "true", 1, "ui-dialog__required"], ["id", "expense-cancel-reason", "rows", "3", "placeholder", "Enter why this expense is being cancelled", 1, "ui-dialog__textarea", 3, "ngModelChange", "ngModel"], ["role", "alert", 1, "ui-dialog__error"], [1, "ui-dialog__actions"], ["variant", "secondary", 3, "clicked"], ["variant", "danger", 3, "clicked"]], template: function ExpenseCancelDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2, "Cancel expense");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " Cancel ");
        \u0275\u0275elementStart(5, "strong");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, ExpenseCancelDialogComponent_Conditional_7_Template, 1, 1);
        \u0275\u0275text(8, " ? Expenses cannot be deleted. Cancelling reverses the linked cash-out transaction and account balance effect, and keeps an audit log entry. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 3)(10, "label", 4);
        \u0275\u0275text(11, " Cancellation reason ");
        \u0275\u0275elementStart(12, "span", 5);
        \u0275\u0275text(13, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "textarea", 6);
        \u0275\u0275twoWayListener("ngModelChange", function ExpenseCancelDialogComponent_Template_textarea_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.reason, $event) || (ctx.reason = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function ExpenseCancelDialogComponent_Template_textarea_ngModelChange_14_listener() {
          return ctx.onReasonChange();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(15, ExpenseCancelDialogComponent_Conditional_15_Template, 2, 1, "p", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 8)(17, "app-button", 9);
        \u0275\u0275listener("clicked", function ExpenseCancelDialogComponent_Template_app_button_clicked_17_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(18, " Keep expense ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "app-button", 10);
        \u0275\u0275listener("clicked", function ExpenseCancelDialogComponent_Template_app_button_clicked_19_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(20, " Cancel expense ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.data.expenseNo);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.data.categoryName ? 7 : -1);
        \u0275\u0275advance(7);
        \u0275\u0275classProp("ui-dialog__textarea--error", !!ctx.error());
        \u0275\u0275twoWayProperty("ngModel", ctx.reason);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 15 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatDialogModule, ButtonComponent], styles: ["\n.ui-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  min-width: min(320px, 90vw);\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-label);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-control);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  resize: vertical;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n  box-shadow: 0 0 0 2px var(--color-accent-soft);\n}\n.ui-dialog__textarea--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=expense-cancel-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseCancelDialogComponent, [{
    type: Component,
    args: [{ selector: "app-expense-cancel-dialog", standalone: true, imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel expense</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.expenseNo }}</strong>
        @if (data.categoryName) {
          ({{ data.categoryName }})
        }
        ? Expenses cannot be deleted. Cancelling reverses the linked cash-out
        transaction and account balance effect, and keeps an audit log entry.
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="expense-cancel-reason">
          Cancellation reason
          <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="expense-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this expense is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep expense
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel expense
        </app-button>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;6b86a79967be388bd54ff31a5f7b205c079e189e4232571273e5085f019f5633;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/expense/expense-cancel-dialog/expense-cancel-dialog.component.ts */\n.ui-dialog {\n  padding: var(--space-5);\n  min-width: min(320px, 90vw);\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label {\n  font-size: var(--font-size-label);\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-control);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  resize: vertical;\n}\n.ui-dialog__textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n  box-shadow: 0 0 0 2px var(--color-accent-soft);\n}\n.ui-dialog__textarea--error {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=expense-cancel-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpenseCancelDialogComponent, { className: "ExpenseCancelDialogComponent", filePath: "src/app/pages/expense/expense-cancel-dialog/expense-cancel-dialog.component.ts", lineNumber: 151 });
})();

// src/app/pages/expense/expense-list/expense-list.component.ts
var _c0 = ["categoryTpl"];
var _c1 = ["detailTpl"];
var _c2 = ["amountTpl"];
var _c3 = ["statusTpl"];
var _c4 = ["actionsTpl"];
function ExpenseListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 18);
    \u0275\u0275listener("clicked", function ExpenseListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNew());
    });
    \u0275\u0275element(2, "lucide-icon", 19);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "New expense");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function ExpenseListComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 20);
    \u0275\u0275element(2, "lucide-icon", 19);
    \u0275\u0275elementStart(3, "span")(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "app-button", 21);
    \u0275\u0275listener("clicked", function ExpenseListComponent_Conditional_4_Template_app_button_clicked_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openRecurring());
    });
    \u0275\u0275text(8, " Review reminders ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.BellRingIcon)("size", 16);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.dueReminderCount());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" recurring expense", ctx_r1.dueReminderCount() === 1 ? "" : "s", " pending confirmation for this month. Nothing is paid automatically. ");
  }
}
function ExpenseListComponent_ng_template_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getCategoryName(row_r4.subCategory));
  }
}
function ExpenseListComponent_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "span", 23);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ExpenseListComponent_ng_template_21_Conditional_3_Template, 2, 1, "span", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getCategoryName(row_r4.category));
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r4.subCategory ? 3 : -1);
  }
}
function ExpenseListComponent_ng_template_23_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r5.note);
  }
}
function ExpenseListComponent_ng_template_23_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275element(1, "lucide-icon", 19);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("href", row_r5.attachments[0], \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PaperclipIcon)("size", 12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Receipt (", row_r5.attachments.length, ")");
  }
}
function ExpenseListComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "span", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ExpenseListComponent_ng_template_23_Conditional_3_Template, 2, 1, "span", 27);
    \u0275\u0275conditionalCreate(4, ExpenseListComponent_ng_template_23_Conditional_4_Template, 4, 4, "a", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r5.paidTo || "\u2014");
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r5.note ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((row_r5.attachments == null ? null : row_r5.attachments.length) ? 4 : -1);
  }
}
function ExpenseListComponent_ng_template_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, row_r6.amount));
  }
}
function ExpenseListComponent_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r7 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getExpenseStatusTone(row_r7.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getExpenseStatusLabel(row_r7.status), " ");
  }
}
function ExpenseListComponent_ng_template_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 33);
    \u0275\u0275listener("clicked", function ExpenseListComponent_ng_template_29_Conditional_0_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r8);
      const row_r9 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelExpense(row_r9));
    });
    \u0275\u0275element(1, "lucide-icon", 19);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 15);
  }
}
function ExpenseListComponent_ng_template_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function ExpenseListComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ExpenseListComponent_ng_template_29_Conditional_0_Template, 4, 2, "app-button", 31)(1, ExpenseListComponent_ng_template_29_Conditional_1_Template, 2, 0, "span", 32);
  }
  if (rf & 2) {
    const row_r9 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(row_r9.status === "posted" && ctx_r1.canCancel() ? 0 : 1);
  }
}
var ExpenseListComponent = class _ExpenseListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.expenseService = inject(ExpenseService);
    this.accountService = inject(AccountService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.XCircleIcon = CircleX;
    this.BellRingIcon = BellRing;
    this.PaperclipIcon = Paperclip;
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
    this.totalItems = signal(0, ...ngDevMode ? [{ debugName: "totalItems" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = signal("", ...ngDevMode ? [{ debugName: "search" }] : (
      /* istanbul ignore next */
      []
    ));
    this.fromDate = signal("", ...ngDevMode ? [{ debugName: "fromDate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.toDate = signal("", ...ngDevMode ? [{ debugName: "toDate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoryFilter = signal("", ...ngDevMode ? [{ debugName: "categoryFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.accountFilter = signal("", ...ngDevMode ? [{ debugName: "accountFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.statusFilter = signal("", ...ngDevMode ? [{ debugName: "statusFilter" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoryOptions = signal([], ...ngDevMode ? [{ debugName: "categoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.dueReminderCount = signal(0, ...ngDevMode ? [{ debugName: "dueReminderCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => this.permissionService.can("expenses", "cancel"), ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.postedPageTotal = computed(() => this.rows().filter((row) => row.status === "posted").reduce((sum, row) => sum + Number(row.amount || 0), 0), ...ngDevMode ? [{ debugName: "postedPageTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = computed(() => [
      {
        key: "category",
        label: "Category",
        placeholder: "All categories",
        options: this.categoryOptions(),
        value: this.categoryFilter()
      },
      {
        key: "account",
        label: "Account",
        placeholder: "All accounts",
        options: this.accountOptions(),
        value: this.accountFilter()
      },
      {
        key: "status",
        label: "Status",
        placeholder: "All statuses",
        options: EXPENSE_STATUS_OPTIONS,
        value: this.statusFilter()
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = computed(() => [
      {
        key: "date",
        label: "Date",
        type: "date",
        width: "110px"
      },
      {
        key: "expenseNo",
        label: "Expense no",
        width: "130px",
        formatter: (row) => row.expenseNo || "\u2014"
      },
      {
        key: "category",
        label: "Category",
        cellTemplate: this.categoryTpl
      },
      {
        key: "paidTo",
        label: "Paid to / Note",
        cellTemplate: this.detailTpl
      },
      {
        key: "account",
        label: "Account",
        formatter: (row) => getAccountName(row.account)
      },
      {
        key: "amount",
        label: "Amount",
        align: "right",
        width: "130px",
        cellTemplate: this.amountTpl
      },
      {
        key: "status",
        label: "Status",
        width: "110px",
        cellTemplate: this.statusTpl
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        width: "100px",
        cellTemplate: this.actionsTpl
      }
    ], ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    ));
    this.getCategoryName = getCategoryName;
    this.getExpenseStatusTone = getExpenseStatusTone;
    this.getExpenseStatusLabel = getExpenseStatusLabel;
  }
  ngOnInit() {
    this.loadFilterOptions();
    this.loadDueRemindersCount();
    this.loadExpenses();
  }
  openNew() {
    void this.router.navigate(["/money/expenses/new"]);
  }
  openRecurring() {
    void this.router.navigate(["/money/expenses/recurring"]);
  }
  onFiltersChange(state) {
    this.search.set(state.search);
    this.fromDate.set(state.fromDate);
    this.toDate.set(state.toDate);
    this.categoryFilter.set(state.selectValues["category"] ?? "");
    this.accountFilter.set(state.selectValues["account"] ?? "");
    this.statusFilter.set(state.selectValues["status"] ?? "");
    this.currentPage.set(1);
    this.loadExpenses();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadExpenses();
  }
  cancelExpense(row) {
    const dialogRef = this.dialog.open(ExpenseCancelDialogComponent, {
      width: "440px",
      data: {
        expenseNo: row.expenseNo,
        categoryName: getCategoryName(row.category)
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.expenseService.cancelExpense(row._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(res.message || "Could not cancel expense.");
            return;
          }
          this.uiService.success("Expense cancelled and cash-out reversed.");
          this.loadExpenses();
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Could not cancel expense.");
        }
      });
    });
  }
  loadFilterOptions() {
    this.expenseService.getAllCategories({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const items = res.data ?? [];
        this.categoryOptions.set(items.filter((c) => !c.parent).map((c) => ({ label: c.name, value: c._id })));
      }
    });
    this.accountService.getAllAccounts({ page: 1, pageSize: 100 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const items = res.data ?? [];
        this.accountOptions.set(items.map((a) => ({ label: a.name, value: a._id })));
      }
    });
  }
  loadDueRemindersCount() {
    this.expenseService.getRecurringReminders(currentMonthKey()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const list = res.data ?? [];
        this.dueReminderCount.set(list.length);
      }
    });
  }
  loadExpenses() {
    this.loading.set(true);
    const payload = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    const search = this.search().trim();
    if (search)
      payload.search = search;
    if (this.fromDate())
      payload.fromDate = this.fromDate();
    if (this.toDate())
      payload.toDate = this.toDate();
    if (this.categoryFilter())
      payload.category = this.categoryFilter();
    if (this.accountFilter())
      payload.account = this.accountFilter();
    if (this.statusFilter())
      payload.status = this.statusFilter();
    this.expenseService.getAllExpenses(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalItems.set(res.count ?? (res.data ?? []).length);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Failed to load expenses.");
      }
    });
  }
  static {
    this.\u0275fac = function ExpenseListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpenseListComponent, selectors: [["app-expense-list"]], viewQuery: function ExpenseListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7)(_c3, 7)(_c4, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.categoryTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.detailTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.amountTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 31, vars: 15, consts: [["categoryTpl", ""], ["detailTpl", ""], ["amountTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "expense-list-page"], ["title", "Expenses", "subtitle", "Track daily expenses, categories, monthly budgets, and recurring reminders"], [4, "appCan"], ["active", "expenses"], ["role", "status", 1, "reminder-banner"], [1, "summary-strip"], [1, "summary-card"], [1, "summary-card__label"], [1, "summary-card__value", "tabular"], [1, "surface-card"], ["searchPlaceholder", "Search expense no, paid to, note...", 3, "filtersChange", "showSearch", "showDateRange", "selects"], ["emptyTitle", "No expenses recorded", "emptyMessage", "Record an expense to automatically post a cash-out transaction.", 3, "columns", "rows", "loading"], [3, "pageChange", "totalCount", "currentPage", "pageSize"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [1, "reminder-banner__info"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "cat-cell"], [1, "cat-cell__main"], [1, "cat-cell__sub"], [1, "detail-cell"], [1, "detail-cell__main"], [1, "detail-cell__sub"], ["target", "_blank", "rel", "noopener noreferrer", 1, "detail-cell__receipt", 3, "href"], [1, "tabular", "amount-text"], [3, "tone"], ["variant", "ghost", "size", "sm", "title", "Cancel expense"], [1, "muted"], ["variant", "ghost", "size", "sm", "title", "Cancel expense", 3, "clicked"]], template: function ExpenseListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 5)(1, "app-page-header", 6);
        \u0275\u0275template(2, ExpenseListComponent_ng_container_2_Template, 5, 2, "ng-container", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275element(3, "app-expense-nav", 8);
        \u0275\u0275conditionalCreate(4, ExpenseListComponent_Conditional_4_Template, 9, 4, "div", 9);
        \u0275\u0275elementStart(5, "div", 10)(6, "div", 11)(7, "span", 12);
        \u0275\u0275text(8, "Matching expenses");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 13);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 11)(12, "span", 12);
        \u0275\u0275text(13, "Posted total (this page)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "span", 13);
        \u0275\u0275text(15);
        \u0275\u0275pipe(16, "taka");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "section", 14)(18, "app-filter-row", 15);
        \u0275\u0275listener("filtersChange", function ExpenseListComponent_Template_app_filter_row_filtersChange_18_listener($event) {
          return ctx.onFiltersChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(19, "app-data-table", 16);
        \u0275\u0275elementStart(20, "app-pagination", 17);
        \u0275\u0275listener("pageChange", function ExpenseListComponent_Template_app_pagination_pageChange_20_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(21, ExpenseListComponent_ng_template_21_Template, 4, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(23, ExpenseListComponent_ng_template_23_Template, 5, 3, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(25, ExpenseListComponent_ng_template_25_Template, 3, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(27, ExpenseListComponent_ng_template_27_Template, 2, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(29, ExpenseListComponent_ng_template_29_Template, 2, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", "expenses:create");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.dueReminderCount() > 0 ? 4 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.totalItems());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(16, 13, ctx.postedPageTotal()), " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("showSearch", true)("showDateRange", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns())("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("totalCount", ctx.totalItems())("currentPage", ctx.currentPage())("pageSize", ctx.pageSize());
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
      ExpenseNavComponent,
      TakaPipe
    ], styles: ["\n.expense-list-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.reminder-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  background-color: var(--color-accent-soft);\n  color: var(--color-ink);\n  flex-wrap: wrap;\n}\n.reminder-banner__info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: var(--space-3);\n}\n.summary-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n}\n.summary-card__label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n}\n.summary-card__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.cat-cell[_ngcontent-%COMP%], \n.detail-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cat-cell__main[_ngcontent-%COMP%], \n.detail-cell__main[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.cat-cell__sub[_ngcontent-%COMP%], \n.detail-cell__sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.detail-cell__receipt[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--color-accent);\n  text-decoration: none;\n  width: fit-content;\n}\n.detail-cell__receipt[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n.amount-text[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=expense-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseListComponent, [{
    type: Component,
    args: [{ selector: "app-expense-list", standalone: true, imports: [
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
      ExpenseNavComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="expense-list-page">
  <app-page-header
    title="Expenses"
    subtitle="Track daily expenses, categories, monthly budgets, and recurring reminders"
  >
    <ng-container *appCan="'expenses:create'">
      <app-button variant="primary" (clicked)="openNew()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        <span>New expense</span>
      </app-button>
    </ng-container>
  </app-page-header>

  <app-expense-nav active="expenses" />

  @if (dueReminderCount() > 0) {
    <div class="reminder-banner" role="status">
      <div class="reminder-banner__info">
        <lucide-icon [img]="BellRingIcon" [size]="16" />
        <span>
          <strong>{{ dueReminderCount() }}</strong>
          recurring expense{{ dueReminderCount() === 1 ? '' : 's' }} pending
          confirmation for this month. Nothing is paid automatically.
        </span>
      </div>
      <app-button variant="secondary" size="sm" (clicked)="openRecurring()">
        Review reminders
      </app-button>
    </div>
  }

  <div class="summary-strip">
    <div class="summary-card">
      <span class="summary-card__label">Matching expenses</span>
      <span class="summary-card__value tabular">{{ totalItems() }}</span>
    </div>
    <div class="summary-card">
      <span class="summary-card__label">Posted total (this page)</span>
      <span class="summary-card__value tabular">
        {{ postedPageTotal() | taka }}
      </span>
    </div>
  </div>

  <section class="surface-card">
    <app-filter-row
      [showSearch]="true"
      searchPlaceholder="Search expense no, paid to, note..."
      [showDateRange]="true"
      [selects]="filterSelects()"
      (filtersChange)="onFiltersChange($event)"
    />

    <app-data-table
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      emptyTitle="No expenses recorded"
      emptyMessage="Record an expense to automatically post a cash-out transaction."
    />

    <app-pagination
      [totalCount]="totalItems()"
      [currentPage]="currentPage()"
      [pageSize]="pageSize()"
      (pageChange)="onPageChange($event)"
    />
  </section>
</div>

<ng-template #categoryTpl let-row>
  <div class="cat-cell">
    <span class="cat-cell__main">{{ getCategoryName(row.category) }}</span>
    @if (row.subCategory) {
      <span class="cat-cell__sub">{{ getCategoryName(row.subCategory) }}</span>
    }
  </div>
</ng-template>

<ng-template #detailTpl let-row>
  <div class="detail-cell">
    <span class="detail-cell__main">{{ row.paidTo || '\u2014' }}</span>
    @if (row.note) {
      <span class="detail-cell__sub">{{ row.note }}</span>
    }
    @if (row.attachments?.length) {
      <a
        class="detail-cell__receipt"
        [href]="row.attachments[0]"
        target="_blank"
        rel="noopener noreferrer"
      >
        <lucide-icon [img]="PaperclipIcon" [size]="12" />
        <span>Receipt ({{ row.attachments.length }})</span>
      </a>
    }
  </div>
</ng-template>

<ng-template #amountTpl let-row>
  <span class="tabular amount-text">{{ row.amount | taka }}</span>
</ng-template>

<ng-template #statusTpl let-row>
  <app-badge [tone]="getExpenseStatusTone(row.status)">
    {{ getExpenseStatusLabel(row.status) }}
  </app-badge>
</ng-template>

<ng-template #actionsTpl let-row>
  @if (row.status === 'posted' && canCancel()) {
    <app-button
      variant="ghost"
      size="sm"
      title="Cancel expense"
      (clicked)="cancelExpense(row)"
    >
      <lucide-icon [img]="XCircleIcon" [size]="15" />
      <span>Cancel</span>
    </app-button>
  } @else {
    <span class="muted">\u2014</span>
  }
</ng-template>
`, styles: ["/* src/app/pages/expense/expense-list/expense-list.component.scss */\n.expense-list-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.reminder-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  padding: var(--space-3) var(--space-4);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  background-color: var(--color-accent-soft);\n  color: var(--color-ink);\n  flex-wrap: wrap;\n}\n.reminder-banner__info {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: var(--space-3);\n}\n.summary-card {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n}\n.summary-card__label {\n  font-size: var(--font-size-label);\n  color: var(--color-muted);\n}\n.summary-card__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n  overflow: hidden;\n}\n.cat-cell,\n.detail-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cat-cell__main,\n.detail-cell__main {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.cat-cell__sub,\n.detail-cell__sub {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.detail-cell__receipt {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--color-accent);\n  text-decoration: none;\n  width: fit-content;\n}\n.detail-cell__receipt:hover {\n  text-decoration: underline;\n}\n.amount-text {\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.muted {\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=expense-list.component.css.map */\n"] }]
  }], null, { categoryTpl: [{
    type: ViewChild,
    args: ["categoryTpl", { static: true }]
  }], detailTpl: [{
    type: ViewChild,
    args: ["detailTpl", { static: true }]
  }], amountTpl: [{
    type: ViewChild,
    args: ["amountTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpenseListComponent, { className: "ExpenseListComponent", filePath: "src/app/pages/expense/expense-list/expense-list.component.ts", lineNumber: 83 });
})();
export {
  ExpenseListComponent
};
//# sourceMappingURL=chunk-VDOBQXRP.js.map
