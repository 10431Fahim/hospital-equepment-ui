import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  TechnicianService
} from "./chunk-VTZFBQY4.js";
import {
  BadgeComponent,
  CheckboxControlValueAccessor,
  DataTableComponent,
  FilterRowComponent,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  PaginationComponent,
  ReactiveFormsModule,
  RequiredValidator,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
  UiService
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  CircleCheck,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  ViewChild,
  __spreadValues,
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
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/technician/technician-form/technician-form.component.ts
function TechnicianFormComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "label", 17);
    \u0275\u0275element(2, "input", 18);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Active technician (available in case entry)");
    \u0275\u0275elementEnd()()();
  }
}
var TechnicianFormComponent = class _TechnicianFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.technicianService = inject(TechnicianService);
    this.uiService = inject(UiService);
    this.dialogRef = inject(MatDialogRef);
    this.data = inject(MAT_DIALOG_DATA, {
      optional: true
    });
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isEditMode = Boolean(this.data?.technician?._id);
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(160)]],
      phone: ["", [Validators.maxLength(30)]],
      defaultPay: [0, [Validators.min(0)]],
      openingBalance: [0],
      note: ["", [Validators.maxLength(500)]],
      isActive: [true]
    });
  }
  ngOnInit() {
    const technician = this.data?.technician;
    if (technician) {
      this.form.patchValue({
        name: technician.name ?? "",
        phone: technician.phone ?? "",
        defaultPay: technician.defaultPay ?? 0,
        openingBalance: technician.openingBalance ?? 0,
        note: technician.note ?? "",
        isActive: technician.isActive ?? true
      });
    }
  }
  getError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      if (controlName === "name") {
        return "Please enter the technician name.";
      }
      return "This field is required.";
    }
    if (ctrl.errors["min"]) {
      if (controlName === "defaultPay") {
        return "Default pay cannot be negative.";
      }
      return "Value cannot be negative.";
    }
    if (ctrl.errors["maxlength"]) {
      switch (controlName) {
        case "name":
          return "Technician name is too long (maximum 160 characters).";
        case "phone":
          return "Phone number is too long (maximum 30 characters).";
        case "note":
          return "Note is too long (maximum 500 characters).";
        default:
          return "This text is too long.";
      }
    }
    return "Please check this field.";
  }
  onSubmit() {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const technician = this.data?.technician;
    if (this.isEditMode && technician && technician.isActive && !raw.isActive) {
      this.uiService.confirm({
        title: "Deactivate technician",
        message: `Deactivate ${technician.name}? They will no longer appear in new case entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.saveTechnician(raw, technician._id);
        }
      });
      return;
    }
    this.saveTechnician(raw, technician?._id);
  }
  cancel() {
    this.dialogRef.close(false);
  }
  toNumber(value, roundInteger = false) {
    if (value === "" || value === null || value === void 0) {
      return 0;
    }
    const parsed = Number(value);
    if (Number.isNaN(parsed)) {
      return 0;
    }
    return roundInteger ? Math.round(parsed) : parsed;
  }
  saveTechnician(raw, technicianId) {
    this.saving.set(true);
    const payload = __spreadValues({
      name: raw.name.trim(),
      phone: raw.phone.trim() || void 0,
      defaultPay: this.toNumber(raw.defaultPay, true),
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || void 0
    }, this.isEditMode ? { isActive: raw.isActive } : {});
    const request$ = this.isEditMode && technicianId ? this.technicianService.updateTechnician(technicianId, payload) : this.technicianService.createTechnician(payload);
    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(res.message || (this.isEditMode ? "Technician updated." : "Technician created."));
          this.dialogRef.close(true);
        } else {
          this.uiService.error(res.message || (this.isEditMode ? "Could not update technician." : "Could not create technician."));
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || (this.isEditMode ? "Could not update technician. Please try again." : "Could not create technician. Please try again."));
      }
    });
  }
  static {
    this.\u0275fac = function TechnicianFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TechnicianFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TechnicianFormComponent, selectors: [["app-technician-form"]], decls: 26, vars: 16, consts: [[1, "technician-form-dialog"], [1, "technician-form-dialog__header"], [1, "technician-form-dialog__title"], [1, "technician-form-dialog__subtitle"], ["novalidate", "", 1, "technician-form", 3, "ngSubmit", "formGroup"], [1, "technician-form__section"], [1, "technician-form__section-title"], [1, "technician-form__grid"], ["label", "Technician name", "placeholder", "e.g. Md. Rafiqul Islam", "formControlName", "name", 3, "required", "error"], ["label", "Phone number", "type", "tel", "placeholder", "01XXXXXXXXX", "formControlName", "phone", 3, "error"], ["label", "Default pay (\u09F3)", "type", "number", "align", "right", "helperText", "Optional default amount per case (whole Taka).", "formControlName", "defaultPay", 3, "min", "step", "error"], ["label", "Opening balance (\u09F3)", "type", "number", "align", "right", "helperText", "Payable balance at start (whole Taka).", "formControlName", "openingBalance", 3, "step", "error"], ["label", "Note", "placeholder", "Optional remarks", "formControlName", "note", 3, "error"], [1, "technician-form__checks"], [1, "technician-form-dialog__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "technician-form__checkbox"], ["type", "checkbox", "formControlName", "isActive"]], template: function TechnicianFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function TechnicianFormComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "section", 5)(8, "h3", 6);
        \u0275\u0275text(9, "Basic details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 7);
        \u0275\u0275element(11, "app-input", 8)(12, "app-input", 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "section", 5)(14, "h3", 6);
        \u0275\u0275text(15, "Pay, opening balance, and note");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 7);
        \u0275\u0275element(17, "app-input", 10)(18, "app-input", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275element(19, "app-input", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(20, TechnicianFormComponent_Conditional_20_Template, 5, 0, "div", 13);
        \u0275\u0275elementStart(21, "div", 14)(22, "app-button", 15);
        \u0275\u0275listener("clicked", function TechnicianFormComponent_Template_app_button_clicked_22_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(23, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "app-button", 16);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit technician" : "Add technician", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Update technician details, default pay, and opening balance." : "Add a technician with their default pay and opening balance.", " ");
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("phone"));
        \u0275\u0275advance(5);
        \u0275\u0275property("min", 0)("step", 1)("error", ctx.getError("defaultPay"));
        \u0275\u0275advance();
        \u0275\u0275property("step", 1)("error", ctx.getError("openingBalance"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("note"));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isEditMode ? 20 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.saving());
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Create technician", " ");
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      CheckboxControlValueAccessor,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      ButtonComponent,
      InputComponent
    ], styles: ["\n.technician-form-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.technician-form-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.technician-form-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.technician-form-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.technician-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.technician-form__section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.technician-form__section[_ngcontent-%COMP%]:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.technician-form__section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.technician-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.technician-form__checks[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.technician-form__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.technician-form__checkbox[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.technician-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .technician-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=technician-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TechnicianFormComponent, [{
    type: Component,
    args: [{ selector: "app-technician-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="technician-form-dialog">
  <div class="technician-form-dialog__header">
    <h2 class="technician-form-dialog__title">
      {{ isEditMode ? 'Edit technician' : 'Add technician' }}
    </h2>
    <p class="technician-form-dialog__subtitle">
      {{
        isEditMode
          ? 'Update technician details, default pay, and opening balance.'
          : 'Add a technician with their default pay and opening balance.'
      }}
    </p>
  </div>

  <form
    [formGroup]="form"
    (ngSubmit)="onSubmit()"
    class="technician-form"
    novalidate
  >
    <section class="technician-form__section">
      <h3 class="technician-form__section-title">Basic details</h3>
      <div class="technician-form__grid">
        <app-input
          label="Technician name"
          placeholder="e.g. Md. Rafiqul Islam"
          [required]="true"
          [error]="getError('name')"
          formControlName="name"
        />

        <app-input
          label="Phone number"
          type="tel"
          placeholder="01XXXXXXXXX"
          [error]="getError('phone')"
          formControlName="phone"
        />
      </div>
    </section>

    <section class="technician-form__section">
      <h3 class="technician-form__section-title">Pay, opening balance, and note</h3>
      <div class="technician-form__grid">
        <app-input
          label="Default pay (\u09F3)"
          type="number"
          align="right"
          [min]="0"
          [step]="1"
          helperText="Optional default amount per case (whole Taka)."
          [error]="getError('defaultPay')"
          formControlName="defaultPay"
        />

        <app-input
          label="Opening balance (\u09F3)"
          type="number"
          align="right"
          [step]="1"
          helperText="Payable balance at start (whole Taka)."
          [error]="getError('openingBalance')"
          formControlName="openingBalance"
        />
      </div>

      <app-input
        label="Note"
        placeholder="Optional remarks"
        [error]="getError('note')"
        formControlName="note"
      />
    </section>

    @if (isEditMode) {
      <div class="technician-form__checks">
        <label class="technician-form__checkbox">
          <input type="checkbox" formControlName="isActive" />
          <span>Active technician (available in case entry)</span>
        </label>
      </div>
    }

    <div class="technician-form-dialog__actions">
      <app-button
        type="button"
        variant="secondary"
        [disabled]="saving()"
        (clicked)="cancel()"
      >
        Cancel
      </app-button>
      <app-button type="submit" variant="primary" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Create technician' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/technician/technician-form/technician-form.component.scss */\n.technician-form-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.technician-form-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.technician-form-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.technician-form-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.technician-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.technician-form__section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.technician-form__section:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.technician-form__section-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.technician-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.technician-form__checks {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.technician-form__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.technician-form__checkbox input[type=checkbox] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.technician-form-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .technician-form__grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=technician-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TechnicianFormComponent, { className: "TechnicianFormComponent", filePath: "src/app/pages/technician/technician-form/technician-form.component.ts", lineNumber: 52 });
})();

// src/app/pages/technician/technician-list/technician-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["technicians", "create"];
var _c3 = () => ["technicians", "edit"];
function TechnicianListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function TechnicianListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddTechnician());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275text(3, " Add technician ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function TechnicianListComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275property("tone", row_r3.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r3.isActive ? "Active" : "Inactive", " ");
  }
}
function TechnicianListComponent_ng_template_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 12);
    \u0275\u0275listener("click", function TechnicianListComponent_ng_template_7_ng_container_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditTechnician(row_r5));
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 13);
    \u0275\u0275listener("click", function TechnicianListComponent_ng_template_7_ng_container_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleTechnicianActive(row_r5));
    });
    \u0275\u0275element(6, "lucide-icon", 9);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const row_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", row_r5.isActive);
    \u0275\u0275property("title", row_r5.isActive ? "Deactivate technician" : "Activate technician");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r5.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r5.isActive ? "Deactivate" : "Activate");
  }
}
function TechnicianListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, TechnicianListComponent_ng_template_7_ng_container_1_Template, 9, 8, "ng-container", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c3));
  }
}
var TechnicianListComponent = class _TechnicianListComponent {
  constructor() {
    this.technicianService = inject(TechnicianService);
    this.uiService = inject(UiService);
    this.dialog = inject(MatDialog);
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.CheckCircleIcon = CircleCheck;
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
    this.search = "";
    this.activeFilter = "";
    this.filterSelects = [
      {
        key: "active",
        label: "Status",
        placeholder: "All",
        options: [
          { label: "All", value: "" },
          { label: "Active", value: "true" },
          { label: "Inactive", value: "false" }
        ]
      }
    ];
    this.columns = [];
  }
  ngOnInit() {
    this.columns = [
      {
        key: "name",
        label: "Technician"
      },
      {
        key: "phone",
        label: "Phone",
        hideOnMobile: true,
        formatter: (row) => row.phone || "\u2014"
      },
      {
        key: "defaultPay",
        label: "Default pay",
        type: "money",
        align: "right"
      },
      {
        key: "openingBalance",
        label: "Opening balance",
        type: "money",
        align: "right"
      },
      {
        key: "isActive",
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
    this.loadTechnicians();
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues["active"] ?? "";
    this.currentPage.set(1);
    this.loadTechnicians();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadTechnicians();
  }
  loadTechnicians() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.activeFilter === "true") {
      filter.isActive = true;
    } else if (this.activeFilter === "false") {
      filter.isActive = false;
    }
    this.technicianService.getAllTechnicians(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load technicians.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load technicians.");
      }
    });
  }
  openAddTechnician() {
    const ref = this.dialog.open(TechnicianFormComponent, {
      width: "560px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadTechnicians();
      }
    });
  }
  openEditTechnician(technician) {
    const ref = this.dialog.open(TechnicianFormComponent, {
      data: { technician },
      width: "560px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadTechnicians();
      }
    });
  }
  toggleTechnicianActive(technician) {
    if (technician.isActive) {
      this.uiService.confirm({
        title: "Deactivate technician",
        message: `Deactivate ${technician.name}? They will no longer appear in new case entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(technician, false);
        }
      });
      return;
    }
    this.applySetActive(technician, true);
  }
  applySetActive(technician, isActive) {
    this.technicianService.setTechnicianActive(technician._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(res.message || (isActive ? "Technician activated." : "Technician deactivated."));
          this.loadTechnicians();
        } else {
          this.uiService.error(res.message || "Could not update technician status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update technician status.");
      }
    });
  }
  static {
    this.\u0275fac = function TechnicianListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TechnicianListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TechnicianListComponent, selectors: [["app-technician-list"]], viewQuery: function TechnicianListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 10, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Technicians", "subtitle", "Manage cath-lab technicians, default pay, and opening balances"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by name or phone", 3, "filterChange", "showSearch", "selects"], ["emptyTitle", "No technicians found", "emptyMessage", "No technicians match the current filter. Try clearing filters or add a new technician.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "technician-actions"], ["type", "button", "title", "Edit technician", "aria-label", "Edit technician", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"]], template: function TechnicianListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, TechnicianListComponent_ng_container_2_Template, 4, 2, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filterChange", function TechnicianListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-data-table", 6);
        \u0275\u0275template(5, TechnicianListComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, TechnicianListComponent_ng_template_7_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(9, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function TechnicianListComponent_Template_app_pagination_pageChange_9_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(9, _c2));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("selects", ctx.filterSelects);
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.technician-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .technician-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=technician-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TechnicianListComponent, [{
    type: Component,
    args: [{ selector: "app-technician-list", standalone: true, imports: [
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
    title="Technicians"
    subtitle="Manage cath-lab technicians, default pay, and opening balances"
  >
    <ng-container *appCan="['technicians', 'create']">
      <app-button variant="primary" (clicked)="openAddTechnician()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add technician
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by name or phone"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No technicians found"
    emptyMessage="No technicians match the current filter. Try clearing filters or add a new technician."
  />

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="technician-actions">
      <ng-container *appCan="['technicians', 'edit']">
        <button
          type="button"
          class="icon-btn"
          title="Edit technician"
          aria-label="Edit technician"
          (click)="openEditTechnician(row)"
        >
          <lucide-icon [img]="PencilIcon" [size]="15" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          [class.icon-btn--danger]="row.isActive"
          [title]="row.isActive ? 'Deactivate technician' : 'Activate technician'"
          (click)="toggleTechnicianActive(row)"
        >
          <lucide-icon
            [img]="row.isActive ? XCircleIcon : CheckCircleIcon"
            [size]="15"
          />
          <span>{{ row.isActive ? 'Deactivate' : 'Activate' }}</span>
        </button>
      </ng-container>
    </div>
  </ng-template>

  <app-pagination
    [currentPage]="currentPage()"
    [pageSize]="pageSize()"
    [totalCount]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</section>
`, styles: ["/* src/app/pages/technician/technician-list/technician-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.technician-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .technician-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=technician-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TechnicianListComponent, { className: "TechnicianListComponent", filePath: "src/app/pages/technician/technician-list/technician-list.component.ts", lineNumber: 58 });
})();
export {
  TechnicianListComponent
};
//# sourceMappingURL=chunk-KENPV4YU.js.map
