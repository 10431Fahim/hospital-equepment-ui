import {
  StockCountService,
  getStockCountStatusLabel,
  getStockCountStatusTone,
  getStockCountUserName,
  getStockCountWarehouseName
} from "./chunk-CBQ6ORAF.js";
import {
  StockInsightService
} from "./chunk-OANCA3OM.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  StockService
} from "./chunk-DMGSLFKB.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  BadgeComponent,
  BarcodeScannerComponent,
  DefaultValueAccessor,
  FormsModule,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NumberValueAccessor,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  ConfirmDialogComponent,
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  formatDateDMY
} from "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  CircleCheck,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  QrCode,
  Send
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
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
  ViewChildren,
  __spreadProps,
  __spreadValues,
  computed,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/stock-count/stock-count-cancel-dialog/stock-count-cancel-dialog.component.ts
var StockCountCancelDialogComponent = class _StockCountCancelDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.dialogRef = inject(MatDialogRef);
    this.reason = "";
  }
  submit() {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
  close() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function StockCountCancelDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockCountCancelDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockCountCancelDialogComponent, selectors: [["app-stock-count-cancel-dialog"]], decls: 16, vars: 3, consts: [[1, "cancel-count-dialog", 3, "ngSubmit"], [1, "cancel-count-dialog__title"], [1, "cancel-count-dialog__subtitle"], [1, "cancel-count-dialog__field"], ["for", "cancelReason", 1, "cancel-count-dialog__label"], [1, "cancel-count-dialog__req"], ["id", "cancelReason", "name", "reason", "rows", "3", "placeholder", "Enter cancellation reason...", "required", "", 1, "cancel-count-dialog__textarea", 3, "ngModelChange", "ngModel"], [1, "cancel-count-dialog__actions"], ["variant", "secondary", "type", "button", 3, "clicked"], ["variant", "danger", "type", "submit", 3, "disabled"]], template: function StockCountCancelDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "form", 0);
        \u0275\u0275listener("ngSubmit", function StockCountCancelDialogComponent_Template_form_ngSubmit_0_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(1, "h2", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " No stock adjustments will be posted. Provide a reason for cancelling. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 3)(6, "label", 4);
        \u0275\u0275text(7, " Reason ");
        \u0275\u0275elementStart(8, "span", 5);
        \u0275\u0275text(9, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "textarea", 6);
        \u0275\u0275twoWayListener("ngModelChange", function StockCountCancelDialogComponent_Template_textarea_ngModelChange_10_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.reason, $event) || (ctx.reason = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "div", 7)(12, "app-button", 8);
        \u0275\u0275listener("clicked", function StockCountCancelDialogComponent_Template_app_button_clicked_12_listener() {
          return ctx.close();
        });
        \u0275\u0275text(13, " Keep count ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "app-button", 9);
        \u0275\u0275text(15, " Cancel count ");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" Cancel stock count ", ctx.data.countNo, " ");
        \u0275\u0275advance(8);
        \u0275\u0275twoWayProperty("ngModel", ctx.reason);
        \u0275\u0275advance(4);
        \u0275\u0275property("disabled", !ctx.reason.trim());
      }
    }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, MatDialogModule, ButtonComponent], styles: ["\n.cancel-count-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 440px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.cancel-count-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.cancel-count-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: calc(var(--space-2) * -1) 0 0 0;\n  font-size: var(--font-size-caption);\n  color: var(--color-muted);\n}\n.cancel-count-dialog__field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.cancel-count-dialog__label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-caption);\n  font-weight: 500;\n}\n.cancel-count-dialog__req[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.cancel-count-dialog__textarea[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n  font-family: inherit;\n  resize: vertical;\n}\n.cancel-count-dialog__textarea[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.cancel-count-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=stock-count-cancel-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockCountCancelDialogComponent, [{
    type: Component,
    args: [{ selector: "app-stock-count-cancel-dialog", standalone: true, imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <form class="cancel-count-dialog" (ngSubmit)="submit()">
      <h2 class="cancel-count-dialog__title">
        Cancel stock count {{ data.countNo }}
      </h2>
      <p class="cancel-count-dialog__subtitle">
        No stock adjustments will be posted. Provide a reason for cancelling.
      </p>

      <div class="cancel-count-dialog__field">
        <label class="cancel-count-dialog__label" for="cancelReason">
          Reason <span class="cancel-count-dialog__req">*</span>
        </label>
        <textarea
          id="cancelReason"
          name="reason"
          rows="3"
          class="cancel-count-dialog__textarea"
          [(ngModel)]="reason"
          placeholder="Enter cancellation reason..."
          required
        ></textarea>
      </div>

      <div class="cancel-count-dialog__actions">
        <app-button variant="secondary" type="button" (clicked)="close()">
          Keep count
        </app-button>
        <app-button
          variant="danger"
          type="submit"
          [disabled]="!reason.trim()"
        >
          Cancel count
        </app-button>
      </div>
    </form>
  `, styles: ["/* angular:styles/component:scss;13a22a5f47533a23dfb01c4f9ff7b3959d92233d0b9ad60e3fc256ae269b9fea;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/stock-count/stock-count-cancel-dialog/stock-count-cancel-dialog.component.ts */\n.cancel-count-dialog {\n  padding: var(--space-5);\n  min-width: 300px;\n  max-width: 440px;\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.cancel-count-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.cancel-count-dialog__subtitle {\n  margin: calc(var(--space-2) * -1) 0 0 0;\n  font-size: var(--font-size-caption);\n  color: var(--color-muted);\n}\n.cancel-count-dialog__field {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.cancel-count-dialog__label {\n  font-size: var(--font-size-caption);\n  font-weight: 500;\n}\n.cancel-count-dialog__req {\n  color: var(--color-danger);\n}\n.cancel-count-dialog__textarea {\n  padding: var(--space-2) var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n  font-family: inherit;\n  resize: vertical;\n}\n.cancel-count-dialog__textarea:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.cancel-count-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=stock-count-cancel-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockCountCancelDialogComponent, { className: "StockCountCancelDialogComponent", filePath: "src/app/pages/stock-count/stock-count-cancel-dialog/stock-count-cancel-dialog.component.ts", lineNumber: 126 });
})();

// src/app/pages/stock-count/stock-count-detail/stock-count-detail.component.ts
var _c0 = ["qtyInput"];
function _forTrack0($index, $item) {
  return this.getLotId($item);
}
function StockCountDetailComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 3);
    \u0275\u0275listener("clicked", function StockCountDetailComponent_Conditional_6_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleScanner());
    });
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.QrCodeIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.scannerOpen() ? "Hide scanner" : "Scan barcode");
  }
}
function StockCountDetailComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 10);
    \u0275\u0275listener("clicked", function StockCountDetailComponent_Conditional_7_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submitCount());
    });
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Submit");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SendIcon)("size", 16);
  }
}
function StockCountDetailComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 11);
    \u0275\u0275listener("clicked", function StockCountDetailComponent_Conditional_8_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.approveCount());
    });
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Approve");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CheckCircle2Icon)("size", 16);
  }
}
function StockCountDetailComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 12);
    \u0275\u0275listener("clicked", function StockCountDetailComponent_Conditional_9_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancelCount());
    });
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", ctx_r1.busy());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.XCircleIcon)("size", 16);
  }
}
function StockCountDetailComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1, "Loading stock count...");
    \u0275\u0275elementEnd();
  }
}
function StockCountDetailComponent_Conditional_11_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "strong");
    \u0275\u0275text(2, "Note:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sc_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", sc_r7.note, " ");
  }
}
function StockCountDetailComponent_Conditional_11_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "strong");
    \u0275\u0275text(2, "Cancelled:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sc_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", sc_r7.cancelReason, " ");
  }
}
function StockCountDetailComponent_Conditional_11_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-barcode-scanner", 29);
    \u0275\u0275listener("scanned", function StockCountDetailComponent_Conditional_11_Conditional_29_Template_app_barcode_scanner_scanned_0_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onBarcodeScanned($event));
    })("closed", function StockCountDetailComponent_Conditional_11_Conditional_29_Template_app_barcode_scanner_closed_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.scannerOpen.set(false));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275property("stopOnScan", false);
  }
}
function StockCountDetailComponent_Conditional_11_For_53_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "input", 35, 0);
    \u0275\u0275listener("ngModelChange", function StockCountDetailComponent_Conditional_11_For_53_Conditional_12_Template_input_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const line_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onDraftQtyChange(line_r10, $event));
    })("blur", function StockCountDetailComponent_Conditional_11_For_53_Conditional_12_Template_input_blur_0_listener() {
      \u0275\u0275restoreView(_r9);
      const line_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveLineQty(line_r10));
    })("keydown.enter", function StockCountDetailComponent_Conditional_11_For_53_Conditional_12_Template_input_keydown_enter_0_listener() {
      \u0275\u0275restoreView(_r9);
      const line_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveLineQty(line_r10));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r1.savingLotId() === ctx_r1.getLotId(line_r10))("ngModel", ctx_r1.draftCounts()[ctx_r1.getLotId(line_r10)] ?? "");
    \u0275\u0275attribute("data-lot-id", ctx_r1.getLotId(line_r10));
  }
}
function StockCountDetailComponent_Conditional_11_For_53_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(line_r10.countedQty !== null ? line_r10.countedQty : "\u2014");
  }
}
function StockCountDetailComponent_Conditional_11_For_53_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDifference(ctx_r1.getDisplayDifference(line_r10)), " ");
  }
}
function StockCountDetailComponent_Conditional_11_For_53_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const line_r10 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.formatDifference(ctx_r1.getDisplayDifference(line_r10)), " ");
  }
}
function StockCountDetailComponent_Conditional_11_For_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 30);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 27);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 27);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 31);
    \u0275\u0275conditionalCreate(12, StockCountDetailComponent_Conditional_11_For_53_Conditional_12_Template, 2, 3, "input", 32)(13, StockCountDetailComponent_Conditional_11_For_53_Conditional_13_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 27);
    \u0275\u0275conditionalCreate(15, StockCountDetailComponent_Conditional_11_For_53_Conditional_15_Template, 2, 1, "span", 33)(16, StockCountDetailComponent_Conditional_11_For_53_Conditional_16_Template, 2, 1, "span", 34);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const line_r10 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("sc-row--active", ctx_r1.activeLotId() === ctx_r1.getLotId(line_r10))("sc-row--diff", ctx_r1.hasNonZeroDifference(line_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getProductName(line_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getSizeLabel(line_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getLotNumber(line_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.getExpiry(line_r10));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(line_r10.systemQty);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.isEditable() ? 12 : 13);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.hasNonZeroDifference(line_r10) ? 15 : 16);
  }
}
function StockCountDetailComponent_Conditional_11_ForEmpty_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 36);
    \u0275\u0275text(2, " No lots match your filter. ");
    \u0275\u0275elementEnd()();
  }
}
function StockCountDetailComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "span", 15);
    \u0275\u0275text(3, "Status");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-badge", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 14)(7, "span", 15);
    \u0275\u0275text(8, "Started");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 17);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "dateDmy");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 14)(13, "span", 15);
    \u0275\u0275text(14, "Started by");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 18);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 14)(18, "span", 15);
    \u0275\u0275text(19, "Counted lots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 17);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 14)(23, "span", 15);
    \u0275\u0275text(24, "Differences");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 17);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(27, StockCountDetailComponent_Conditional_11_Conditional_27_Template, 4, 1, "div", 19);
    \u0275\u0275conditionalCreate(28, StockCountDetailComponent_Conditional_11_Conditional_28_Template, 4, 1, "div", 20);
    \u0275\u0275conditionalCreate(29, StockCountDetailComponent_Conditional_11_Conditional_29_Template, 1, 1, "app-barcode-scanner", 21);
    \u0275\u0275elementStart(30, "div", 22)(31, "div", 23)(32, "input", 24);
    \u0275\u0275listener("ngModelChange", function StockCountDetailComponent_Conditional_11_Template_input_ngModelChange_32_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.searchTerm.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 25)(34, "table", 26)(35, "thead")(36, "tr")(37, "th");
    \u0275\u0275text(38, "Product");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "th");
    \u0275\u0275text(40, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "th");
    \u0275\u0275text(42, "Lot");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "th");
    \u0275\u0275text(44, "Expiry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "th", 27);
    \u0275\u0275text(46, "System qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "th", 27);
    \u0275\u0275text(48, "Counted qty");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "th", 27);
    \u0275\u0275text(50, "Difference");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(51, "tbody");
    \u0275\u0275repeaterCreate(52, StockCountDetailComponent_Conditional_11_For_53_Template, 17, 11, "tr", 28, _forTrack0, true, StockCountDetailComponent_Conditional_11_ForEmpty_54_Template, 3, 0, "tr");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const sc_r7 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("tone", ctx_r1.getStatusTone(sc_r7.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getStatusLabel(sc_r7.status), " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 14, sc_r7.startedAt));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.getUserName(sc_r7.createdBy));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", ctx_r1.countedLotsCount(), " / ", ctx_r1.totalLotsCount(), " ");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("sc-meta-value--warning", ctx_r1.differenceLotsCount() > 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.differenceLotsCount(), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(sc_r7.note ? 27 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(sc_r7.status === "cancelled" && sc_r7.cancelReason ? 28 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.scannerOpen() && ctx_r1.isEditable() ? 29 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.searchTerm());
    \u0275\u0275advance(20);
    \u0275\u0275repeater(ctx_r1.filteredLines());
  }
}
var StockCountDetailComponent = class _StockCountDetailComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.stockCountService = inject(StockCountService);
    this.stockInsightService = inject(StockInsightService);
    this.stockService = inject(StockService);
    this.productService = inject(ProductService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.QrCodeIcon = QrCode;
    this.SendIcon = Send;
    this.CheckCircle2Icon = CircleCheck;
    this.XCircleIcon = CircleX;
    this.countId = signal("", ...ngDevMode ? [{ debugName: "countId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : (
      /* istanbul ignore next */
      []
    ));
    this.stockCount = signal(null, ...ngDevMode ? [{ debugName: "stockCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.scannerOpen = signal(false, ...ngDevMode ? [{ debugName: "scannerOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.activeLotId = signal(null, ...ngDevMode ? [{ debugName: "activeLotId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.savingLotId = signal(null, ...ngDevMode ? [{ debugName: "savingLotId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.searchTerm = signal("", ...ngDevMode ? [{ debugName: "searchTerm" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productsById = signal(/* @__PURE__ */ new Map(), ...ngDevMode ? [{ debugName: "productsById" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouseLotsById = signal(/* @__PURE__ */ new Map(), ...ngDevMode ? [{ debugName: "warehouseLotsById" }] : (
      /* istanbul ignore next */
      []
    ));
    this.draftCounts = signal({}, ...ngDevMode ? [{ debugName: "draftCounts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isEditable = computed(() => {
      const sc = this.stockCount();
      if (!sc) {
        return false;
      }
      const editableStatus = sc.status === "draft" || sc.status === "submitted";
      return editableStatus && this.permissionService.can("stock", "edit");
    }, ...ngDevMode ? [{ debugName: "isEditable" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSubmit = computed(() => {
      const sc = this.stockCount();
      return Boolean(sc && sc.status === "draft" && this.permissionService.can("stock", "edit"));
    }, ...ngDevMode ? [{ debugName: "canSubmit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canApprove = computed(() => {
      const sc = this.stockCount();
      if (!sc || sc.status !== "draft" && sc.status !== "submitted") {
        return false;
      }
      return this.permissionService.isOwner() || this.permissionService.can("stock", "edit");
    }, ...ngDevMode ? [{ debugName: "canApprove" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCancel = computed(() => {
      const sc = this.stockCount();
      return Boolean(sc && (sc.status === "draft" || sc.status === "submitted") && this.permissionService.can("stock", "cancel"));
    }, ...ngDevMode ? [{ debugName: "canCancel" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredLines = computed(() => {
      const sc = this.stockCount();
      if (!sc) {
        return [];
      }
      const term = this.searchTerm().trim().toLowerCase();
      if (!term) {
        return sc.lines;
      }
      return sc.lines.filter((line) => {
        const lotNo = this.getLotNumber(line).toLowerCase();
        const prodName = this.getProductName(line).toLowerCase();
        const size = this.getSizeLabel(line).toLowerCase();
        return lotNo.includes(term) || prodName.includes(term) || size.includes(term);
      });
    }, ...ngDevMode ? [{ debugName: "filteredLines" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalLotsCount = computed(() => this.stockCount()?.lines.length ?? 0, ...ngDevMode ? [{ debugName: "totalLotsCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.countedLotsCount = computed(() => {
      const lines = this.stockCount()?.lines ?? [];
      return lines.filter((l) => l.countedQty !== null && l.countedQty !== void 0).length;
    }, ...ngDevMode ? [{ debugName: "countedLotsCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.differenceLotsCount = computed(() => {
      const lines = this.stockCount()?.lines ?? [];
      return lines.filter((l) => l.difference !== null && l.difference !== 0).length;
    }, ...ngDevMode ? [{ debugName: "differenceLotsCount" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get("id") || "";
    this.countId.set(id);
    if (!id) {
      void this.router.navigate(["/stock/counts"]);
      return;
    }
    this.loadDetail(id);
  }
  goBack() {
    void this.router.navigate(["/stock/counts"]);
  }
  toggleScanner() {
    this.scannerOpen.update((v) => !v);
  }
  onBarcodeScanned(code) {
    const trimmed = code.trim();
    if (!trimmed) {
      return;
    }
    this.stockInsightService.getLotByBarcode(trimmed).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && res.data?._id) {
          this.activateLotRow(res.data._id, res.data.lotNumber);
        } else {
          this.tryLocalLotMatch(trimmed);
        }
      },
      error: () => {
        this.tryLocalLotMatch(trimmed);
      }
    });
  }
  onDraftQtyChange(line, value) {
    const lotId = this.getLotId(line);
    if (!lotId) {
      return;
    }
    this.draftCounts.update((curr) => __spreadProps(__spreadValues({}, curr), { [lotId]: value }));
  }
  saveLineQty(line) {
    if (!this.isEditable()) {
      return;
    }
    const lotId = this.getLotId(line);
    if (!lotId) {
      return;
    }
    const raw = (this.draftCounts()[lotId] ?? "").trim();
    if (raw === "") {
      return;
    }
    const parsed = Number(raw);
    if (!Number.isInteger(parsed) || parsed < 0) {
      this.uiService.error("Counted quantity must be a whole number (0 or more)");
      this.syncDraftFromCount(this.stockCount());
      return;
    }
    if (line.countedQty === parsed) {
      return;
    }
    this.savingLotId.set(lotId);
    this.stockCountService.updateLine(this.countId(), { lot: lotId, countedQty: parsed }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.savingLotId.set(null);
        if (res.success && res.data) {
          this.applyCountUpdate(res.data);
        } else {
          this.uiService.error(res.message || "Could not update line");
        }
      },
      error: (err) => {
        this.savingLotId.set(null);
        this.uiService.error(err?.error?.message || "Failed to update counted quantity");
        this.syncDraftFromCount(this.stockCount());
      }
    });
  }
  submitCount() {
    const sc = this.stockCount();
    if (!sc || !this.canSubmit() || this.busy()) {
      return;
    }
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: `Submit ${sc.countNo}?`,
        message: "Mark this physical count as submitted for review and approval.",
        confirmLabel: "Submit count"
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.busy.set(true);
      this.stockCountService.submit(sc._id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.busy.set(false);
          if (res.success) {
            this.uiService.success(res.message || "Stock count submitted");
            this.loadDetail(sc._id);
          } else {
            this.uiService.error(res.message || "Could not submit count");
          }
        },
        error: (err) => {
          this.busy.set(false);
          this.uiService.error(err?.error?.message || "Failed to submit stock count");
        }
      });
    });
  }
  approveCount() {
    const sc = this.stockCount();
    if (!sc || !this.canApprove() || this.busy()) {
      return;
    }
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: `Approve ${sc.countNo}?`,
        message: "Approving will post stock adjustment movements for all non-zero differences and update lot balances.",
        confirmLabel: "Approve & post adjustments"
      }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.busy.set(true);
      this.stockCountService.approve(sc._id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.busy.set(false);
          if (res.success) {
            this.uiService.success(res.message || "Stock count approved and adjustments posted");
            this.loadDetail(sc._id);
          } else {
            this.uiService.error(res.message || "Could not approve count");
          }
        },
        error: (err) => {
          this.busy.set(false);
          this.uiService.error(err?.error?.message || "Failed to approve stock count");
        }
      });
    });
  }
  cancelCount() {
    const sc = this.stockCount();
    if (!sc || !this.canCancel() || this.busy()) {
      return;
    }
    const dialogRef = this.dialog.open(StockCountCancelDialogComponent, {
      data: { countNo: sc.countNo }
    });
    dialogRef.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (!result?.reason) {
        return;
      }
      this.busy.set(true);
      this.stockCountService.cancel(sc._id, { reason: result.reason }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          this.busy.set(false);
          if (res.success) {
            this.uiService.success(res.message || "Stock count cancelled");
            this.loadDetail(sc._id);
          } else {
            this.uiService.error(res.message || "Could not cancel count");
          }
        },
        error: (err) => {
          this.busy.set(false);
          this.uiService.error(err?.error?.message || "Failed to cancel stock count");
        }
      });
    });
  }
  getLotId(line) {
    return typeof line.lot === "string" ? line.lot : line.lot?._id ?? "";
  }
  getLotNumber(line) {
    if (typeof line.lot === "object" && line.lot) {
      return line.lot.lotNumber || "\u2014";
    }
    const id = this.getLotId(line);
    return this.warehouseLotsById().get(id)?.lotNumber || "\u2014";
  }
  getProductName(line) {
    const lotObj = typeof line.lot === "object" ? line.lot : null;
    if (lotObj && typeof lotObj.product === "object" && lotObj.product) {
      return lotObj.product.name;
    }
    const id = this.getLotId(line);
    const enriched = this.warehouseLotsById().get(id);
    if (enriched && typeof enriched.product === "object" && enriched.product) {
      return enriched.product.name;
    }
    const prodId = typeof lotObj?.product === "string" ? lotObj.product : typeof enriched?.product === "string" ? enriched.product : "";
    return (prodId ? this.productsById().get(prodId)?.name : void 0) ?? "\u2014";
  }
  getSizeLabel(line) {
    const lotObj = typeof line.lot === "object" ? line.lot : null;
    if (lotObj && typeof lotObj.variant === "object" && lotObj.variant) {
      const v = lotObj.variant;
      return v.sizeLabel || v.name || "\u2014";
    }
    const id = this.getLotId(line);
    const enriched = this.warehouseLotsById().get(id);
    if (enriched && typeof enriched.variant === "object" && enriched.variant) {
      const v = enriched.variant;
      return v.sizeLabel || v.name || "\u2014";
    }
    return "\u2014";
  }
  getExpiry(line) {
    const lotObj = typeof line.lot === "object" ? line.lot : null;
    const exp = lotObj?.lotFields?.expiryDate ?? this.warehouseLotsById().get(this.getLotId(line))?.lotFields?.expiryDate;
    return formatDateDMY(exp) || "\u2014";
  }
  getDisplayDifference(line) {
    const lotId = this.getLotId(line);
    const raw = this.draftCounts()[lotId];
    if (this.isEditable() && raw !== void 0 && raw.trim() !== "") {
      const parsed = Number(raw);
      if (Number.isInteger(parsed) && parsed >= 0) {
        return parsed - line.systemQty;
      }
    }
    return line.difference;
  }
  hasNonZeroDifference(line) {
    const diff = this.getDisplayDifference(line);
    return diff !== null && diff !== 0;
  }
  formatDifference(diff) {
    if (diff === null || diff === void 0) {
      return "\u2014";
    }
    if (diff > 0) {
      return `+${diff}`;
    }
    return String(diff);
  }
  getStatusLabel(status) {
    return getStockCountStatusLabel(status);
  }
  getStatusTone(status) {
    return getStockCountStatusTone(status);
  }
  getWarehouseName(sc) {
    return getStockCountWarehouseName(sc.warehouse);
  }
  getUserName(user) {
    return getStockCountUserName(user);
  }
  loadDetail(id) {
    this.loading.set(true);
    forkJoin({
      count: this.stockCountService.getById(id),
      products: this.productService.getAllProducts({ pageSize: 200 }),
      lots: this.stockService.getAllLots({ pageSize: 200 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ count, products, lots }) => {
        this.loading.set(false);
        const prodMap = /* @__PURE__ */ new Map();
        for (const p of products.data ?? []) {
          prodMap.set(p._id, p);
        }
        this.productsById.set(prodMap);
        const lotMap = /* @__PURE__ */ new Map();
        for (const l of lots.data ?? []) {
          lotMap.set(l._id, l);
        }
        this.warehouseLotsById.set(lotMap);
        if (count.success && count.data) {
          this.stockCount.set(count.data);
          this.syncDraftFromCount(count.data);
        } else {
          this.uiService.error(count.message || "Stock count not found");
          void this.router.navigate(["/stock/counts"]);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load stock count");
        void this.router.navigate(["/stock/counts"]);
      }
    });
  }
  applyCountUpdate(updated) {
    const prev = this.stockCount();
    if (!prev) {
      this.stockCount.set(updated);
      this.syncDraftFromCount(updated);
      return;
    }
    const prevLotById = /* @__PURE__ */ new Map();
    for (const l of prev.lines) {
      if (typeof l.lot === "object" && l.lot) {
        prevLotById.set(l.lot._id, l.lot);
      }
    }
    const mergedLines = updated.lines.map((line) => {
      if (typeof line.lot === "string" && prevLotById.has(line.lot)) {
        return __spreadProps(__spreadValues({}, line), { lot: prevLotById.get(line.lot) });
      }
      return line;
    });
    const merged = __spreadProps(__spreadValues(__spreadValues({}, prev), updated), {
      warehouse: typeof updated.warehouse === "object" ? updated.warehouse : prev.warehouse,
      lines: mergedLines
    });
    this.stockCount.set(merged);
    this.syncDraftFromCount(merged);
  }
  syncDraftFromCount(sc) {
    if (!sc) {
      return;
    }
    const next = {};
    for (const line of sc.lines) {
      const lotId = this.getLotId(line);
      if (lotId) {
        next[lotId] = line.countedQty !== null && line.countedQty !== void 0 ? String(line.countedQty) : "";
      }
    }
    this.draftCounts.set(next);
  }
  tryLocalLotMatch(code) {
    const sc = this.stockCount();
    if (!sc) {
      return;
    }
    const lower = code.toLowerCase();
    const match = sc.lines.find((line) => {
      const lotObj = typeof line.lot === "object" ? line.lot : null;
      const lotNo = this.getLotNumber(line).toLowerCase();
      const barcode = (lotObj?.lotFields?.barcode || lotObj?.barcode || "").toLowerCase();
      return lotNo === lower || barcode === lower;
    });
    if (match) {
      this.activateLotRow(this.getLotId(match), this.getLotNumber(match));
    } else {
      this.uiService.error(`No lot found for barcode "${code}" in this count`);
    }
  }
  activateLotRow(lotId, lotNumber) {
    const sc = this.stockCount();
    if (!sc) {
      return;
    }
    const exists = sc.lines.some((l) => this.getLotId(l) === lotId);
    if (!exists) {
      this.uiService.error(`Lot ${lotNumber || lotId} is not in this warehouse count`);
      return;
    }
    this.searchTerm.set("");
    this.activeLotId.set(lotId);
    this.uiService.success(`Active lot: ${lotNumber || lotId}`);
    setTimeout(() => {
      const inputEl = this.qtyInputs?.find((el) => el.nativeElement.dataset["lotId"] === lotId)?.nativeElement;
      if (inputEl) {
        inputEl.scrollIntoView({ behavior: "smooth", block: "center" });
        inputEl.focus();
        inputEl.select();
      }
    }, 50);
  }
  static {
    this.\u0275fac = function StockCountDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _StockCountDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockCountDetailComponent, selectors: [["app-stock-count-detail"]], viewQuery: function StockCountDetailComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.qtyInputs = _t);
      }
    }, decls: 12, vars: 9, consts: [["qtyInput", ""], [1, "stock-count-detail-page"], [3, "title", "subtitle"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "secondary"], ["variant", "secondary", 3, "disabled"], ["variant", "primary", 3, "disabled"], ["variant", "danger", 3, "disabled"], [1, "sc-card", "sc-loading"], ["variant", "secondary", 3, "clicked", "disabled"], ["variant", "primary", 3, "clicked", "disabled"], ["variant", "danger", 3, "clicked", "disabled"], [1, "sc-meta-strip"], [1, "sc-meta-item"], [1, "sc-meta-label"], [3, "tone"], [1, "sc-meta-value", "num"], [1, "sc-meta-value"], [1, "sc-note-banner"], [1, "sc-cancel-banner"], ["title", "Scan lot barcode or QR", 3, "stopOnScan"], [1, "sc-card"], [1, "sc-table-toolbar"], ["type", "search", "placeholder", "Filter by product, size, or lot number...", 1, "sc-search-input", 3, "ngModelChange", "ngModel"], [1, "sc-table-wrap"], [1, "sc-table"], [1, "num"], [3, "sc-row--active", "sc-row--diff"], ["title", "Scan lot barcode or QR", 3, "scanned", "closed", "stopOnScan"], [1, "num", "sc-lot-cell"], [1, "num", "sc-qty-cell"], ["type", "number", "min", "0", "step", "1", "placeholder", "\u2014", 1, "sc-qty-input", "num", 3, "disabled", "ngModel"], [1, "sc-diff-warning", "num"], [1, "sc-diff-zero", "num"], ["type", "number", "min", "0", "step", "1", "placeholder", "\u2014", 1, "sc-qty-input", "num", 3, "ngModelChange", "blur", "keydown.enter", "disabled", "ngModel"], ["colspan", "7", 1, "sc-empty-row"]], template: function StockCountDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "app-page-header", 2)(2, "app-button", 3);
        \u0275\u0275listener("clicked", function StockCountDetailComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 4);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, StockCountDetailComponent_Conditional_6_Template, 4, 3, "app-button", 5);
        \u0275\u0275conditionalCreate(7, StockCountDetailComponent_Conditional_7_Template, 4, 3, "app-button", 6);
        \u0275\u0275conditionalCreate(8, StockCountDetailComponent_Conditional_8_Template, 4, 3, "app-button", 7);
        \u0275\u0275conditionalCreate(9, StockCountDetailComponent_Conditional_9_Template, 4, 3, "app-button", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(10, StockCountDetailComponent_Conditional_10_Template, 2, 0, "div", 9)(11, StockCountDetailComponent_Conditional_11_Template, 55, 16);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_8_0;
        \u0275\u0275advance();
        \u0275\u0275property("title", ((tmp_0_0 = ctx.stockCount()) == null ? null : tmp_0_0.countNo) || "Physical stock count")("subtitle", ctx.stockCount() ? ctx.getWarehouseName(ctx.stockCount()) + " warehouse" : "Loading count...");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.isEditable() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canSubmit() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canApprove() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canCancel() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 10 : (tmp_8_0 = ctx.stockCount()) ? 11 : -1, tmp_8_0);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      DefaultValueAccessor,
      NumberValueAccessor,
      NgControlStatus,
      MinValidator,
      NgModel,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      BarcodeScannerComponent,
      DateDmyPipe
    ], styles: ["\n.stock-count-detail-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.sc-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n  overflow: hidden;\n}\n.sc-loading[_ngcontent-%COMP%] {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.sc-meta-strip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n}\n.sc-meta-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 110px;\n}\n.sc-meta-label[_ngcontent-%COMP%] {\n  font-size: var(--font-size-caption);\n  color: var(--color-muted);\n}\n.sc-meta-value[_ngcontent-%COMP%] {\n  font-size: var(--font-size-body);\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.sc-meta-value--warning[_ngcontent-%COMP%] {\n  color: var(--color-warning);\n}\n.sc-note-banner[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.sc-cancel-banner[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius-sm);\n  background-color: rgba(176, 58, 46, 0.1);\n  color: var(--color-danger);\n  font-size: var(--font-size-body);\n}\n.sc-table-toolbar[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.sc-search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 340px;\n  height: 36px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n}\n.sc-search-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.sc-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.sc-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.sc-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.sc-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.sc-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: var(--font-size-caption);\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  white-space: nowrap;\n}\n.sc-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.sc-row--active[_ngcontent-%COMP%] {\n  background-color: rgba(31, 95, 91, 0.08);\n  outline: 2px solid var(--color-accent);\n  outline-offset: -2px;\n}\n.sc-row--diff[_ngcontent-%COMP%] {\n  background-color: rgba(183, 121, 31, 0.08);\n}\n.sc-lot-cell[_ngcontent-%COMP%] {\n  font-weight: 500;\n  white-space: nowrap;\n}\n.sc-qty-cell[_ngcontent-%COMP%] {\n  width: 120px;\n}\n.sc-qty-input[_ngcontent-%COMP%] {\n  width: 96px;\n  height: 34px;\n  padding: 0 var(--space-2);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  text-align: right;\n  font-size: var(--font-size-body);\n}\n.sc-qty-input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.sc-diff-warning[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: var(--radius-sm);\n  background-color: rgba(183, 121, 31, 0.14);\n  color: var(--color-warning);\n  font-weight: 600;\n}\n.sc-diff-zero[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.sc-empty-row[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: var(--space-6);\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=stock-count-detail.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StockCountDetailComponent, [{
    type: Component,
    args: [{ selector: "app-stock-count-detail", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      BadgeComponent,
      BarcodeScannerComponent,
      DateDmyPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="stock-count-detail-page">
  <app-page-header
    [title]="stockCount()?.countNo || 'Physical stock count'"
    [subtitle]="
      stockCount()
        ? getWarehouseName(stockCount()!) + ' warehouse'
        : 'Loading count...'
    "
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
      <span>Back</span>
    </app-button>

    @if (isEditable()) {
      <app-button variant="secondary" (clicked)="toggleScanner()">
        <lucide-icon [img]="QrCodeIcon" [size]="16"></lucide-icon>
        <span>{{ scannerOpen() ? 'Hide scanner' : 'Scan barcode' }}</span>
      </app-button>
    }

    @if (canSubmit()) {
      <app-button
        variant="secondary"
        [disabled]="busy()"
        (clicked)="submitCount()"
      >
        <lucide-icon [img]="SendIcon" [size]="16"></lucide-icon>
        <span>Submit</span>
      </app-button>
    }

    @if (canApprove()) {
      <app-button
        variant="primary"
        [disabled]="busy()"
        (clicked)="approveCount()"
      >
        <lucide-icon [img]="CheckCircle2Icon" [size]="16"></lucide-icon>
        <span>Approve</span>
      </app-button>
    }

    @if (canCancel()) {
      <app-button
        variant="danger"
        [disabled]="busy()"
        (clicked)="cancelCount()"
      >
        <lucide-icon [img]="XCircleIcon" [size]="16"></lucide-icon>
        <span>Cancel</span>
      </app-button>
    }
  </app-page-header>

  @if (loading()) {
    <div class="sc-card sc-loading">Loading stock count...</div>
  } @else if (stockCount(); as sc) {
    <div class="sc-meta-strip">
      <div class="sc-meta-item">
        <span class="sc-meta-label">Status</span>
        <app-badge [tone]="getStatusTone(sc.status)">
          {{ getStatusLabel(sc.status) }}
        </app-badge>
      </div>
      <div class="sc-meta-item">
        <span class="sc-meta-label">Started</span>
        <span class="sc-meta-value num">{{ sc.startedAt | dateDmy }}</span>
      </div>
      <div class="sc-meta-item">
        <span class="sc-meta-label">Started by</span>
        <span class="sc-meta-value">{{ getUserName(sc.createdBy) }}</span>
      </div>
      <div class="sc-meta-item">
        <span class="sc-meta-label">Counted lots</span>
        <span class="sc-meta-value num">
          {{ countedLotsCount() }} / {{ totalLotsCount() }}
        </span>
      </div>
      <div class="sc-meta-item">
        <span class="sc-meta-label">Differences</span>
        <span
          class="sc-meta-value num"
          [class.sc-meta-value--warning]="differenceLotsCount() > 0"
        >
          {{ differenceLotsCount() }}
        </span>
      </div>
    </div>

    @if (sc.note) {
      <div class="sc-note-banner">
        <strong>Note:</strong> {{ sc.note }}
      </div>
    }

    @if (sc.status === 'cancelled' && sc.cancelReason) {
      <div class="sc-cancel-banner">
        <strong>Cancelled:</strong> {{ sc.cancelReason }}
      </div>
    }

    @if (scannerOpen() && isEditable()) {
      <app-barcode-scanner
        title="Scan lot barcode or QR"
        [stopOnScan]="false"
        (scanned)="onBarcodeScanned($event)"
        (closed)="scannerOpen.set(false)"
      ></app-barcode-scanner>
    }

    <div class="sc-card">
      <div class="sc-table-toolbar">
        <input
          type="search"
          class="sc-search-input"
          [ngModel]="searchTerm()"
          (ngModelChange)="searchTerm.set($event)"
          placeholder="Filter by product, size, or lot number..."
        />
      </div>

      <div class="sc-table-wrap">
        <table class="sc-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Size</th>
              <th>Lot</th>
              <th>Expiry</th>
              <th class="num">System qty</th>
              <th class="num">Counted qty</th>
              <th class="num">Difference</th>
            </tr>
          </thead>
          <tbody>
            @for (line of filteredLines(); track getLotId(line)) {
              <tr
                [class.sc-row--active]="activeLotId() === getLotId(line)"
                [class.sc-row--diff]="hasNonZeroDifference(line)"
              >
                <td>{{ getProductName(line) }}</td>
                <td>{{ getSizeLabel(line) }}</td>
                <td class="num sc-lot-cell">{{ getLotNumber(line) }}</td>
                <td class="num">{{ getExpiry(line) }}</td>
                <td class="num">{{ line.systemQty }}</td>
                <td class="num sc-qty-cell">
                  @if (isEditable()) {
                    <input
                      #qtyInput
                      type="number"
                      min="0"
                      step="1"
                      class="sc-qty-input num"
                      [attr.data-lot-id]="getLotId(line)"
                      [disabled]="savingLotId() === getLotId(line)"
                      [ngModel]="draftCounts()[getLotId(line)] ?? ''"
                      (ngModelChange)="onDraftQtyChange(line, $event)"
                      (blur)="saveLineQty(line)"
                      (keydown.enter)="saveLineQty(line)"
                      placeholder="\u2014"
                    />
                  } @else {
                    <span>{{
                      line.countedQty !== null ? line.countedQty : '\u2014'
                    }}</span>
                  }
                </td>
                <td class="num">
                  @if (hasNonZeroDifference(line)) {
                    <span class="sc-diff-warning num">
                      {{ formatDifference(getDisplayDifference(line)) }}
                    </span>
                  } @else {
                    <span class="sc-diff-zero num">
                      {{ formatDifference(getDisplayDifference(line)) }}
                    </span>
                  }
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="7" class="sc-empty-row">
                  No lots match your filter.
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  }
</div>
`, styles: ["/* src/app/pages/stock-count/stock-count-detail/stock-count-detail.component.scss */\n.stock-count-detail-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.sc-card {\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n  overflow: hidden;\n}\n.sc-loading {\n  padding: var(--space-6);\n  text-align: center;\n  color: var(--color-muted);\n}\n.sc-meta-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-md);\n}\n.sc-meta-item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 110px;\n}\n.sc-meta-label {\n  font-size: var(--font-size-caption);\n  color: var(--color-muted);\n}\n.sc-meta-value {\n  font-size: var(--font-size-body);\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.sc-meta-value--warning {\n  color: var(--color-warning);\n}\n.sc-note-banner {\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  border: 1px solid var(--color-border);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n}\n.sc-cancel-banner {\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius-sm);\n  background-color: rgba(176, 58, 46, 0.1);\n  color: var(--color-danger);\n  font-size: var(--font-size-body);\n}\n.sc-table-toolbar {\n  padding: var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.sc-search-input {\n  width: 100%;\n  max-width: 340px;\n  height: 36px;\n  padding: 0 var(--space-3);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-size: var(--font-size-body);\n}\n.sc-search-input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.sc-table-wrap {\n  overflow-x: auto;\n}\n.sc-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: var(--font-size-body);\n}\n.sc-table th,\n.sc-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: 1px solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.sc-table th {\n  font-size: var(--font-size-caption);\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-page);\n  white-space: nowrap;\n}\n.sc-table .num {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.sc-row--active {\n  background-color: rgba(31, 95, 91, 0.08);\n  outline: 2px solid var(--color-accent);\n  outline-offset: -2px;\n}\n.sc-row--diff {\n  background-color: rgba(183, 121, 31, 0.08);\n}\n.sc-lot-cell {\n  font-weight: 500;\n  white-space: nowrap;\n}\n.sc-qty-cell {\n  width: 120px;\n}\n.sc-qty-input {\n  width: 96px;\n  height: 34px;\n  padding: 0 var(--space-2);\n  border: 1px solid var(--color-border);\n  border-radius: var(--radius-sm);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  text-align: right;\n  font-size: var(--font-size-body);\n}\n.sc-qty-input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.sc-diff-warning {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: var(--radius-sm);\n  background-color: rgba(183, 121, 31, 0.14);\n  color: var(--color-warning);\n  font-weight: 600;\n}\n.sc-diff-zero {\n  color: var(--color-muted);\n}\n.sc-empty-row {\n  text-align: center;\n  padding: var(--space-6);\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=stock-count-detail.component.css.map */\n"] }]
  }], null, { qtyInputs: [{
    type: ViewChildren,
    args: ["qtyInput"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockCountDetailComponent, { className: "StockCountDetailComponent", filePath: "src/app/pages/stock-count/stock-count-detail/stock-count-detail.component.ts", lineNumber: 85 });
})();
export {
  StockCountDetailComponent
};
//# sourceMappingURL=chunk-5I74TYSC.js.map
