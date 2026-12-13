import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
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
  SelectComponent,
  Validators,
  ɵNgNoValidate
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
  DestroyRef,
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

// src/app/pages/hospital/hospital-form/hospital-form.component.ts
function HospitalFormComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "app-input", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("max", 100)("step", 0.5)("required", true)("error", ctx_r0.getError("specialDiscountPercent"));
  }
}
function HospitalFormComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "label", 28);
    \u0275\u0275element(2, "input", 29);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Active hospital (available in case entry)");
    \u0275\u0275elementEnd()()();
  }
}
var HospitalFormComponent = class _HospitalFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.hospitalService = inject(HospitalService);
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
    this.isEditMode = Boolean(this.data?.hospital?._id);
    this.chargeTypeOptions = [
      { label: "Percent of gross (%)", value: "percent" },
      { label: "Fixed amount (\u09F3)", value: "fixed" }
    ];
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(160)]],
      shortName: ["", [Validators.maxLength(40)]],
      phone: ["", [Validators.maxLength(30)]],
      contactPerson: ["", [Validators.maxLength(120)]],
      address: ["", [Validators.maxLength(300)]],
      defaultChargeType: ["percent", [Validators.required]],
      defaultChargeValue: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      hasSpecialDiscount: [false],
      specialDiscountPercent: [0],
      defaultDoctorPay: [0, [Validators.min(0)]],
      defaultTechnicianPay: [0, [Validators.min(0)]],
      openingBalance: [0],
      note: ["", [Validators.maxLength(500)]],
      isActive: [true]
    });
  }
  ngOnInit() {
    const hospital = this.data?.hospital;
    if (hospital) {
      this.form.patchValue({
        name: hospital.name ?? "",
        shortName: hospital.shortName ?? "",
        phone: hospital.phone ?? "",
        contactPerson: hospital.contactPerson ?? "",
        address: hospital.address ?? "",
        defaultChargeType: hospital.defaultChargeType ?? "percent",
        defaultChargeValue: hospital.defaultChargeValue ?? 0,
        hasSpecialDiscount: Boolean(hospital.hasSpecialDiscount),
        specialDiscountPercent: hospital.specialDiscountPercent ?? 0,
        defaultDoctorPay: hospital.defaultDoctorPay ?? 0,
        defaultTechnicianPay: hospital.defaultTechnicianPay ?? 0,
        openingBalance: hospital.openingBalance ?? 0,
        note: hospital.note ?? "",
        isActive: hospital.isActive ?? true
      });
    }
    this.syncChargeValueValidators(this.form.controls.defaultChargeType.value);
    this.syncSpecialDiscountValidators(this.form.controls.hasSpecialDiscount.value);
    this.form.controls.defaultChargeType.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((type) => this.syncChargeValueValidators(type));
    this.form.controls.hasSpecialDiscount.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((enabled) => this.syncSpecialDiscountValidators(enabled));
  }
  get isPercentCharge() {
    return this.form.controls.defaultChargeType.value === "percent";
  }
  get hasSpecialDiscount() {
    return this.form.controls.hasSpecialDiscount.value;
  }
  getError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      switch (controlName) {
        case "name":
          return "Please enter the hospital name.";
        case "defaultChargeType":
          return "Please select a default charge rule.";
        case "defaultChargeValue":
          return "Please enter the default charge value.";
        case "specialDiscountPercent":
          return "Please enter the special discount percentage.";
        default:
          return "This field is required.";
      }
    }
    if (ctrl.errors["min"]) {
      switch (controlName) {
        case "defaultChargeValue":
          return "Charge value cannot be negative.";
        case "specialDiscountPercent":
          return "Special discount cannot be negative.";
        case "defaultDoctorPay":
          return "Default doctor pay cannot be negative.";
        case "defaultTechnicianPay":
          return "Default technician pay cannot be negative.";
        default:
          return "Value cannot be negative.";
      }
    }
    if (ctrl.errors["max"]) {
      if (controlName === "defaultChargeValue") {
        return "Charge percentage cannot exceed 100%.";
      }
      if (controlName === "specialDiscountPercent") {
        return "Special discount cannot exceed 100%.";
      }
    }
    if (ctrl.errors["maxlength"]) {
      switch (controlName) {
        case "name":
          return "Hospital name is too long (maximum 160 characters).";
        case "shortName":
          return "Short name is too long (maximum 40 characters).";
        case "phone":
          return "Phone number is too long (maximum 30 characters).";
        case "contactPerson":
          return "Contact person is too long (maximum 120 characters).";
        case "address":
          return "Address is too long (maximum 300 characters).";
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
    const hospital = this.data?.hospital;
    if (this.isEditMode && hospital && hospital.isActive && !raw.isActive) {
      this.uiService.confirm({
        title: "Deactivate hospital",
        message: `Deactivate ${hospital.name}? It will no longer appear in new case entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.saveHospital(raw, hospital._id);
        }
      });
      return;
    }
    this.saveHospital(raw, hospital?._id);
  }
  cancel() {
    this.dialogRef.close(false);
  }
  syncChargeValueValidators(type) {
    const ctrl = this.form.controls.defaultChargeValue;
    if (type === "percent") {
      ctrl.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
    } else {
      ctrl.setValidators([Validators.required, Validators.min(0)]);
    }
    ctrl.updateValueAndValidity({ emitEvent: false });
  }
  syncSpecialDiscountValidators(enabled) {
    const ctrl = this.form.controls.specialDiscountPercent;
    if (enabled) {
      ctrl.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
    } else {
      ctrl.clearValidators();
    }
    ctrl.updateValueAndValidity({ emitEvent: false });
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
  saveHospital(raw, hospitalId) {
    this.saving.set(true);
    const payload = __spreadValues({
      name: raw.name.trim(),
      shortName: raw.shortName.trim() || void 0,
      phone: raw.phone.trim() || void 0,
      contactPerson: raw.contactPerson.trim() || void 0,
      address: raw.address.trim() || void 0,
      defaultChargeType: raw.defaultChargeType,
      defaultChargeValue: this.toNumber(raw.defaultChargeValue, raw.defaultChargeType === "fixed"),
      hasSpecialDiscount: raw.hasSpecialDiscount,
      specialDiscountPercent: raw.hasSpecialDiscount ? this.toNumber(raw.specialDiscountPercent, false) : 0,
      defaultDoctorPay: this.toNumber(raw.defaultDoctorPay, true),
      defaultTechnicianPay: this.toNumber(raw.defaultTechnicianPay, true),
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || void 0
    }, this.isEditMode ? { isActive: raw.isActive } : {});
    const request$ = this.isEditMode && hospitalId ? this.hospitalService.updateHospital(hospitalId, payload) : this.hospitalService.createHospital(payload);
    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(res.message || (this.isEditMode ? "Hospital updated." : "Hospital created."));
          this.dialogRef.close(true);
        } else {
          this.uiService.error(res.message || (this.isEditMode ? "Could not update hospital." : "Could not create hospital."));
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || (this.isEditMode ? "Could not update hospital. Please try again." : "Could not create hospital. Please try again."));
      }
    });
  }
  static {
    this.\u0275fac = function HospitalFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HospitalFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HospitalFormComponent, selectors: [["app-hospital-form"]], decls: 43, vars: 33, consts: [[1, "hospital-form-dialog"], [1, "hospital-form-dialog__header"], [1, "hospital-form-dialog__title"], [1, "hospital-form-dialog__subtitle"], ["novalidate", "", 1, "hospital-form", 3, "ngSubmit", "formGroup"], [1, "hospital-form__section"], [1, "hospital-form__section-title"], [1, "hospital-form__grid"], ["label", "Hospital name", "placeholder", "e.g. Green Life Hospital", "formControlName", "name", 3, "required", "error"], ["label", "Short name", "placeholder", "e.g. Green Life", "formControlName", "shortName", 3, "error"], ["label", "Phone number", "type", "tel", "placeholder", "01XXXXXXXXX", "formControlName", "phone", 3, "error"], ["label", "Contact person", "placeholder", "e.g. Md. Karim", "formControlName", "contactPerson", 3, "error"], ["label", "Address", "placeholder", "Street, area, city", "formControlName", "address", 3, "error"], ["label", "Default hospital charge rule", "placeholder", "Select rule type", "formControlName", "defaultChargeType", 3, "required", "options", "error"], ["type", "number", "align", "right", "formControlName", "defaultChargeValue", 3, "label", "min", "max", "step", "required", "helperText", "error"], [1, "hospital-form__special-row"], [1, "hospital-form__switch"], ["type", "checkbox", "formControlName", "hasSpecialDiscount"], [1, "hospital-form__special-input"], ["label", "Default doctor pay (\u09F3)", "type", "number", "align", "right", "helperText", "Optional default amount per case (whole Taka).", "formControlName", "defaultDoctorPay", 3, "min", "step", "error"], ["label", "Default technician pay (\u09F3)", "type", "number", "align", "right", "helperText", "Optional default amount per case (whole Taka).", "formControlName", "defaultTechnicianPay", 3, "min", "step", "error"], ["label", "Opening balance (\u09F3)", "type", "number", "align", "right", "helperText", "What the hospital owes at start (whole Taka).", "formControlName", "openingBalance", 3, "step", "error"], ["label", "Note", "placeholder", "Optional remarks", "formControlName", "note", 3, "error"], [1, "hospital-form__checks"], [1, "hospital-form-dialog__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading"], ["label", "Special discount (%)", "type", "number", "align", "right", "helperText", "Calculated on (gross \u2212 hospital charge), e.g. 3%.", "formControlName", "specialDiscountPercent", 3, "min", "max", "step", "required", "error"], [1, "hospital-form__checkbox"], ["type", "checkbox", "formControlName", "isActive"]], template: function HospitalFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function HospitalFormComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "section", 5)(8, "h3", 6);
        \u0275\u0275text(9, "Basic details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 7);
        \u0275\u0275element(11, "app-input", 8)(12, "app-input", 9)(13, "app-input", 10)(14, "app-input", 11);
        \u0275\u0275elementEnd();
        \u0275\u0275element(15, "app-input", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "section", 5)(17, "h3", 6);
        \u0275\u0275text(18, "Default charge rule and pay");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 7);
        \u0275\u0275element(20, "app-select", 13)(21, "app-input", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 15)(23, "label", 16);
        \u0275\u0275element(24, "input", 17);
        \u0275\u0275elementStart(25, "span");
        \u0275\u0275text(26, "Apply special discount after hospital charge");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(27, HospitalFormComponent_Conditional_27_Template, 2, 5, "div", 18);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "div", 7);
        \u0275\u0275element(29, "app-input", 19)(30, "app-input", 20);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "section", 5)(32, "h3", 6);
        \u0275\u0275text(33, "Opening balance and note");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 7);
        \u0275\u0275element(35, "app-input", 21)(36, "app-input", 22);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(37, HospitalFormComponent_Conditional_37_Template, 5, 0, "div", 23);
        \u0275\u0275elementStart(38, "div", 24)(39, "app-button", 25);
        \u0275\u0275listener("clicked", function HospitalFormComponent_Template_app_button_clicked_39_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(40, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(41, "app-button", 26);
        \u0275\u0275text(42);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit hospital" : "Add hospital", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Update hospital contact details, default charge rule, and opening balance." : "Add a hospital with its default charge rule and opening balance.", " ");
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("shortName"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("phone"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("contactPerson"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("address"));
        \u0275\u0275advance(5);
        \u0275\u0275property("required", true)("options", ctx.chargeTypeOptions)("error", ctx.getError("defaultChargeType"));
        \u0275\u0275advance();
        \u0275\u0275property("label", ctx.isPercentCharge ? "Charge percentage (%)" : "Fixed charge amount (\u09F3)")("min", 0)("max", ctx.isPercentCharge ? 100 : void 0)("step", ctx.isPercentCharge ? 0.5 : 1)("required", true)("helperText", ctx.isPercentCharge ? "Applied to gross case amount (e.g. 5%)." : "Fixed Taka deducted per case (whole numbers).")("error", ctx.getError("defaultChargeValue"));
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.hasSpecialDiscount ? 27 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("min", 0)("step", 1)("error", ctx.getError("defaultDoctorPay"));
        \u0275\u0275advance();
        \u0275\u0275property("min", 0)("step", 1)("error", ctx.getError("defaultTechnicianPay"));
        \u0275\u0275advance(5);
        \u0275\u0275property("step", 1)("error", ctx.getError("openingBalance"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("note"));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isEditMode ? 37 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.saving());
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Create hospital", " ");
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
      InputComponent,
      SelectComponent
    ], styles: ["\n.hospital-form-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.hospital-form-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.hospital-form-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.hospital-form-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.hospital-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.hospital-form__section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.hospital-form__section[_ngcontent-%COMP%]:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.hospital-form__section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.hospital-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.hospital-form__special-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.hospital-form__special-input[_ngcontent-%COMP%] {\n  max-width: 260px;\n}\n.hospital-form__switch[_ngcontent-%COMP%], \n.hospital-form__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.hospital-form__switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.hospital-form__checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.hospital-form__checks[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.hospital-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .hospital-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .hospital-form__special-input[_ngcontent-%COMP%] {\n    max-width: 100%;\n  }\n}\n/*# sourceMappingURL=hospital-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HospitalFormComponent, [{
    type: Component,
    args: [{ selector: "app-hospital-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="hospital-form-dialog">
  <div class="hospital-form-dialog__header">
    <h2 class="hospital-form-dialog__title">
      {{ isEditMode ? 'Edit hospital' : 'Add hospital' }}
    </h2>
    <p class="hospital-form-dialog__subtitle">
      {{
        isEditMode
          ? 'Update hospital contact details, default charge rule, and opening balance.'
          : 'Add a hospital with its default charge rule and opening balance.'
      }}
    </p>
  </div>

  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="hospital-form" novalidate>
    <section class="hospital-form__section">
      <h3 class="hospital-form__section-title">Basic details</h3>
      <div class="hospital-form__grid">
        <app-input
          label="Hospital name"
          placeholder="e.g. Green Life Hospital"
          [required]="true"
          [error]="getError('name')"
          formControlName="name"
        />

        <app-input
          label="Short name"
          placeholder="e.g. Green Life"
          [error]="getError('shortName')"
          formControlName="shortName"
        />

        <app-input
          label="Phone number"
          type="tel"
          placeholder="01XXXXXXXXX"
          [error]="getError('phone')"
          formControlName="phone"
        />

        <app-input
          label="Contact person"
          placeholder="e.g. Md. Karim"
          [error]="getError('contactPerson')"
          formControlName="contactPerson"
        />
      </div>

      <app-input
        label="Address"
        placeholder="Street, area, city"
        [error]="getError('address')"
        formControlName="address"
      />
    </section>

    <section class="hospital-form__section">
      <h3 class="hospital-form__section-title">Default charge rule and pay</h3>
      <div class="hospital-form__grid">
        <app-select
          label="Default hospital charge rule"
          placeholder="Select rule type"
          [required]="true"
          [options]="chargeTypeOptions"
          [error]="getError('defaultChargeType')"
          formControlName="defaultChargeType"
        />

        <app-input
          [label]="isPercentCharge ? 'Charge percentage (%)' : 'Fixed charge amount (\u09F3)'"
          type="number"
          align="right"
          [min]="0"
          [max]="isPercentCharge ? 100 : undefined"
          [step]="isPercentCharge ? 0.5 : 1"
          [required]="true"
          [helperText]="
            isPercentCharge
              ? 'Applied to gross case amount (e.g. 5%).'
              : 'Fixed Taka deducted per case (whole numbers).'
          "
          [error]="getError('defaultChargeValue')"
          formControlName="defaultChargeValue"
        />
      </div>

      <div class="hospital-form__special-row">
        <label class="hospital-form__switch">
          <input type="checkbox" formControlName="hasSpecialDiscount" />
          <span>Apply special discount after hospital charge</span>
        </label>

        @if (hasSpecialDiscount) {
          <div class="hospital-form__special-input">
            <app-input
              label="Special discount (%)"
              type="number"
              align="right"
              [min]="0"
              [max]="100"
              [step]="0.5"
              [required]="true"
              helperText="Calculated on (gross \u2212 hospital charge), e.g. 3%."
              [error]="getError('specialDiscountPercent')"
              formControlName="specialDiscountPercent"
            />
          </div>
        }
      </div>

      <div class="hospital-form__grid">
        <app-input
          label="Default doctor pay (\u09F3)"
          type="number"
          align="right"
          [min]="0"
          [step]="1"
          helperText="Optional default amount per case (whole Taka)."
          [error]="getError('defaultDoctorPay')"
          formControlName="defaultDoctorPay"
        />

        <app-input
          label="Default technician pay (\u09F3)"
          type="number"
          align="right"
          [min]="0"
          [step]="1"
          helperText="Optional default amount per case (whole Taka)."
          [error]="getError('defaultTechnicianPay')"
          formControlName="defaultTechnicianPay"
        />
      </div>
    </section>

    <section class="hospital-form__section">
      <h3 class="hospital-form__section-title">Opening balance and note</h3>
      <div class="hospital-form__grid">
        <app-input
          label="Opening balance (\u09F3)"
          type="number"
          align="right"
          [step]="1"
          helperText="What the hospital owes at start (whole Taka)."
          [error]="getError('openingBalance')"
          formControlName="openingBalance"
        />

        <app-input
          label="Note"
          placeholder="Optional remarks"
          [error]="getError('note')"
          formControlName="note"
        />
      </div>
    </section>

    @if (isEditMode) {
      <div class="hospital-form__checks">
        <label class="hospital-form__checkbox">
          <input type="checkbox" formControlName="isActive" />
          <span>Active hospital (available in case entry)</span>
        </label>
      </div>
    }

    <div class="hospital-form-dialog__actions">
      <app-button
        type="button"
        variant="secondary"
        [disabled]="saving()"
        (clicked)="cancel()"
      >
        Cancel
      </app-button>
      <app-button type="submit" variant="primary" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Create hospital' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/hospital/hospital-form/hospital-form.component.scss */\n.hospital-form-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.hospital-form-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.hospital-form-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.hospital-form-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.hospital-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.hospital-form__section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.hospital-form__section:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.hospital-form__section-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.hospital-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.hospital-form__special-row {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-bg);\n}\n.hospital-form__special-input {\n  max-width: 260px;\n}\n.hospital-form__switch,\n.hospital-form__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.hospital-form__switch input,\n.hospital-form__checkbox input {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.hospital-form__checks {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.hospital-form-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .hospital-form__grid {\n    grid-template-columns: 1fr;\n  }\n  .hospital-form__special-input {\n    max-width: 100%;\n  }\n}\n/*# sourceMappingURL=hospital-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HospitalFormComponent, { className: "HospitalFormComponent", filePath: "src/app/pages/hospital/hospital-form/hospital-form.component.ts", lineNumber: 68 });
})();

// src/app/pages/hospital/hospital-list/hospital-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["hospitals", "create"];
var _c3 = () => ["hospitals", "edit"];
function HospitalListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function HospitalListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddHospital());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275text(3, " Add hospital ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function HospitalListComponent_ng_template_5_Template(rf, ctx) {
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
function HospitalListComponent_ng_template_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 12);
    \u0275\u0275listener("click", function HospitalListComponent_ng_template_7_ng_container_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditHospital(row_r5));
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 13);
    \u0275\u0275listener("click", function HospitalListComponent_ng_template_7_ng_container_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleHospitalActive(row_r5));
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
    \u0275\u0275property("title", row_r5.isActive ? "Deactivate hospital" : "Activate hospital");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r5.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r5.isActive ? "Deactivate" : "Activate");
  }
}
function HospitalListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, HospitalListComponent_ng_template_7_ng_container_1_Template, 9, 8, "ng-container", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c3));
  }
}
var HospitalListComponent = class _HospitalListComponent {
  constructor() {
    this.hospitalService = inject(HospitalService);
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
      { key: "name", label: "Hospital" },
      {
        key: "shortName",
        label: "Short name",
        hideOnMobile: true,
        formatter: (row) => row.shortName || "\u2014"
      },
      {
        key: "phone",
        label: "Phone",
        hideOnMobile: true,
        formatter: (row) => row.phone || "\u2014"
      },
      {
        key: "contactPerson",
        label: "Contact person",
        hideOnMobile: true,
        formatter: (row) => row.contactPerson || "\u2014"
      },
      {
        key: "defaultChargeValue",
        label: "Default rule",
        formatter: (row) => this.formatChargeRule(row)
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
    this.loadHospitals();
  }
  formatChargeRule(row) {
    const base = row.defaultChargeType === "fixed" ? `${formatTaka(row.defaultChargeValue)} fixed` : `${row.defaultChargeValue ?? 0}%`;
    if (row.hasSpecialDiscount && (row.specialDiscountPercent ?? 0) > 0) {
      return `${base} + ${row.specialDiscountPercent}% special`;
    }
    return base;
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues["active"] ?? "";
    this.currentPage.set(1);
    this.loadHospitals();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadHospitals();
  }
  loadHospitals() {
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
    this.hospitalService.getAllHospitals(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load hospitals.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load hospitals.");
      }
    });
  }
  openAddHospital() {
    const ref = this.dialog.open(HospitalFormComponent, {
      width: "640px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadHospitals();
      }
    });
  }
  openEditHospital(hospital) {
    const ref = this.dialog.open(HospitalFormComponent, {
      data: { hospital },
      width: "640px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadHospitals();
      }
    });
  }
  toggleHospitalActive(hospital) {
    if (hospital.isActive) {
      this.uiService.confirm({
        title: "Deactivate hospital",
        message: `Deactivate ${hospital.name}? It will no longer appear in new case entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(hospital, false);
        }
      });
      return;
    }
    this.applySetActive(hospital, true);
  }
  applySetActive(hospital, isActive) {
    this.hospitalService.setHospitalActive(hospital._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(res.message || (isActive ? "Hospital activated." : "Hospital deactivated."));
          this.loadHospitals();
        } else {
          this.uiService.error(res.message || "Could not update hospital status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update hospital status.");
      }
    });
  }
  static {
    this.\u0275fac = function HospitalListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HospitalListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HospitalListComponent, selectors: [["app-hospital-list"]], viewQuery: function HospitalListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 10, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Hospitals", "subtitle", "Manage hospital customers, default charge rules, and opening balances"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by name, short name, phone, or contact", 3, "filterChange", "showSearch", "selects"], ["emptyTitle", "No hospitals found", "emptyMessage", "No hospitals match the current filter. Try clearing filters or add a new hospital.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "hospital-actions"], ["type", "button", "title", "Edit hospital", "aria-label", "Edit hospital", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"]], template: function HospitalListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, HospitalListComponent_ng_container_2_Template, 4, 2, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filterChange", function HospitalListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-data-table", 6);
        \u0275\u0275template(5, HospitalListComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, HospitalListComponent_ng_template_7_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(9, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function HospitalListComponent_Template_app_pagination_pageChange_9_listener($event) {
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.hospital-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .hospital-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=hospital-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HospitalListComponent, [{
    type: Component,
    args: [{ selector: "app-hospital-list", standalone: true, imports: [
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
    title="Hospitals"
    subtitle="Manage hospital customers, default charge rules, and opening balances"
  >
    <ng-container *appCan="['hospitals', 'create']">
      <app-button variant="primary" (clicked)="openAddHospital()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add hospital
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by name, short name, phone, or contact"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No hospitals found"
    emptyMessage="No hospitals match the current filter. Try clearing filters or add a new hospital."
  />

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="hospital-actions">
      <ng-container *appCan="['hospitals', 'edit']">
        <button
          type="button"
          class="icon-btn"
          title="Edit hospital"
          aria-label="Edit hospital"
          (click)="openEditHospital(row)"
        >
          <lucide-icon [img]="PencilIcon" [size]="15" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          [class.icon-btn--danger]="row.isActive"
          [title]="row.isActive ? 'Deactivate hospital' : 'Activate hospital'"
          (click)="toggleHospitalActive(row)"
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
`, styles: ["/* src/app/pages/hospital/hospital-list/hospital-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.hospital-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .hospital-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=hospital-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HospitalListComponent, { className: "HospitalListComponent", filePath: "src/app/pages/hospital/hospital-list/hospital-list.component.ts", lineNumber: 59 });
})();
export {
  HospitalListComponent
};
//# sourceMappingURL=chunk-Q2P27Z7Z.js.map
