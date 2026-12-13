import {
  createExtraCostFormGroup
} from "./chunk-B2J5PBM5.js";
import {
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent
} from "./chunk-XHAS3GEB.js";
import {
  LucideAngularComponent,
  LucideAngularModule,
  Plus,
  Trash2
} from "./chunk-YPDKENCC.js";
import {
  ButtonComponent,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-3NNACKLW.js";

// src/app/pages/purchase-receipt/extra-cost-editor/extra-cost-editor.component.ts
function ExtraCostEditorComponent_Conditional_11_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "app-select", 11)(2, "app-input", 12);
    \u0275\u0275elementStart(3, "app-input", 13);
    \u0275\u0275listener("valueChange", function ExtraCostEditorComponent_Conditional_11_For_4_Template_app_input_valueChange_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onValueChanged());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "app-select", 14);
    \u0275\u0275listener("valueChange", function ExtraCostEditorComponent_Conditional_11_For_4_Template_app_select_valueChange_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onValueChanged());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 15)(6, "app-button", 16);
    \u0275\u0275listener("clicked", function ExtraCostEditorComponent_Conditional_11_For_4_Template_app_button_clicked_6_listener() {
      const \u0275$index_27_r4 = \u0275\u0275restoreView(_r3).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.removeExtraCost(\u0275$index_27_r4));
    });
    \u0275\u0275element(7, "lucide-icon", 5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    const \u0275$index_27_r4 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("formGroupName", \u0275$index_27_r4);
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.extraCostTypeOptions)("required", true)("error", ctx_r1.extraCostError(row_r5, "type"));
    \u0275\u0275advance(2);
    \u0275\u0275property("min", 0)("step", 1)("required", true)("error", ctx_r1.extraCostError(row_r5, "amount"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.paidToOptions);
    \u0275\u0275advance(3);
    \u0275\u0275property("img", ctx_r1.Trash2Icon)("size", 15);
  }
}
function ExtraCostEditorComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-select", 8);
    \u0275\u0275listener("valueChange", function ExtraCostEditorComponent_Conditional_11_Template_app_select_valueChange_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onValueChanged());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(2, "div", 9);
    \u0275\u0275repeaterCreate(3, ExtraCostEditorComponent_Conditional_11_For_4_Template, 8, 11, "div", 10, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.allocationMethodOptions);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.extraCostsArray.controls);
  }
}
function ExtraCostEditorComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "No extra costs added.");
    \u0275\u0275elementEnd();
  }
}
var ExtraCostEditorComponent = class _ExtraCostEditorComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.submitted = false;
    this.changed = new EventEmitter();
    this.PlusIcon = Plus;
    this.Trash2Icon = Trash2;
    this.extraCostTypeOptions = [
      { label: "Freight", value: "freight" },
      { label: "Customs / duty", value: "customs" },
      { label: "Clearing", value: "clearing" },
      { label: "Bank charge", value: "bank-charge" },
      { label: "Other", value: "other" }
    ];
    this.paidToOptions = [
      { label: "Other party", value: "other" },
      { label: "Supplier", value: "supplier" }
    ];
    this.allocationMethodOptions = [
      { label: "Share by value (line amount)", value: "value" },
      { label: "Share by quantity", value: "quantity" }
    ];
  }
  get extraCostsArray() {
    return this.parentForm.get("extraCosts");
  }
  addExtraCost() {
    this.extraCostsArray.push(createExtraCostFormGroup(this.fb));
    this.changed.emit();
  }
  removeExtraCost(index) {
    this.extraCostsArray.removeAt(index);
    this.changed.emit();
  }
  onValueChanged() {
    this.changed.emit();
  }
  extraCostError(row, controlName) {
    const ctrl = row.controls[controlName];
    if (!ctrl || !ctrl.errors || !ctrl.touched && !this.submitted) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "Required";
    }
    if (ctrl.errors["min"]) {
      return "Must be 0 or more";
    }
    if (ctrl.errors["pattern"]) {
      return "Whole Taka only";
    }
    return "Invalid value";
  }
  static {
    this.\u0275fac = function ExtraCostEditorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExtraCostEditorComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExtraCostEditorComponent, selectors: [["app-extra-cost-editor"]], inputs: { parentForm: "parentForm", submitted: "submitted" }, outputs: { changed: "changed" }, decls: 13, vars: 4, consts: [[1, "pr-card", 3, "formGroup"], [1, "pr-card__header"], [1, "pr-card__title"], [1, "pr-card__subtitle"], ["variant", "secondary", "size", "sm", 3, "clicked"], [3, "img", "size"], [1, "pr-empty-hint"], [1, "pr-extra-allocation"], ["label", "Share extra costs across lots by", "formControlName", "allocationMethod", 3, "valueChange", "options"], ["formArrayName", "extraCosts", 1, "pr-extra-list"], [1, "pr-extra-row", 3, "formGroupName"], ["label", "Cost type", "formControlName", "type", 3, "options", "required", "error"], ["label", "Description", "type", "text", "placeholder", "Optional details", "formControlName", "label"], ["label", "Amount (BDT)", "type", "number", "align", "right", "formControlName", "amount", 3, "valueChange", "min", "step", "required", "error"], ["label", "Paid to", "formControlName", "extraCostPaidTo", 3, "valueChange", "options"], [1, "pr-extra-row__remove"], ["variant", "ghost", "size", "sm", 3, "clicked"]], template: function ExtraCostEditorComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4, "Extra costs");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, " Freight, customs/duty, clearing, or bank charges shared across lots ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "app-button", 4);
        \u0275\u0275listener("clicked", function ExtraCostEditorComponent_Template_app_button_clicked_7_listener() {
          return ctx.addExtraCost();
        });
        \u0275\u0275element(8, "lucide-icon", 5);
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10, "Add extra cost");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(11, ExtraCostEditorComponent_Conditional_11_Template, 5, 1)(12, ExtraCostEditorComponent_Conditional_12_Template, 2, 0, "p", 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("formGroup", ctx.parentForm);
        \u0275\u0275advance(8);
        \u0275\u0275property("img", ctx.PlusIcon)("size", 15);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.extraCostsArray.length > 0 ? 11 : 12);
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      FormGroupName,
      FormArrayName,
      LucideAngularModule,
      LucideAngularComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.pr-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.pr-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-card__subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-extra-allocation[_ngcontent-%COMP%] {\n  max-width: 320px;\n}\n.pr-extra-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.pr-extra-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.4fr 1fr 1fr auto;\n  gap: var(--space-3);\n  align-items: end;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.pr-extra-row__remove[_ngcontent-%COMP%] {\n  padding-bottom: 2px;\n}\n.pr-empty-hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n@media (max-width: 960px) {\n  .pr-extra-row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 640px) {\n  .pr-extra-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=extra-cost-editor.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExtraCostEditorComponent, [{
    type: Component,
    args: [{ selector: "app-extra-cost-editor", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="pr-card" [formGroup]="parentForm">
  <div class="pr-card__header">
    <div>
      <h2 class="pr-card__title">Extra costs</h2>
      <p class="pr-card__subtitle">
        Freight, customs/duty, clearing, or bank charges shared across lots
      </p>
    </div>
    <app-button variant="secondary" size="sm" (clicked)="addExtraCost()">
      <lucide-icon [img]="PlusIcon" [size]="15"></lucide-icon>
      <span>Add extra cost</span>
    </app-button>
  </div>

  @if (extraCostsArray.length > 0) {
    <div class="pr-extra-allocation">
      <app-select
        label="Share extra costs across lots by"
        formControlName="allocationMethod"
        [options]="allocationMethodOptions"
        (valueChange)="onValueChanged()"
      ></app-select>
    </div>

    <div class="pr-extra-list" formArrayName="extraCosts">
      @for (row of extraCostsArray.controls; track $index; let i = $index) {
        <div class="pr-extra-row" [formGroupName]="i">
          <app-select
            label="Cost type"
            formControlName="type"
            [options]="extraCostTypeOptions"
            [required]="true"
            [error]="extraCostError(row, 'type')"
          ></app-select>

          <app-input
            label="Description"
            type="text"
            placeholder="Optional details"
            formControlName="label"
          ></app-input>

          <app-input
            label="Amount (BDT)"
            type="number"
            align="right"
            [min]="0"
            [step]="1"
            formControlName="amount"
            [required]="true"
            [error]="extraCostError(row, 'amount')"
            (valueChange)="onValueChanged()"
          ></app-input>

          <app-select
            label="Paid to"
            formControlName="extraCostPaidTo"
            [options]="paidToOptions"
            (valueChange)="onValueChanged()"
          ></app-select>

          <div class="pr-extra-row__remove">
            <app-button
              variant="ghost"
              size="sm"
              (clicked)="removeExtraCost(i)"
            >
              <lucide-icon [img]="Trash2Icon" [size]="15"></lucide-icon>
            </app-button>
          </div>
        </div>
      }
    </div>
  } @else {
    <p class="pr-empty-hint">No extra costs added.</p>
  }
</section>
`, styles: ["/* src/app/pages/purchase-receipt/extra-cost-editor/extra-cost-editor.component.scss */\n:host {\n  display: block;\n}\n.pr-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-4);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.pr-card__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  flex-wrap: wrap;\n}\n.pr-card__title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.pr-card__subtitle {\n  margin: 2px 0 0 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.pr-extra-allocation {\n  max-width: 320px;\n}\n.pr-extra-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.pr-extra-row {\n  display: grid;\n  grid-template-columns: 1fr 1.4fr 1fr 1fr auto;\n  gap: var(--space-3);\n  align-items: end;\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.pr-extra-row__remove {\n  padding-bottom: 2px;\n}\n.pr-empty-hint {\n  margin: 0;\n  font-size: var(--font-size-body);\n  color: var(--color-muted);\n}\n@media (max-width: 960px) {\n  .pr-extra-row {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@media (max-width: 640px) {\n  .pr-extra-row {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=extra-cost-editor.component.css.map */\n"] }]
  }], null, { parentForm: [{
    type: Input,
    args: [{ required: true }]
  }], submitted: [{
    type: Input
  }], changed: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExtraCostEditorComponent, { className: "ExtraCostEditorComponent", filePath: "src/app/pages/purchase-receipt/extra-cost-editor/extra-cost-editor.component.ts", lineNumber: 45 });
})();

export {
  ExtraCostEditorComponent
};
//# sourceMappingURL=chunk-G5AOLAEK.js.map
