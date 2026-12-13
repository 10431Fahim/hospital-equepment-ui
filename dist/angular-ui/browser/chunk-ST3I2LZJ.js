import {
  LotFieldSettingService
} from "./chunk-HFYC76VT.js";
import {
  CategoryService
} from "./chunk-CDJLCFNB.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  CircleCheck,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  Plus,
  Save
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import {
  ButtonComponent,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  __spreadProps,
  __spreadValues,
  computed,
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/settings/lot-fields/add-custom-field-dialog.component.ts
function AddCustomFieldDialogComponent_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.optionsError());
  }
}
function AddCustomFieldDialogComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "label", 15);
    \u0275\u0275text(2, " List options ");
    \u0275\u0275elementStart(3, "span", 16);
    \u0275\u0275text(4, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(5, "textarea", 17);
    \u0275\u0275conditionalCreate(6, AddCustomFieldDialogComponent_Conditional_9_Conditional_6_Template, 2, 1, "p", 18);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r0.optionsError() ? 6 : -1);
  }
}
var AddCustomFieldDialogComponent = class _AddCustomFieldDialogComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.lotFieldSettingService = inject(LotFieldSettingService);
    this.uiService = inject(UiService);
    this.dialogRef = inject(MatDialogRef);
    this.data = inject(MAT_DIALOG_DATA);
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.typeOptions = [
      { label: "Text", value: "text" },
      { label: "Number", value: "number" },
      { label: "Date", value: "date" },
      { label: "Yes / No", value: "boolean" },
      { label: "List (with options)", value: "list" }
    ];
    this.form = this.fb.nonNullable.group({
      label: ["", [Validators.required, Validators.maxLength(80)]],
      type: ["text", [Validators.required]],
      optionsText: [""],
      enabled: [true],
      required: [false]
    });
  }
  labelError() {
    const ctrl = this.form.controls.label;
    if (!ctrl.invalid || !ctrl.touched && !this.submitted())
      return "";
    if (ctrl.hasError("required"))
      return "Field name is required.";
    return "Field name is too long.";
  }
  optionsError() {
    if (!this.submitted() || this.form.controls.type.value !== "list")
      return "";
    return this.parseOptions().length === 0 ? "Enter at least one option for a list field." : "";
  }
  parseOptions() {
    return this.form.controls.optionsText.value.split(/[\n,]+/).map((item) => item.trim()).filter(Boolean);
  }
  submit() {
    this.submitted.set(true);
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const options = v.type === "list" ? this.parseOptions() : [];
    if (v.type === "list" && options.length === 0) {
      return;
    }
    const required = Boolean(v.required);
    const enabled = required ? true : Boolean(v.enabled);
    this.saving.set(true);
    this.lotFieldSettingService.addCustomField({
      categoryId: this.data.categoryId,
      label: v.label.trim(),
      type: v.type,
      options,
      enabled,
      required
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(res.message || "Could not add custom field.");
          return;
        }
        this.uiService.success(res.message || "Custom field added.");
        this.dialogRef.close(res.data);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not add custom field.");
      }
    });
  }
  close() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function AddCustomFieldDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AddCustomFieldDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddCustomFieldDialogComponent, selectors: [["app-add-custom-field-dialog"]], decls: 24, vars: 8, consts: [[1, "dialog-wrap"], [1, "dialog-header"], [1, "dialog-title"], [1, "dialog-subtitle"], [1, "dialog-form", 3, "ngSubmit", "formGroup"], ["label", "Field name", "placeholder", "e.g. Sterilization method", "formControlName", "label", 3, "required", "error"], ["label", "Field type", "formControlName", "type", 3, "required", "options"], [1, "field-block"], [1, "switch-row"], [1, "switch-label"], ["type", "checkbox", "formControlName", "enabled"], ["type", "checkbox", "formControlName", "required"], [1, "dialog-actions"], ["variant", "secondary", 3, "clicked"], ["type", "submit", "variant", "primary", 3, "loading"], ["for", "custom-field-options", 1, "field-label"], [1, "required-mark"], ["id", "custom-field-options", "rows", "3", "placeholder", "Enter options separated by commas or new lines (e.g. EO, Gamma, Steam)", "formControlName", "optionsText", 1, "field-textarea"], ["role", "alert", 1, "field-error"]], template: function AddCustomFieldDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3, "Add custom lot field");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function AddCustomFieldDialogComponent_Template_form_ngSubmit_6_listener() {
          return ctx.submit();
        });
        \u0275\u0275element(7, "app-input", 5)(8, "app-select", 6);
        \u0275\u0275conditionalCreate(9, AddCustomFieldDialogComponent_Conditional_9_Template, 7, 1, "div", 7);
        \u0275\u0275elementStart(10, "div", 8)(11, "label", 9);
        \u0275\u0275element(12, "input", 10);
        \u0275\u0275elementStart(13, "span");
        \u0275\u0275text(14, "Enabled for this category");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "label", 9);
        \u0275\u0275element(16, "input", 11);
        \u0275\u0275elementStart(17, "span");
        \u0275\u0275text(18, "Required on purchase & stock entry");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(19, "div", 12)(20, "app-button", 13);
        \u0275\u0275listener("clicked", function AddCustomFieldDialogComponent_Template_app_button_clicked_20_listener() {
          return ctx.close();
        });
        \u0275\u0275text(21, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "app-button", 14);
        \u0275\u0275text(23, " Add field ");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1("Category: ", ctx.data.categoryName);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.labelError());
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("options", ctx.typeOptions);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.form.controls.type.value === "list" ? 9 : -1);
        \u0275\u0275advance(13);
        \u0275\u0275property("loading", ctx.saving());
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      DefaultValueAccessor,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], styles: ["\n.dialog-wrap[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.dialog-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.dialog-subtitle[_ngcontent-%COMP%] {\n  margin: 4px 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.dialog-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.field-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n}\n.required-mark[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.field-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  resize: vertical;\n}\n.field-error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.switch-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding-top: var(--space-1);\n}\n.switch-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  cursor: pointer;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n}\n/*# sourceMappingURL=add-custom-field-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddCustomFieldDialogComponent, [{
    type: Component,
    args: [{ selector: "app-add-custom-field-dialog", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], template: `
    <div class="dialog-wrap">
      <div class="dialog-header">
        <h2 class="dialog-title">Add custom lot field</h2>
        <p class="dialog-subtitle">Category: {{ data.categoryName }}</p>
      </div>

      <form class="dialog-form" [formGroup]="form" (ngSubmit)="submit()">
        <app-input
          label="Field name"
          placeholder="e.g. Sterilization method"
          [required]="true"
          [error]="labelError()"
          formControlName="label"
        />

        <app-select
          label="Field type"
          [required]="true"
          [options]="typeOptions"
          formControlName="type"
        />

        @if (form.controls.type.value === 'list') {
          <div class="field-block">
            <label class="field-label" for="custom-field-options">
              List options <span class="required-mark">*</span>
            </label>
            <textarea
              id="custom-field-options"
              class="field-textarea"
              rows="3"
              placeholder="Enter options separated by commas or new lines (e.g. EO, Gamma, Steam)"
              formControlName="optionsText"
            ></textarea>
            @if (optionsError()) {
              <p class="field-error" role="alert">{{ optionsError() }}</p>
            }
          </div>
        }

        <div class="switch-row">
          <label class="switch-label">
            <input type="checkbox" formControlName="enabled" />
            <span>Enabled for this category</span>
          </label>
          <label class="switch-label">
            <input type="checkbox" formControlName="required" />
            <span>Required on purchase &amp; stock entry</span>
          </label>
        </div>

        <div class="dialog-actions">
          <app-button variant="secondary" (clicked)="close()">Cancel</app-button>
          <app-button type="submit" variant="primary" [loading]="saving()">
            Add field
          </app-button>
        </div>
      </form>
    </div>
  `, changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;445d696d3aad2684069e5b00a764c9a0c38c31ea974f1f143d9cda3567675b0e;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/settings/lot-fields/add-custom-field-dialog.component.ts */\n.dialog-wrap {\n  padding: var(--space-5);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n}\n.dialog-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n}\n.dialog-subtitle {\n  margin: 4px 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.dialog-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.field-block {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.field-label {\n  font-size: 13px;\n  font-weight: 500;\n}\n.required-mark {\n  color: var(--color-danger);\n}\n.field-textarea {\n  width: 100%;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  font-family: var(--font-family-base);\n  font-size: var(--font-size-body);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  resize: vertical;\n}\n.field-error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.switch-row {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding-top: var(--space-1);\n}\n.switch-label {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  cursor: pointer;\n}\n.dialog-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n}\n/*# sourceMappingURL=add-custom-field-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddCustomFieldDialogComponent, { className: "AddCustomFieldDialogComponent", filePath: "src/app/pages/settings/lot-fields/add-custom-field-dialog.component.ts", lineNumber: 197 });
})();

// src/app/pages/settings/lot-fields/lot-fields.component.ts
var _forTrack0 = ($index, $item) => $item.key;
function LotFieldsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 13);
    \u0275\u0275listener("clicked", function LotFieldsComponent_Conditional_8_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddCustomField());
    });
    \u0275\u0275element(1, "lucide-icon", 14);
    \u0275\u0275text(2, " Add custom field ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function LotFieldsComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 15);
    \u0275\u0275listener("clicked", function LotFieldsComponent_Conditional_9_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveChanges());
    });
    \u0275\u0275element(1, "lucide-icon", 14);
    \u0275\u0275text(2, " Save changes ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("loading", ctx_r1.saving())("disabled", ctx_r1.loadingSettings() || !ctx_r1.dirty());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
  }
}
function LotFieldsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 10)(1, "input", 16);
    \u0275\u0275listener("change", function LotFieldsComponent_Conditional_13_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onSerialTrackingChange($event.target.checked));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 17)(3, "strong");
    \u0275\u0275text(4, "Serial tracking");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6, "Track individual serial numbers for every unit in this category");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r1.serialTracking())("disabled", !ctx_r1.canEdit());
  }
}
function LotFieldsComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "Loading lot field settings...");
    \u0275\u0275elementEnd();
  }
}
function LotFieldsComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "Select a category to configure its lot fields.");
    \u0275\u0275elementEnd();
  }
}
function LotFieldsComponent_Conditional_16_For_16_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 24);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const field_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("tone", field_r6.isActive === false ? "neutral" : "info");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", field_r6.isActive === false ? "Inactive custom" : "Custom", " ");
  }
}
function LotFieldsComponent_Conditional_16_For_16_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 27);
    \u0275\u0275listener("click", function LotFieldsComponent_Conditional_16_For_16_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const field_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleCustomFieldActive(field_r6));
    });
    \u0275\u0275element(1, "lucide-icon", 14);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("icon-btn--danger", field_r6.isActive !== false);
    \u0275\u0275advance();
    \u0275\u0275property("img", field_r6.isActive !== false ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(field_r6.isActive !== false ? "Deactivate" : "Activate");
  }
}
function LotFieldsComponent_Conditional_16_For_16_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function LotFieldsComponent_Conditional_16_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 22)(3, "span", 23);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, LotFieldsComponent_Conditional_16_For_16_Conditional_5_Template, 2, 2, "app-badge", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 19)(9, "input", 16);
    \u0275\u0275listener("change", function LotFieldsComponent_Conditional_16_For_16_Template_input_change_9_listener($event) {
      const field_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onToggleEnabled(field_r6.key, $event.target.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 19)(11, "input", 16);
    \u0275\u0275listener("change", function LotFieldsComponent_Conditional_16_For_16_Template_input_change_11_listener($event) {
      const field_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.onToggleRequired(field_r6.key, $event.target.checked));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 20);
    \u0275\u0275conditionalCreate(13, LotFieldsComponent_Conditional_16_For_16_Conditional_13_Template, 4, 5, "button", 25)(14, LotFieldsComponent_Conditional_16_For_16_Conditional_14_Template, 2, 0, "span", 26);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const field_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("row-inactive", field_r6.isActive === false);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(field_r6.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(field_r6.isCustom ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatFieldType(field_r6));
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", field_r6.enabled)("disabled", !ctx_r1.canEdit() || field_r6.isActive === false);
    \u0275\u0275attribute("aria-label", "Enable " + field_r6.label);
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", field_r6.required)("disabled", !ctx_r1.canEdit() || !field_r6.enabled || field_r6.isActive === false);
    \u0275\u0275attribute("aria-label", "Require " + field_r6.label);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(field_r6.isCustom && ctx_r1.canEdit() ? 13 : 14);
  }
}
function LotFieldsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "table", 18)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "Field");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 19);
    \u0275\u0275text(9, "Enabled");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 19);
    \u0275\u0275text(11, "Required");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 20);
    \u0275\u0275text(13, "Custom");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "tbody");
    \u0275\u0275repeaterCreate(15, LotFieldsComponent_Conditional_16_For_16_Template, 15, 12, "tr", 21, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275repeater(ctx_r1.fields());
  }
}
var FIELD_TYPE_LABELS = {
  text: "Text",
  number: "Number",
  date: "Date",
  boolean: "Yes / No",
  list: "List"
};
var LotFieldsComponent = class _LotFieldsComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.categoryService = inject(CategoryService);
    this.lotFieldSettingService = inject(LotFieldSettingService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.dialog = inject(MatDialog);
    this.PlusIcon = Plus;
    this.SaveIcon = Save;
    this.CheckCircleIcon = CircleCheck;
    this.XCircleIcon = CircleX;
    this.categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCategoryId = signal("", ...ngDevMode ? [{ debugName: "selectedCategoryId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.fields = signal([], ...ngDevMode ? [{ debugName: "fields" }] : (
      /* istanbul ignore next */
      []
    ));
    this.serialTracking = signal(false, ...ngDevMode ? [{ debugName: "serialTracking" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingCategories = signal(false, ...ngDevMode ? [{ debugName: "loadingCategories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingSettings = signal(false, ...ngDevMode ? [{ debugName: "loadingSettings" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.dirty = signal(false, ...ngDevMode ? [{ debugName: "dirty" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canEdit = computed(() => this.permissionService.can("settings", "edit"), ...ngDevMode ? [{ debugName: "canEdit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCreate = computed(() => this.permissionService.can("settings", "create"), ...ngDevMode ? [{ debugName: "canCreate" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categoryOptions = computed(() => {
      const all = this.categories().filter((c) => c.isActive);
      const byId = new Map(all.map((c) => [c._id, c]));
      return all.map((cat) => {
        const parentId = typeof cat.parent === "object" && cat.parent !== null ? cat.parent._id : typeof cat.parent === "string" ? cat.parent : "";
        const parentName = parentId ? byId.get(parentId)?.name : "";
        const label = parentName ? `${parentName} > ${cat.name}` : cat.name;
        return { label, value: cat._id };
      }).sort((a, b) => a.label.localeCompare(b.label));
    }, ...ngDevMode ? [{ debugName: "categoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCategoryName = computed(() => {
      const id = this.selectedCategoryId();
      return this.categoryOptions().find((opt) => opt.value === id)?.label || "";
    }, ...ngDevMode ? [{ debugName: "selectedCategoryName" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    this.loadCategories();
  }
  loadCategories() {
    this.loadingCategories.set(true);
    this.categoryService.getAllCategories({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingCategories.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not load categories.");
          return;
        }
        const list = res.data ?? [];
        this.categories.set(list);
        const first = this.categoryOptions()[0];
        if (first && !this.selectedCategoryId()) {
          this.onCategoryChange(first.value);
        }
      },
      error: () => {
        this.loadingCategories.set(false);
        this.uiService.error("Could not load categories.");
      }
    });
  }
  onCategoryChange(categoryId) {
    this.selectedCategoryId.set(categoryId);
    this.dirty.set(false);
    if (!categoryId) {
      this.fields.set([]);
      this.serialTracking.set(false);
      return;
    }
    this.loadCategorySetting(categoryId);
  }
  loadCategorySetting(categoryId) {
    this.loadingSettings.set(true);
    this.lotFieldSettingService.getByCategory(categoryId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingSettings.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(res.message || "Could not load lot field settings.");
          return;
        }
        this.applySetting(res.data);
      },
      error: () => {
        this.loadingSettings.set(false);
        this.uiService.error("Could not load lot field settings.");
      }
    });
  }
  applySetting(setting) {
    this.fields.set((setting.fields ?? []).map((f) => __spreadProps(__spreadValues({}, f), {
      options: [...f.options ?? []]
    })));
    this.serialTracking.set(Boolean(setting.serialTracking));
    this.dirty.set(false);
  }
  formatFieldType(field) {
    const base = FIELD_TYPE_LABELS[field.type] ?? field.type;
    if (field.type === "list" && field.options?.length > 0) {
      return `${base} (${field.options.join(", ")})`;
    }
    return base;
  }
  onSerialTrackingChange(next) {
    this.serialTracking.set(next);
    this.dirty.set(true);
  }
  onToggleEnabled(key, enabled) {
    this.fields.update((list) => list.map((field) => {
      if (field.key !== key)
        return field;
      return __spreadProps(__spreadValues({}, field), {
        enabled,
        required: enabled ? field.required : false
      });
    }));
    this.dirty.set(true);
  }
  onToggleRequired(key, required) {
    this.fields.update((list) => list.map((field) => {
      if (field.key !== key)
        return field;
      return __spreadProps(__spreadValues({}, field), {
        enabled: required ? true : field.enabled,
        required
      });
    }));
    this.dirty.set(true);
  }
  saveChanges() {
    const categoryId = this.selectedCategoryId();
    if (!categoryId || this.saving() || !this.canEdit())
      return;
    this.saving.set(true);
    this.lotFieldSettingService.updateSetting(categoryId, {
      fields: this.fields(),
      serialTracking: this.serialTracking()
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success || !res.data) {
          this.uiService.error(res.message || "Could not save lot field settings.");
          return;
        }
        this.applySetting(res.data);
        this.uiService.success(res.message || "Lot field settings saved.");
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save lot field settings.");
      }
    });
  }
  openAddCustomField() {
    const categoryId = this.selectedCategoryId();
    if (!categoryId || !this.canCreate())
      return;
    const data = {
      categoryId,
      categoryName: this.selectedCategoryName()
    };
    const ref = this.dialog.open(AddCustomFieldDialogComponent, {
      width: "480px",
      maxWidth: "94vw",
      data
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((updated) => {
      if (updated) {
        this.applySetting(updated);
      }
    });
  }
  toggleCustomFieldActive(field) {
    const categoryId = this.selectedCategoryId();
    if (!categoryId || !field.isCustom || !this.canEdit())
      return;
    const currentlyActive = field.isActive !== false;
    if (currentlyActive) {
      this.uiService.confirm({
        title: "Deactivate custom field",
        message: `Deactivate custom field "${field.label}"?`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
        if (confirmed) {
          this.lotFieldSettingService.deactivateCustomField({ categoryId, key: field.key }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
            next: (res) => {
              if (res.success && res.data) {
                this.applySetting(res.data);
                this.uiService.success(res.message || "Custom field deactivated.");
              } else {
                this.uiService.error(res.message || "Could not deactivate custom field.");
              }
            },
            error: (err) => {
              this.uiService.error(err?.error?.message || "Could not deactivate custom field.");
            }
          });
        }
      });
      return;
    }
    this.lotFieldSettingService.updateCustomField({
      categoryId,
      key: field.key,
      isActive: true
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.applySetting(res.data);
          this.uiService.success(res.message || "Custom field activated.");
        } else {
          this.uiService.error(res.message || "Could not activate custom field.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not activate custom field.");
      }
    });
  }
  static {
    this.\u0275fac = function LotFieldsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LotFieldsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LotFieldsComponent, selectors: [["app-lot-fields"]], decls: 17, vars: 6, consts: [[1, "lot-fields-card"], [1, "lot-fields-card__header"], [1, "lot-fields-card__title"], [1, "lot-fields-card__subtitle"], [1, "lot-fields-card__actions"], ["variant", "secondary"], ["variant", "primary", 3, "loading", "disabled"], [1, "lot-fields-toolbar"], [1, "lot-fields-toolbar__select"], ["label", "Category", "placeholder", "Select a category", 3, "ngModelChange", "options", "ngModel"], [1, "serial-switch"], [1, "lot-fields-state"], [1, "lot-fields-table-wrap"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary", 3, "clicked", "loading", "disabled"], ["type", "checkbox", 1, "switch-input", 3, "change", "checked", "disabled"], [1, "serial-switch__text"], [1, "lot-fields-table"], [1, "center"], [1, "right"], [3, "row-inactive"], [1, "field-name-cell"], [1, "field-name-cell__label"], [3, "tone"], ["type", "button", 1, "icon-btn", 3, "icon-btn--danger"], [1, "muted"], ["type", "button", 1, "icon-btn", 3, "click"]], template: function LotFieldsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4, "Lot fields per category");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, " Choose which lot fields are shown and required on purchase receipts, stock, and sales for each category. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 4);
        \u0275\u0275conditionalCreate(8, LotFieldsComponent_Conditional_8_Template, 3, 2, "app-button", 5);
        \u0275\u0275conditionalCreate(9, LotFieldsComponent_Conditional_9_Template, 3, 4, "app-button", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 7)(11, "div", 8)(12, "app-select", 9);
        \u0275\u0275listener("ngModelChange", function LotFieldsComponent_Template_app_select_ngModelChange_12_listener($event) {
          return ctx.onCategoryChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(13, LotFieldsComponent_Conditional_13_Template, 7, 2, "label", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(14, LotFieldsComponent_Conditional_14_Template, 2, 0, "div", 11)(15, LotFieldsComponent_Conditional_15_Template, 2, 0, "div", 11)(16, LotFieldsComponent_Conditional_16_Template, 17, 0, "div", 12);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275conditional(ctx.selectedCategoryId() && ctx.canCreate() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selectedCategoryId() && ctx.canEdit() ? 9 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275property("options", ctx.categoryOptions())("ngModel", ctx.selectedCategoryId());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selectedCategoryId() && !ctx.loadingSettings() ? 13 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loadingCategories() || ctx.loadingSettings() ? 14 : !ctx.selectedCategoryId() ? 15 : 16);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgControlStatus,
      NgModel,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      BadgeComponent,
      ButtonComponent,
      SelectComponent
    ], styles: ['\n.lot-fields-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.lot-fields-card__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n}\n.lot-fields-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.lot-fields-card__subtitle[_ngcontent-%COMP%] {\n  margin: 4px 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.lot-fields-card__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.lot-fields-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n}\n.lot-fields-toolbar__select[_ngcontent-%COMP%] {\n  min-width: 260px;\n  flex: 0 1 340px;\n}\n.serial-switch[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  cursor: pointer;\n}\n.serial-switch__text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.serial-switch__text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.switch-input[_ngcontent-%COMP%] {\n  appearance: none;\n  width: 36px;\n  height: 20px;\n  border-radius: 999px;\n  background-color: var(--color-border);\n  position: relative;\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n  flex-shrink: 0;\n}\n.switch-input[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background-color: var(--color-surface);\n  transition: transform 0.15s ease;\n}\n.switch-input[_ngcontent-%COMP%]:checked {\n  background-color: var(--color-primary);\n}\n.switch-input[_ngcontent-%COMP%]:checked::after {\n  transform: translateX(16px);\n}\n.switch-input[_ngcontent-%COMP%]:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.lot-fields-state[_ngcontent-%COMP%] {\n  padding: var(--space-4);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.lot-fields-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.lot-fields-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.lot-fields-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.lot-fields-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.lot-fields-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.lot-fields-table[_ngcontent-%COMP%]   th.center[_ngcontent-%COMP%], \n.lot-fields-table[_ngcontent-%COMP%]   td.center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n.lot-fields-table[_ngcontent-%COMP%]   th.right[_ngcontent-%COMP%], \n.lot-fields-table[_ngcontent-%COMP%]   td.right[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.row-inactive[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.field-name-cell[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.field-name-cell__label[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=lot-fields.component.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LotFieldsComponent, [{
    type: Component,
    args: [{ selector: "app-lot-fields", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatDialogModule,
      LucideAngularModule,
      BadgeComponent,
      ButtonComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="lot-fields-card">
  <div class="lot-fields-card__header">
    <div>
      <h2 class="lot-fields-card__title">Lot fields per category</h2>
      <p class="lot-fields-card__subtitle">
        Choose which lot fields are shown and required on purchase receipts, stock, and sales for each category.
      </p>
    </div>

    <div class="lot-fields-card__actions">
      @if (selectedCategoryId() && canCreate()) {
        <app-button variant="secondary" (clicked)="openAddCustomField()">
          <lucide-icon [img]="PlusIcon" [size]="16" />
          Add custom field
        </app-button>
      }
      @if (selectedCategoryId() && canEdit()) {
        <app-button
          variant="primary"
          [loading]="saving()"
          [disabled]="loadingSettings() || !dirty()"
          (clicked)="saveChanges()"
        >
          <lucide-icon [img]="SaveIcon" [size]="16" />
          Save changes
        </app-button>
      }
    </div>
  </div>

  <div class="lot-fields-toolbar">
    <div class="lot-fields-toolbar__select">
      <app-select
        label="Category"
        placeholder="Select a category"
        [options]="categoryOptions()"
        [ngModel]="selectedCategoryId()"
        (ngModelChange)="onCategoryChange($event)"
      />
    </div>

    @if (selectedCategoryId() && !loadingSettings()) {
      <label class="serial-switch">
        <input
          type="checkbox"
          class="switch-input"
          [checked]="serialTracking()"
          [disabled]="!canEdit()"
          (change)="onSerialTrackingChange($any($event.target).checked)"
        />
        <span class="serial-switch__text">
          <strong>Serial tracking</strong>
          <span>Track individual serial numbers for every unit in this category</span>
        </span>
      </label>
    }
  </div>

  @if (loadingCategories() || loadingSettings()) {
    <div class="lot-fields-state">Loading lot field settings...</div>
  } @else if (!selectedCategoryId()) {
    <div class="lot-fields-state">Select a category to configure its lot fields.</div>
  } @else {
    <div class="lot-fields-table-wrap">
      <table class="lot-fields-table">
        <thead>
          <tr>
            <th>Field</th>
            <th>Type</th>
            <th class="center">Enabled</th>
            <th class="center">Required</th>
            <th class="right">Custom</th>
          </tr>
        </thead>
        <tbody>
          @for (field of fields(); track field.key) {
            <tr [class.row-inactive]="field.isActive === false">
              <td>
                <div class="field-name-cell">
                  <span class="field-name-cell__label">{{ field.label }}</span>
                  @if (field.isCustom) {
                    <app-badge [tone]="field.isActive === false ? 'neutral' : 'info'">
                      {{ field.isActive === false ? 'Inactive custom' : 'Custom' }}
                    </app-badge>
                  }
                </div>
              </td>
              <td>{{ formatFieldType(field) }}</td>
              <td class="center">
                <input
                  type="checkbox"
                  class="switch-input"
                  [attr.aria-label]="'Enable ' + field.label"
                  [checked]="field.enabled"
                  [disabled]="!canEdit() || field.isActive === false"
                  (change)="onToggleEnabled(field.key, $any($event.target).checked)"
                />
              </td>
              <td class="center">
                <input
                  type="checkbox"
                  class="switch-input"
                  [attr.aria-label]="'Require ' + field.label"
                  [checked]="field.required"
                  [disabled]="!canEdit() || !field.enabled || field.isActive === false"
                  (change)="onToggleRequired(field.key, $any($event.target).checked)"
                />
              </td>
              <td class="right">
                @if (field.isCustom && canEdit()) {
                  <button
                    type="button"
                    class="icon-btn"
                    [class.icon-btn--danger]="field.isActive !== false"
                    (click)="toggleCustomFieldActive(field)"
                  >
                    <lucide-icon
                      [img]="field.isActive !== false ? XCircleIcon : CheckCircleIcon"
                      [size]="14"
                    />
                    <span>{{ field.isActive !== false ? 'Deactivate' : 'Activate' }}</span>
                  </button>
                } @else {
                  <span class="muted">\u2014</span>
                }
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  }
</div>
`, styles: ['/* src/app/pages/settings/lot-fields/lot-fields.component.scss */\n.lot-fields-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.lot-fields-card__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n}\n.lot-fields-card__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.lot-fields-card__subtitle {\n  margin: 4px 0 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.lot-fields-card__actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.lot-fields-toolbar {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-4);\n}\n.lot-fields-toolbar__select {\n  min-width: 260px;\n  flex: 0 1 340px;\n}\n.serial-switch {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n  cursor: pointer;\n}\n.serial-switch__text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.serial-switch__text strong {\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.switch-input {\n  appearance: none;\n  width: 36px;\n  height: 20px;\n  border-radius: 999px;\n  background-color: var(--color-border);\n  position: relative;\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n  flex-shrink: 0;\n}\n.switch-input::after {\n  content: "";\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background-color: var(--color-surface);\n  transition: transform 0.15s ease;\n}\n.switch-input:checked {\n  background-color: var(--color-primary);\n}\n.switch-input:checked::after {\n  transform: translateX(16px);\n}\n.switch-input:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.lot-fields-state {\n  padding: var(--space-4);\n  text-align: center;\n  color: var(--color-muted);\n  font-size: 13px;\n}\n.lot-fields-table-wrap {\n  overflow-x: auto;\n}\n.lot-fields-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n.lot-fields-table th,\n.lot-fields-table td {\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  text-align: left;\n  vertical-align: middle;\n}\n.lot-fields-table th {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  background-color: var(--color-bg);\n}\n.lot-fields-table th.center,\n.lot-fields-table td.center {\n  text-align: center;\n}\n.lot-fields-table th.right,\n.lot-fields-table td.right {\n  text-align: right;\n}\n.row-inactive {\n  opacity: 0.6;\n}\n.field-name-cell {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.field-name-cell__label {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.muted {\n  color: var(--color-muted);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n/*# sourceMappingURL=lot-fields.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LotFieldsComponent, { className: "LotFieldsComponent", filePath: "src/app/pages/settings/lot-fields/lot-fields.component.ts", lineNumber: 66 });
})();

export {
  LotFieldsComponent
};
//# sourceMappingURL=chunk-ST3I2LZJ.js.map
