import {
  ExpenseService
} from "./chunk-YHWGELFD.js";
import {
  getRefId
} from "./chunk-FLNT5QYW.js";
import {
  PAYMENT_METHOD_OPTIONS,
  todayIsoDate
} from "./chunk-JKKEHDHC.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  DateInputComponent,
  FileUploadComponent,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  ArrowLeft,
  LucideAngularComponent,
  LucideAngularModule
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext
} from "./chunk-3NNACKLW.js";

// src/app/pages/expense/expense-form/expense-form.component.ts
var ExpenseFormComponent = class _ExpenseFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.expenseService = inject(ExpenseService);
    this.accountService = inject(AccountService);
    this.uiService = inject(UiService);
    this.ArrowLeftIcon = ArrowLeft;
    this.methodOptions = PAYMENT_METHOD_OPTIONS;
    this.allCategories = signal([], ...ngDevMode ? [{ debugName: "allCategories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.selectedCategoryId = signal("", ...ngDevMode ? [{ debugName: "selectedCategoryId" }] : (
      /* istanbul ignore next */
      []
    ));
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.uploadedReceipts = signal([], ...ngDevMode ? [{ debugName: "uploadedReceipts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingCategories = signal(false, ...ngDevMode ? [{ debugName: "loadingCategories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingAccounts = signal(false, ...ngDevMode ? [{ debugName: "loadingAccounts" }] : (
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
    this.categoryOptions = computed(() => this.allCategories().filter((cat) => !cat.parent && cat.isActive).map((cat) => ({ label: cat.name, value: cat._id })), ...ngDevMode ? [{ debugName: "categoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.subCategoryOptions = computed(() => {
      const parentId = this.selectedCategoryId();
      if (!parentId) {
        return [];
      }
      return this.allCategories().filter((cat) => getRefId(cat.parent) === parentId && cat.isActive).map((cat) => ({ label: cat.name, value: cat._id }));
    }, ...ngDevMode ? [{ debugName: "subCategoryOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      date: [todayIsoDate(), [Validators.required]],
      category: ["", [Validators.required]],
      subCategory: [""],
      amount: [null, [Validators.required, Validators.min(1)]],
      account: ["", [Validators.required]],
      method: ["Cash"],
      paidTo: [""],
      note: [""]
    });
  }
  ngOnInit() {
    this.loadCategories();
    this.loadAccounts();
    this.form.controls.category.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((categoryId) => {
      this.selectedCategoryId.set(categoryId || "");
      this.form.controls.subCategory.setValue("");
    });
  }
  onReceiptsChange(items) {
    this.uploadedReceipts.set(items);
  }
  fieldError(name) {
    const ctrl = this.form.controls[name];
    if (!ctrl || !ctrl.touched && !this.submitted() || !ctrl.errors) {
      return "";
    }
    if (ctrl.errors["required"]) {
      return "This field is required.";
    }
    if (ctrl.errors["min"]) {
      return "Amount must be at least 1.";
    }
    return "Invalid value.";
  }
  goBack() {
    void this.router.navigate(["/money/expenses"]);
  }
  submit() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving()) {
      return;
    }
    const v = this.form.getRawValue();
    const amount = Math.round(Number(v.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error("Enter a valid amount of at least 1.");
      return;
    }
    const payload = {
      date: v.date,
      category: v.category,
      subCategory: v.subCategory || null,
      amount,
      account: v.account
    };
    if (v.method?.trim())
      payload.method = v.method.trim();
    if (v.paidTo?.trim())
      payload.paidTo = v.paidTo.trim();
    if (v.note?.trim())
      payload.note = v.note.trim();
    const attachmentUrls = this.uploadedReceipts().map((a) => a.url).filter((u) => Boolean(u));
    if (attachmentUrls.length > 0) {
      payload.attachments = attachmentUrls;
    }
    this.saving.set(true);
    this.expenseService.createExpense(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not save expense.");
          return;
        }
        this.uiService.success("Expense saved and cash-out recorded.");
        this.goBack();
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save expense. Please try again.");
      }
    });
  }
  loadCategories() {
    this.loadingCategories.set(true);
    this.expenseService.getAllCategories({ page: 1, pageSize: 200, isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.allCategories.set(res.data ?? []);
        this.loadingCategories.set(false);
      },
      error: () => {
        this.loadingCategories.set(false);
        this.uiService.error("Failed to load expense categories.");
      }
    });
  }
  loadAccounts() {
    this.loadingAccounts.set(true);
    this.accountService.getAllAccounts({ page: 1, pageSize: 100, isActive: true }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        const items = res.data ?? [];
        this.accountOptions.set(items.map((a) => ({ label: a.name, value: a._id })));
        if (!this.form.controls.account.value && items.length === 1) {
          this.form.controls.account.setValue(items[0]._id);
        }
        this.loadingAccounts.set(false);
      },
      error: () => {
        this.loadingAccounts.set(false);
        this.uiService.error("Failed to load accounts.");
      }
    });
  }
  static {
    this.\u0275fac = function ExpenseFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ExpenseFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ExpenseFormComponent, selectors: [["app-expense-form"]], decls: 23, vars: 26, consts: [[1, "expense-form-page"], ["title", "New expense", "subtitle", "Saving creates a cash-out transaction from the selected account"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], [1, "surface-card", "form-card", 3, "ngSubmit", "formGroup"], [1, "form-grid"], ["label", "Date", "formControlName", "date", 3, "required", "error"], ["label", "Amount (BDT)", "type", "number", "align", "right", "placeholder", "0", "formControlName", "amount", 3, "min", "step", "required", "error"], ["label", "Category", "placeholder", "Select category", "formControlName", "category", 3, "options", "disabled", "required", "error"], ["label", "Sub-category", "formControlName", "subCategory", 3, "placeholder", "options", "allowEmpty", "disabled"], ["label", "Paid from account", "placeholder", "Select account", "formControlName", "account", 3, "options", "disabled", "required", "error"], ["label", "Payment method", "placeholder", "Select method", "formControlName", "method", 3, "options", "allowEmpty"], ["label", "Paid to", "placeholder", "e.g. Landlord, Courier, Staff name", "formControlName", "paidTo"], ["label", "Note", "placeholder", "Optional note or bill reference", "formControlName", "note"], [1, "receipt-section"], ["label", "Receipt photo", "hint", "Snap a receipt on your phone or upload an image / PDF (up to 10 MB).", "accept", "image/jpeg,image/png,image/webp,application/pdf", "linkedModule", "expense", "capture", "environment", 3, "attachmentsChange", "multiple"], [1, "form-actions"], ["variant", "secondary", "type", "button", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "loading", "disabled"]], template: function ExpenseFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "app-page-header", 1)(2, "app-button", 2);
        \u0275\u0275listener("clicked", function ExpenseFormComponent_Template_app_button_clicked_2_listener() {
          return ctx.goBack();
        });
        \u0275\u0275element(3, "lucide-icon", 3);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Back to expenses");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function ExpenseFormComponent_Template_form_ngSubmit_6_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(7, "div", 5);
        \u0275\u0275element(8, "app-date-input", 6)(9, "app-input", 7)(10, "app-select", 8)(11, "app-select", 9)(12, "app-select", 10)(13, "app-select", 11)(14, "app-input", 12)(15, "app-input", 13);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 14)(17, "app-file-upload", 15);
        \u0275\u0275listener("attachmentsChange", function ExpenseFormComponent_Template_app_file_upload_attachmentsChange_17_listener($event) {
          return ctx.onReceiptsChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "div", 16)(19, "app-button", 17);
        \u0275\u0275listener("clicked", function ExpenseFormComponent_Template_app_button_clicked_19_listener() {
          return ctx.goBack();
        });
        \u0275\u0275text(20, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "app-button", 18);
        \u0275\u0275text(22, " Save expense ");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.ArrowLeftIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(2);
        \u0275\u0275property("required", true)("error", ctx.fieldError("date"));
        \u0275\u0275advance();
        \u0275\u0275property("min", 1)("step", 1)("required", true)("error", ctx.fieldError("amount"));
        \u0275\u0275advance();
        \u0275\u0275property("options", ctx.categoryOptions())("disabled", ctx.loadingCategories())("required", true)("error", ctx.fieldError("category"));
        \u0275\u0275advance();
        \u0275\u0275property("placeholder", ctx.subCategoryOptions().length ? "Optional sub-category" : "No sub-categories")("options", ctx.subCategoryOptions())("allowEmpty", true)("disabled", ctx.subCategoryOptions().length === 0);
        \u0275\u0275advance();
        \u0275\u0275property("options", ctx.accountOptions())("disabled", ctx.loadingAccounts())("required", true)("error", ctx.fieldError("account"));
        \u0275\u0275advance();
        \u0275\u0275property("options", ctx.methodOptions)("allowEmpty", true);
        \u0275\u0275advance(4);
        \u0275\u0275property("multiple", true);
        \u0275\u0275advance(4);
        \u0275\u0275property("loading", ctx.saving())("disabled", ctx.saving());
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
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      FileUploadComponent
    ], styles: ["\n.expense-form-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  max-width: 820px;\n}\n.surface-card[_ngcontent-%COMP%] {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n}\n.form-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n}\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-4);\n}\n@media (min-width: 640px) {\n  .form-card[_ngcontent-%COMP%] {\n    padding: var(--space-5);\n  }\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.receipt-section[_ngcontent-%COMP%] {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column-reverse;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (min-width: 640px) {\n  .form-actions[_ngcontent-%COMP%] {\n    flex-direction: row;\n    justify-content: flex-end;\n  }\n}\n/*# sourceMappingURL=expense-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ExpenseFormComponent, [{
    type: Component,
    args: [{ selector: "app-expense-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent,
      FileUploadComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="expense-form-page">
  <app-page-header
    title="New expense"
    subtitle="Saving creates a cash-out transaction from the selected account"
  >
    <app-button variant="secondary" (clicked)="goBack()">
      <lucide-icon [img]="ArrowLeftIcon" [size]="16" />
      <span>Back to expenses</span>
    </app-button>
  </app-page-header>

  <form class="surface-card form-card" [formGroup]="form" (ngSubmit)="submit()">
    <div class="form-grid">
      <app-date-input
        label="Date"
        formControlName="date"
        [required]="true"
        [error]="fieldError('date')"
      />

      <app-input
        label="Amount (BDT)"
        type="number"
        align="right"
        placeholder="0"
        formControlName="amount"
        [min]="1"
        [step]="1"
        [required]="true"
        [error]="fieldError('amount')"
      />

      <app-select
        label="Category"
        placeholder="Select category"
        [options]="categoryOptions()"
        [disabled]="loadingCategories()"
        [required]="true"
        [error]="fieldError('category')"
        formControlName="category"
      />

      <app-select
        label="Sub-category"
        [placeholder]="
          subCategoryOptions().length
            ? 'Optional sub-category'
            : 'No sub-categories'
        "
        [options]="subCategoryOptions()"
        [allowEmpty]="true"
        [disabled]="subCategoryOptions().length === 0"
        formControlName="subCategory"
      />

      <app-select
        label="Paid from account"
        placeholder="Select account"
        [options]="accountOptions()"
        [disabled]="loadingAccounts()"
        [required]="true"
        [error]="fieldError('account')"
        formControlName="account"
      />

      <app-select
        label="Payment method"
        placeholder="Select method"
        [options]="methodOptions"
        [allowEmpty]="true"
        formControlName="method"
      />

      <app-input
        label="Paid to"
        placeholder="e.g. Landlord, Courier, Staff name"
        formControlName="paidTo"
      />

      <app-input
        label="Note"
        placeholder="Optional note or bill reference"
        formControlName="note"
      />
    </div>

    <div class="receipt-section">
      <app-file-upload
        label="Receipt photo"
        hint="Snap a receipt on your phone or upload an image / PDF (up to 10 MB)."
        accept="image/jpeg,image/png,image/webp,application/pdf"
        [multiple]="true"
        linkedModule="expense"
        capture="environment"
        (attachmentsChange)="onReceiptsChange($event)"
      />
    </div>

    <div class="form-actions">
      <app-button variant="secondary" type="button" (clicked)="goBack()">
        Cancel
      </app-button>
      <app-button
        variant="primary"
        type="submit"
        [loading]="saving()"
        [disabled]="saving()"
      >
        Save expense
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/expense/expense-form/expense-form.component.scss */\n.expense-form-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  max-width: 820px;\n}\n.surface-card {\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius-card);\n}\n.form-card {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n  padding: var(--space-4);\n}\n.form-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: var(--space-4);\n}\n@media (min-width: 640px) {\n  .form-card {\n    padding: var(--space-5);\n  }\n  .form-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.receipt-section {\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n.form-actions {\n  display: flex;\n  flex-direction: column-reverse;\n  gap: var(--space-2);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (min-width: 640px) {\n  .form-actions {\n    flex-direction: row;\n    justify-content: flex-end;\n  }\n}\n/*# sourceMappingURL=expense-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ExpenseFormComponent, { className: "ExpenseFormComponent", filePath: "src/app/pages/expense/expense-form/expense-form.component.ts", lineNumber: 71 });
})();
export {
  ExpenseFormComponent
};
//# sourceMappingURL=chunk-PNM26ZGS.js.map
