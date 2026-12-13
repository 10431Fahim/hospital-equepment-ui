import {
  DOCTOR_TITLES
} from "./chunk-KXDET3UE.js";
import {
  StockService
} from "./chunk-DMGSLFKB.js";
import {
  QuotationService
} from "./chunk-HGLYQGIW.js";
import {
  DateDmyPipe
} from "./chunk-ULHEFLAE.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  TechnicianService
} from "./chunk-VTZFBQY4.js";
import {
  SalesCaseService
} from "./chunk-QEU27IGH.js";
import {
  DoctorService
} from "./chunk-23AERSVM.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  HospitalService
} from "./chunk-4O3RNEZV.js";
import {
  BadgeComponent,
  BarcodeScannerComponent,
  DateInputComponent,
  FormArrayName,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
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
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  LucideAngularComponent,
  LucideAngularModule,
  Plus,
  QrCode,
  RefreshCw,
  Save,
  Trash2,
  TriangleAlert,
  UserPlus,
  X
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
  EventEmitter,
  Input,
  Output,
  __spreadProps,
  __spreadValues,
  computed,
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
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
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-3NNACKLW.js";

// src/app/core/utils/case-calculation.util.ts
function roundTakaHalfUp(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return 0;
  }
  const rounded = value >= 0 ? Math.floor(value + 0.5) : -Math.floor(-value + 0.5);
  return rounded === 0 ? 0 : rounded;
}
function percentOfTaka(amount, percent) {
  if (typeof amount !== "number" || !Number.isFinite(amount) || typeof percent !== "number" || !Number.isFinite(percent)) {
    return 0;
  }
  return roundTakaHalfUp(Math.round(amount) * percent / 100);
}
function toNonNegativeInt(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return roundTakaHalfUp(value);
}
function toNonNegativeFloat(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return value;
}
function calculateCase(input) {
  const lines = Array.isArray(input?.lines) ? input.lines : [];
  let gross = 0;
  let costSum = 0;
  let hasUnknownLotCost = false;
  for (const line of lines) {
    const qty = toNonNegativeInt(line?.quantity);
    const unitPrice = toNonNegativeInt(line?.unitPrice);
    gross += qty * unitPrice;
    if (line?.lotUnitCost === void 0 || line?.lotUnitCost === null) {
      hasUnknownLotCost = true;
    } else {
      const lotUnitCost = toNonNegativeInt(line.lotUnitCost);
      costSum += qty * lotUnitCost;
    }
  }
  const doctorDiscount = toNonNegativeInt(input?.doctorDiscount);
  const patientPartyLess = toNonNegativeInt(input?.patientPartyLess);
  const doctorPay = toNonNegativeInt(input?.doctorPay);
  const technicianPay = toNonNegativeInt(input?.technicianPay);
  const chargeMode = input?.hospitalCharge?.mode ?? "percent";
  const chargeValue = toNonNegativeFloat(input?.hospitalCharge?.value);
  const hospitalChargeAmount = chargeMode === "percent" ? percentOfTaka(gross, chargeValue) : toNonNegativeInt(chargeValue);
  const specialEnabled = Boolean(input?.specialDiscount?.enabled);
  const specialPercent = toNonNegativeFloat(input?.specialDiscount?.percent);
  const specialDiscountAmount = specialEnabled ? percentOfTaka(gross - hospitalChargeAmount, specialPercent) : 0;
  const officeAmount = gross - doctorDiscount - patientPartyLess - hospitalChargeAmount - specialDiscountAmount - doctorPay - technicianPay;
  const costOfItems = hasUnknownLotCost ? null : costSum;
  const grossProfit = costOfItems === null ? null : officeAmount - costOfItems;
  return {
    gross,
    hospitalChargeAmount,
    specialDiscountAmount,
    officeAmount,
    costOfItems,
    grossProfit
  };
}

