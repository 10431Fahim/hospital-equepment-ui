import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  DOCTOR_TITLES
} from "./chunk-KXDET3UE.js";
import {
  DoctorService
} from "./chunk-23AERSVM.js";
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/doctor/doctor-form/doctor-form.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function DoctorFormComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "Loading hospitals...");
    \u0275\u0275elementEnd();
  }
}
function DoctorFormComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 19);
    \u0275\u0275text(1, "No matching hospitals found.");
    \u0275\u0275elementEnd();
  }
}
function DoctorFormComponent_Conditional_28_For_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const hospital_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("(", hospital_r2.shortName, ")");
  }
}
function DoctorFormComponent_Conditional_28_For_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1, "Inactive");
    \u0275\u0275elementEnd();
  }
}
function DoctorFormComponent_Conditional_28_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 29)(1, "input", 30);
    \u0275\u0275listener("change", function DoctorFormComponent_Conditional_28_For_1_Template_input_change_1_listener() {
      const hospital_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.toggleHospital(hospital_r2._id));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275conditionalCreate(4, DoctorFormComponent_Conditional_28_For_1_Conditional_4_Template, 2, 1, "span", 31);
    \u0275\u0275conditionalCreate(5, DoctorFormComponent_Conditional_28_For_1_Conditional_5_Template, 2, 0, "span", 32);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const hospital_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r2.isHospitalSelected(hospital_r2._id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", hospital_r2.name, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(hospital_r2.shortName ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!hospital_r2.isActive ? 5 : -1);
  }
}
function DoctorFormComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DoctorFormComponent_Conditional_28_For_1_Template, 6, 4, "label", 29, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.filteredHospitals());
  }
}
function DoctorFormComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.getError("hospitals"));
  }
}
function DoctorFormComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 21);
    \u0275\u0275text(1, "Select all hospitals where this doctor performs cases.");
    \u0275\u0275elementEnd();
  }
}
function DoctorFormComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25)(1, "label", 33);
    \u0275\u0275element(2, "input", 34);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Active doctor (available in case entry)");
    \u0275\u0275elementEnd()()();
  }
}
var DoctorFormComponent = class _DoctorFormComponent {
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
    this.loadingHospitals = signal(false, ...ngDevMode ? [{ debugName: "loadingHospitals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hospitals = signal([], ...ngDevMode ? [{ debugName: "hospitals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.hospitalSearch = signal("", ...ngDevMode ? [{ debugName: "hospitalSearch" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isEditMode = Boolean(this.data?.doctor?._id);
    this.titleOptions = DOCTOR_TITLES.map((title) => ({
      label: title,
      value: title
    }));
    this.filteredHospitals = computed(() => {
      const query = this.hospitalSearch().trim().toLowerCase();
      const list = this.hospitals();
      if (!query) {
        return list;
      }
      return list.filter((h) => h.name.toLowerCase().includes(query) || h.shortName && h.shortName.toLowerCase().includes(query));
    }, ...ngDevMode ? [{ debugName: "filteredHospitals" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(160)]],
      title: ["Dr.", [Validators.required]],
      speciality: ["", [Validators.maxLength(120)]],
      phone: ["", [Validators.maxLength(30)]],
      hospitals: [[], [Validators.required]],
      defaultCommission: [0, [Validators.min(0)]],
      openingBalance: [0],
      note: ["", [Validators.maxLength(500)]],
      isActive: [true]
    });
  }
  ngOnInit() {
    const doctor = this.data?.doctor;
    if (doctor) {
      this.form.patchValue({
        name: doctor.name ?? "",
        title: doctor.title ?? "Dr.",
        speciality: doctor.speciality ?? "",
        phone: doctor.phone ?? "",
        hospitals: this.extractHospitalIds(doctor.hospitals),
        defaultCommission: doctor.defaultCommission ?? 0,
        openingBalance: doctor.openingBalance ?? 0,
        note: doctor.note ?? "",
        isActive: doctor.isActive ?? true
      });
    }
    this.loadHospitals();
  }
  get selectedHospitalIds() {
    return this.form.controls.hospitals.value ?? [];
  }
  isHospitalSelected(hospitalId) {
    return this.selectedHospitalIds.includes(hospitalId);
  }
  toggleHospital(hospitalId) {
    const current = this.selectedHospitalIds;
    const next = current.includes(hospitalId) ? current.filter((id) => id !== hospitalId) : [...current, hospitalId];
    this.form.controls.hospitals.setValue(next);
    this.form.controls.hospitals.markAsTouched();
    this.form.controls.hospitals.updateValueAndValidity();
  }
  onHospitalSearch(event) {
    this.hospitalSearch.set(event.target.value);
  }
  getError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      switch (controlName) {
        case "name":
          return "Please enter the doctor name.";
        case "title":
          return "Please select a title.";
        case "hospitals":
          return "Please select at least one hospital.";
        default:
          return "This field is required.";
      }
    }
    if (ctrl.errors["min"]) {
      if (controlName === "defaultCommission") {
        return "Default commission cannot be negative.";
      }
      return "Value cannot be negative.";
    }
    if (ctrl.errors["maxlength"]) {
      switch (controlName) {
        case "name":
          return "Doctor name is too long (maximum 160 characters).";
        case "speciality":
          return "Speciality is too long (maximum 120 characters).";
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
    const doctor = this.data?.doctor;
    if (this.isEditMode && doctor && doctor.isActive && !raw.isActive) {
      this.uiService.confirm({
        title: "Deactivate doctor",
        message: `Deactivate ${doctor.title} ${doctor.name}? They will no longer appear in new case entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.saveDoctor(raw, doctor._id);
        }
      });
      return;
    }
    this.saveDoctor(raw, doctor?._id);
  }
  cancel() {
    this.dialogRef.close(false);
  }
  loadHospitals() {
    this.loadingHospitals.set(true);
    this.hospitalService.getAllHospitals({ pageSize: 200 }).subscribe({
      next: (res) => {
        this.loadingHospitals.set(false);
        if (res.success) {
          const all = res.data ?? [];
          const selected = new Set(this.selectedHospitalIds);
          const visible = all.filter((h) => h.isActive || selected.has(h._id));
          this.hospitals.set(visible);
        } else {
          this.uiService.error(res.message || "Could not load hospitals.");
        }
      },
      error: () => {
        this.loadingHospitals.set(false);
        this.uiService.error("Could not load hospitals.");
      }
    });
  }
  extractHospitalIds(refs) {
    if (!Array.isArray(refs)) {
      return [];
    }
    return refs.map((item) => typeof item === "string" ? item : item?._id).filter((id) => Boolean(id));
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
  saveDoctor(raw, doctorId) {
    this.saving.set(true);
    const payload = __spreadValues({
      name: raw.name.trim(),
      title: raw.title,
      speciality: raw.speciality.trim() || void 0,
      phone: raw.phone.trim() || void 0,
      hospitals: raw.hospitals,
      defaultCommission: this.toNumber(raw.defaultCommission, true),
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || void 0
    }, this.isEditMode ? { isActive: raw.isActive } : {});
    const request$ = this.isEditMode && doctorId ? this.doctorService.updateDoctor(doctorId, payload) : this.doctorService.createDoctor(payload);
    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(res.message || (this.isEditMode ? "Doctor updated." : "Doctor created."));
          this.dialogRef.close(true);
        } else {
          this.uiService.error(res.message || (this.isEditMode ? "Could not update doctor." : "Could not create doctor."));
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || (this.isEditMode ? "Could not update doctor. Please try again." : "Could not create doctor. Please try again."));
      }
    });
  }
  static {
    this.\u0275fac = function DoctorFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DoctorFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorFormComponent, selectors: [["app-doctor-form"]], decls: 44, vars: 26, consts: [[1, "doctor-form-dialog"], [1, "doctor-form-dialog__header"], [1, "doctor-form-dialog__title"], [1, "doctor-form-dialog__subtitle"], ["novalidate", "", 1, "doctor-form", 3, "ngSubmit", "formGroup"], [1, "doctor-form__section"], [1, "doctor-form__section-title"], [1, "doctor-form__grid"], ["label", "Title", "placeholder", "Select title", "formControlName", "title", 3, "required", "options", "error"], ["label", "Doctor name", "placeholder", "e.g. A. K. M. Rahman", "formControlName", "name", 3, "required", "error"], ["label", "Speciality", "placeholder", "e.g. Interventional Cardiologist", "formControlName", "speciality", 3, "error"], ["label", "Phone number", "type", "tel", "placeholder", "01XXXXXXXXX", "formControlName", "phone", 3, "error"], [1, "doctor-form__section-head"], [1, "doctor-form__field-label"], ["aria-hidden", "true", 1, "doctor-form__required"], [1, "doctor-form__selected-count"], [1, "doctor-form__multi-select"], ["type", "search", "placeholder", "Filter hospitals...", 1, "doctor-form__multi-search", 3, "input", "value"], [1, "doctor-form__multi-list"], [1, "doctor-form__multi-empty"], ["role", "alert", 1, "doctor-form__error"], [1, "doctor-form__helper"], ["label", "Default commission (\u09F3)", "type", "number", "align", "right", "helperText", "Optional default amount per case (whole Taka).", "formControlName", "defaultCommission", 3, "min", "step", "error"], ["label", "Opening balance (\u09F3)", "type", "number", "align", "right", "helperText", "Payable balance at start (whole Taka).", "formControlName", "openingBalance", 3, "step", "error"], ["label", "Note", "placeholder", "Optional remarks", "formControlName", "note", 3, "error"], [1, "doctor-form__checks"], [1, "doctor-form-dialog__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "doctor-form__multi-option"], ["type", "checkbox", 3, "change", "checked"], [1, "doctor-form__hospital-short"], [1, "doctor-form__hospital-inactive"], [1, "doctor-form__checkbox"], ["type", "checkbox", "formControlName", "isActive"]], template: function DoctorFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function DoctorFormComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "section", 5)(8, "h3", 6);
        \u0275\u0275text(9, "Basic details");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "div", 7);
        \u0275\u0275element(11, "app-select", 8)(12, "app-input", 9)(13, "app-input", 10)(14, "app-input", 11);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(15, "section", 5)(16, "div", 12)(17, "label", 13);
        \u0275\u0275text(18, " Hospitals ");
        \u0275\u0275elementStart(19, "span", 14);
        \u0275\u0275text(20, "*");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "span", 15);
        \u0275\u0275text(22);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 16)(24, "input", 17);
        \u0275\u0275listener("input", function DoctorFormComponent_Template_input_input_24_listener($event) {
          return ctx.onHospitalSearch($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 18);
        \u0275\u0275conditionalCreate(26, DoctorFormComponent_Conditional_26_Template, 2, 0, "p", 19)(27, DoctorFormComponent_Conditional_27_Template, 2, 0, "p", 19)(28, DoctorFormComponent_Conditional_28_Template, 2, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(29, DoctorFormComponent_Conditional_29_Template, 2, 1, "p", 20)(30, DoctorFormComponent_Conditional_30_Template, 2, 0, "p", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "section", 5)(32, "h3", 6);
        \u0275\u0275text(33, "Commission, opening balance, and note");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 7);
        \u0275\u0275element(35, "app-input", 22)(36, "app-input", 23);
        \u0275\u0275elementEnd();
        \u0275\u0275element(37, "app-input", 24);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(38, DoctorFormComponent_Conditional_38_Template, 5, 0, "div", 25);
        \u0275\u0275elementStart(39, "div", 26)(40, "app-button", 27);
        \u0275\u0275listener("clicked", function DoctorFormComponent_Template_app_button_clicked_40_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(41, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "app-button", 28);
        \u0275\u0275text(43);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit doctor" : "Add doctor", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Update doctor profile, affiliated hospitals, default commission, and opening balance." : "Add a consultant doctor and link the hospitals they work with.", " ");
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275property("required", true)("options", ctx.titleOptions)("error", ctx.getError("title"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("speciality"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("phone"));
        \u0275\u0275advance(8);
        \u0275\u0275textInterpolate1(" ", ctx.selectedHospitalIds.length, " selected ");
        \u0275\u0275advance();
        \u0275\u0275classProp("doctor-form__multi-select--error", !!ctx.getError("hospitals"));
        \u0275\u0275advance();
        \u0275\u0275property("value", ctx.hospitalSearch());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.loadingHospitals() ? 26 : ctx.filteredHospitals().length === 0 ? 27 : 28);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.getError("hospitals") ? 29 : 30);
        \u0275\u0275advance(6);
        \u0275\u0275property("min", 0)("step", 1)("error", ctx.getError("defaultCommission"));
        \u0275\u0275advance();
        \u0275\u0275property("step", 1)("error", ctx.getError("openingBalance"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("note"));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isEditMode ? 38 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.saving());
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Create doctor", " ");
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
    ], styles: ["\n.doctor-form-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.doctor-form-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.doctor-form-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.doctor-form-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.doctor-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.doctor-form__section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.doctor-form__section[_ngcontent-%COMP%]:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.doctor-form__section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.doctor-form__section-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.doctor-form__field-label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.doctor-form__required[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.doctor-form__selected-count[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.doctor-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.doctor-form__multi-select[_ngcontent-%COMP%] {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  overflow: hidden;\n}\n.doctor-form__multi-select--error[_ngcontent-%COMP%] {\n  border-color: var(--color-danger);\n}\n.doctor-form__multi-search[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  border-bottom: var(--border-width) solid var(--color-border);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n}\n.doctor-form__multi-search[_ngcontent-%COMP%]:focus {\n  outline: none;\n  background-color: var(--color-surface);\n}\n.doctor-form__multi-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  max-height: 168px;\n  overflow-y: auto;\n  padding: var(--space-1) 0;\n}\n.doctor-form__multi-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.doctor-form__multi-option[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.doctor-form__multi-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  accent-color: var(--color-accent);\n}\n.doctor-form__hospital-short[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  font-size: 12px;\n}\n.doctor-form__hospital-inactive[_ngcontent-%COMP%] {\n  margin-left: var(--space-1);\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.doctor-form__multi-empty[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: var(--space-3);\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.doctor-form__error[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.doctor-form__helper[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n.doctor-form__checks[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.doctor-form__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.doctor-form__checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.doctor-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .doctor-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=doctor-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorFormComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="doctor-form-dialog">
  <div class="doctor-form-dialog__header">
    <h2 class="doctor-form-dialog__title">
      {{ isEditMode ? 'Edit doctor' : 'Add doctor' }}
    </h2>
    <p class="doctor-form-dialog__subtitle">
      {{
        isEditMode
          ? 'Update doctor profile, affiliated hospitals, default commission, and opening balance.'
          : 'Add a consultant doctor and link the hospitals they work with.'
      }}
    </p>
  </div>

  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="doctor-form" novalidate>
    <section class="doctor-form__section">
      <h3 class="doctor-form__section-title">Basic details</h3>
      <div class="doctor-form__grid">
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

        <app-input
          label="Speciality"
          placeholder="e.g. Interventional Cardiologist"
          [error]="getError('speciality')"
          formControlName="speciality"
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

    <section class="doctor-form__section">
      <div class="doctor-form__section-head">
        <label class="doctor-form__field-label">
          Hospitals
          <span class="doctor-form__required" aria-hidden="true">*</span>
        </label>
        <span class="doctor-form__selected-count">
          {{ selectedHospitalIds.length }} selected
        </span>
      </div>

      <div
        class="doctor-form__multi-select"
        [class.doctor-form__multi-select--error]="!!getError('hospitals')"
      >
        <input
          type="search"
          class="doctor-form__multi-search"
          placeholder="Filter hospitals..."
          [value]="hospitalSearch()"
          (input)="onHospitalSearch($event)"
        />

        <div class="doctor-form__multi-list">
          @if (loadingHospitals()) {
            <p class="doctor-form__multi-empty">Loading hospitals...</p>
          } @else if (filteredHospitals().length === 0) {
            <p class="doctor-form__multi-empty">No matching hospitals found.</p>
          } @else {
            @for (hospital of filteredHospitals(); track hospital._id) {
              <label class="doctor-form__multi-option">
                <input
                  type="checkbox"
                  [checked]="isHospitalSelected(hospital._id)"
                  (change)="toggleHospital(hospital._id)"
                />
                <span>
                  {{ hospital.name }}
                  @if (hospital.shortName) {
                    <span class="doctor-form__hospital-short">({{ hospital.shortName }})</span>
                  }
                  @if (!hospital.isActive) {
                    <span class="doctor-form__hospital-inactive">Inactive</span>
                  }
                </span>
              </label>
            }
          }
        </div>
      </div>

      @if (getError('hospitals')) {
        <p class="doctor-form__error" role="alert">{{ getError('hospitals') }}</p>
      } @else {
        <p class="doctor-form__helper">Select all hospitals where this doctor performs cases.</p>
      }
    </section>

    <section class="doctor-form__section">
      <h3 class="doctor-form__section-title">Commission, opening balance, and note</h3>
      <div class="doctor-form__grid">
        <app-input
          label="Default commission (\u09F3)"
          type="number"
          align="right"
          [min]="0"
          [step]="1"
          helperText="Optional default amount per case (whole Taka)."
          [error]="getError('defaultCommission')"
          formControlName="defaultCommission"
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
      <div class="doctor-form__checks">
        <label class="doctor-form__checkbox">
          <input type="checkbox" formControlName="isActive" />
          <span>Active doctor (available in case entry)</span>
        </label>
      </div>
    }

    <div class="doctor-form-dialog__actions">
      <app-button
        type="button"
        variant="secondary"
        [disabled]="saving()"
        (clicked)="cancel()"
      >
        Cancel
      </app-button>
      <app-button type="submit" variant="primary" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Create doctor' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/doctor/doctor-form/doctor-form.component.scss */\n.doctor-form-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.doctor-form-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.doctor-form-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.doctor-form-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.doctor-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.doctor-form__section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.doctor-form__section:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.doctor-form__section-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.doctor-form__section-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n}\n.doctor-form__field-label {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.doctor-form__required {\n  color: var(--color-danger);\n  margin-left: 2px;\n}\n.doctor-form__selected-count {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.doctor-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.doctor-form__multi-select {\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  overflow: hidden;\n}\n.doctor-form__multi-select--error {\n  border-color: var(--color-danger);\n}\n.doctor-form__multi-search {\n  width: 100%;\n  box-sizing: border-box;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  border-bottom: var(--border-width) solid var(--color-border);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 13px;\n}\n.doctor-form__multi-search:focus {\n  outline: none;\n  background-color: var(--color-surface);\n}\n.doctor-form__multi-list {\n  display: flex;\n  flex-direction: column;\n  max-height: 168px;\n  overflow-y: auto;\n  padding: var(--space-1) 0;\n}\n.doctor-form__multi-option {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.doctor-form__multi-option:hover {\n  background-color: var(--color-row-hover);\n}\n.doctor-form__multi-option input {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  accent-color: var(--color-accent);\n}\n.doctor-form__hospital-short {\n  color: var(--color-muted);\n  font-size: 12px;\n}\n.doctor-form__hospital-inactive {\n  margin-left: var(--space-1);\n  font-size: 11px;\n  color: var(--color-muted);\n}\n.doctor-form__multi-empty {\n  margin: 0;\n  padding: var(--space-3);\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.doctor-form__error {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-danger);\n  line-height: 1.35;\n}\n.doctor-form__helper {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n}\n.doctor-form__checks {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.doctor-form__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.doctor-form__checkbox input {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.doctor-form-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .doctor-form__grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=doctor-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorFormComponent, { className: "DoctorFormComponent", filePath: "src/app/pages/doctor/doctor-form/doctor-form.component.ts", lineNumber: 67 });
})();

// src/app/pages/doctor/doctor-list/doctor-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["doctors", "create"];
var _c3 = () => ["doctors", "edit"];
function DoctorListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function DoctorListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddDoctor());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275text(3, " Add doctor ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function DoctorListComponent_ng_template_5_Template(rf, ctx) {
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
function DoctorListComponent_ng_template_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 12);
    \u0275\u0275listener("click", function DoctorListComponent_ng_template_7_ng_container_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditDoctor(row_r5));
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 13);
    \u0275\u0275listener("click", function DoctorListComponent_ng_template_7_ng_container_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleDoctorActive(row_r5));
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
    \u0275\u0275property("title", row_r5.isActive ? "Deactivate doctor" : "Activate doctor");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r5.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r5.isActive ? "Deactivate" : "Activate");
  }
}
function DoctorListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, DoctorListComponent_ng_template_7_ng_container_1_Template, 9, 8, "ng-container", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c3));
  }
}
var DoctorListComponent = class _DoctorListComponent {
  constructor() {
    this.doctorService = inject(DoctorService);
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
        label: "Doctor",
        formatter: (row) => `${row.title ? `${row.title} ` : ""}${row.name}`
      },
      {
        key: "speciality",
        label: "Speciality",
        hideOnMobile: true,
        formatter: (row) => row.speciality || "\u2014"
      },
      {
        key: "phone",
        label: "Phone",
        hideOnMobile: true,
        formatter: (row) => row.phone || "\u2014"
      },
      {
        key: "hospitals",
        label: "Hospitals",
        hideOnMobile: true,
        formatter: (row) => this.formatHospitals(row.hospitals)
      },
      {
        key: "defaultCommission",
        label: "Default commission",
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
    this.loadDoctors();
  }
  formatHospitals(hospitals) {
    if (!Array.isArray(hospitals) || hospitals.length === 0) {
      return "\u2014";
    }
    const labels = hospitals.map((item) => {
      if (typeof item === "string") {
        return item;
      }
      return item?.shortName || item?.name || "";
    }).filter((label) => label.length > 0);
    if (labels.length === 0) {
      return "\u2014";
    }
    if (labels.length <= 2) {
      return labels.join(", ");
    }
    return `${labels.slice(0, 2).join(", ")} +${labels.length - 2}`;
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues["active"] ?? "";
    this.currentPage.set(1);
    this.loadDoctors();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadDoctors();
  }
  loadDoctors() {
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
    this.doctorService.getAllDoctors(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load doctors.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load doctors.");
      }
    });
  }
  openAddDoctor() {
    const ref = this.dialog.open(DoctorFormComponent, {
      width: "640px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadDoctors();
      }
    });
  }
  openEditDoctor(doctor) {
    const ref = this.dialog.open(DoctorFormComponent, {
      data: { doctor },
      width: "640px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadDoctors();
      }
    });
  }
  toggleDoctorActive(doctor) {
    if (doctor.isActive) {
      this.uiService.confirm({
        title: "Deactivate doctor",
        message: `Deactivate ${doctor.title} ${doctor.name}? They will no longer appear in new case entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(doctor, false);
        }
      });
      return;
    }
    this.applySetActive(doctor, true);
  }
  applySetActive(doctor, isActive) {
    this.doctorService.setDoctorActive(doctor._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(res.message || (isActive ? "Doctor activated." : "Doctor deactivated."));
          this.loadDoctors();
        } else {
          this.uiService.error(res.message || "Could not update doctor status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update doctor status.");
      }
    });
  }
  static {
    this.\u0275fac = function DoctorListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DoctorListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DoctorListComponent, selectors: [["app-doctor-list"]], viewQuery: function DoctorListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 10, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Doctors", "subtitle", "Manage consultant doctors, affiliated hospitals, default commission, and opening balances"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by name, speciality, or phone", 3, "filterChange", "showSearch", "selects"], ["emptyTitle", "No doctors found", "emptyMessage", "No doctors match the current filter. Try clearing filters or add a new doctor.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "doctor-actions"], ["type", "button", "title", "Edit doctor", "aria-label", "Edit doctor", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"]], template: function DoctorListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, DoctorListComponent_ng_container_2_Template, 4, 2, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filterChange", function DoctorListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-data-table", 6);
        \u0275\u0275template(5, DoctorListComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, DoctorListComponent_ng_template_7_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(9, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function DoctorListComponent_Template_app_pagination_pageChange_9_listener($event) {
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.doctor-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .doctor-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=doctor-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DoctorListComponent, [{
    type: Component,
    args: [{ selector: "app-doctor-list", standalone: true, imports: [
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
    title="Doctors"
    subtitle="Manage consultant doctors, affiliated hospitals, default commission, and opening balances"
  >
    <ng-container *appCan="['doctors', 'create']">
      <app-button variant="primary" (clicked)="openAddDoctor()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add doctor
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by name, speciality, or phone"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No doctors found"
    emptyMessage="No doctors match the current filter. Try clearing filters or add a new doctor."
  />

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="doctor-actions">
      <ng-container *appCan="['doctors', 'edit']">
        <button
          type="button"
          class="icon-btn"
          title="Edit doctor"
          aria-label="Edit doctor"
          (click)="openEditDoctor(row)"
        >
          <lucide-icon [img]="PencilIcon" [size]="15" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          [class.icon-btn--danger]="row.isActive"
          [title]="row.isActive ? 'Deactivate doctor' : 'Activate doctor'"
          (click)="toggleDoctorActive(row)"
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
`, styles: ["/* src/app/pages/doctor/doctor-list/doctor-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.doctor-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .doctor-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=doctor-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DoctorListComponent, { className: "DoctorListComponent", filePath: "src/app/pages/doctor/doctor-list/doctor-list.component.ts", lineNumber: 59 });
})();
export {
  DoctorListComponent
};
//# sourceMappingURL=chunk-5IKWJXPL.js.map
