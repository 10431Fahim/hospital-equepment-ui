import {
  SupplierService
} from "./chunk-ZOVUFSAV.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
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

// src/app/pages/supplier/supplier-form/supplier-form.component.ts
function SupplierFormComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15)(1, "label", 19);
    \u0275\u0275element(2, "input", 20);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Active supplier (available in purchase entry)");
    \u0275\u0275elementEnd()()();
  }
}
var SupplierFormComponent = class _SupplierFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.supplierService = inject(SupplierService);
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
    this.isEditMode = Boolean(this.data?.supplier?._id);
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(160)]],
      address: ["", [Validators.maxLength(300)]],
      phone: ["", [Validators.maxLength(30)]],
      contactPerson: ["", [Validators.maxLength(120)]],
      country: ["", [Validators.maxLength(80)]],
      openingBalance: [0],
      note: ["", [Validators.maxLength(500)]],
      isActive: [true]
    });
  }
  ngOnInit() {
    const supplier = this.data?.supplier;
    if (supplier) {
      this.form.patchValue({
        name: supplier.name ?? "",
        address: supplier.address ?? "",
        phone: supplier.phone ?? "",
        contactPerson: supplier.contactPerson ?? "",
        country: supplier.country ?? "",
        openingBalance: supplier.openingBalance ?? 0,
        note: supplier.note ?? "",
        isActive: supplier.isActive ?? true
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
        return "Please enter the supplier name.";
      }
      return "This field is required.";
    }
    if (ctrl.errors["maxlength"]) {
      switch (controlName) {
        case "name":
          return "Supplier name is too long (maximum 160 characters).";
        case "address":
          return "Address is too long (maximum 300 characters).";
        case "phone":
          return "Phone number is too long (maximum 30 characters).";
        case "contactPerson":
          return "Contact person name is too long (maximum 120 characters).";
        case "country":
          return "Country name is too long (maximum 80 characters).";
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
    const supplier = this.data?.supplier;
    if (this.isEditMode && supplier && supplier.isActive && !raw.isActive) {
      this.uiService.confirm({
        title: "Deactivate supplier",
        message: `Deactivate ${supplier.name}? They will no longer appear in new purchase entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.saveSupplier(raw, supplier._id);
        }
      });
      return;
    }
    this.saveSupplier(raw, supplier?._id);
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
  saveSupplier(raw, supplierId) {
    this.saving.set(true);
    const payload = __spreadValues({
      name: raw.name.trim(),
      address: raw.address.trim() || void 0,
      phone: raw.phone.trim() || void 0,
      contactPerson: raw.contactPerson.trim() || void 0,
      country: raw.country.trim() || void 0,
      openingBalance: this.toNumber(raw.openingBalance, true),
      note: raw.note.trim() || void 0
    }, this.isEditMode ? { isActive: raw.isActive } : {});
    const request$ = this.isEditMode && supplierId ? this.supplierService.updateSupplier(supplierId, payload) : this.supplierService.createSupplier(payload);
    request$.subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(res.message || (this.isEditMode ? "Supplier updated." : "Supplier created."));
          this.dialogRef.close(true);
        } else {
          this.uiService.error(res.message || (this.isEditMode ? "Could not update supplier." : "Could not create supplier."));
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || (this.isEditMode ? "Could not update supplier. Please try again." : "Could not create supplier. Please try again."));
      }
    });
  }
  static {
    this.\u0275fac = function SupplierFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupplierFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SupplierFormComponent, selectors: [["app-supplier-form"]], decls: 28, vars: 16, consts: [[1, "supplier-form-dialog"], [1, "supplier-form-dialog__header"], [1, "supplier-form-dialog__title"], [1, "supplier-form-dialog__subtitle"], ["novalidate", "", 1, "supplier-form", 3, "ngSubmit", "formGroup"], [1, "supplier-form__section"], [1, "supplier-form__section-title"], [1, "supplier-form__grid"], ["label", "Supplier name", "placeholder", "e.g. Medtronic Bangladesh", "formControlName", "name", 3, "required", "error"], ["label", "Contact person", "placeholder", "e.g. Md. Hasan", "formControlName", "contactPerson", 3, "error"], ["label", "Phone number", "type", "tel", "placeholder", "01XXXXXXXXX", "formControlName", "phone", 3, "error"], ["label", "Country", "placeholder", "e.g. USA, Germany, Bangladesh", "formControlName", "country", 3, "error"], ["label", "Address", "placeholder", "Street, area, city", "formControlName", "address", 3, "error"], ["label", "Opening balance (\u09F3)", "type", "number", "align", "right", "helperText", "Payable balance at start (whole Taka).", "formControlName", "openingBalance", 3, "step", "error"], ["label", "Note", "placeholder", "Optional remarks", "formControlName", "note", 3, "error"], [1, "supplier-form__checks"], [1, "supplier-form-dialog__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading"], [1, "supplier-form__checkbox"], ["type", "checkbox", "formControlName", "isActive"]], template: function SupplierFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function SupplierFormComponent_Template_form_ngSubmit_6_listener() {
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
        \u0275\u0275text(18, "Opening balance and note");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 7);
        \u0275\u0275element(20, "app-input", 13)(21, "app-input", 14);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(22, SupplierFormComponent_Conditional_22_Template, 5, 0, "div", 15);
        \u0275\u0275elementStart(23, "div", 16)(24, "app-button", 17);
        \u0275\u0275listener("clicked", function SupplierFormComponent_Template_app_button_clicked_24_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(25, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "app-button", 18);
        \u0275\u0275text(27);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit supplier" : "Add supplier", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Update supplier contact details, country, and opening balance." : "Add a supplier with their contact details and opening balance.", " ");
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(5);
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("contactPerson"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("phone"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("country"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("address"));
        \u0275\u0275advance(5);
        \u0275\u0275property("step", 1)("error", ctx.getError("openingBalance"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("note"));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isEditMode ? 22 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.saving());
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Create supplier", " ");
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
    ], styles: ["\n.supplier-form-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.supplier-form-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.supplier-form-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.supplier-form-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.supplier-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.supplier-form__section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.supplier-form__section[_ngcontent-%COMP%]:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.supplier-form__section-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.supplier-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.supplier-form__checks[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.supplier-form__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.supplier-form__checkbox[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.supplier-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .supplier-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=supplier-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupplierFormComponent, [{
    type: Component,
    args: [{ selector: "app-supplier-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="supplier-form-dialog">
  <div class="supplier-form-dialog__header">
    <h2 class="supplier-form-dialog__title">
      {{ isEditMode ? 'Edit supplier' : 'Add supplier' }}
    </h2>
    <p class="supplier-form-dialog__subtitle">
      {{
        isEditMode
          ? 'Update supplier contact details, country, and opening balance.'
          : 'Add a supplier with their contact details and opening balance.'
      }}
    </p>
  </div>

  <form
    [formGroup]="form"
    (ngSubmit)="onSubmit()"
    class="supplier-form"
    novalidate
  >
    <section class="supplier-form__section">
      <h3 class="supplier-form__section-title">Basic details</h3>
      <div class="supplier-form__grid">
        <app-input
          label="Supplier name"
          placeholder="e.g. Medtronic Bangladesh"
          [required]="true"
          [error]="getError('name')"
          formControlName="name"
        />

        <app-input
          label="Contact person"
          placeholder="e.g. Md. Hasan"
          [error]="getError('contactPerson')"
          formControlName="contactPerson"
        />

        <app-input
          label="Phone number"
          type="tel"
          placeholder="01XXXXXXXXX"
          [error]="getError('phone')"
          formControlName="phone"
        />

        <app-input
          label="Country"
          placeholder="e.g. USA, Germany, Bangladesh"
          [error]="getError('country')"
          formControlName="country"
        />
      </div>

      <app-input
        label="Address"
        placeholder="Street, area, city"
        [error]="getError('address')"
        formControlName="address"
      />
    </section>

    <section class="supplier-form__section">
      <h3 class="supplier-form__section-title">Opening balance and note</h3>
      <div class="supplier-form__grid">
        <app-input
          label="Opening balance (\u09F3)"
          type="number"
          align="right"
          [step]="1"
          helperText="Payable balance at start (whole Taka)."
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
      <div class="supplier-form__checks">
        <label class="supplier-form__checkbox">
          <input type="checkbox" formControlName="isActive" />
          <span>Active supplier (available in purchase entry)</span>
        </label>
      </div>
    }

    <div class="supplier-form-dialog__actions">
      <app-button
        type="button"
        variant="secondary"
        [disabled]="saving()"
        (clicked)="cancel()"
      >
        Cancel
      </app-button>
      <app-button type="submit" variant="primary" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Create supplier' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/supplier/supplier-form/supplier-form.component.scss */\n.supplier-form-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-height: 88vh;\n  overflow-y: auto;\n}\n.supplier-form-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.supplier-form-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.supplier-form-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.supplier-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.supplier-form__section {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-3);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.supplier-form__section:first-of-type {\n  padding-top: 0;\n  border-top: none;\n}\n.supplier-form__section-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.supplier-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.supplier-form__checks {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.supplier-form__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.supplier-form__checkbox input[type=checkbox] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n  cursor: pointer;\n}\n.supplier-form-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .supplier-form__grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=supplier-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SupplierFormComponent, { className: "SupplierFormComponent", filePath: "src/app/pages/supplier/supplier-form/supplier-form.component.ts", lineNumber: 54 });
})();

// src/app/pages/supplier/supplier-list/supplier-list.component.ts
var _c0 = ["statusTpl"];
var _c1 = ["actionsTpl"];
var _c2 = () => ["suppliers", "create"];
var _c3 = () => ["suppliers", "edit"];
function SupplierListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 8);
    \u0275\u0275listener("clicked", function SupplierListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddSupplier());
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275text(3, " Add supplier ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function SupplierListComponent_ng_template_5_Template(rf, ctx) {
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
function SupplierListComponent_ng_template_7_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 12);
    \u0275\u0275listener("click", function SupplierListComponent_ng_template_7_ng_container_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditSupplier(row_r5));
    });
    \u0275\u0275element(2, "lucide-icon", 9);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 13);
    \u0275\u0275listener("click", function SupplierListComponent_ng_template_7_ng_container_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r4);
      const row_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleSupplierActive(row_r5));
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
    \u0275\u0275property("title", row_r5.isActive ? "Deactivate supplier" : "Activate supplier");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r5.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r5.isActive ? "Deactivate" : "Activate");
  }
}
function SupplierListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, SupplierListComponent_ng_template_7_ng_container_1_Template, 9, 8, "ng-container", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c3));
  }
}
var SupplierListComponent = class _SupplierListComponent {
  constructor() {
    this.supplierService = inject(SupplierService);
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
        label: "Supplier"
      },
      {
        key: "contactPerson",
        label: "Contact person",
        hideOnMobile: true,
        formatter: (row) => row.contactPerson || "\u2014"
      },
      {
        key: "phone",
        label: "Phone",
        hideOnMobile: true,
        formatter: (row) => row.phone || "\u2014"
      },
      {
        key: "country",
        label: "Country",
        hideOnMobile: true,
        formatter: (row) => row.country || "\u2014"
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
    this.loadSuppliers();
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.activeFilter = state.selectValues["active"] ?? "";
    this.currentPage.set(1);
    this.loadSuppliers();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadSuppliers();
  }
  loadSuppliers() {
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
    this.supplierService.getAllSuppliers(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load suppliers.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load suppliers.");
      }
    });
  }
  openAddSupplier() {
    const ref = this.dialog.open(SupplierFormComponent, {
      width: "620px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadSuppliers();
      }
    });
  }
  openEditSupplier(supplier) {
    const ref = this.dialog.open(SupplierFormComponent, {
      data: { supplier },
      width: "620px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadSuppliers();
      }
    });
  }
  toggleSupplierActive(supplier) {
    if (supplier.isActive) {
      this.uiService.confirm({
        title: "Deactivate supplier",
        message: `Deactivate ${supplier.name}? They will no longer appear in new purchase entry.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(supplier, false);
        }
      });
      return;
    }
    this.applySetActive(supplier, true);
  }
  applySetActive(supplier, isActive) {
    this.supplierService.setSupplierActive(supplier._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(res.message || (isActive ? "Supplier activated." : "Supplier deactivated."));
          this.loadSuppliers();
        } else {
          this.uiService.error(res.message || "Could not update supplier status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update supplier status.");
      }
    });
  }
  static {
    this.\u0275fac = function SupplierListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SupplierListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SupplierListComponent, selectors: [["app-supplier-list"]], viewQuery: function SupplierListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 10, vars: 10, consts: [["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Suppliers", "subtitle", "Manage device and medicine suppliers, contact details, and opening balances"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by name, contact person, phone, or country", 3, "filterChange", "showSearch", "selects"], ["emptyTitle", "No suppliers found", "emptyMessage", "No suppliers match the current filter. Try clearing filters or add a new supplier.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [3, "tone"], [1, "supplier-actions"], ["type", "button", "title", "Edit supplier", "aria-label", "Edit supplier", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"]], template: function SupplierListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 2)(1, "app-page-header", 3);
        \u0275\u0275template(2, SupplierListComponent_ng_container_2_Template, 4, 2, "ng-container", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 5);
        \u0275\u0275listener("filterChange", function SupplierListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-data-table", 6);
        \u0275\u0275template(5, SupplierListComponent_ng_template_5_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, SupplierListComponent_ng_template_7_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(9, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function SupplierListComponent_Template_app_pagination_pageChange_9_listener($event) {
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.supplier-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .supplier-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=supplier-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SupplierListComponent, [{
    type: Component,
    args: [{ selector: "app-supplier-list", standalone: true, imports: [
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
    title="Suppliers"
    subtitle="Manage device and medicine suppliers, contact details, and opening balances"
  >
    <ng-container *appCan="['suppliers', 'create']">
      <app-button variant="primary" (clicked)="openAddSupplier()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add supplier
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by name, contact person, phone, or country"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No suppliers found"
    emptyMessage="No suppliers match the current filter. Try clearing filters or add a new supplier."
  />

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="supplier-actions">
      <ng-container *appCan="['suppliers', 'edit']">
        <button
          type="button"
          class="icon-btn"
          title="Edit supplier"
          aria-label="Edit supplier"
          (click)="openEditSupplier(row)"
        >
          <lucide-icon [img]="PencilIcon" [size]="15" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          [class.icon-btn--danger]="row.isActive"
          [title]="row.isActive ? 'Deactivate supplier' : 'Activate supplier'"
          (click)="toggleSupplierActive(row)"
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
`, styles: ["/* src/app/pages/supplier/supplier-list/supplier-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.supplier-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .supplier-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=supplier-list.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SupplierListComponent, { className: "SupplierListComponent", filePath: "src/app/pages/supplier/supplier-list/supplier-list.component.ts", lineNumber: 58 });
})();
export {
  SupplierListComponent
};
//# sourceMappingURL=chunk-ZIGIO2LX.js.map
