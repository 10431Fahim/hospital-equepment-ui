import {
  CASH_IN_KIND_OPTIONS,
  CASH_OUT_KIND_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  todayIsoDate
} from "./chunk-JKKEHDHC.js";
import {
  TransactionService
} from "./chunk-6GZR6CEM.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  CheckboxControlValueAccessor,
  DateInputComponent,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  SelectComponent,
  TabsComponent,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import {
  ButtonComponent,
  CommonModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  setClassMetadata,
  signal,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/transaction/transaction-form/transaction-form.component.ts
function TransactionFormComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 5);
    \u0275\u0275listener("ngSubmit", function TransactionFormComponent_Conditional_5_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275elementStart(1, "div", 6);
    \u0275\u0275text(2, " Transfer between own accounts \u2014 this moves money between your accounts and is ");
    \u0275\u0275elementStart(3, "strong");
    \u0275\u0275text(4, "not");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " counted as income or expense. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 7);
    \u0275\u0275element(7, "app-date-input", 8)(8, "app-input", 9)(9, "app-select", 10)(10, "app-select", 11)(11, "app-select", 12)(12, "app-input", 13);
    \u0275\u0275elementStart(13, "div", 14);
    \u0275\u0275element(14, "app-input", 15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "div", 16)(16, "app-button", 17);
    \u0275\u0275listener("clicked", function TransactionFormComponent_Conditional_5_Template_app_button_clicked_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(17, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "app-button", 18);
    \u0275\u0275text(19, " Record transfer ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.transferForm);
    \u0275\u0275advance(7);
    \u0275\u0275property("required", true)("error", ctx_r1.getTransferError("date"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.getTransferError("amount"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.accountOptions())("allowEmpty", false)("required", true)("error", ctx_r1.getTransferError("fromAccount"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.accountOptions())("allowEmpty", false)("required", true)("error", ctx_r1.getTransferError("toAccount"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.methodOptions)("allowEmpty", true)("error", ctx_r1.getTransferError("method"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r1.getTransferError("reference"));
    \u0275\u0275advance(2);
    \u0275\u0275property("error", ctx_r1.getTransferError("note"));
    \u0275\u0275advance(4);
    \u0275\u0275property("loading", ctx_r1.saving());
  }
}
function TransactionFormComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 5);
    \u0275\u0275listener("ngSubmit", function TransactionFormComponent_Conditional_6_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.submit());
    });
    \u0275\u0275elementStart(1, "div", 7);
    \u0275\u0275element(2, "app-date-input", 8)(3, "app-select", 19)(4, "app-select", 20)(5, "app-input", 9)(6, "app-select", 12)(7, "app-input", 21);
    \u0275\u0275elementStart(8, "div", 14);
    \u0275\u0275element(9, "app-input", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "label", 22);
    \u0275\u0275element(11, "input", 23);
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "Already matched with bank statement (reconciled)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 16)(15, "app-button", 17);
    \u0275\u0275listener("clicked", function TransactionFormComponent_Conditional_6_Template_app_button_clicked_15_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cancel());
    });
    \u0275\u0275text(16, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "app-button", 18);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroup", ctx_r1.singleForm);
    \u0275\u0275advance(2);
    \u0275\u0275property("required", true)("error", ctx_r1.getSingleError("date"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.accountOptions())("allowEmpty", false)("required", true)("error", ctx_r1.getSingleError("account"));
    \u0275\u0275advance();
    \u0275\u0275property("label", ctx_r1.mode() === "in" ? "Cash in kind" : "Cash out kind")("options", ctx_r1.currentKindOptions)("allowEmpty", false)("required", true)("error", ctx_r1.getSingleError("kind"));
    \u0275\u0275advance();
    \u0275\u0275property("required", true)("error", ctx_r1.getSingleError("amount"));
    \u0275\u0275advance();
    \u0275\u0275property("options", ctx_r1.methodOptions)("allowEmpty", true)("error", ctx_r1.getSingleError("method"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r1.getSingleError("reference"));
    \u0275\u0275advance(2);
    \u0275\u0275property("error", ctx_r1.getSingleError("note"));
    \u0275\u0275advance(8);
    \u0275\u0275property("loading", ctx_r1.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.mode() === "in" ? "Save cash in" : "Save cash out", " ");
  }
}
var TransactionFormComponent = class _TransactionFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.accountService = inject(AccountService);
    this.transactionService = inject(TransactionService);
    this.uiService = inject(UiService);
    this.dialogRef = inject(MatDialogRef);
    this.data = inject(MAT_DIALOG_DATA, {
      optional: true
    });
    this.mode = signal(this.data?.mode ?? "in", ...ngDevMode ? [{ debugName: "mode" }] : (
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
    this.accountOptions = signal([], ...ngDevMode ? [{ debugName: "accountOptions" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loadingAccounts = signal(false, ...ngDevMode ? [{ debugName: "loadingAccounts" }] : (
      /* istanbul ignore next */
      []
    ));
    this.tabs = [
      { id: "in", label: "Cash in" },
      { id: "out", label: "Cash out" },
      { id: "transfer", label: "Transfer" }
    ];
    this.methodOptions = PAYMENT_METHOD_OPTIONS;
    this.cashInKindOptions = CASH_IN_KIND_OPTIONS;
    this.cashOutKindOptions = CASH_OUT_KIND_OPTIONS;
    this.singleForm = this.fb.nonNullable.group({
      date: [todayIsoDate(), [Validators.required]],
      account: [this.data?.defaultAccountId ?? "", [Validators.required]],
      kind: ["collection", [Validators.required]],
      amount: [
        "",
        [Validators.required, Validators.min(1)]
      ],
      method: ["Cash", [Validators.maxLength(80)]],
      reference: ["", [Validators.maxLength(120)]],
      note: ["", [Validators.maxLength(500)]],
      reconciled: [false]
    });
    this.transferForm = this.fb.nonNullable.group({
      date: [todayIsoDate(), [Validators.required]],
      fromAccount: [this.data?.defaultAccountId ?? "", [Validators.required]],
      toAccount: ["", [Validators.required]],
      amount: [
        "",
        [Validators.required, Validators.min(1)]
      ],
      method: ["Bank transfer", [Validators.maxLength(80)]],
      reference: ["", [Validators.maxLength(120)]],
      note: ["", [Validators.maxLength(500)]]
    });
  }
  ngOnInit() {
    this.syncKindForMode(this.mode());
    this.loadAccounts();
  }
  onTabChange(tabId) {
    const nextMode = tabId;
    this.mode.set(nextMode);
    this.submitted.set(false);
    this.syncKindForMode(nextMode);
  }
  syncKindForMode(mode) {
    if (mode === "in") {
      const current = this.singleForm.controls.kind.value;
      const isInKind = this.cashInKindOptions.some((o) => o.value === current);
      if (!isInKind) {
        this.singleForm.controls.kind.setValue("collection");
      }
    } else if (mode === "out") {
      const current = this.singleForm.controls.kind.value;
      const isOutKind = this.cashOutKindOptions.some((o) => o.value === current);
      if (!isOutKind) {
        this.singleForm.controls.kind.setValue("expense");
      }
    }
  }
  loadAccounts() {
    this.loadingAccounts.set(true);
    this.accountService.getAllAccounts({ isActive: true, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loadingAccounts.set(false);
        const list = res.data ?? [];
        const options = list.map((acc) => ({
          label: `${acc.name} (${acc.kind === "mobile" ? "Mobile" : acc.kind === "bank" ? "Bank" : "Cash"})`,
          value: acc._id
        }));
        this.accountOptions.set(options);
        if (list.length && !this.singleForm.controls.account.value) {
          this.singleForm.controls.account.setValue(list[0]._id);
        }
        if (list.length && !this.transferForm.controls.fromAccount.value) {
          this.transferForm.controls.fromAccount.setValue(list[0]._id);
        }
        if (list.length > 1 && !this.transferForm.controls.toAccount.value) {
          const firstId = this.transferForm.controls.fromAccount.value;
          const second = list.find((a) => a._id !== firstId) ?? list[1];
          this.transferForm.controls.toAccount.setValue(second._id);
        }
      },
      error: (err) => {
        this.loadingAccounts.set(false);
        this.uiService.error(err?.error?.message || "Could not load active accounts.");
      }
    });
  }
  get currentKindOptions() {
    return this.mode() === "in" ? this.cashInKindOptions : this.cashOutKindOptions;
  }
  getSingleError(name) {
    const control = this.singleForm.controls[name];
    if (!control.invalid || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    if (control.hasError("min")) {
      return "Amount must be at least 1.";
    }
    return "Please enter a valid value.";
  }
  getTransferError(name) {
    const control = this.transferForm.controls[name];
    if (name === "toAccount" && (control.touched || this.submitted()) && this.transferForm.controls.fromAccount.value && this.transferForm.controls.fromAccount.value === control.value) {
      return "Destination account must be different from source account.";
    }
    if (!control.invalid || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    if (control.hasError("min")) {
      return "Amount must be at least 1.";
    }
    return "Please enter a valid value.";
  }
  submit() {
    this.submitted.set(true);
    if (this.mode() === "transfer") {
      this.submitTransfer();
      return;
    }
    this.submitSingle();
  }
  submitSingle() {
    this.singleForm.markAllAsTouched();
    if (this.singleForm.invalid) {
      return;
    }
    const raw = this.singleForm.getRawValue();
    const amount = Math.round(Number(raw.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error("Enter a valid whole-Taka amount (minimum 1).");
      return;
    }
    const payload = {
      date: raw.date,
      account: raw.account,
      direction: this.mode() === "in" ? "in" : "out",
      kind: raw.kind,
      amount,
      method: raw.method.trim() || void 0,
      reference: raw.reference.trim() || void 0,
      note: raw.note.trim() || void 0,
      reconciled: raw.reconciled
    };
    this.saving.set(true);
    this.transactionService.createTransaction(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not save transaction.");
          return;
        }
        this.uiService.success(this.mode() === "in" ? "Cash in recorded." : "Cash out recorded.");
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save transaction.");
      }
    });
  }
  submitTransfer() {
    this.transferForm.markAllAsTouched();
    const raw = this.transferForm.getRawValue();
    if (this.transferForm.invalid || raw.fromAccount && raw.fromAccount === raw.toAccount) {
      return;
    }
    const amount = Math.round(Number(raw.amount));
    if (!Number.isFinite(amount) || amount < 1) {
      this.uiService.error("Enter a valid whole-Taka amount (minimum 1).");
      return;
    }
    const payload = {
      date: raw.date,
      fromAccount: raw.fromAccount,
      toAccount: raw.toAccount,
      amount,
      method: raw.method.trim() || void 0,
      reference: raw.reference.trim() || void 0,
      note: raw.note.trim() || void 0
    };
    this.saving.set(true);
    this.transactionService.transfer(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not record transfer.");
          return;
        }
        this.uiService.success("Transfer between accounts recorded.");
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not record transfer.");
      }
    });
  }
  cancel() {
    this.dialogRef.close(false);
  }
  static {
    this.\u0275fac = function TransactionFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TransactionFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TransactionFormComponent, selectors: [["app-transaction-form"]], decls: 7, vars: 3, consts: [[1, "tx-dialog"], [1, "tx-dialog__header"], [1, "tx-dialog__title"], [3, "tabChange", "tabs", "activeTab"], [1, "tx-form", 3, "formGroup"], [1, "tx-form", 3, "ngSubmit", "formGroup"], ["role", "note", 1, "tx-notice"], [1, "tx-form__grid"], ["label", "Date", "formControlName", "date", 3, "required", "error"], ["label", "Amount (\u09F3)", "type", "number", "align", "right", "step", "1", "min", "1", "placeholder", "0", "formControlName", "amount", 3, "required", "error"], ["label", "From account", "formControlName", "fromAccount", 3, "options", "allowEmpty", "required", "error"], ["label", "To account", "formControlName", "toAccount", 3, "options", "allowEmpty", "required", "error"], ["label", "Method", "placeholder", "Select method", "formControlName", "method", 3, "options", "allowEmpty", "error"], ["label", "Reference", "placeholder", "Cheque no, slip no, or ref", "formControlName", "reference", 3, "error"], [1, "tx-form__full"], ["label", "Note", "placeholder", "Optional note", "formControlName", "note", 3, "error"], [1, "tx-dialog__actions"], ["variant", "secondary", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "loading"], ["label", "Account", "formControlName", "account", 3, "options", "allowEmpty", "required", "error"], ["formControlName", "kind", 3, "label", "options", "allowEmpty", "required", "error"], ["label", "Reference", "placeholder", "Invoice, cheque, or receipt no", "formControlName", "reference", 3, "error"], [1, "tx-checkbox", "tx-form__full"], ["type", "checkbox", "formControlName", "reconciled"]], template: function TransactionFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3, "Record money movement");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "app-tabs", 3);
        \u0275\u0275listener("tabChange", function TransactionFormComponent_Template_app_tabs_tabChange_4_listener($event) {
          return ctx.onTabChange($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(5, TransactionFormComponent_Conditional_5_Template, 20, 19, "form", 4)(6, TransactionFormComponent_Conditional_6_Template, 19, 21, "form", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("tabs", ctx.tabs)("activeTab", ctx.mode());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mode() === "transfer" ? 5 : 6);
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
      TabsComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent
    ], styles: ["\n.tx-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  min-width: min(580px, 92vw);\n}\n.tx-dialog__header[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  margin-bottom: var(--space-4);\n}\n.tx-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.tx-notice[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-left: 3px solid var(--color-accent);\n  border-radius: var(--radius);\n  background: var(--color-page);\n  font-size: 13px;\n  color: var(--color-ink);\n  line-height: 1.45;\n}\n.tx-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.tx-form__full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n.tx-checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.tx-checkbox[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.tx-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: var(--space-5);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 640px) {\n  .tx-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=transaction-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TransactionFormComponent, [{
    type: Component,
    args: [{ selector: "app-transaction-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      TabsComponent,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="tx-dialog">
  <div class="tx-dialog__header">
    <h2 class="tx-dialog__title">Record money movement</h2>
    <app-tabs
      [tabs]="tabs"
      [activeTab]="mode()"
      (tabChange)="onTabChange($event)"
    />
  </div>

  @if (mode() === 'transfer') {
    <form class="tx-form" [formGroup]="transferForm" (ngSubmit)="submit()">
      <div class="tx-notice" role="note">
        Transfer between own accounts \u2014 this moves money between your accounts
        and is <strong>not</strong> counted as income or expense.
      </div>

      <div class="tx-form__grid">
        <app-date-input
          label="Date"
          [required]="true"
          formControlName="date"
          [error]="getTransferError('date')"
        />

        <app-input
          label="Amount (\u09F3)"
          type="number"
          align="right"
          step="1"
          min="1"
          placeholder="0"
          [required]="true"
          formControlName="amount"
          [error]="getTransferError('amount')"
        />

        <app-select
          label="From account"
          [options]="accountOptions()"
          [allowEmpty]="false"
          [required]="true"
          formControlName="fromAccount"
          [error]="getTransferError('fromAccount')"
        />

        <app-select
          label="To account"
          [options]="accountOptions()"
          [allowEmpty]="false"
          [required]="true"
          formControlName="toAccount"
          [error]="getTransferError('toAccount')"
        />

        <app-select
          label="Method"
          [options]="methodOptions"
          [allowEmpty]="true"
          placeholder="Select method"
          formControlName="method"
          [error]="getTransferError('method')"
        />

        <app-input
          label="Reference"
          placeholder="Cheque no, slip no, or ref"
          formControlName="reference"
          [error]="getTransferError('reference')"
        />

        <div class="tx-form__full">
          <app-input
            label="Note"
            placeholder="Optional note"
            formControlName="note"
            [error]="getTransferError('note')"
          />
        </div>
      </div>

      <div class="tx-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">Cancel</app-button>
        <app-button variant="primary" type="submit" [loading]="saving()">
          Record transfer
        </app-button>
      </div>
    </form>
  } @else {
    <form class="tx-form" [formGroup]="singleForm" (ngSubmit)="submit()">
      <div class="tx-form__grid">
        <app-date-input
          label="Date"
          [required]="true"
          formControlName="date"
          [error]="getSingleError('date')"
        />

        <app-select
          label="Account"
          [options]="accountOptions()"
          [allowEmpty]="false"
          [required]="true"
          formControlName="account"
          [error]="getSingleError('account')"
        />

        <app-select
          [label]="mode() === 'in' ? 'Cash in kind' : 'Cash out kind'"
          [options]="currentKindOptions"
          [allowEmpty]="false"
          [required]="true"
          formControlName="kind"
          [error]="getSingleError('kind')"
        />

        <app-input
          label="Amount (\u09F3)"
          type="number"
          align="right"
          step="1"
          min="1"
          placeholder="0"
          [required]="true"
          formControlName="amount"
          [error]="getSingleError('amount')"
        />

        <app-select
          label="Method"
          [options]="methodOptions"
          [allowEmpty]="true"
          placeholder="Select method"
          formControlName="method"
          [error]="getSingleError('method')"
        />

        <app-input
          label="Reference"
          placeholder="Invoice, cheque, or receipt no"
          formControlName="reference"
          [error]="getSingleError('reference')"
        />

        <div class="tx-form__full">
          <app-input
            label="Note"
            placeholder="Optional note"
            formControlName="note"
            [error]="getSingleError('note')"
          />
        </div>

        <label class="tx-checkbox tx-form__full">
          <input type="checkbox" formControlName="reconciled" />
          <span>Already matched with bank statement (reconciled)</span>
        </label>
      </div>

      <div class="tx-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">Cancel</app-button>
        <app-button variant="primary" type="submit" [loading]="saving()">
          {{ mode() === 'in' ? 'Save cash in' : 'Save cash out' }}
        </app-button>
      </div>
    </form>
  }
</div>
`, styles: ["/* src/app/pages/transaction/transaction-form/transaction-form.component.scss */\n.tx-dialog {\n  padding: var(--space-5);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  min-width: min(580px, 92vw);\n}\n.tx-dialog__header {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n  margin-bottom: var(--space-4);\n}\n.tx-dialog__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.tx-notice {\n  margin-bottom: var(--space-4);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-left: 3px solid var(--color-accent);\n  border-radius: var(--radius);\n  background: var(--color-page);\n  font-size: 13px;\n  color: var(--color-ink);\n  line-height: 1.45;\n}\n.tx-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.tx-form__full {\n  grid-column: 1/-1;\n}\n.tx-checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  min-height: 36px;\n  font-size: 13px;\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.tx-checkbox input[type=checkbox] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.tx-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: var(--space-5);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 640px) {\n  .tx-form__grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=transaction-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TransactionFormComponent, { className: "TransactionFormComponent", filePath: "src/app/pages/transaction/transaction-form/transaction-form.component.ts", lineNumber: 89 });
})();

export {
  TransactionFormComponent
};
//# sourceMappingURL=chunk-BQUWUMSI.js.map