// src/app/shared/dialogs/quick-add-doctor/quick-add-doctor.component.ts
var QuickAddDoctorComponent = class _QuickAddDoctorComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.doctorService = inject(DoctorService);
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
    this.hospitals = signal([], ...ngDevMode ? [{ debugName: "hospitals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.titleOptions = DOCTOR_TITLES.map((title) => ({
      label: title,
      value: title
    }));
    this.hospitalOptions = computed(() => this.hospitals().map((hospital) => ({
      label: hospital.shortName ? `${hospital.name} (${hospital.shortName})` : hospital.name,
      value: hospital._id
    })), ...ngDevMode ? [{ debugName: "hospitalOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      title: ["Dr.", [Validators.required]],
      name: ["", [Validators.required, Validators.maxLength(160)]],
      hospital: ["", [Validators.required]]
    });
  }
  ngOnInit() {
    if (this.data?.hospitalId) {
      this.form.patchValue({ hospital: this.data.hospitalId });
    }
    this.loadHospitals();
  }
  getError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      switch (controlName) {
        case "title":
          return "Please select a title.";
        case "name":
          return "Please enter the doctor name.";
        case "hospital":
          return "Please select a hospital.";
        default:
          return "This field is required.";
      }
    }
    if (ctrl.errors["maxlength"] && controlName === "name") {
      return "Doctor name is too long (maximum 160 characters).";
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
    this.saving.set(true);
    this.doctorService.quickAddDoctor({
      name: raw.name.trim(),
      title: raw.title,
      hospital: raw.hospital
    }).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.uiService.success(res.message || "Doctor added.");
          this.dialogRef.close(res.data);
        } else {
          this.uiService.error(res.message || "Could not add doctor.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not add doctor. Please try again.");
      }
    });
  }
  cancel() {
    this.dialogRef.close(null);
  }
  loadHospitals() {
    this.hospitalService.getAllHospitals({ isActive: true, pageSize: 200 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.hospitals.set(res.data ?? []);
        } else {
          this.uiService.error(res.message || "Could not load hospitals.");
        }
      },
      error: () => {
        this.uiService.error("Could not load hospitals.");
      }
    });
  }
  static {
    this.\u0275fac = function QuickAddDoctorComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuickAddDoctorComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuickAddDoctorComponent, selectors: [["app-quick-add-doctor"]], decls: 15, vars: 11, consts: [[1, "quick-add-doctor-dialog"], [1, "quick-add-doctor-dialog__header"], [1, "quick-add-doctor-dialog__title"], [1, "quick-add-doctor-dialog__subtitle"], ["novalidate", "", 1, "quick-add-doctor-form", 3, "ngSubmit", "formGroup"], ["label", "Title", "placeholder", "Select title", "formControlName", "title", 3, "required", "options", "error"], ["label", "Doctor name", "placeholder", "e.g. A. K. M. Rahman", "formControlName", "name", 3, "required", "error"], ["label", "Hospital", "placeholder", "Select hospital", "formControlName", "hospital", 3, "required", "options", "error"], [1, "quick-add-doctor-dialog__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading"]], template: function QuickAddDoctorComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3, "Quick add doctor");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, " Add a consultant doctor and link them to a hospital. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function QuickAddDoctorComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(7, "app-select", 5)(8, "app-input", 6)(9, "app-select", 7);
        \u0275\u0275elementStart(10, "div", 8)(11, "app-button", 9);
        \u0275\u0275listener("clicked", function QuickAddDoctorComponent_Template_app_button_clicked_11_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(12, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "app-button", 10);
        \u0275\u0275text(14, " Add doctor ");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("options", ctx.titleOptions)("error", ctx.getError("title"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("options", ctx.hospitalOptions())("error", ctx.getError("hospital"));
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.saving());
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving());
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], styles: ["\n.quick-add-doctor-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 280px;\n}\n.quick-add-doctor-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.quick-add-doctor-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.quick-add-doctor-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.quick-add-doctor-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.quick-add-doctor-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n/*# sourceMappingURL=quick-add-doctor.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuickAddDoctorComponent, [{
    type: Component,
    args: [{ selector: "app-quick-add-doctor", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="quick-add-doctor-dialog">
  <div class="quick-add-doctor-dialog__header">
    <h2 class="quick-add-doctor-dialog__title">Quick add doctor</h2>
    <p class="quick-add-doctor-dialog__subtitle">
      Add a consultant doctor and link them to a hospital.
    </p>
  </div>

  <form
    [formGroup]="form"
    (ngSubmit)="onSubmit()"
    class="quick-add-doctor-form"
    novalidate
  >
    <app-select
      label="Title"
      placeholder="Select title"
      [required]="true"
      [options]="titleOptions"
      [error]="getError('title')"
      formControlName="title"
    />

    <app-input
      label="Doctor name"
      placeholder="e.g. A. K. M. Rahman"
      [required]="true"
      [error]="getError('name')"
      formControlName="name"
    />

    <app-select
      label="Hospital"
      placeholder="Select hospital"
      [required]="true"
      [options]="hospitalOptions()"
      [error]="getError('hospital')"
      formControlName="hospital"
    />

    <div class="quick-add-doctor-dialog__actions">
      <app-button
        type="button"
        variant="secondary"
        [disabled]="saving()"
        (clicked)="cancel()"
      >
        Cancel
      </app-button>
      <app-button type="submit" variant="primary" [loading]="saving()">
        Add doctor
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/shared/dialogs/quick-add-doctor/quick-add-doctor.component.scss */\n.quick-add-doctor-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 280px;\n}\n.quick-add-doctor-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.quick-add-doctor-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.quick-add-doctor-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.quick-add-doctor-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.quick-add-doctor-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n/*# sourceMappingURL=quick-add-doctor.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuickAddDoctorComponent, { className: "QuickAddDoctorComponent", filePath: "src/app/shared/dialogs/quick-add-doctor/quick-add-doctor.component.ts", lineNumber: 57 });
})();

// src/app/shared/dialogs/quick-add-technician/quick-add-technician.component.ts
var QuickAddTechnicianComponent = class _QuickAddTechnicianComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.technicianService = inject(TechnicianService);
    this.uiService = inject(UiService);
    this.dialogRef = inject(MatDialogRef);
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(160)]],
      phone: ["", [Validators.maxLength(30)]]
    });
  }
  getError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"] && controlName === "name") {
      return "Please enter the technician name.";
    }
    if (ctrl.errors["maxlength"]) {
      switch (controlName) {
        case "name":
          return "Technician name is too long (maximum 160 characters).";
        case "phone":
          return "Phone number is too long (maximum 30 characters).";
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
    this.saving.set(true);
    this.technicianService.quickAddTechnician({
      name: raw.name.trim(),
      phone: raw.phone.trim() || void 0
    }).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success && res.data) {
          this.uiService.success(res.message || "Technician added.");
          this.dialogRef.close(res.data);
        } else {
          this.uiService.error(res.message || "Could not add technician.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not add technician. Please try again.");
      }
    });
  }
  cancel() {
    this.dialogRef.close(null);
  }
  static {
    this.\u0275fac = function QuickAddTechnicianComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuickAddTechnicianComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QuickAddTechnicianComponent, selectors: [["app-quick-add-technician"]], decls: 14, vars: 6, consts: [[1, "quick-add-technician-dialog"], [1, "quick-add-technician-dialog__header"], [1, "quick-add-technician-dialog__title"], [1, "quick-add-technician-dialog__subtitle"], ["novalidate", "", 1, "quick-add-technician-form", 3, "ngSubmit", "formGroup"], ["label", "Technician name", "placeholder", "e.g. Md. Rafiqul Islam", "formControlName", "name", 3, "required", "error"], ["label", "Phone number", "type", "tel", "placeholder", "01XXXXXXXXX", "formControlName", "phone", 3, "error"], [1, "quick-add-technician-dialog__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading"]], template: function QuickAddTechnicianComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3, "Quick add technician");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, " Add a technician to select them in this case. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function QuickAddTechnicianComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(7, "app-input", 5)(8, "app-input", 6);
        \u0275\u0275elementStart(9, "div", 7)(10, "app-button", 8);
        \u0275\u0275listener("clicked", function QuickAddTechnicianComponent_Template_app_button_clicked_10_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(11, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "app-button", 9);
        \u0275\u0275text(13, " Add technician ");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("phone"));
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.saving());
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving());
      }
    }, dependencies: [
      CommonModule,
      ReactiveFormsModule,
      \u0275NgNoValidate,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      FormGroupDirective,
      FormControlName,
      MatDialogModule,
      ButtonComponent,
      InputComponent
    ], styles: ["\n.quick-add-technician-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 280px;\n}\n.quick-add-technician-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.quick-add-technician-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.quick-add-technician-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.quick-add-technician-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.quick-add-technician-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n/*# sourceMappingURL=quick-add-technician.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QuickAddTechnicianComponent, [{
    type: Component,
    args: [{ selector: "app-quick-add-technician", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="quick-add-technician-dialog">
  <div class="quick-add-technician-dialog__header">
    <h2 class="quick-add-technician-dialog__title">Quick add technician</h2>
    <p class="quick-add-technician-dialog__subtitle">
      Add a technician to select them in this case.
    </p>
  </div>

  <form
    [formGroup]="form"
    (ngSubmit)="onSubmit()"
    class="quick-add-technician-form"
    novalidate
  >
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

    <div class="quick-add-technician-dialog__actions">
      <app-button
        type="button"
        variant="secondary"
        [disabled]="saving()"
        (clicked)="cancel()"
      >
        Cancel
      </app-button>
      <app-button type="submit" variant="primary" [loading]="saving()">
        Add technician
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/shared/dialogs/quick-add-technician/quick-add-technician.component.scss */\n.quick-add-technician-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 280px;\n}\n.quick-add-technician-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.quick-add-technician-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.quick-add-technician-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.quick-add-technician-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.quick-add-technician-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n/*# sourceMappingURL=quick-add-technician.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QuickAddTechnicianComponent, { className: "QuickAddTechnicianComponent", filePath: "src/app/shared/dialogs/quick-add-technician/quick-add-technician.component.ts", lineNumber: 35 });
})();

// src/app/pages/sales-case/case-lot-picker/case-lot-picker.component.ts
var _c0 = () => ({ standalone: true });
var _forTrack0 = ($index, $item) => $item._id;
function CaseLotPickerComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Select a product to view available lots.");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Loading lots sorted by earliest expiry...");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-button", 3);
    \u0275\u0275listener("clicked", function CaseLotPickerComponent_Conditional_3_Template_app_button_clicked_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fetchLots());
    });
    \u0275\u0275element(4, "lucide-icon", 4);
    \u0275\u0275text(5, " Retry ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.errorMessage());
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.RefreshIcon)("size", 14);
  }
}
function CaseLotPickerComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "No lots found for this product and size.");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 11);
    \u0275\u0275text(1, "Expired (override)");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 12);
    \u0275\u0275text(1, "Expiring soon");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "dateDmy");
  }
  if (rf & 2) {
    const lot_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, lot_r4.expiry), " ");
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " No expiry ");
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lot_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Cost: ", \u0275\u0275pipeBind1(2, 1, lot_r4.landedUnitCost));
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275element(1, "lucide-icon", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.CheckIcon)("size", 16);
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 8);
    \u0275\u0275listener("click", function CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Template_button_click_0_listener() {
      const lot_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selectLot(lot_r4));
    });
    \u0275\u0275elementStart(1, "div", 9)(2, "span", 10);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_4_Template, 2, 0, "app-badge", 11)(5, CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_5_Template, 2, 0, "app-badge", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 13)(7, "span");
    \u0275\u0275text(8, " Exp: ");
    \u0275\u0275conditionalCreate(9, CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_9_Template, 2, 3)(10, CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_10_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 14);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(13, CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_13_Template, 3, 3, "span", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Conditional_14_Template, 2, 2, "span", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const lot_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("lot-picker__item--selected", lot_r4._id === ctx_r1.selectedLotId);
    \u0275\u0275attribute("aria-checked", lot_r4._id === ctx_r1.selectedLotId);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(lot_r4.lotNumber);
    \u0275\u0275advance();
    \u0275\u0275conditional(lot_r4.isExpired ? 4 : ctx_r1.isExpiringSoon(lot_r4.expiry) ? 5 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(lot_r4.expiry ? 9 : 10);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Avail: ", lot_r4.availableQty);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeCost() && lot_r4.landedUnitCost !== null && lot_r4.landedUnitCost !== void 0 ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(lot_r4._id === ctx_r1.selectedLotId ? 14 : -1);
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275repeaterCreate(1, CaseLotPickerComponent_Conditional_5_Conditional_0_For_2_Template, 15, 9, "button", 7, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.availableLots());
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "No available lots in stock.");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleOverridePanel());
    });
    \u0275\u0275text(1, " Override expired (Owner) ");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_5_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearExpiredOverride());
    });
    \u0275\u0275text(1, " Disable expired override ");
    \u0275\u0275elementEnd();
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "app-input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_6_Template_app_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r1.localOverrideReason, $event) || (ctx_r1.localOverrideReason = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 24)(3, "app-button", 3);
    \u0275\u0275listener("clicked", function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_6_Template_app_button_clicked_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleOverridePanel());
    });
    \u0275\u0275text(4, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-button", 25);
    \u0275\u0275listener("clicked", function CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_6_Template_app_button_clicked_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.applyExpiredOverride());
    });
    \u0275\u0275text(6, " Apply override ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.overrideError());
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.localOverrideReason);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(4, _c0));
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_2_For_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "dateDmy");
  }
  if (rf & 2) {
    const lot_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, lot_r8.expiry), " ");
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_2_For_9_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " No expiry ");
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_2_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 9);
    \u0275\u0275element(2, "lucide-icon", 4);
    \u0275\u0275elementStart(3, "span", 10);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-badge", 26);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 13)(8, "span");
    \u0275\u0275text(9, " Exp: ");
    \u0275\u0275conditionalCreate(10, CaseLotPickerComponent_Conditional_5_Conditional_2_For_9_Conditional_10_Template, 2, 3)(11, CaseLotPickerComponent_Conditional_5_Conditional_2_For_9_Conditional_11_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 14);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const lot_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.LockIcon)("size", 14);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(lot_r8.lotNumber);
    \u0275\u0275advance();
    \u0275\u0275property("variant", lot_r8.isExpired ? "danger" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", lot_r8.reason, " ");
    \u0275\u0275advance(4);
    \u0275\u0275conditional(lot_r8.expiry ? 10 : 11);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Avail: ", lot_r8.availableQty);
  }
}
function CaseLotPickerComponent_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 17)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_4_Template, 2, 0, "button", 18);
    \u0275\u0275conditionalCreate(5, CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_5_Template, 2, 0, "button", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, CaseLotPickerComponent_Conditional_5_Conditional_2_Conditional_6_Template, 7, 5, "div", 19);
    \u0275\u0275elementStart(7, "div", 20);
    \u0275\u0275repeaterCreate(8, CaseLotPickerComponent_Conditional_5_Conditional_2_For_9_Template, 14, 7, "div", 21, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Unavailable lots (", ctx_r1.blockedLots().length, ")");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isOwner() && ctx_r1.hasExpiredBlocked() && !ctx_r1.allowExpiredOverride ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isOwner() && ctx_r1.allowExpiredOverride ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isOwner() && ctx_r1.overrideOpen() && !ctx_r1.allowExpiredOverride ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.blockedLots());
  }
}
function CaseLotPickerComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, CaseLotPickerComponent_Conditional_5_Conditional_0_Template, 3, 0, "div", 5)(1, CaseLotPickerComponent_Conditional_5_Conditional_1_Template, 2, 0, "p", 1);
    \u0275\u0275conditionalCreate(2, CaseLotPickerComponent_Conditional_5_Conditional_2_Template, 10, 4, "div", 6);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.availableLots().length > 0 ? 0 : 1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.blockedLots().length > 0 ? 2 : -1);
  }
}
var CaseLotPickerComponent = class _CaseLotPickerComponent {
  constructor() {
    this.stockService = inject(StockService);
    this.permissionService = inject(PermissionService);
    this.productId = null;
    this.variantId = null;
    this.selectedLotId = null;
    this.allowExpiredOverride = false;
    this.overrideReason = "";
    this.lotSelected = new EventEmitter();
    this.overrideChanged = new EventEmitter();
    this.CheckIcon = Check;
    this.LockIcon = Lock;
    this.AlertIcon = TriangleAlert;
    this.RefreshIcon = RefreshCw;
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.availableLots = signal([], ...ngDevMode ? [{ debugName: "availableLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.blockedLots = signal([], ...ngDevMode ? [{ debugName: "blockedLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.overrideOpen = signal(false, ...ngDevMode ? [{ debugName: "overrideOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.overrideError = signal("", ...ngDevMode ? [{ debugName: "overrideError" }] : (
      /* istanbul ignore next */
      []
    ));
    this.localOverrideReason = "";
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isOwner = computed(() => this.permissionService.isOwner(), ...ngDevMode ? [{ debugName: "isOwner" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hasExpiredBlocked = computed(() => this.blockedLots().some((lot) => lot.isExpired && lot.availableQty > 0), ...ngDevMode ? [{ debugName: "hasExpiredBlocked" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnChanges(changes) {
    if (changes["overrideReason"]) {
      this.localOverrideReason = this.overrideReason || "";
    }
    if (changes["productId"] || changes["variantId"] || changes["allowExpiredOverride"]) {
      if (this.productId) {
        this.fetchLots();
      } else {
        this.availableLots.set([]);
        this.blockedLots.set([]);
        this.errorMessage.set("");
      }
    }
  }
  fetchLots() {
    if (!this.productId) {
      return;
    }
    this.loading.set(true);
    this.errorMessage.set("");
    this.stockService.lotPicker({
      product: this.productId,
      variant: this.variantId ?? null,
      allowExpiredOverride: this.allowExpiredOverride || void 0,
      overrideReason: this.allowExpiredOverride ? this.localOverrideReason.trim() : void 0
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          const lots = res.data.lots ?? [];
          const blocked = res.data.blocked ?? [];
          this.availableLots.set(lots);
          this.blockedLots.set(blocked);
          if (this.selectedLotId) {
            const matched = lots.find((l) => l._id === this.selectedLotId);
            if (matched) {
              this.lotSelected.emit(matched);
            }
          }
        } else {
          this.errorMessage.set(res.message || "Could not load lots.");
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMessage.set(err?.error?.message || "Could not load lots. Check your connection and retry.");
      }
    });
  }
  selectLot(lot) {
    this.lotSelected.emit(lot);
  }
  toggleOverridePanel() {
    this.overrideError.set("");
    this.overrideOpen.update((v) => !v);
  }
  applyExpiredOverride() {
    const reason = this.localOverrideReason.trim();
    if (!reason) {
      this.overrideError.set("Please enter a reason for using an expired lot.");
      return;
    }
    this.overrideError.set("");
    this.overrideChanged.emit({
      allowExpiredOverride: true,
      overrideReason: reason
    });
  }
  clearExpiredOverride() {
    this.overrideError.set("");
    this.overrideOpen.set(false);
    this.localOverrideReason = "";
    this.overrideChanged.emit({
      allowExpiredOverride: false,
      overrideReason: ""
    });
  }
  isExpiringSoon(expiry) {
    if (!expiry) {
      return false;
    }
    const expDate = new Date(expiry);
    if (Number.isNaN(expDate.getTime())) {
      return false;
    }
    const diffDays = (expDate.getTime() - Date.now()) / (1e3 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= 60;
  }
  static {
    this.\u0275fac = function CaseLotPickerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CaseLotPickerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CaseLotPickerComponent, selectors: [["app-case-lot-picker"]], inputs: { productId: "productId", variantId: "variantId", selectedLotId: "selectedLotId", allowExpiredOverride: "allowExpiredOverride", overrideReason: "overrideReason" }, outputs: { lotSelected: "lotSelected", overrideChanged: "overrideChanged" }, features: [\u0275\u0275NgOnChangesFeature], decls: 6, vars: 1, consts: [[1, "lot-picker"], [1, "lot-picker__hint"], ["role", "alert", 1, "lot-picker__error"], ["variant", "secondary", "size", "sm", 3, "clicked"], [3, "img", "size"], ["role", "radiogroup", "aria-label", "Available lots", 1, "lot-picker__list"], [1, "lot-picker__blocked"], ["type", "button", "role", "radio", 1, "lot-picker__item", 3, "lot-picker__item--selected"], ["type", "button", "role", "radio", 1, "lot-picker__item", 3, "click"], [1, "lot-picker__main"], [1, "lot-picker__number"], ["variant", "danger"], ["variant", "warning"], [1, "lot-picker__meta"], [1, "lot-picker__qty"], [1, "lot-picker__cost"], ["aria-hidden", "true", 1, "lot-picker__check"], [1, "lot-picker__blocked-header"], ["type", "button", 1, "lot-picker__override-link"], [1, "lot-picker__override-box"], [1, "lot-picker__blocked-list"], ["aria-disabled", "true", 1, "lot-picker__item", "lot-picker__item--disabled"], ["type", "button", 1, "lot-picker__override-link", 3, "click"], ["label", "Expired lot override reason", "placeholder", "e.g. Approved by consultant for emergency case", 3, "ngModelChange", "required", "error", "ngModel", "ngModelOptions"], [1, "lot-picker__override-actions"], ["variant", "primary", "size", "sm", 3, "clicked"], [3, "variant"]], template: function CaseLotPickerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275conditionalCreate(1, CaseLotPickerComponent_Conditional_1_Template, 2, 0, "p", 1)(2, CaseLotPickerComponent_Conditional_2_Template, 2, 0, "p", 1)(3, CaseLotPickerComponent_Conditional_3_Template, 6, 3, "div", 2)(4, CaseLotPickerComponent_Conditional_4_Template, 2, 0, "p", 1)(5, CaseLotPickerComponent_Conditional_5_Template, 3, 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.productId ? 1 : ctx.loading() ? 2 : ctx.errorMessage() ? 3 : ctx.availableLots().length === 0 && ctx.blockedLots().length === 0 ? 4 : 5);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      NgControlStatus,
      RequiredValidator,
      NgModel,
      LucideAngularModule,
      LucideAngularComponent,
      BadgeComponent,
      ButtonComponent,
      InputComponent,
      TakaPipe,
      DateDmyPipe
    ], styles: ["\n.lot-picker[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.lot-picker__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  font-size: 13px;\n  color: var(--color-muted);\n  background: var(--color-surface);\n}\n.lot-picker__error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-danger);\n  font-size: 13px;\n}\n.lot-picker__list[_ngcontent-%COMP%], \n.lot-picker__blocked-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.lot-picker__item[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  width: 100%;\n  min-height: 44px;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  text-align: left;\n  font-family: var(--font-family-base);\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.lot-picker__item[_ngcontent-%COMP%]:hover:not(.lot-picker__item--disabled) {\n  border-color: var(--color-accent);\n}\n.lot-picker__item--selected[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  background: rgba(31, 95, 91, 0.06);\n}\n.lot-picker__item--disabled[_ngcontent-%COMP%] {\n  cursor: not-allowed;\n  opacity: 0.65;\n  background: var(--color-page);\n}\n.lot-picker__main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-right: 24px;\n}\n.lot-picker__number[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 13px;\n}\n.lot-picker__meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.lot-picker__qty[_ngcontent-%COMP%] {\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.lot-picker__check[_ngcontent-%COMP%] {\n  position: absolute;\n  right: var(--space-3);\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--color-accent);\n  display: inline-flex;\n}\n.lot-picker__blocked[_ngcontent-%COMP%] {\n  margin-top: var(--space-1);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.lot-picker__blocked-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.lot-picker__override-link[_ngcontent-%COMP%] {\n  border: 0;\n  background: none;\n  padding: 0;\n  color: var(--color-accent);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  text-decoration: underline;\n}\n.lot-picker__override-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n}\n.lot-picker__override-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=case-lot-picker.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CaseLotPickerComponent, [{
    type: Component,
    args: [{ selector: "app-case-lot-picker", standalone: true, imports: [
      CommonModule,
      FormsModule,
      LucideAngularModule,
      BadgeComponent,
      ButtonComponent,
      InputComponent,
      TakaPipe,
      DateDmyPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="lot-picker">
  @if (!productId) {
    <p class="lot-picker__hint">Select a product to view available lots.</p>
  } @else if (loading()) {
    <p class="lot-picker__hint">Loading lots sorted by earliest expiry...</p>
  } @else if (errorMessage()) {
    <div class="lot-picker__error" role="alert">
      <span>{{ errorMessage() }}</span>
      <app-button variant="secondary" size="sm" (clicked)="fetchLots()">
        <lucide-icon [img]="RefreshIcon" [size]="14"></lucide-icon>
        Retry
      </app-button>
    </div>
  } @else if (availableLots().length === 0 && blockedLots().length === 0) {
    <p class="lot-picker__hint">No lots found for this product and size.</p>
  } @else {
    @if (availableLots().length > 0) {
      <div class="lot-picker__list" role="radiogroup" aria-label="Available lots">
        @for (lot of availableLots(); track lot._id) {
          <button
            type="button"
            class="lot-picker__item"
            [class.lot-picker__item--selected]="lot._id === selectedLotId"
            [attr.aria-checked]="lot._id === selectedLotId"
            role="radio"
            (click)="selectLot(lot)"
          >
            <div class="lot-picker__main">
              <span class="lot-picker__number">{{ lot.lotNumber }}</span>
              @if (lot.isExpired) {
                <app-badge variant="danger">Expired (override)</app-badge>
              } @else if (isExpiringSoon(lot.expiry)) {
                <app-badge variant="warning">Expiring soon</app-badge>
              }
            </div>
            <div class="lot-picker__meta">
              <span>
                Exp:
                @if (lot.expiry) {
                  {{ lot.expiry | dateDmy }}
                } @else {
                  No expiry
                }
              </span>
              <span class="lot-picker__qty">Avail: {{ lot.availableQty }}</span>
              @if (canSeeCost() && lot.landedUnitCost !== null && lot.landedUnitCost !== undefined) {
                <span class="lot-picker__cost">Cost: {{ lot.landedUnitCost | taka }}</span>
              }
            </div>
            @if (lot._id === selectedLotId) {
              <span class="lot-picker__check" aria-hidden="true">
                <lucide-icon [img]="CheckIcon" [size]="16"></lucide-icon>
              </span>
            }
          </button>
        }
      </div>
    } @else {
      <p class="lot-picker__hint">No available lots in stock.</p>
    }

    @if (blockedLots().length > 0) {
      <div class="lot-picker__blocked">
        <div class="lot-picker__blocked-header">
          <span>Unavailable lots ({{ blockedLots().length }})</span>
          @if (isOwner() && hasExpiredBlocked() && !allowExpiredOverride) {
            <button
              type="button"
              class="lot-picker__override-link"
              (click)="toggleOverridePanel()"
            >
              Override expired (Owner)
            </button>
          }
          @if (isOwner() && allowExpiredOverride) {
            <button
              type="button"
              class="lot-picker__override-link"
              (click)="clearExpiredOverride()"
            >
              Disable expired override
            </button>
          }
        </div>

        @if (isOwner() && overrideOpen() && !allowExpiredOverride) {
          <div class="lot-picker__override-box">
            <app-input
              label="Expired lot override reason"
              placeholder="e.g. Approved by consultant for emergency case"
              [required]="true"
              [error]="overrideError()"
              [(ngModel)]="localOverrideReason"
              [ngModelOptions]="{ standalone: true }"
            />
            <div class="lot-picker__override-actions">
              <app-button variant="secondary" size="sm" (clicked)="toggleOverridePanel()">
                Cancel
              </app-button>
              <app-button variant="primary" size="sm" (clicked)="applyExpiredOverride()">
                Apply override
              </app-button>
            </div>
          </div>
        }

        <div class="lot-picker__blocked-list">
          @for (lot of blockedLots(); track lot._id) {
            <div class="lot-picker__item lot-picker__item--disabled" aria-disabled="true">
              <div class="lot-picker__main">
                <lucide-icon [img]="LockIcon" [size]="14"></lucide-icon>
                <span class="lot-picker__number">{{ lot.lotNumber }}</span>
                <app-badge [variant]="lot.isExpired ? 'danger' : 'neutral'">
                  {{ lot.reason }}
                </app-badge>
              </div>
              <div class="lot-picker__meta">
                <span>
                  Exp:
                  @if (lot.expiry) {
                    {{ lot.expiry | dateDmy }}
                  } @else {
                    No expiry
                  }
                </span>
                <span class="lot-picker__qty">Avail: {{ lot.availableQty }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    }
  }
</div>
`, styles: ["/* src/app/pages/sales-case/case-lot-picker/case-lot-picker.component.scss */\n.lot-picker {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.lot-picker__hint {\n  margin: 0;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) dashed var(--color-border);\n  border-radius: var(--radius);\n  font-size: 13px;\n  color: var(--color-muted);\n  background: var(--color-surface);\n}\n.lot-picker__error {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-danger);\n  font-size: 13px;\n}\n.lot-picker__list,\n.lot-picker__blocked-list {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.lot-picker__item {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  width: 100%;\n  min-height: 44px;\n  padding: var(--space-2) var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  text-align: left;\n  font-family: var(--font-family-base);\n  cursor: pointer;\n  transition: border-color 0.12s ease, background-color 0.12s ease;\n}\n.lot-picker__item:hover:not(.lot-picker__item--disabled) {\n  border-color: var(--color-accent);\n}\n.lot-picker__item--selected {\n  border-color: var(--color-accent);\n  background: rgba(31, 95, 91, 0.06);\n}\n.lot-picker__item--disabled {\n  cursor: not-allowed;\n  opacity: 0.65;\n  background: var(--color-page);\n}\n.lot-picker__main {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n  padding-right: 24px;\n}\n.lot-picker__number {\n  font-weight: 600;\n  font-size: 13px;\n}\n.lot-picker__meta {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: var(--space-3);\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.lot-picker__qty {\n  color: var(--color-ink);\n  font-weight: 500;\n}\n.lot-picker__check {\n  position: absolute;\n  right: var(--space-3);\n  top: 50%;\n  transform: translateY(-50%);\n  color: var(--color-accent);\n  display: inline-flex;\n}\n.lot-picker__blocked {\n  margin-top: var(--space-1);\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.lot-picker__blocked-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.lot-picker__override-link {\n  border: 0;\n  background: none;\n  padding: 0;\n  color: var(--color-accent);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  text-decoration: underline;\n}\n.lot-picker__override-box {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n}\n.lot-picker__override-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=case-lot-picker.component.css.map */\n"] }]
  }], null, { productId: [{
    type: Input
  }], variantId: [{
    type: Input
  }], selectedLotId: [{
    type: Input
  }], allowExpiredOverride: [{
    type: Input
  }], overrideReason: [{
    type: Input
  }], lotSelected: [{
    type: Output
  }], overrideChanged: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CaseLotPickerComponent, { className: "CaseLotPickerComponent", filePath: "src/app/pages/sales-case/case-lot-picker/case-lot-picker.component.ts", lineNumber: 49 });
})();

// src/app/pages/sales-case/case-money-panel/case-money-panel.component.ts
var _forTrack02 = ($index, $item) => $item.value;
function CaseMoneyPanelComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function CaseMoneyPanelComponent_For_11_Template_button_click_0_listener() {
      const mode_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setChargeMode(mode_r2.value));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const mode_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("money-panel__mode-btn--active", ctx_r2.currentChargeMode === mode_r2.value);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", mode_r2.label, " ");
  }
}
function CaseMoneyPanelComponent_Conditional_14_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 25);
    \u0275\u0275pipe(1, "taka");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("min", 0)("max", 100)("step", 0.5)("helperText", "Calculated discount: " + \u0275\u0275pipeBind1(1, 4, ctx_r2.calcResult.specialDiscountAmount));
  }
}
function CaseMoneyPanelComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "label", 23)(2, "input", 24);
    \u0275\u0275listener("change", function CaseMoneyPanelComponent_Conditional_14_Template_input_change_2_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onToggleSpecialDiscount($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Apply special discount (after hospital charge)");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(5, CaseMoneyPanelComponent_Conditional_14_Conditional_5_Template, 2, 6, "app-input", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", ctx_r2.specialDiscountEnabled);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.specialDiscountEnabled ? 5 : -1);
  }
}
function CaseMoneyPanelComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span");
    \u0275\u0275text(2, "Doctor discount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 17);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 1, ctx_r2.numValue("doctorDiscount")));
  }
}
function CaseMoneyPanelComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span");
    \u0275\u0275text(2, "Patient party less");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 17);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 1, ctx_r2.numValue("patientPartyLess")));
  }
}
function CaseMoneyPanelComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" (", ctx_r2.numValue("hospitalChargeValue"), "%) ");
  }
}
function CaseMoneyPanelComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 17);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Special discount (", ctx_r2.numValue("specialDiscountPercent"), "%)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(5, 2, ctx_r2.calcResult.specialDiscountAmount));
  }
}
function CaseMoneyPanelComponent_Conditional_56_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275text(1, "Cost unknown");
    \u0275\u0275elementEnd();
  }
}
function CaseMoneyPanelComponent_Conditional_56_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "taka");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("money-panel__val--negative", ctx_r2.calcResult.grossProfit < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 3, ctx_r2.calcResult.grossProfit), " ");
  }
}
function CaseMoneyPanelComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "span");
    \u0275\u0275text(2, "Gross profit");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, CaseMoneyPanelComponent_Conditional_56_Conditional_3_Template, 2, 0, "span", 26)(4, CaseMoneyPanelComponent_Conditional_56_Conditional_4_Template, 3, 5, "span", 27);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.calcResult.grossProfit === null ? 3 : 4);
  }
}
var CaseMoneyPanelComponent = class _CaseMoneyPanelComponent {
  constructor() {
    this.hospitalHasSpecialDiscount = false;
    this.canSeeProfit = false;
    this.chargeModes = [
      { label: "Percent (%)", value: "percent" },
      { label: "Fixed (\u09F3)", value: "fixed" },
      { label: "Manual (\u09F3)", value: "manual" }
    ];
  }
  get currentChargeMode() {
    return this.moneyGroup.get("hospitalChargeMode")?.value ?? "percent";
  }
  get specialDiscountEnabled() {
    return Boolean(this.moneyGroup.get("specialDiscountEnabled")?.value);
  }
  setChargeMode(mode) {
    this.moneyGroup.get("hospitalChargeMode")?.setValue(mode);
    if (mode === "manual" && this.calcResult) {
      const currentVal = Number(this.moneyGroup.get("hospitalChargeValue")?.value ?? 0);
      if (this.currentChargeMode !== "manual" && currentVal <= 100) {
        this.moneyGroup.get("hospitalChargeValue")?.setValue(this.calcResult.hospitalChargeAmount);
      }
    }
  }
  onToggleSpecialDiscount(event) {
    const checked = event.target.checked;
    this.moneyGroup.get("specialDiscountEnabled")?.setValue(checked);
  }
  numValue(controlName) {
    const val = Number(this.moneyGroup.get(controlName)?.value ?? 0);
    return Number.isFinite(val) ? val : 0;
  }
  static {
    this.\u0275fac = function CaseMoneyPanelComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CaseMoneyPanelComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CaseMoneyPanelComponent, selectors: [["app-case-money-panel"]], inputs: { moneyGroup: "moneyGroup", calcResult: "calcResult", hospitalHasSpecialDiscount: "hospitalHasSpecialDiscount", canSeeProfit: "canSeeProfit" }, decls: 57, vars: 38, consts: [[1, "money-panel", 3, "formGroup"], [1, "money-panel__fields"], [1, "money-panel__row-2"], ["label", "Doctor discount (\u09F3)", "type", "number", "align", "right", "formControlName", "doctorDiscount", 3, "min", "step"], ["label", "Patient party less (\u09F3)", "type", "number", "align", "right", "formControlName", "patientPartyLess", 3, "min", "step"], [1, "money-panel__charge-box"], [1, "money-panel__charge-header"], [1, "money-panel__label"], ["role", "group", "aria-label", "Hospital charge mode", 1, "money-panel__mode-group"], ["type", "button", 1, "money-panel__mode-btn", 3, "money-panel__mode-btn--active"], ["type", "number", "align", "right", "formControlName", "hospitalChargeValue", 3, "label", "min", "step", "helperText"], [1, "money-panel__special-box"], ["label", "Doctor pay (\u09F3)", "type", "number", "align", "right", "formControlName", "doctorPay", 3, "min", "step"], ["label", "Technician pay (\u09F3)", "type", "number", "align", "right", "formControlName", "technicianPay", 3, "min", "step"], ["aria-label", "Live money summary", 1, "money-panel__summary"], [1, "money-panel__summary-title"], [1, "money-panel__line"], [1, "money-panel__val"], [1, "money-panel__line", "money-panel__line--muted"], [1, "money-panel__divider"], [1, "money-panel__line", "money-panel__line--total"], [1, "money-panel__line", "money-panel__line--profit"], ["type", "button", 1, "money-panel__mode-btn", 3, "click"], [1, "money-panel__checkbox"], ["type", "checkbox", 3, "change", "checked"], ["label", "Special discount (%)", "type", "number", "align", "right", "formControlName", "specialDiscountPercent", 3, "min", "max", "step", "helperText"], [1, "money-panel__val", "money-panel__val--unknown"], [1, "money-panel__val", 3, "money-panel__val--negative"]], template: function CaseMoneyPanelComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2);
        \u0275\u0275element(3, "app-input", 3)(4, "app-input", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "span", 7);
        \u0275\u0275text(8, "Hospital / OT charge");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 8);
        \u0275\u0275repeaterCreate(10, CaseMoneyPanelComponent_For_11_Template, 2, 3, "button", 9, _forTrack02);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(12, "app-input", 10);
        \u0275\u0275pipe(13, "taka");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(14, CaseMoneyPanelComponent_Conditional_14_Template, 6, 2, "div", 11);
        \u0275\u0275elementStart(15, "div", 2);
        \u0275\u0275element(16, "app-input", 12)(17, "app-input", 13);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 14)(19, "h3", 15);
        \u0275\u0275text(20, "Case summary");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "div", 16)(22, "span");
        \u0275\u0275text(23, "Gross");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "span", 17);
        \u0275\u0275text(25);
        \u0275\u0275pipe(26, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(27, CaseMoneyPanelComponent_Conditional_27_Template, 6, 3, "div", 18);
        \u0275\u0275conditionalCreate(28, CaseMoneyPanelComponent_Conditional_28_Template, 6, 3, "div", 18);
        \u0275\u0275elementStart(29, "div", 18)(30, "span");
        \u0275\u0275text(31, " Hospital charge ");
        \u0275\u0275conditionalCreate(32, CaseMoneyPanelComponent_Conditional_32_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "span", 17);
        \u0275\u0275text(34);
        \u0275\u0275pipe(35, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(36, CaseMoneyPanelComponent_Conditional_36_Template, 6, 4, "div", 18);
        \u0275\u0275elementStart(37, "div", 18)(38, "span");
        \u0275\u0275text(39, "Doctor pay");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "span", 17);
        \u0275\u0275text(41);
        \u0275\u0275pipe(42, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(43, "div", 18)(44, "span");
        \u0275\u0275text(45, "Technician pay");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(46, "span", 17);
        \u0275\u0275text(47);
        \u0275\u0275pipe(48, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(49, "div", 19);
        \u0275\u0275elementStart(50, "div", 20)(51, "span");
        \u0275\u0275text(52, "Office amount");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(53, "span", 17);
        \u0275\u0275text(54);
        \u0275\u0275pipe(55, "taka");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(56, CaseMoneyPanelComponent_Conditional_56_Template, 5, 1, "div", 21);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275property("formGroup", ctx.moneyGroup);
        \u0275\u0275advance(3);
        \u0275\u0275property("min", 0)("step", 1);
        \u0275\u0275advance();
        \u0275\u0275property("min", 0)("step", 1);
        \u0275\u0275advance(6);
        \u0275\u0275repeater(ctx.chargeModes);
        \u0275\u0275advance(2);
        \u0275\u0275property("label", ctx.currentChargeMode === "percent" ? "Charge percent (%)" : "Charge amount (\u09F3)")("min", 0)("step", ctx.currentChargeMode === "percent" ? 0.5 : 1)("helperText", ctx.currentChargeMode === "percent" ? "Calculated charge: " + \u0275\u0275pipeBind1(13, 26, ctx.calcResult.hospitalChargeAmount) : "");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.hospitalHasSpecialDiscount || ctx.specialDiscountEnabled ? 14 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("min", 0)("step", 1);
        \u0275\u0275advance();
        \u0275\u0275property("min", 0)("step", 1);
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 28, ctx.calcResult.gross));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.numValue("doctorDiscount") > 0 ? 27 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.numValue("patientPartyLess") > 0 ? 28 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.currentChargeMode === "percent" ? 32 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(35, 30, ctx.calcResult.hospitalChargeAmount));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.specialDiscountEnabled || ctx.calcResult.specialDiscountAmount > 0 ? 36 : -1);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(42, 32, ctx.numValue("doctorPay")));
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind1(48, 34, ctx.numValue("technicianPay")));
        \u0275\u0275advance(6);
        \u0275\u0275classProp("money-panel__val--negative", ctx.calcResult.officeAmount < 0);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(55, 36, ctx.calcResult.officeAmount), " ");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canSeeProfit ? 56 : -1);
      }
    }, dependencies: [CommonModule, ReactiveFormsModule, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, InputComponent, TakaPipe], styles: ["\n.money-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.money-panel__fields[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.money-panel__row-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n@media (max-width: 639px) {\n  .money-panel__row-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.money-panel__charge-box[_ngcontent-%COMP%], \n.money-panel__special-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n}\n.money-panel__charge-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.money-panel__label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.money-panel__mode-group[_ngcontent-%COMP%] {\n  display: inline-flex;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n  background: var(--color-surface);\n}\n.money-panel__mode-btn[_ngcontent-%COMP%] {\n  border: 0;\n  border-right: var(--border-width) solid var(--color-border);\n  background: transparent;\n  padding: 6px 10px;\n  min-height: 32px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-muted);\n  cursor: pointer;\n}\n.money-panel__mode-btn[_ngcontent-%COMP%]:last-child {\n  border-right: 0;\n}\n.money-panel__mode-btn--active[_ngcontent-%COMP%] {\n  background: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.money-panel__checkbox[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n  min-height: 32px;\n}\n.money-panel__summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-4);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n}\n.money-panel__summary-title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.money-panel__line[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.money-panel__line--muted[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n}\n.money-panel__line--total[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.money-panel__line--profit[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.money-panel__divider[_ngcontent-%COMP%] {\n  border-top: var(--border-width) solid var(--color-border);\n  margin: var(--space-1) 0;\n}\n.money-panel__val[_ngcontent-%COMP%] {\n  font-variant-numeric: tabular-nums;\n  text-align: right;\n}\n.money-panel__val--negative[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.money-panel__val--unknown[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-weight: 400;\n}\n/*# sourceMappingURL=case-money-panel.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CaseMoneyPanelComponent, [{
    type: Component,
    args: [{ selector: "app-case-money-panel", standalone: true, imports: [CommonModule, ReactiveFormsModule, InputComponent, TakaPipe], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="money-panel" [formGroup]="moneyGroup">
  <div class="money-panel__fields">
    <div class="money-panel__row-2">
      <app-input
        label="Doctor discount (\u09F3)"
        type="number"
        [min]="0"
        [step]="1"
        align="right"
        formControlName="doctorDiscount"
      />
      <app-input
        label="Patient party less (\u09F3)"
        type="number"
        [min]="0"
        [step]="1"
        align="right"
        formControlName="patientPartyLess"
      />
    </div>

    <div class="money-panel__charge-box">
      <div class="money-panel__charge-header">
        <span class="money-panel__label">Hospital / OT charge</span>
        <div class="money-panel__mode-group" role="group" aria-label="Hospital charge mode">
          @for (mode of chargeModes; track mode.value) {
            <button
              type="button"
              class="money-panel__mode-btn"
              [class.money-panel__mode-btn--active]="currentChargeMode === mode.value"
              (click)="setChargeMode(mode.value)"
            >
              {{ mode.label }}
            </button>
          }
        </div>
      </div>

      <app-input
        [label]="currentChargeMode === 'percent' ? 'Charge percent (%)' : 'Charge amount (\u09F3)'"
        type="number"
        [min]="0"
        [step]="currentChargeMode === 'percent' ? 0.5 : 1"
        align="right"
        [helperText]="
          currentChargeMode === 'percent'
            ? 'Calculated charge: ' + (calcResult.hospitalChargeAmount | taka)
            : ''
        "
        formControlName="hospitalChargeValue"
      />
    </div>

    @if (hospitalHasSpecialDiscount || specialDiscountEnabled) {
      <div class="money-panel__special-box">
        <label class="money-panel__checkbox">
          <input
            type="checkbox"
            [checked]="specialDiscountEnabled"
            (change)="onToggleSpecialDiscount($event)"
          />
          <span>Apply special discount (after hospital charge)</span>
        </label>

        @if (specialDiscountEnabled) {
          <app-input
            label="Special discount (%)"
            type="number"
            [min]="0"
            [max]="100"
            [step]="0.5"
            align="right"
            [helperText]="'Calculated discount: ' + (calcResult.specialDiscountAmount | taka)"
            formControlName="specialDiscountPercent"
          />
        }
      </div>
    }

    <div class="money-panel__row-2">
      <app-input
        label="Doctor pay (\u09F3)"
        type="number"
        [min]="0"
        [step]="1"
        align="right"
        formControlName="doctorPay"
      />
      <app-input
        label="Technician pay (\u09F3)"
        type="number"
        [min]="0"
        [step]="1"
        align="right"
        formControlName="technicianPay"
      />
    </div>
  </div>

  <div class="money-panel__summary" aria-label="Live money summary">
    <h3 class="money-panel__summary-title">Case summary</h3>

    <div class="money-panel__line">
      <span>Gross</span>
      <span class="money-panel__val">{{ calcResult.gross | taka }}</span>
    </div>

    @if (numValue('doctorDiscount') > 0) {
      <div class="money-panel__line money-panel__line--muted">
        <span>Doctor discount</span>
        <span class="money-panel__val">-{{ numValue('doctorDiscount') | taka }}</span>
      </div>
    }

    @if (numValue('patientPartyLess') > 0) {
      <div class="money-panel__line money-panel__line--muted">
        <span>Patient party less</span>
        <span class="money-panel__val">-{{ numValue('patientPartyLess') | taka }}</span>
      </div>
    }

    <div class="money-panel__line money-panel__line--muted">
      <span>
        Hospital charge
        @if (currentChargeMode === 'percent') {
          ({{ numValue('hospitalChargeValue') }}%)
        }
      </span>
      <span class="money-panel__val">-{{ calcResult.hospitalChargeAmount | taka }}</span>
    </div>

    @if (specialDiscountEnabled || calcResult.specialDiscountAmount > 0) {
      <div class="money-panel__line money-panel__line--muted">
        <span>Special discount ({{ numValue('specialDiscountPercent') }}%)</span>
        <span class="money-panel__val">-{{ calcResult.specialDiscountAmount | taka }}</span>
      </div>
    }

    <div class="money-panel__line money-panel__line--muted">
      <span>Doctor pay</span>
      <span class="money-panel__val">-{{ numValue('doctorPay') | taka }}</span>
    </div>

    <div class="money-panel__line money-panel__line--muted">
      <span>Technician pay</span>
      <span class="money-panel__val">-{{ numValue('technicianPay') | taka }}</span>
    </div>

    <div class="money-panel__divider"></div>

    <div class="money-panel__line money-panel__line--total">
      <span>Office amount</span>
      <span
        class="money-panel__val"
        [class.money-panel__val--negative]="calcResult.officeAmount < 0"
      >
        {{ calcResult.officeAmount | taka }}
      </span>
    </div>

    @if (canSeeProfit) {
      <div class="money-panel__line money-panel__line--profit">
        <span>Gross profit</span>
        @if (calcResult.grossProfit === null) {
          <span class="money-panel__val money-panel__val--unknown">Cost unknown</span>
        } @else {
          <span
            class="money-panel__val"
            [class.money-panel__val--negative]="calcResult.grossProfit < 0"
          >
            {{ calcResult.grossProfit | taka }}
          </span>
        }
      </div>
    }
  </div>
</div>
`, styles: ["/* src/app/pages/sales-case/case-money-panel/case-money-panel.component.scss */\n.money-panel {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.money-panel__fields {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.money-panel__row-2 {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n@media (max-width: 639px) {\n  .money-panel__row-2 {\n    grid-template-columns: 1fr;\n  }\n}\n.money-panel__charge-box,\n.money-panel__special-box {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n}\n.money-panel__charge-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.money-panel__label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.money-panel__mode-group {\n  display: inline-flex;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  overflow: hidden;\n  background: var(--color-surface);\n}\n.money-panel__mode-btn {\n  border: 0;\n  border-right: var(--border-width) solid var(--color-border);\n  background: transparent;\n  padding: 6px 10px;\n  min-height: 32px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-muted);\n  cursor: pointer;\n}\n.money-panel__mode-btn:last-child {\n  border-right: 0;\n}\n.money-panel__mode-btn--active {\n  background: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.money-panel__checkbox {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n  min-height: 32px;\n}\n.money-panel__summary {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  padding: var(--space-4);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n}\n.money-panel__summary-title {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.money-panel__line {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-3);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.money-panel__line--muted {\n  color: var(--color-muted);\n}\n.money-panel__line--total {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.money-panel__line--profit {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.money-panel__divider {\n  border-top: var(--border-width) solid var(--color-border);\n  margin: var(--space-1) 0;\n}\n.money-panel__val {\n  font-variant-numeric: tabular-nums;\n  text-align: right;\n}\n.money-panel__val--negative {\n  color: var(--color-danger);\n}\n.money-panel__val--unknown {\n  color: var(--color-muted);\n  font-weight: 400;\n}\n/*# sourceMappingURL=case-money-panel.component.css.map */\n"] }]
  }], null, { moneyGroup: [{
    type: Input,
    args: [{ required: true }]
  }], calcResult: [{
    type: Input,
    args: [{ required: true }]
  }], hospitalHasSpecialDiscount: [{
    type: Input
  }], canSeeProfit: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CaseMoneyPanelComponent, { className: "CaseMoneyPanelComponent", filePath: "src/app/pages/sales-case/case-money-panel/case-money-panel.component.ts", lineNumber: 23 });
})();

// src/app/pages/sales-case/sales-case-entry/sales-case-entry.component.ts
var _c02 = () => ({ standalone: true });
var _forTrack03 = ($index, $item) => $item._id;
function SalesCaseEntryComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 8);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_5_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCase());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275text(2, " Save case ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
  }
}
function SalesCaseEntryComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "span");
    \u0275\u0275text(2, "Unsaved draft restored from this session.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 9);
    \u0275\u0275listener("click", function SalesCaseEntryComponent_Conditional_6_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.discardDraft());
    });
    \u0275\u0275text(4, " Discard draft ");
    \u0275\u0275elementEnd()();
  }
}
function SalesCaseEntryComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.AlertIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.saveError());
  }
}
function SalesCaseEntryComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1, "Loading case form...");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "nav", 10)(1, "button", 16);
    \u0275\u0275listener("click", function SalesCaseEntryComponent_Conditional_9_Conditional_0_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStep(1));
    });
    \u0275\u0275text(2, " 1. Details ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 16);
    \u0275\u0275listener("click", function SalesCaseEntryComponent_Conditional_9_Conditional_0_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStep(2));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 16);
    \u0275\u0275listener("click", function SalesCaseEntryComponent_Conditional_9_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goToStep(3));
    });
    \u0275\u0275text(6, " 3. Money ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classProp("case-entry__step-tab--active", ctx_r1.currentStep() === 1);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("case-entry__step-tab--active", ctx_r1.currentStep() === 2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" 2. Lots (", ctx_r1.linesArray.length, ") ");
    \u0275\u0275advance();
    \u0275\u0275classProp("case-entry__step-tab--active", ctx_r1.currentStep() === 3);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, " Patient name or ID is empty. You can still save this case; it will be listed in the missing-patient report. ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.AlertIcon)("size", 16);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_2_Conditional_23_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 33);
    \u0275\u0275listener("click", function SalesCaseEntryComponent_Conditional_9_Conditional_2_Conditional_23_For_2_Template_button_click_2_listener() {
      const tech_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeTechnician(tech_r8._id));
    });
    \u0275\u0275element(3, "lucide-icon", 3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tech_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", tech_r8.name, " ");
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Remove " + tech_r8.name);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.XIcon)("size", 14);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29);
    \u0275\u0275repeaterCreate(1, SalesCaseEntryComponent_Conditional_9_Conditional_2_Conditional_23_For_2_Template, 4, 4, "span", 32, _forTrack03);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.selectedTechnicians());
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 12)(1, "h2", 17);
    \u0275\u0275text(2, "1. Case details");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18);
    \u0275\u0275element(4, "app-date-input", 19)(5, "app-select", 20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 18);
    \u0275\u0275element(7, "app-input", 21)(8, "app-input", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(9, SalesCaseEntryComponent_Conditional_9_Conditional_2_Conditional_9_Template, 4, 2, "div", 23);
    \u0275\u0275elementStart(10, "div", 24)(11, "div", 25);
    \u0275\u0275element(12, "app-select", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "app-button", 2);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_2_Template_app_button_clicked_13_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openQuickAddDoctor());
    });
    \u0275\u0275element(14, "lucide-icon", 3);
    \u0275\u0275text(15, " Add doctor ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 27)(17, "div", 24)(18, "div", 25)(19, "app-select", 28);
    \u0275\u0275twoWayListener("ngModelChange", function SalesCaseEntryComponent_Conditional_9_Conditional_2_Template_app_select_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.pendingTechToAdd, $event) || (ctx_r1.pendingTechToAdd = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("valueChange", function SalesCaseEntryComponent_Conditional_9_Conditional_2_Template_app_select_valueChange_19_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addTechnician($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "app-button", 2);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_2_Template_app_button_clicked_20_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openQuickAddTechnician());
    });
    \u0275\u0275element(21, "lucide-icon", 3);
    \u0275\u0275text(22, " Quick add ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(23, SalesCaseEntryComponent_Conditional_9_Conditional_2_Conditional_23_Template, 3, 0, "div", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 18);
    \u0275\u0275element(25, "app-select", 30)(26, "app-input", 31);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("required", true)("error", ctx_r1.getHeaderError("date"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("options", ctx_r1.hospitalOptions())("error", ctx_r1.getHeaderError("hospital"));
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.missingPatientWarning() ? 9 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("required", true)("options", ctx_r1.doctorOptions())("error", ctx_r1.getHeaderError("doctor"));
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.UserPlusIcon)("size", 16);
    \u0275\u0275advance(5);
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.technicianOptions());
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.pendingTechToAdd);
    \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(20, _c02));
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.selectedTechnicians().length > 0 ? 23 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("options", ctx_r1.collectedByOptions);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Looking up scanned lot...");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "app-barcode-scanner", 41);
    \u0275\u0275listener("scanned", function SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_11_Template_app_barcode_scanner_scanned_1_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onBarcodeScanned($event));
    })("closed", function SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_11_Template_app_barcode_scanner_closed_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.scannerOpen.set(false));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_11_Conditional_2_Template, 2, 0, "p", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("autoStart", true)("stopOnScan", true);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.scanningLookup() ? 2 : -1);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_8_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const \u0275$index_150_r13 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeLine(\u0275$index_150_r13));
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.TrashIcon)("size", 16);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-select", 58);
    \u0275\u0275listener("valueChange", function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_11_Template_app_select_valueChange_0_listener() {
      \u0275\u0275restoreView(_r14);
      const \u0275$index_150_r13 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onVariantChange(\u0275$index_150_r13));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_15_0;
    const line_r15 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("allowEmpty", true)("options", ctx_r1.getVariantOptions((tmp_15_0 = line_r15.get("product")) == null ? null : tmp_15_0.value));
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 53);
    \u0275\u0275text(1, " Please select a lot for this line. ");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 39)(1, "div", 42)(2, "span", 43);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 44)(5, "span", 45);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "taka");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_8_Template, 2, 2, "button", 46);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 18)(10, "app-select", 47);
    \u0275\u0275listener("valueChange", function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Template_app_select_valueChange_10_listener() {
      const \u0275$index_150_r13 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onProductChange(\u0275$index_150_r13));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_11_Template, 1, 2, "app-select", 48);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 49)(13, "span", 50);
    \u0275\u0275text(14, " Lot number ");
    \u0275\u0275elementStart(15, "span", 51);
    \u0275\u0275text(16, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "app-case-lot-picker", 52);
    \u0275\u0275listener("lotSelected", function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Template_app_case_lot_picker_lotSelected_17_listener($event) {
      const \u0275$index_150_r13 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onLotSelected(\u0275$index_150_r13, $event));
    })("overrideChanged", function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Template_app_case_lot_picker_overrideChanged_17_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onOverrideChanged($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(18, SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Conditional_18_Template, 2, 0, "p", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 54);
    \u0275\u0275listener("keydown", function SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Template_div_keydown_19_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onLineInputKeydown($event));
    });
    \u0275\u0275element(20, "app-input", 55)(21, "app-input", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_20_0;
    let tmp_21_0;
    let tmp_22_0;
    let tmp_23_0;
    const line_r15 = ctx.$implicit;
    const \u0275$index_150_r13 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("formGroupName", \u0275$index_150_r13);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Line ", \u0275$index_150_r13 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 22, ctx_r1.lineTotal(\u0275$index_150_r13)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.linesArray.length > 1 ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("options", ctx_r1.productOptions())("error", ctx_r1.getLineError(\u0275$index_150_r13, "product"));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hasVariants((tmp_20_0 = line_r15.get("product")) == null ? null : tmp_20_0.value) ? 11 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("productId", (tmp_21_0 = line_r15.get("product")) == null ? null : tmp_21_0.value)("variantId", ((tmp_22_0 = line_r15.get("variant")) == null ? null : tmp_22_0.value) || null)("selectedLotId", (tmp_23_0 = line_r15.get("lot")) == null ? null : tmp_23_0.value)("allowExpiredOverride", ctx_r1.allowExpiredOverride())("overrideReason", ctx_r1.overrideReason());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.getLineError(\u0275$index_150_r13, "lot") ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("min", 1)("step", 1)("required", true)("error", ctx_r1.getLineError(\u0275$index_150_r13, "quantity"));
    \u0275\u0275advance();
    \u0275\u0275property("min", 0)("step", 1)("required", true)("error", ctx_r1.getLineError(\u0275$index_150_r13, "unitPrice"));
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 40);
    \u0275\u0275text(1, "Tip: Press Enter inside quantity or unit price to add another line.");
    \u0275\u0275elementEnd();
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 13)(1, "div", 34)(2, "h2", 17);
    \u0275\u0275text(3, "2. Products & lots");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 35)(5, "app-button", 36);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_3_Template_app_button_clicked_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleScanner());
    });
    \u0275\u0275element(6, "lucide-icon", 3);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "app-button", 36);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_3_Template_app_button_clicked_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addLine());
    });
    \u0275\u0275element(9, "lucide-icon", 3);
    \u0275\u0275text(10, " Add line ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(11, SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_11_Template, 3, 3, "div", 37);
    \u0275\u0275elementStart(12, "div", 38);
    \u0275\u0275repeaterCreate(13, SalesCaseEntryComponent_Conditional_9_Conditional_3_For_14_Template, 22, 24, "div", 39, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, SalesCaseEntryComponent_Conditional_9_Conditional_3_Conditional_15_Template, 2, 0, "p", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("img", ctx_r1.QrCodeIcon)("size", 15);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.scannerOpen() ? "Close scanner" : "Scan barcode", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.scannerOpen() ? 11 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.linesArray.controls);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.isMobile() ? 15 : -1);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 7)(1, "h2", 17);
    \u0275\u0275text(2, "3. Money & summary");
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "app-case-money-panel", 59);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("moneyGroup", ctx_r1.moneyGroup)("calcResult", ctx_r1.calcResult())("hospitalHasSpecialDiscount", ctx_r1.Boolean((tmp_4_0 = ctx_r1.selectedHospital()) == null ? null : tmp_4_0.hasSpecialDiscount))("canSeeProfit", ctx_r1.canSeeProfit());
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "app-button", 2);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_5_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.goBack());
    });
    \u0275\u0275text(2, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-button", 60);
    \u0275\u0275element(4, "lucide-icon", 3);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.editId() ? "Update case" : "Save case", " ");
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 2);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_6_Conditional_2_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.prevStep());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275text(2, " Back ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.ChevronLeftIcon)("size", 16);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 2);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_6_Conditional_3_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r19);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.nextStep());
    });
    \u0275\u0275text(1, " Next ");
    \u0275\u0275element(2, "lucide-icon", 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.ChevronRightIcon)("size", 16);
  }
}
function SalesCaseEntryComponent_Conditional_9_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 15)(1, "div", 61);
    \u0275\u0275conditionalCreate(2, SalesCaseEntryComponent_Conditional_9_Conditional_6_Conditional_2_Template, 3, 2, "app-button", 62);
    \u0275\u0275conditionalCreate(3, SalesCaseEntryComponent_Conditional_9_Conditional_6_Conditional_3_Template, 3, 2, "app-button", 62);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 63)(5, "div", 64)(6, "span", 65);
    \u0275\u0275text(7, "Office");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 66);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "app-button", 8);
    \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Conditional_9_Conditional_6_Template_app_button_clicked_11_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.saveCase());
    });
    \u0275\u0275element(12, "lucide-icon", 3);
    \u0275\u0275text(13, " Save ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.currentStep() > 1 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.currentStep() < 3 ? 3 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 6, ctx_r1.calcResult().officeAmount));
    \u0275\u0275advance(2);
    \u0275\u0275property("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.SaveIcon)("size", 16);
  }
}
function SalesCaseEntryComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, SalesCaseEntryComponent_Conditional_9_Conditional_0_Template, 7, 7, "nav", 10);
    \u0275\u0275elementStart(1, "form", 11);
    \u0275\u0275listener("ngSubmit", function SalesCaseEntryComponent_Conditional_9_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.saveCase());
    });
    \u0275\u0275conditionalCreate(2, SalesCaseEntryComponent_Conditional_9_Conditional_2_Template, 27, 21, "section", 12);
    \u0275\u0275conditionalCreate(3, SalesCaseEntryComponent_Conditional_9_Conditional_3_Template, 16, 7, "section", 13);
    \u0275\u0275conditionalCreate(4, SalesCaseEntryComponent_Conditional_9_Conditional_4_Template, 4, 4, "section", 7);
    \u0275\u0275conditionalCreate(5, SalesCaseEntryComponent_Conditional_9_Conditional_5_Template, 6, 4, "div", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, SalesCaseEntryComponent_Conditional_9_Conditional_6_Template, 14, 8, "div", 15);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.isMobile() ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r1.form);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isMobile() || ctx_r1.currentStep() === 1 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isMobile() || ctx_r1.currentStep() === 2 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isMobile() || ctx_r1.currentStep() === 3 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.isMobile() ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.isMobile() ? 6 : -1);
  }
}
var SalesCaseEntryComponent = class _SalesCaseEntryComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.salesCaseService = inject(SalesCaseService);
    this.quotationService = inject(QuotationService);
    this.hospitalService = inject(HospitalService);
    this.doctorService = inject(DoctorService);
    this.technicianService = inject(TechnicianService);
    this.productService = inject(ProductService);
    this.stockService = inject(StockService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.PlusIcon = Plus;
    this.TrashIcon = Trash2;
    this.SaveIcon = Save;
    this.QrCodeIcon = QrCode;
    this.UserPlusIcon = UserPlus;
    this.AlertIcon = TriangleAlert;
    this.ChevronLeftIcon = ChevronLeft;
    this.ChevronRightIcon = ChevronRight;
    this.XIcon = X;
    this.editId = signal(null, ...ngDevMode ? [{ debugName: "editId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(true, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saving = signal(false, ...ngDevMode ? [{ debugName: "saving" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.saveError = signal("", ...ngDevMode ? [{ debugName: "saveError" }] : (
      /* istanbul ignore next */
      []
    ));
    this.draftRestored = signal(false, ...ngDevMode ? [{ debugName: "draftRestored" }] : (
      /* istanbul ignore next */
      []
    ));
    this.currentStep = signal(1, ...ngDevMode ? [{ debugName: "currentStep" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isMobile = signal(false, ...ngDevMode ? [{ debugName: "isMobile" }] : (
      /* istanbul ignore next */
      []
    ));
    this.scannerOpen = signal(false, ...ngDevMode ? [{ debugName: "scannerOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.scanningLookup = signal(false, ...ngDevMode ? [{ debugName: "scanningLookup" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hospitals = signal([], ...ngDevMode ? [{ debugName: "hospitals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.doctors = signal([], ...ngDevMode ? [{ debugName: "doctors" }] : (
      /* istanbul ignore next */
      []
    ));
    this.technicians = signal([], ...ngDevMode ? [{ debugName: "technicians" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.variantsByProduct = signal({}, ...ngDevMode ? [{ debugName: "variantsByProduct" }] : (
      /* istanbul ignore next */
      []
    ));
    this.lineMeta = signal([{}], ...ngDevMode ? [{ debugName: "lineMeta" }] : (
      /* istanbul ignore next */
      []
    ));
    this.allowExpiredOverride = signal(false, ...ngDevMode ? [{ debugName: "allowExpiredOverride" }] : (
      /* istanbul ignore next */
      []
    ));
    this.overrideReason = signal("", ...ngDevMode ? [{ debugName: "overrideReason" }] : (
      /* istanbul ignore next */
      []
    ));
    this.calcTick = signal(0, ...ngDevMode ? [{ debugName: "calcTick" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pendingTechToAdd = "";
    this.collectedByOptions = [
      { label: "Company", value: "company" },
      { label: "Technician", value: "technician" },
      { label: "Doctor", value: "doctor" },
      { label: "Hospital", value: "hospital" }
    ];
    this.form = this.fb.group({
      header: this.fb.nonNullable.group({
        date: [this.todayIsoDate(), [Validators.required]],
        hospital: ["", [Validators.required]],
        patientName: [""],
        patientId: [""],
        doctor: ["", [Validators.required]],
        technicians: [[]],
        collectedBy: ["company", [Validators.required]],
        note: [""]
      }),
      lines: this.fb.array([this.createLineGroup()]),
      money: this.fb.nonNullable.group({
        doctorDiscount: [0, [Validators.min(0)]],
        patientPartyLess: [0, [Validators.min(0)]],
        hospitalChargeMode: ["percent"],
        hospitalChargeValue: [0, [Validators.min(0)]],
        specialDiscountEnabled: [false],
        specialDiscountPercent: [0, [Validators.min(0), Validators.max(100)]],
        doctorPay: [0, [Validators.min(0)]],
        technicianPay: [0, [Validators.min(0)]]
      })
    });
    this.canSeeProfit = computed(() => this.permissionService.canSeeProfit(), ...ngDevMode ? [{ debugName: "canSeeProfit" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hospitalOptions = computed(() => this.hospitals().map((h) => ({
      label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
      value: h._id
    })), ...ngDevMode ? [{ debugName: "hospitalOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedHospital = computed(() => {
      this.calcTick();
      const id = this.headerGroup.controls.hospital.value;
      return this.hospitals().find((h) => h._id === id) ?? null;
    }, ...ngDevMode ? [{ debugName: "selectedHospital" }] : (
      /* istanbul ignore next */
      []
    ));
    this.doctorOptions = computed(() => {
      this.calcTick();
      const hospitalId = this.headerGroup.controls.hospital.value;
      const allDoctors = this.doctors();
      if (!hospitalId) {
        return allDoctors.map((d) => ({
          label: `${d.title} ${d.name}`.trim(),
          value: d._id
        }));
      }
      const matching = [];
      const others = [];
      for (const doc of allDoctors) {
        const linked = (doc.hospitals ?? []).some((h) => typeof h === "string" ? h === hospitalId : h._id === hospitalId);
        if (linked) {
          matching.push(doc);
        } else {
          others.push(doc);
        }
      }
      return [...matching, ...others].map((d) => ({
        label: `${d.title} ${d.name}`.trim(),
        value: d._id
      }));
    }, ...ngDevMode ? [{ debugName: "doctorOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.technicianOptions = computed(() => {
      this.calcTick();
      const selectedIds = new Set(this.headerGroup.controls.technicians.value);
      return this.technicians().filter((t) => !selectedIds.has(t._id)).map((t) => ({
        label: t.phone ? `${t.name} (${t.phone})` : t.name,
        value: t._id
      }));
    }, ...ngDevMode ? [{ debugName: "technicianOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedTechnicians = computed(() => {
      this.calcTick();
      const selectedIds = this.headerGroup.controls.technicians.value;
      const map = new Map(this.technicians().map((t) => [t._id, t]));
      return selectedIds.map((id) => map.get(id)).filter((t) => Boolean(t));
    }, ...ngDevMode ? [{ debugName: "selectedTechnicians" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productOptions = computed(() => this.products().map((p) => ({
      label: p.code ? `${p.name} (${p.code})` : p.name,
      value: p._id
    })), ...ngDevMode ? [{ debugName: "productOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.missingPatientWarning = computed(() => {
      this.calcTick();
      const name = (this.headerGroup.controls.patientName.value || "").trim();
      const pid = (this.headerGroup.controls.patientId.value || "").trim();
      return !name || !pid;
    }, ...ngDevMode ? [{ debugName: "missingPatientWarning" }] : (
      /* istanbul ignore next */
      []
    ));
    this.calcResult = computed(() => {
      this.calcTick();
      const rawMoney = this.moneyGroup.getRawValue();
      const metas = this.lineMeta();
      const lines = this.linesArray.controls.map((group, idx) => ({
        quantity: Number(group.get("quantity")?.value ?? 0),
        unitPrice: Number(group.get("unitPrice")?.value ?? 0),
        lotUnitCost: metas[idx]?.lotUnitCost ?? null
      }));
      return calculateCase({
        lines,
        doctorDiscount: Number(rawMoney.doctorDiscount ?? 0),
        patientPartyLess: Number(rawMoney.patientPartyLess ?? 0),
        hospitalCharge: {
          mode: rawMoney.hospitalChargeMode,
          value: Number(rawMoney.hospitalChargeValue ?? 0)
        },
        specialDiscount: {
          enabled: Boolean(rawMoney.specialDiscountEnabled),
          percent: Number(rawMoney.specialDiscountPercent ?? 0)
        },
        doctorPay: Number(rawMoney.doctorPay ?? 0),
        technicianPay: Number(rawMoney.technicianPay ?? 0)
      });
    }, ...ngDevMode ? [{ debugName: "calcResult" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  get headerGroup() {
    return this.form.controls.header;
  }
  get linesArray() {
    return this.form.controls.lines;
  }
  get moneyGroup() {
    return this.form.controls.money;
  }
  get draftStorageKey() {
    return `him_sales_case_draft_${this.editId() || "new"}`;
  }
  ngOnInit() {
    this.setupViewportListener();
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.editId.set(id);
    }
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.calcTick.update((v) => v + 1);
      if (!this.loading() && !this.saving()) {
        this.saveDraftToSession();
      }
    });
    this.headerGroup.controls.hospital.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((hospitalId) => {
      if (!this.loading() && hospitalId) {
        this.applyHospitalDefaults(hospitalId);
      }
    });
    this.headerGroup.controls.doctor.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((doctorId) => {
      if (!this.loading() && doctorId) {
        this.applyDoctorDefaultPay(doctorId);
      }
    });
    this.loadReferenceData();
  }
  setupViewportListener() {
    if (typeof window === "undefined" || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia("(max-width: 767px)");
    this.isMobile.set(mq.matches);
    const handler = (e) => this.isMobile.set(e.matches);
    mq.addEventListener("change", handler);
    this.destroyRef.onDestroy(() => mq.removeEventListener("change", handler));
  }
  loadReferenceData() {
    this.loading.set(true);
    forkJoin({
      hospitals: this.hospitalService.getAllHospitals({
        isActive: true,
        pageSize: 200
      }),
      doctors: this.doctorService.getAllDoctors({
        isActive: true,
        pageSize: 300
      }),
      technicians: this.technicianService.getAllTechnicians({
        isActive: true,
        pageSize: 200
      }),
      products: this.productService.getAllProducts({
        isActive: true,
        pageSize: 500
      })
    }).subscribe({
      next: ({ hospitals, doctors, technicians, products }) => {
        this.hospitals.set(hospitals.data ?? []);
        this.doctors.set(doctors.data ?? []);
        this.technicians.set(technicians.data ?? []);
        this.products.set(products.data ?? []);
        const id = this.editId();
        const quotationId = this.route.snapshot.queryParamMap.get("quotationId") || "";
        if (id) {
          this.loadExistingCase(id);
        } else if (quotationId) {
          this.loadFromQuotation(quotationId);
        } else {
          this.restoreDraftFromSession();
          this.loading.set(false);
          this.calcTick.update((v) => v + 1);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load reference data. Please refresh.");
      }
    });
  }
  loadFromQuotation(quotationId) {
    this.quotationService.convertToCaseDraft(quotationId).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const draft = res.data;
          this.headerGroup.patchValue({
            date: draft.date ? draft.date.slice(0, 10) : this.todayIsoDate(),
            hospital: draft.hospital ?? "",
            patientName: draft.patientName ?? "",
            patientId: draft.patientId ?? "",
            doctor: draft.doctor ?? "",
            technicians: [],
            note: draft.note ?? ""
          });
          this.linesArray.clear();
          const metas = [];
          for (const line of draft.lines ?? []) {
            this.linesArray.push(this.createLineGroup({
              product: line.product,
              variant: line.variant ?? "",
              lot: "",
              quantity: line.quantity,
              unitPrice: line.unitPrice
            }));
            metas.push({});
            if (line.product) {
              this.loadVariantsForProduct(line.product);
            }
          }
          if (this.linesArray.length === 0) {
            this.linesArray.push(this.createLineGroup());
            metas.push({});
          }
          this.lineMeta.set(metas);
          this.uiService.info(`Prefilled from quotation ${draft.quotationNo}. Select lots for each line.`);
        } else {
          this.uiService.error(res.message || "Could not convert quotation.");
        }
        this.loading.set(false);
        this.calcTick.update((v) => v + 1);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load quotation draft.");
      }
    });
  }
  loadExistingCase(id) {
    this.salesCaseService.getSalesCaseById(id).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.populateFromCase(res.data);
          this.restoreDraftFromSession();
        } else {
          this.uiService.error(res.message || "Could not load case.");
        }
        this.loading.set(false);
        this.calcTick.update((v) => v + 1);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load case details.");
      }
    });
  }
  populateFromCase(item) {
    const hospitalId = typeof item.hospital === "string" ? item.hospital : item.hospital?._id;
    const doctorId = typeof item.doctor === "string" ? item.doctor : item.doctor?._id;
    const techIds = (item.technicians ?? []).map((t) => typeof t.technician === "string" ? t.technician : t.technician._id);
    this.headerGroup.patchValue({
      date: item.date ? item.date.slice(0, 10) : this.todayIsoDate(),
      hospital: hospitalId ?? "",
      patientName: item.patientName ?? "",
      patientId: item.patientId ?? "",
      doctor: doctorId ?? "",
      technicians: techIds,
      collectedBy: item.collectedBy ?? "company",
      note: item.note ?? ""
    });
    this.linesArray.clear();
    const metas = [];
    for (const line of item.lines ?? []) {
      const productId = typeof line.product === "string" ? line.product : line.product._id;
      const variantId = line.variant ? typeof line.variant === "string" ? line.variant : line.variant._id : "";
      const lotId = typeof line.lot === "string" ? line.lot : line.lot._id;
      this.linesArray.push(this.createLineGroup({
        product: productId,
        variant: variantId,
        lot: lotId,
        quantity: line.quantity,
        unitPrice: line.unitPrice
      }));
      metas.push({
        lotNumber: line.lotNumber,
        lotUnitCost: line.lotUnitCost ?? null
      });
      if (productId) {
        this.loadVariantsForProduct(productId);
      }
    }
    if (this.linesArray.length === 0) {
      this.linesArray.push(this.createLineGroup());
      metas.push({});
    }
    this.lineMeta.set(metas);
    this.moneyGroup.patchValue({
      doctorDiscount: item.doctorDiscount ?? 0,
      patientPartyLess: item.patientPartyLess ?? 0,
      hospitalChargeMode: item.hospitalCharge?.mode ?? "percent",
      hospitalChargeValue: item.hospitalCharge?.value ?? 0,
      specialDiscountEnabled: Boolean(item.specialDiscount?.enabled),
      specialDiscountPercent: item.specialDiscount?.percent ?? 0,
      doctorPay: item.doctorPay ?? 0,
      technicianPay: item.technicianPay ?? 0
    });
    this.allowExpiredOverride.set(Boolean(item.allowExpiredOverride));
    this.overrideReason.set(item.overrideReason ?? "");
  }
  applyHospitalDefaults(hospitalId) {
    const hospital = this.hospitals().find((h) => h._id === hospitalId);
    if (!hospital) {
      return;
    }
    this.moneyGroup.patchValue({
      hospitalChargeMode: hospital.defaultChargeType ?? "percent",
      hospitalChargeValue: hospital.defaultChargeValue ?? 0,
      specialDiscountEnabled: Boolean(hospital.hasSpecialDiscount),
      specialDiscountPercent: hospital.hasSpecialDiscount ? hospital.specialDiscountPercent ?? 0 : 0,
      doctorPay: hospital.defaultDoctorPay ?? 0,
      technicianPay: hospital.defaultTechnicianPay ?? 0
    });
  }
  applyDoctorDefaultPay(doctorId) {
    const doctor = this.doctors().find((d) => d._id === doctorId);
    if (doctor && doctor.defaultCommission > 0) {
      this.moneyGroup.patchValue({ doctorPay: doctor.defaultCommission });
    }
  }
  createLineGroup(initial) {
    return this.fb.nonNullable.group({
      product: [initial?.product ?? "", [Validators.required]],
      variant: [initial?.variant ?? ""],
      lot: [initial?.lot ?? "", [Validators.required]],
      quantity: [
        initial?.quantity ?? 1,
        [Validators.required, Validators.min(1)]
      ],
      unitPrice: [
        initial?.unitPrice ?? 0,
        [Validators.required, Validators.min(0)]
      ]
    });
  }
  addLine() {
    this.linesArray.push(this.createLineGroup());
    this.lineMeta.update((m) => [...m, {}]);
    this.calcTick.update((v) => v + 1);
  }
  removeLine(index) {
    if (this.linesArray.length <= 1) {
      return;
    }
    this.linesArray.removeAt(index);
    this.lineMeta.update((m) => m.filter((_, i) => i !== index));
    this.calcTick.update((v) => v + 1);
  }
  onProductChange(index) {
    const group = this.linesArray.at(index);
    const productId = group.get("product")?.value;
    const product = this.products().find((p) => p._id === productId);
    group.patchValue({
      variant: "",
      lot: "",
      unitPrice: product?.defaultSellingPrice ?? 0
    });
    this.updateLineMeta(index, {});
    if (productId) {
      this.loadVariantsForProduct(productId);
    }
  }
  onVariantChange(index) {
    const group = this.linesArray.at(index);
    group.patchValue({ lot: "" });
    this.updateLineMeta(index, {});
  }
  onLotSelected(index, lot) {
    const group = this.linesArray.at(index);
    group.patchValue({ lot: lot._id });
    this.updateLineMeta(index, {
      lotNumber: lot.lotNumber,
      availableQty: lot.availableQty,
      lotUnitCost: lot.landedUnitCost ?? null
    });
    this.calcTick.update((v) => v + 1);
  }
  onOverrideChanged(event) {
    this.allowExpiredOverride.set(event.allowExpiredOverride);
    this.overrideReason.set(event.overrideReason);
    this.saveDraftToSession();
  }
  getVariantOptions(productId) {
    if (!productId) {
      return [];
    }
    const variants = this.variantsByProduct()[productId] ?? [];
    return variants.map((v) => ({
      label: v.sizeLabel || v.sku || "Variant",
      value: v._id
    }));
  }
  hasVariants(productId) {
    if (!productId) {
      return false;
    }
    return (this.variantsByProduct()[productId] ?? []).length > 0;
  }
  loadVariantsForProduct(productId) {
    if (this.variantsByProduct()[productId]) {
      return;
    }
    this.productService.getVariantsByProduct(productId, { isActive: true, pageSize: 100 }).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.variantsByProduct.update((map) => __spreadProps(__spreadValues({}, map), {
            [productId]: res.data ?? []
          }));
        }
      }
    });
  }
  updateLineMeta(index, meta) {
    this.lineMeta.update((list) => {
      const next = [...list];
      next[index] = meta;
      return next;
    });
  }
  onLineInputKeydown(event) {
    if (event.key === "Enter" && !this.isMobile()) {
      event.preventDefault();
      this.addLine();
    }
  }
  addTechnician(techId) {
    if (!techId) {
      return;
    }
    const current = this.headerGroup.controls.technicians.value;
    if (!current.includes(techId)) {
      this.headerGroup.controls.technicians.setValue([...current, techId]);
    }
    this.pendingTechToAdd = "";
  }
  removeTechnician(techId) {
    const current = this.headerGroup.controls.technicians.value;
    this.headerGroup.controls.technicians.setValue(current.filter((id) => id !== techId));
  }
  openQuickAddDoctor() {
    const ref = this.dialog.open(QuickAddDoctorComponent, {
      width: "440px",
      maxWidth: "95vw",
      data: {
        hospitalId: this.headerGroup.controls.hospital.value || void 0
      }
    });
    ref.afterClosed().subscribe((created) => {
      if (created?._id) {
        this.doctors.update((list) => [created, ...list]);
        this.headerGroup.controls.doctor.setValue(created._id);
      }
    });
  }
  openQuickAddTechnician() {
    const ref = this.dialog.open(QuickAddTechnicianComponent, {
      width: "420px",
      maxWidth: "95vw"
    });
    ref.afterClosed().subscribe((created) => {
      if (created?._id) {
        this.technicians.update((list) => [created, ...list]);
        this.addTechnician(created._id);
      }
    });
  }
  toggleScanner() {
    this.scannerOpen.update((v) => !v);
  }
  onBarcodeScanned(code) {
    const trimmed = (code || "").trim();
    if (!trimmed) {
      return;
    }
    this.scanningLookup.set(true);
    this.stockService.getAllLots({ search: trimmed, onlyInStock: true, pageSize: 20 }).subscribe({
      next: (res) => {
        this.scanningLookup.set(false);
        const lots = res.data ?? [];
        const exact = lots.find((l) => l.lotNumber === trimmed || l.barcode === trimmed || l.lotFields?.barcode === trimmed);
        const matched = exact ?? (lots.length === 1 ? lots[0] : null);
        if (!matched) {
          this.uiService.info(`No in-stock lot matched "${trimmed}".`);
          return;
        }
        this.applyScannedLot(matched);
        this.scannerOpen.set(false);
        this.uiService.success(`Selected lot ${matched.lotNumber}.`);
      },
      error: () => {
        this.scanningLookup.set(false);
        this.uiService.error("Could not look up scanned barcode.");
      }
    });
  }
  applyScannedLot(lot) {
    const productId = typeof lot.product === "string" ? lot.product : lot.product._id;
    const variantId = lot.variant ? typeof lot.variant === "string" ? lot.variant : lot.variant._id : "";
    const product = this.products().find((p) => p._id === productId);
    const unitPrice = product?.defaultSellingPrice ?? 0;
    if (productId) {
      this.loadVariantsForProduct(productId);
    }
    let targetIndex = this.linesArray.controls.findIndex((g) => !g.get("product")?.value && !g.get("lot")?.value);
    if (targetIndex === -1) {
      this.addLine();
      targetIndex = this.linesArray.length - 1;
    }
    this.linesArray.at(targetIndex).patchValue({
      product: productId,
      variant: variantId,
      lot: lot._id,
      quantity: 1,
      unitPrice
    });
    this.updateLineMeta(targetIndex, {
      lotNumber: lot.lotNumber,
      availableQty: lot.balance ?? lot.currentQty,
      lotUnitCost: lot.landedUnitCost ?? null
    });
    this.calcTick.update((v) => v + 1);
  }
  goToStep(step) {
    if (step > 1 && this.headerGroup.invalid) {
      this.headerGroup.markAllAsTouched();
      this.submitted.set(true);
      this.uiService.error("Please select hospital and doctor first.");
      return;
    }
    if (step === 3 && this.linesArray.invalid) {
      this.linesArray.markAllAsTouched();
      this.submitted.set(true);
      this.uiService.error("Please complete at least one product and lot line.");
      return;
    }
    this.currentStep.set(step);
    this.saveDraftToSession();
  }
  nextStep() {
    const step = this.currentStep();
    if (step === 1) {
      this.goToStep(2);
    } else if (step === 2) {
      this.goToStep(3);
    }
  }
  prevStep() {
    const step = this.currentStep();
    if (step === 3) {
      this.currentStep.set(2);
    } else if (step === 2) {
      this.currentStep.set(1);
    }
  }
  saveCase() {
    this.submitted.set(true);
    this.saveError.set("");
    if (this.headerGroup.invalid) {
      this.headerGroup.markAllAsTouched();
      if (this.isMobile()) {
        this.currentStep.set(1);
      }
      this.saveError.set("Please select hospital and consultant doctor.");
      return;
    }
    if (this.linesArray.invalid || this.linesArray.length === 0) {
      this.linesArray.markAllAsTouched();
      if (this.isMobile()) {
        this.currentStep.set(2);
      }
      this.saveError.set("Please complete every line with product, lot, quantity, and price.");
      return;
    }
    const rawHeader = this.headerGroup.getRawValue();
    const rawMoney = this.moneyGroup.getRawValue();
    const payload = {
      date: rawHeader.date,
      hospital: rawHeader.hospital,
      patientName: rawHeader.patientName.trim() || void 0,
      patientId: rawHeader.patientId.trim() || void 0,
      doctor: rawHeader.doctor,
      technicians: rawHeader.technicians.map((id) => ({ technician: id })),
      collectedBy: rawHeader.collectedBy,
      note: rawHeader.note.trim() || void 0,
      lines: this.linesArray.controls.map((g) => ({
        product: g.get("product")?.value,
        variant: g.get("variant")?.value || null,
        lot: g.get("lot")?.value,
        quantity: Math.round(Number(g.get("quantity")?.value ?? 1)),
        unitPrice: Math.round(Number(g.get("unitPrice")?.value ?? 0))
      })),
      doctorDiscount: Math.round(Number(rawMoney.doctorDiscount ?? 0)),
      patientPartyLess: Math.round(Number(rawMoney.patientPartyLess ?? 0)),
      hospitalCharge: {
        mode: rawMoney.hospitalChargeMode,
        value: Number(rawMoney.hospitalChargeValue ?? 0)
      },
      specialDiscount: {
        enabled: Boolean(rawMoney.specialDiscountEnabled),
        percent: Boolean(rawMoney.specialDiscountEnabled) ? Number(rawMoney.specialDiscountPercent ?? 0) : 0
      },
      doctorPay: Math.round(Number(rawMoney.doctorPay ?? 0)),
      technicianPay: Math.round(Number(rawMoney.technicianPay ?? 0)),
      allowExpiredOverride: this.allowExpiredOverride() || void 0,
      overrideReason: this.allowExpiredOverride() ? this.overrideReason().trim() : void 0
    };
    this.saving.set(true);
    const request$ = this.editId() ? this.salesCaseService.updateSalesCase(this.editId(), payload) : this.salesCaseService.addSalesCase(payload);
    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.clearDraftFromSession();
          this.uiService.success(res.message || (this.editId() ? "Sales case updated." : "Sales case saved."));
          this.router.navigate(["/sales/cases"]);
        } else {
          this.saveError.set(res.message || "Could not save case. Your entries are still filled \u2014 please try again.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.saveError.set(err?.error?.message || "Connection lost or server error. Your entries are still filled \u2014 press Save again when ready.");
      }
    });
  }
  discardDraft() {
    this.clearDraftFromSession();
    this.draftRestored.set(false);
    this.allowExpiredOverride.set(false);
    this.overrideReason.set("");
    this.linesArray.clear();
    this.linesArray.push(this.createLineGroup());
    this.lineMeta.set([{}]);
    this.form.reset({
      header: {
        date: this.todayIsoDate(),
        hospital: "",
        patientName: "",
        patientId: "",
        doctor: "",
        technicians: [],
        collectedBy: "company",
        note: ""
      },
      money: {
        doctorDiscount: 0,
        patientPartyLess: 0,
        hospitalChargeMode: "percent",
        hospitalChargeValue: 0,
        specialDiscountEnabled: false,
        specialDiscountPercent: 0,
        doctorPay: 0,
        technicianPay: 0
      }
    });
    this.currentStep.set(1);
  }
  goBack() {
    this.router.navigate(["/sales/cases"]);
  }
  getHeaderError(controlName) {
    const ctrl = this.headerGroup.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      switch (controlName) {
        case "date":
          return "Please select a case date.";
        case "hospital":
          return "Please select a hospital.";
        case "doctor":
          return "Please select a consultant doctor.";
      }
    }
    return "Please check this field.";
  }
  getLineError(index, controlName) {
    const ctrl = this.linesArray.at(index)?.get(controlName);
    if (!ctrl?.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "Required";
    }
    if (ctrl.errors["min"]) {
      return controlName === "quantity" ? "Min 1" : "Min 0";
    }
    return "Invalid";
  }
  lineTotal(index) {
    const group = this.linesArray.at(index);
    const qty = Math.round(Number(group?.get("quantity")?.value ?? 0));
    const price = Math.round(Number(group?.get("unitPrice")?.value ?? 0));
    return Math.max(0, qty) * Math.max(0, price);
  }
  saveDraftToSession() {
    if (typeof sessionStorage === "undefined") {
      return;
    }
    try {
      const metas = this.lineMeta();
      const draft = {
        step: this.currentStep(),
        header: this.headerGroup.getRawValue(),
        lines: this.linesArray.controls.map((g, i) => ({
          product: g.get("product")?.value,
          variant: g.get("variant")?.value,
          lot: g.get("lot")?.value,
          quantity: Number(g.get("quantity")?.value ?? 1),
          unitPrice: Number(g.get("unitPrice")?.value ?? 0),
          meta: metas[i]
        })),
        money: this.moneyGroup.getRawValue(),
        allowExpiredOverride: this.allowExpiredOverride(),
        overrideReason: this.overrideReason()
      };
      sessionStorage.setItem(this.draftStorageKey, JSON.stringify(draft));
    } catch (e) {
    }
  }
  restoreDraftFromSession() {
    if (typeof sessionStorage === "undefined") {
      return;
    }
    try {
      const raw = sessionStorage.getItem(this.draftStorageKey);
      if (!raw) {
        return;
      }
      const draft = JSON.parse(raw);
      if (!draft?.header || !Array.isArray(draft.lines)) {
        return;
      }
      this.headerGroup.patchValue(draft.header, { emitEvent: false });
      this.linesArray.clear({ emitEvent: false });
      const metas = [];
      for (const line of draft.lines) {
        this.linesArray.push(this.createLineGroup(line), { emitEvent: false });
        metas.push(line.meta ?? {});
        if (line.product) {
          this.loadVariantsForProduct(line.product);
        }
      }
      if (this.linesArray.length === 0) {
        this.linesArray.push(this.createLineGroup(), { emitEvent: false });
        metas.push({});
      }
      this.lineMeta.set(metas);
      this.moneyGroup.patchValue(draft.money, { emitEvent: false });
      this.allowExpiredOverride.set(Boolean(draft.allowExpiredOverride));
      this.overrideReason.set(draft.overrideReason ?? "");
      if (draft.step === 1 || draft.step === 2 || draft.step === 3) {
        this.currentStep.set(draft.step);
      }
      this.draftRestored.set(true);
    } catch (e) {
    }
  }
  clearDraftFromSession() {
    if (typeof sessionStorage === "undefined") {
      return;
    }
    try {
      sessionStorage.removeItem(this.draftStorageKey);
    } catch (e) {
    }
  }
  todayIsoDate() {
    const now = /* @__PURE__ */ new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  static {
    this.\u0275fac = function SalesCaseEntryComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SalesCaseEntryComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SalesCaseEntryComponent, selectors: [["app-sales-case-entry"]], decls: 10, vars: 7, consts: [[1, "case-entry"], ["subtitle", "Record a procedure, pick lots by earliest expiry, and review live case totals.", 3, "title"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary", 3, "loading"], [1, "case-entry__banner", "case-entry__banner--info"], ["role", "alert", 1, "case-entry__banner", "case-entry__banner--error"], [1, "case-entry__card"], ["variant", "primary", 3, "clicked", "loading"], ["type", "button", 1, "case-entry__link-btn", 3, "click"], ["aria-label", "Case entry steps", 1, "case-entry__steps"], [1, "case-entry__form", 3, "ngSubmit", "formGroup"], ["formGroupName", "header", 1, "case-entry__card"], ["formArrayName", "lines", 1, "case-entry__card"], [1, "case-entry__desktop-footer"], [1, "case-entry__sticky-bar"], ["type", "button", 1, "case-entry__step-tab", 3, "click"], [1, "case-entry__section-title"], [1, "case-entry__grid-2"], ["label", "Case date", "formControlName", "date", 3, "required", "error"], ["label", "Hospital", "placeholder", "Select hospital", "formControlName", "hospital", 3, "required", "options", "error"], ["label", "Patient name", "placeholder", "Optional (leave blank if unknown)", "formControlName", "patientName"], ["label", "Patient ID", "placeholder", "Optional", "formControlName", "patientId"], [1, "case-entry__banner", "case-entry__banner--warn"], [1, "case-entry__field-with-action"], [1, "case-entry__field-grow"], ["label", "Consultant doctor", "placeholder", "Select doctor", "formControlName", "doctor", 3, "required", "options", "error"], [1, "case-entry__tech-block"], ["label", "Technicians", "placeholder", "Add technician...", 3, "ngModelChange", "valueChange", "allowEmpty", "options", "ngModel", "ngModelOptions"], [1, "case-entry__chips"], ["label", "Collected by", "formControlName", "collectedBy", 3, "required", "options"], ["label", "Note", "placeholder", "Optional case note", "formControlName", "note"], [1, "case-entry__chip"], ["type", "button", 1, "case-entry__chip-remove", 3, "click"], [1, "case-entry__section-header"], [1, "case-entry__section-actions"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "case-entry__scanner-wrap"], [1, "case-entry__lines"], [1, "case-entry__line-card", 3, "formGroupName"], [1, "case-entry__hint"], ["title", "Scan lot barcode or QR", 3, "scanned", "closed", "autoStart", "stopOnScan"], [1, "case-entry__line-top"], [1, "case-entry__line-num"], [1, "case-entry__line-top-right"], [1, "case-entry__line-total"], ["type", "button", "aria-label", "Remove line", 1, "case-entry__icon-danger"], ["label", "Product", "placeholder", "Select product", "formControlName", "product", 3, "valueChange", "required", "options", "error"], ["label", "Size / Variant", "placeholder", "All sizes", "formControlName", "variant", 3, "allowEmpty", "options"], [1, "case-entry__lot-wrap"], [1, "case-entry__field-label"], [1, "case-entry__req"], [3, "lotSelected", "overrideChanged", "productId", "variantId", "selectedLotId", "allowExpiredOverride", "overrideReason"], ["role", "alert", 1, "case-entry__inline-error"], [1, "case-entry__grid-2", 3, "keydown"], ["label", "Quantity", "type", "number", "align", "right", "formControlName", "quantity", 3, "min", "step", "required", "error"], ["label", "Unit price (\u09F3)", "type", "number", "align", "right", "formControlName", "unitPrice", 3, "min", "step", "required", "error"], ["type", "button", "aria-label", "Remove line", 1, "case-entry__icon-danger", 3, "click"], ["label", "Size / Variant", "placeholder", "All sizes", "formControlName", "variant", 3, "valueChange", "allowEmpty", "options"], [3, "moneyGroup", "calcResult", "hospitalHasSpecialDiscount", "canSeeProfit"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "case-entry__sticky-nav"], ["variant", "secondary"], [1, "case-entry__sticky-save"], [1, "case-entry__sticky-total"], [1, "case-entry__sticky-label"], [1, "case-entry__sticky-amount"]], template: function SalesCaseEntryComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function SalesCaseEntryComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275text(4, " Back ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, SalesCaseEntryComponent_Conditional_5_Template, 3, 3, "app-button", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, SalesCaseEntryComponent_Conditional_6_Template, 5, 0, "div", 5);
        \u0275\u0275conditionalCreate(7, SalesCaseEntryComponent_Conditional_7_Template, 4, 3, "div", 6);
        \u0275\u0275conditionalCreate(8, SalesCaseEntryComponent_Conditional_8_Template, 2, 0, "div", 7)(9, SalesCaseEntryComponent_Conditional_9_Template, 7, 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("title", ctx.editId() ? "Edit sales case" : "New sales case");
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.isMobile() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.draftRestored() ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.saveError() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.loading() ? 8 : 9);
      }
    }, dependencies: [
      CommonModule,
      FormsModule,
      \u0275NgNoValidate,
      NgControlStatus,
      NgControlStatusGroup,
      RequiredValidator,
      NgModel,
      ReactiveFormsModule,
      FormGroupDirective,
      FormControlName,
      FormGroupName,
      FormArrayName,
      MatDialogModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      BarcodeScannerComponent,
      CaseLotPickerComponent,
      CaseMoneyPanelComponent,
      TakaPipe
    ], styles: ["\n.case-entry[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding-bottom: var(--space-6);\n}\n.case-entry__form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.case-entry__card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n}\n.case-entry__section-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.case-entry__section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.case-entry__section-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.case-entry__grid-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.case-entry__field-with-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: var(--space-2);\n}\n.case-entry__field-grow[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.case-entry__tech-block[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.case-entry__chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.case-entry__chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.case-entry__chip-remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border: 0;\n  background: transparent;\n  padding: 2px;\n  cursor: pointer;\n  color: var(--color-muted);\n}\n.case-entry__banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 13px;\n}\n.case-entry__banner--info[_ngcontent-%COMP%] {\n  background: var(--color-surface);\n  color: var(--color-ink);\n}\n.case-entry__banner--warn[_ngcontent-%COMP%] {\n  justify-content: flex-start;\n  border-color: var(--color-warning);\n  background: var(--color-page);\n  color: var(--color-warning);\n}\n.case-entry__banner--error[_ngcontent-%COMP%] {\n  justify-content: flex-start;\n  border-color: var(--color-danger);\n  background: var(--color-surface);\n  color: var(--color-danger);\n}\n.case-entry__link-btn[_ngcontent-%COMP%] {\n  border: 0;\n  background: none;\n  padding: 0;\n  color: var(--color-accent);\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.case-entry__lines[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.case-entry__line-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n}\n.case-entry__line-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.case-entry__line-num[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.case-entry__line-top-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.case-entry__line-total[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.case-entry__icon-danger[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  min-height: 32px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n}\n.case-entry__lot-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.case-entry__field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.case-entry__req[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.case-entry__inline-error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.case-entry__scanner-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.case-entry__hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.case-entry__desktop-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-3);\n}\n.case-entry__steps[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.case-entry__step-tab[_ngcontent-%COMP%] {\n  min-height: 44px;\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-muted);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.case-entry__step-tab--active[_ngcontent-%COMP%] {\n  border-color: var(--color-accent);\n  background: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.case-entry__sticky-bar[_ngcontent-%COMP%] {\n  position: sticky;\n  bottom: 0;\n  z-index: 15;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  margin: 0 calc(-1 * var(--space-3));\n  border-top: var(--border-width) solid var(--color-border);\n  background: var(--color-surface);\n}\n@media (max-width: 767px) {\n  .case-entry__icon-danger[_ngcontent-%COMP%] {\n    min-width: var(--touch-target-min);\n    min-height: var(--touch-target-min);\n  }\n}\n.case-entry__sticky-nav[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.case-entry__sticky-save[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  margin-left: auto;\n}\n.case-entry__sticky-total[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  line-height: 1.2;\n}\n.case-entry__sticky-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.case-entry__sticky-amount[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n@media (max-width: 767px) {\n  .case-entry[_ngcontent-%COMP%] {\n    padding-bottom: 72px;\n  }\n  .case-entry__grid-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .case-entry__field-with-action[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=sales-case-entry.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SalesCaseEntryComponent, [{
    type: Component,
    args: [{ selector: "app-sales-case-entry", standalone: true, imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      MatDialogModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      BarcodeScannerComponent,
      CaseLotPickerComponent,
      CaseMoneyPanelComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="case-entry">
  <app-page-header
    [title]="editId() ? 'Edit sales case' : 'New sales case'"
    subtitle="Record a procedure, pick lots by earliest expiry, and review live case totals."
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16"></lucide-icon>
      Back
    </app-button>
    @if (!isMobile()) {
      <app-button variant="primary" [loading]="saving()" (clicked)="saveCase()">
        <lucide-icon [img]="SaveIcon" [size]="16"></lucide-icon>
        Save case
      </app-button>
    }
  </app-page-header>

  @if (draftRestored()) {
    <div class="case-entry__banner case-entry__banner--info">
      <span>Unsaved draft restored from this session.</span>
      <button type="button" class="case-entry__link-btn" (click)="discardDraft()">
        Discard draft
      </button>
    </div>
  }

  @if (saveError()) {
    <div class="case-entry__banner case-entry__banner--error" role="alert">
      <lucide-icon [img]="AlertIcon" [size]="16"></lucide-icon>
      <span>{{ saveError() }}</span>
    </div>
  }

  @if (loading()) {
    <div class="case-entry__card">Loading case form...</div>
  } @else {
    @if (isMobile()) {
      <nav class="case-entry__steps" aria-label="Case entry steps">
        <button
          type="button"
          class="case-entry__step-tab"
          [class.case-entry__step-tab--active]="currentStep() === 1"
          (click)="goToStep(1)"
        >
          1. Details
        </button>
        <button
          type="button"
          class="case-entry__step-tab"
          [class.case-entry__step-tab--active]="currentStep() === 2"
          (click)="goToStep(2)"
        >
          2. Lots ({{ linesArray.length }})
        </button>
        <button
          type="button"
          class="case-entry__step-tab"
          [class.case-entry__step-tab--active]="currentStep() === 3"
          (click)="goToStep(3)"
        >
          3. Money
        </button>
      </nav>
    }

    <form [formGroup]="form" class="case-entry__form" (ngSubmit)="saveCase()">
      <!-- STEP 1: CASE DETAILS -->
      @if (!isMobile() || currentStep() === 1) {
        <section class="case-entry__card" formGroupName="header">
          <h2 class="case-entry__section-title">1. Case details</h2>

          <div class="case-entry__grid-2">
            <app-date-input
              label="Case date"
              [required]="true"
              [error]="getHeaderError('date')"
              formControlName="date"
            />

            <app-select
              label="Hospital"
              placeholder="Select hospital"
              [required]="true"
              [options]="hospitalOptions()"
              [error]="getHeaderError('hospital')"
              formControlName="hospital"
            />
          </div>

          <div class="case-entry__grid-2">
            <app-input
              label="Patient name"
              placeholder="Optional (leave blank if unknown)"
              formControlName="patientName"
            />
            <app-input
              label="Patient ID"
              placeholder="Optional"
              formControlName="patientId"
            />
          </div>

          @if (missingPatientWarning()) {
            <div class="case-entry__banner case-entry__banner--warn">
              <lucide-icon [img]="AlertIcon" [size]="16"></lucide-icon>
              <span>
                Patient name or ID is empty. You can still save this case; it will be listed in the missing-patient report.
              </span>
            </div>
          }

          <div class="case-entry__field-with-action">
            <div class="case-entry__field-grow">
              <app-select
                label="Consultant doctor"
                placeholder="Select doctor"
                [required]="true"
                [options]="doctorOptions()"
                [error]="getHeaderError('doctor')"
                formControlName="doctor"
              />
            </div>
            <app-button variant="secondary" (clicked)="openQuickAddDoctor()">
              <lucide-icon [img]="UserPlusIcon" [size]="16"></lucide-icon>
              Add doctor
            </app-button>
          </div>

          <div class="case-entry__tech-block">
            <div class="case-entry__field-with-action">
              <div class="case-entry__field-grow">
                <app-select
                  label="Technicians"
                  placeholder="Add technician..."
                  [allowEmpty]="true"
                  [options]="technicianOptions()"
                  [(ngModel)]="pendingTechToAdd"
                  [ngModelOptions]="{ standalone: true }"
                  (valueChange)="addTechnician($event)"
                />
              </div>
              <app-button variant="secondary" (clicked)="openQuickAddTechnician()">
                <lucide-icon [img]="PlusIcon" [size]="16"></lucide-icon>
                Quick add
              </app-button>
            </div>

            @if (selectedTechnicians().length > 0) {
              <div class="case-entry__chips">
                @for (tech of selectedTechnicians(); track tech._id) {
                  <span class="case-entry__chip">
                    {{ tech.name }}
                    <button
                      type="button"
                      class="case-entry__chip-remove"
                      [attr.aria-label]="'Remove ' + tech.name"
                      (click)="removeTechnician(tech._id)"
                    >
                      <lucide-icon [img]="XIcon" [size]="14"></lucide-icon>
                    </button>
                  </span>
                }
              </div>
            }
          </div>

          <div class="case-entry__grid-2">
            <app-select
              label="Collected by"
              [required]="true"
              [options]="collectedByOptions"
              formControlName="collectedBy"
            />
            <app-input
              label="Note"
              placeholder="Optional case note"
              formControlName="note"
            />
          </div>
        </section>
      }

      <!-- STEP 2: LINES & LOT PICKER -->
      @if (!isMobile() || currentStep() === 2) {
        <section class="case-entry__card" formArrayName="lines">
          <div class="case-entry__section-header">
            <h2 class="case-entry__section-title">2. Products & lots</h2>
            <div class="case-entry__section-actions">
              <app-button variant="secondary" size="sm" (clicked)="toggleScanner()">
                <lucide-icon [img]="QrCodeIcon" [size]="15"></lucide-icon>
                {{ scannerOpen() ? 'Close scanner' : 'Scan barcode' }}
              </app-button>
              <app-button variant="secondary" size="sm" (clicked)="addLine()">
                <lucide-icon [img]="PlusIcon" [size]="15"></lucide-icon>
                Add line
              </app-button>
            </div>
          </div>

          @if (scannerOpen()) {
            <div class="case-entry__scanner-wrap">
              <app-barcode-scanner
                title="Scan lot barcode or QR"
                [autoStart]="true"
                [stopOnScan]="true"
                (scanned)="onBarcodeScanned($event)"
                (closed)="scannerOpen.set(false)"
              />
              @if (scanningLookup()) {
                <p class="case-entry__hint">Looking up scanned lot...</p>
              }
            </div>
          }

          <div class="case-entry__lines">
            @for (line of linesArray.controls; track $index; let i = $index) {
              <div class="case-entry__line-card" [formGroupName]="i">
                <div class="case-entry__line-top">
                  <span class="case-entry__line-num">Line {{ i + 1 }}</span>
                  <div class="case-entry__line-top-right">
                    <span class="case-entry__line-total">{{ lineTotal(i) | taka }}</span>
                    @if (linesArray.length > 1) {
                      <button
                        type="button"
                        class="case-entry__icon-danger"
                        aria-label="Remove line"
                        (click)="removeLine(i)"
                      >
                        <lucide-icon [img]="TrashIcon" [size]="16"></lucide-icon>
                      </button>
                    }
                  </div>
                </div>

                <div class="case-entry__grid-2">
                  <app-select
                    label="Product"
                    placeholder="Select product"
                    [required]="true"
                    [options]="productOptions()"
                    [error]="getLineError(i, 'product')"
                    formControlName="product"
                    (valueChange)="onProductChange(i)"
                  />

                  @if (hasVariants(line.get('product')?.value)) {
                    <app-select
                      label="Size / Variant"
                      placeholder="All sizes"
                      [allowEmpty]="true"
                      [options]="getVariantOptions(line.get('product')?.value)"
                      formControlName="variant"
                      (valueChange)="onVariantChange(i)"
                    />
                  }
                </div>

                <div class="case-entry__lot-wrap">
                  <span class="case-entry__field-label">
                    Lot number <span class="case-entry__req">*</span>
                  </span>
                  <app-case-lot-picker
                    [productId]="line.get('product')?.value"
                    [variantId]="line.get('variant')?.value || null"
                    [selectedLotId]="line.get('lot')?.value"
                    [allowExpiredOverride]="allowExpiredOverride()"
                    [overrideReason]="overrideReason()"
                    (lotSelected)="onLotSelected(i, $event)"
                    (overrideChanged)="onOverrideChanged($event)"
                  />
                  @if (getLineError(i, 'lot')) {
                    <p class="case-entry__inline-error" role="alert">
                      Please select a lot for this line.
                    </p>
                  }
                </div>

                <div class="case-entry__grid-2" (keydown)="onLineInputKeydown($event)">
                  <app-input
                    label="Quantity"
                    type="number"
                    [min]="1"
                    [step]="1"
                    [required]="true"
                    align="right"
                    [error]="getLineError(i, 'quantity')"
                    formControlName="quantity"
                  />
                  <app-input
                    label="Unit price (\u09F3)"
                    type="number"
                    [min]="0"
                    [step]="1"
                    [required]="true"
                    align="right"
                    [error]="getLineError(i, 'unitPrice')"
                    formControlName="unitPrice"
                  />
                </div>
              </div>
            }
          </div>

          @if (!isMobile()) {
            <p class="case-entry__hint">Tip: Press Enter inside quantity or unit price to add another line.</p>
          }
        </section>
      }

      <!-- STEP 3: MONEY & SUMMARY -->
      @if (!isMobile() || currentStep() === 3) {
        <section class="case-entry__card">
          <h2 class="case-entry__section-title">3. Money & summary</h2>
          <app-case-money-panel
            [moneyGroup]="moneyGroup"
            [calcResult]="calcResult()"
            [hospitalHasSpecialDiscount]="Boolean(selectedHospital()?.hasSpecialDiscount)"
            [canSeeProfit]="canSeeProfit()"
          />
        </section>
      }

      @if (!isMobile()) {
        <div class="case-entry__desktop-footer">
          <app-button variant="secondary" (clicked)="goBack()">Cancel</app-button>
          <app-button type="submit" variant="primary" [loading]="saving()">
            <lucide-icon [img]="SaveIcon" [size]="16"></lucide-icon>
            {{ editId() ? 'Update case' : 'Save case' }}
          </app-button>
        </div>
      }
    </form>

    @if (isMobile()) {
      <div class="case-entry__sticky-bar">
        <div class="case-entry__sticky-nav">
          @if (currentStep() > 1) {
            <app-button variant="secondary" (clicked)="prevStep()">
              <lucide-icon [img]="ChevronLeftIcon" [size]="16"></lucide-icon>
              Back
            </app-button>
          }
          @if (currentStep() < 3) {
            <app-button variant="secondary" (clicked)="nextStep()">
              Next
              <lucide-icon [img]="ChevronRightIcon" [size]="16"></lucide-icon>
            </app-button>
          }
        </div>

        <div class="case-entry__sticky-save">
          <div class="case-entry__sticky-total">
            <span class="case-entry__sticky-label">Office</span>
            <span class="case-entry__sticky-amount">{{ calcResult().officeAmount | taka }}</span>
          </div>
          <app-button variant="primary" [loading]="saving()" (clicked)="saveCase()">
            <lucide-icon [img]="SaveIcon" [size]="16"></lucide-icon>
            Save
          </app-button>
        </div>
      </div>
    }
  }
</div>
`, styles: ["/* src/app/pages/sales-case/sales-case-entry/sales-case-entry.component.scss */\n.case-entry {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding-bottom: var(--space-6);\n}\n.case-entry__form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.case-entry__card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n}\n.case-entry__section-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.case-entry__section-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.case-entry__section-actions {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.case-entry__grid-2 {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.case-entry__field-with-action {\n  display: flex;\n  align-items: flex-end;\n  gap: var(--space-2);\n}\n.case-entry__field-grow {\n  flex: 1;\n  min-width: 0;\n}\n.case-entry__tech-block {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.case-entry__chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-2);\n}\n.case-entry__chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n  font-size: 13px;\n  color: var(--color-ink);\n}\n.case-entry__chip-remove {\n  display: inline-flex;\n  align-items: center;\n  border: 0;\n  background: transparent;\n  padding: 2px;\n  cursor: pointer;\n  color: var(--color-muted);\n}\n.case-entry__banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius);\n  border: var(--border-width) solid var(--color-border);\n  font-size: 13px;\n}\n.case-entry__banner--info {\n  background: var(--color-surface);\n  color: var(--color-ink);\n}\n.case-entry__banner--warn {\n  justify-content: flex-start;\n  border-color: var(--color-warning);\n  background: var(--color-page);\n  color: var(--color-warning);\n}\n.case-entry__banner--error {\n  justify-content: flex-start;\n  border-color: var(--color-danger);\n  background: var(--color-surface);\n  color: var(--color-danger);\n}\n.case-entry__link-btn {\n  border: 0;\n  background: none;\n  padding: 0;\n  color: var(--color-accent);\n  font-size: 13px;\n  font-weight: 500;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.case-entry__lines {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n}\n.case-entry__line-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-page);\n}\n.case-entry__line-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.case-entry__line-num {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.case-entry__line-top-right {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.case-entry__line-total {\n  font-size: 14px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n.case-entry__icon-danger {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 32px;\n  min-height: 32px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-danger);\n  cursor: pointer;\n}\n.case-entry__lot-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n}\n.case-entry__field-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.case-entry__req {\n  color: var(--color-danger);\n}\n.case-entry__inline-error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n}\n.case-entry__scanner-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.case-entry__hint {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.case-entry__desktop-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-3);\n}\n.case-entry__steps {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: var(--space-2);\n}\n.case-entry__step-tab {\n  min-height: 44px;\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-muted);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n}\n.case-entry__step-tab--active {\n  border-color: var(--color-accent);\n  background: var(--color-accent);\n  color: var(--color-accent-contrast);\n}\n.case-entry__sticky-bar {\n  position: sticky;\n  bottom: 0;\n  z-index: 15;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  margin: 0 calc(-1 * var(--space-3));\n  border-top: var(--border-width) solid var(--color-border);\n  background: var(--color-surface);\n}\n@media (max-width: 767px) {\n  .case-entry__icon-danger {\n    min-width: var(--touch-target-min);\n    min-height: var(--touch-target-min);\n  }\n}\n.case-entry__sticky-nav {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n.case-entry__sticky-save {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  margin-left: auto;\n}\n.case-entry__sticky-total {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  line-height: 1.2;\n}\n.case-entry__sticky-label {\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.case-entry__sticky-amount {\n  font-size: 14px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  color: var(--color-ink);\n}\n@media (max-width: 767px) {\n  .case-entry {\n    padding-bottom: 72px;\n  }\n  .case-entry__grid-2 {\n    grid-template-columns: 1fr;\n  }\n  .case-entry__field-with-action {\n    flex-direction: column;\n    align-items: stretch;\n  }\n}\n/*# sourceMappingURL=sales-case-entry.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SalesCaseEntryComponent, { className: "SalesCaseEntryComponent", filePath: "src/app/pages/sales-case/sales-case-entry/sales-case-entry.component.ts", lineNumber: 144 });
})();
export {
  SalesCaseEntryComponent
};
//# sourceMappingURL=chunk-ESIENWG7.js.map
