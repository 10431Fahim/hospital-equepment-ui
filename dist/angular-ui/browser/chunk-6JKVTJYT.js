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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-3NNACKLW.js";

// src/app/pages/write-off/write-off-cancel-dialog/write-off-cancel-dialog.component.ts
function WriteOffCancelDialogComponent_Conditional_14_Template(rf, ctx) {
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
var WriteOffCancelDialogComponent = class _WriteOffCancelDialogComponent {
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
      this.error.set("Cancellation reason is required");
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
  static {
    this.\u0275fac = function WriteOffCancelDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WriteOffCancelDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WriteOffCancelDialogComponent, selectors: [["app-write-off-cancel-dialog"]], decls: 20, vars: 5, consts: [[1, "ui-dialog"], [1, "ui-dialog__title"], [1, "ui-dialog__message"], [1, "ui-dialog__field"], ["for", "wo-cancel-reason", 1, "ui-dialog__label"], ["aria-hidden", "true", 1, "ui-dialog__required"], ["id", "wo-cancel-reason", "rows", "3", "placeholder", "Enter why this write-off is being cancelled", 1, "ui-dialog__textarea", 3, "ngModelChange", "ngModel"], ["role", "alert", 1, "ui-dialog__error"], [1, "ui-dialog__actions"], ["variant", "secondary", 3, "clicked"], ["variant", "danger", 3, "clicked"]], template: function WriteOffCancelDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2, "Cancel write-off");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " Cancel ");
        \u0275\u0275elementStart(5, "strong");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275text(7, "? Cancelling restores the written-off quantities back to the source lots. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 3)(9, "label", 4);
        \u0275\u0275text(10, " Cancellation reason ");
        \u0275\u0275elementStart(11, "span", 5);
        \u0275\u0275text(12, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "textarea", 6);
        \u0275\u0275twoWayListener("ngModelChange", function WriteOffCancelDialogComponent_Template_textarea_ngModelChange_13_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.reason, $event) || (ctx.reason = $event);
          return $event;
        });
        \u0275\u0275listener("ngModelChange", function WriteOffCancelDialogComponent_Template_textarea_ngModelChange_13_listener() {
          return ctx.onReasonChange();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(14, WriteOffCancelDialogComponent_Conditional_14_Template, 2, 1, "p", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 8)(16, "app-button", 9);
        \u0275\u0275listener("clicked", function WriteOffCancelDialogComponent_Template_app_button_clicked_16_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(17, " Keep write-off ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "app-button", 10);
        \u0275\u0275listener("clicked", function WriteOffCancelDialogComponent_Template_app_button_clicked_18_listener() {
          return ctx.confirm();
        });
        \u0275\u0275text(19, " Cancel write-off ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.data.writeOffNo);
        \u0275\u0275advance(7);
        \u0275\u0275classProp("ui-dialog__textarea--error", !!ctx.error());
        \u0275\u0275twoWayProperty("ngModel", ctx.reason);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.error() ? 14 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatDialogModule, ButtonComponent], styles: ["\n.ui-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.ui-dialog__textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-dialog__textarea--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=write-off-cancel-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WriteOffCancelDialogComponent, [{
    type: Component,
    args: [{ selector: "app-write-off-cancel-dialog", standalone: true, imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel write-off</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.writeOffNo }}</strong>? Cancelling restores the
        written-off quantities back to the source lots.
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="wo-cancel-reason">
          Cancellation reason
          <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="wo-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this write-off is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep write-off
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel write-off
        </app-button>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;40f8d0b1df09d483316b6f5f9bfb57c985ba18d77b7327b8708b4032a2c1e73c;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/write-off/write-off-cancel-dialog/write-off-cancel-dialog.component.ts */\n.ui-dialog {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 460px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.ui-dialog__title {\n  margin: 0 0 var(--space-2) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.ui-dialog__message {\n  margin: 0 0 var(--space-4) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n  line-height: 1.45;\n}\n.ui-dialog__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  margin-bottom: var(--space-5);\n}\n.ui-dialog__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.ui-dialog__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.ui-dialog__textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.45;\n  resize: vertical;\n}\n.ui-dialog__textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.ui-dialog__textarea--error {\n  border-color: var(--color-danger);\n}\n.ui-dialog__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.ui-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=write-off-cancel-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WriteOffCancelDialogComponent, { className: "WriteOffCancelDialogComponent", filePath: "src/app/pages/write-off/write-off-cancel-dialog/write-off-cancel-dialog.component.ts", lineNumber: 144 });
})();

export {
  WriteOffCancelDialogComponent
};
//# sourceMappingURL=chunk-6JKVTJYT.js.map
