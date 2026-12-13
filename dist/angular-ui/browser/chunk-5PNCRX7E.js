import {
  AttributeService
} from "./chunk-O65AIKVB.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-XHAS3GEB.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  LucideAngularComponent,
  LucideAngularModule,
  Plus
} from "./chunk-YPDKENCC.js";
import {
  ButtonComponent,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  Output,
  __spreadValues,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-3NNACKLW.js";

// src/app/shared/controls/quick-add-attribute-value/quick-add-attribute-value.component.ts
function QuickAddAttributeValueComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error());
  }
}
var QuickAddAttributeValueComponent = class _QuickAddAttributeValueComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.attributeService = inject(AttributeService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.attributeTypeId = "";
    this.attributeName = "";
    this.attributeUnit = "";
    this.valueType = "list";
    this.placeholder = "";
    this.disabled = false;
    this.valueAdded = new EventEmitter();
    this.draftValue = signal("", ...ngDevMode ? [{ debugName: "draftValue" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.error = signal(null, ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  get resolvedPlaceholder() {
    if (this.placeholder)
      return this.placeholder;
    const label = this.attributeName || "value";
    const unit = this.attributeUnit ? ` (${this.attributeUnit})` : "";
    return this.valueType === "number" ? `Add ${label}${unit}, e.g. 2.75` : `Add ${label}${unit}`;
  }
  onValueChange(next) {
    this.draftValue.set(next);
    if (this.error()) {
      this.error.set(null);
    }
  }
  submit() {
    if (this.disabled || this.saving() || !this.attributeTypeId) {
      return;
    }
    const trimmed = this.draftValue().trim();
    if (!trimmed) {
      this.error.set("Enter a value first.");
      return;
    }
    if (this.valueType === "number" && !Number.isFinite(Number(trimmed))) {
      this.error.set("Must be a valid number.");
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    this.attributeService.quickAddValue(__spreadValues({
      attributeType: this.attributeTypeId,
      value: trimmed
    }, this.nextSortOrder !== void 0 ? { sortOrder: this.nextSortOrder } : {})).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success || !res.data) {
          const msg = res.message || "Failed to add value.";
          this.error.set(msg);
          this.uiService.error(msg);
          return;
        }
        this.draftValue.set("");
        this.uiService.success(res.message || "Attribute value added.");
        this.valueAdded.emit(res.data);
      },
      error: (err) => {
        this.saving.set(false);
        const msg = err?.error?.message || "Failed to add value.";
        this.error.set(msg);
        this.uiService.error(msg);
      }
    });
  }
  static {
    this.\u0275fac = function QuickAddAttributeValueComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuickAddAttributeValueComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuickAddAttributeValueComponent, selectors: [["app-quick-add-attribute-value"]], inputs: { attributeTypeId: "attributeTypeId", attributeName: "attributeName", attributeUnit: "attributeUnit", valueType: "valueType", nextSortOrder: "nextSortOrder", placeholder: "placeholder", disabled: "disabled" }, outputs: { valueAdded: "valueAdded" }, decls: 7, vars: 11, consts: [[1, "quick-add-attr"], [1, "quick-add-attr__row"], ["type", "text", 1, "quick-add-attr__input", 3, "ngModelChange", "keydown.enter", "placeholder", "disabled", "ngModel"], ["variant", "primary", "size", "sm", "type", "button", 3, "clicked", "disabled", "loading"], [3, "img", "size"], ["role", "alert", 1, "quick-add-attr__error"]], template: function QuickAddAttributeValueComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "input", 2);
        \u0275\u0275listener("ngModelChange", function QuickAddAttributeValueComponent_Template_input_ngModelChange_2_listener($event) {
          return ctx.onValueChange($event);
        })("keydown.enter", function QuickAddAttributeValueComponent_Template_input_keydown_enter_2_listener($event) {
          $event.preventDefault();
          return ctx.submit();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-button", 3);
        \u0275\u0275listener("clicked", function QuickAddAttributeValueComponent_Template_app_button_clicked_3_listener() {
          return ctx.submit();
        });
        \u0275\u0275element(4, "lucide-icon", 4);
        \u0275\u0275text(5, " Add value ");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(6, QuickAddAttributeValueComponent_Conditional_6_Template, 2, 1, "p", 5);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275classProp("quick-add-attr__input--error", !!ctx.error());
        \u0275\u0275property("placeholder", ctx.resolvedPlaceholder)("disabled", ctx.disabled || ctx.saving())("ngModel", ctx.draftValue());
        \u0275\u0275attribute("aria-label", ctx.resolvedPlaceholder);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.disabled || !ctx.attributeTypeId)("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.PlusIcon)("size", 14);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.error() ? 6 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, LucideAngularModule, LucideAngularComponent, ButtonComponent], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.quick-add-attr[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.quick-add-attr__row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.quick-add-attr__input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  min-height: 32px;\n  padding: 4px var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.quick-add-attr__input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.quick-add-attr__input--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.quick-add-attr__input[_ngcontent-%COMP%]:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.quick-add-attr__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=quick-add-attribute-value.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuickAddAttributeValueComponent, [{
    type: Component,
    args: [{ selector: "app-quick-add-attribute-value", standalone: true, imports: [CommonModule, FormsModule, LucideAngularModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="quick-add-attr">\n  <div class="quick-add-attr__row">\n    <input\n      type="text"\n      class="quick-add-attr__input"\n      [class.quick-add-attr__input--error]="!!error()"\n      [placeholder]="resolvedPlaceholder"\n      [disabled]="disabled || saving()"\n      [ngModel]="draftValue()"\n      (ngModelChange)="onValueChange($event)"\n      (keydown.enter)="$event.preventDefault(); submit()"\n      [attr.aria-label]="resolvedPlaceholder"\n    />\n    <app-button\n      variant="primary"\n      size="sm"\n      type="button"\n      [disabled]="disabled || !attributeTypeId"\n      [loading]="saving()"\n      (clicked)="submit()"\n    >\n      <lucide-icon [img]="PlusIcon" [size]="14" />\n      Add value\n    </app-button>\n  </div>\n  @if (error()) {\n    <p class="quick-add-attr__error" role="alert">{{ error() }}</p>\n  }\n</div>\n', styles: ["/* src/app/shared/controls/quick-add-attribute-value/quick-add-attribute-value.component.scss */\n:host {\n  display: block;\n}\n.quick-add-attr {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.quick-add-attr__row {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.quick-add-attr__input {\n  flex: 1;\n  min-width: 0;\n  min-height: 32px;\n  padding: 4px var(--space-3);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  line-height: 1.4;\n  transition: border-color 0.12s ease;\n}\n.quick-add-attr__input:focus {\n  outline: none;\n  border-color: var(--color-accent);\n}\n.quick-add-attr__input--error {\n  border-color: var(--color-danger);\n}\n.quick-add-attr__input:disabled {\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: not-allowed;\n}\n.quick-add-attr__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=quick-add-attribute-value.component.css.map */\n"] }]
  }], null, { attributeTypeId: [{
    type: Input,
    args: [{ required: true }]
  }], attributeName: [{
    type: Input
  }], attributeUnit: [{
    type: Input
  }], valueType: [{
    type: Input
  }], nextSortOrder: [{
    type: Input
  }], placeholder: [{
    type: Input
  }], disabled: [{
    type: Input
  }], valueAdded: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuickAddAttributeValueComponent, { className: "QuickAddAttributeValueComponent", filePath: "src/app/shared/controls/quick-add-attribute-value/quick-add-attribute-value.component.ts", lineNumber: 31 });
})();

export {
  QuickAddAttributeValueComponent
};
//# sourceMappingURL=chunk-5PNCRX7E.js.map
