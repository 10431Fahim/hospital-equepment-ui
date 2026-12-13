import {
  TransactionService
} from "./chunk-6GZR6CEM.js";
import {
  AccountService
} from "./chunk-U4EEJOCC.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
import {
  BadgeComponent,
  DataTableComponent,
  DateInputComponent,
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
  BookOpen,
  CircleCheck,
  CircleX,
  FileSpreadsheet,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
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
  ViewChild,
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
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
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

// src/app/pages/account/account-form/account-form.component.ts
function AccountFormComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 13)(1, "app-input", 14)(2, "app-input", 15)(3, "app-input", 16);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("error", ctx_r0.getError("bankName"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r0.getError("branch"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r0.getError("accountName"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r0.getError("lastDigits"));
  }
}
function AccountFormComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 17)(1, "app-input", 18);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("error", ctx_r0.getError("accountName"));
    \u0275\u0275advance();
    \u0275\u0275property("error", ctx_r0.getError("lastDigits"));
  }
}
var AccountFormComponent = class _AccountFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.destroyRef = inject(DestroyRef);
    this.accountService = inject(AccountService);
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
    this.isEditMode = Boolean(this.data?.account?._id);
    this.kindOptions = [
      { label: "Cash in hand", value: "cash" },
      { label: "Bank account", value: "bank" },
      { label: "Mobile banking (bKash / Nagad)", value: "mobile" }
    ];
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(120)]],
      kind: ["cash", [Validators.required]],
      bankName: ["", [Validators.maxLength(120)]],
      branch: ["", [Validators.maxLength(120)]],
      accountName: ["", [Validators.maxLength(120)]],
      lastDigits: [
        "",
        [Validators.maxLength(4), Validators.pattern(/^\d{0,4}$/)]
      ],
      openingBalance: [0],
      openingDate: [this.todayIso()]
    });
  }
  ngOnInit() {
    const account = this.data?.account;
    if (account) {
      this.form.patchValue({
        name: account.name ?? "",
        kind: account.kind ?? "cash",
        bankName: account.bankName ?? "",
        branch: account.branch ?? "",
        accountName: account.accountName ?? "",
        lastDigits: account.lastDigits ?? "",
        openingBalance: account.openingBalance ?? 0,
        openingDate: this.toIsoDate(account.openingDate) || this.todayIso()
      });
    }
  }
  get selectedKind() {
    return this.form.controls.kind.value;
  }
  getError(controlName) {
    const control = this.form.controls[controlName];
    if (!control.invalid || !control.touched && !this.submitted()) {
      return "";
    }
    if (control.hasError("required")) {
      return "This field is required.";
    }
    if (control.hasError("pattern") && controlName === "lastDigits") {
      return "Enter at most 4 digits only (never a full account number).";
    }
    if (control.hasError("maxlength")) {
      return "Value is too long.";
    }
    return "Please enter a valid value.";
  }
  submit() {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      return;
    }
    const raw = this.form.getRawValue();
    const kind = raw.kind;
    const openingBalanceRaw = Number(raw.openingBalance);
    const openingBalance = Number.isFinite(openingBalanceRaw) ? Math.round(openingBalanceRaw) : 0;
    const payload = {
      name: raw.name.trim(),
      kind,
      openingBalance,
      openingDate: raw.openingDate || void 0
    };
    if (kind === "bank") {
      payload.bankName = raw.bankName.trim();
      payload.branch = raw.branch.trim();
      payload.accountName = raw.accountName.trim();
      payload.lastDigits = raw.lastDigits.trim();
    } else if (kind === "mobile") {
      payload.accountName = raw.accountName.trim();
      payload.lastDigits = raw.lastDigits.trim();
      payload.bankName = "";
      payload.branch = "";
    } else {
      payload.bankName = "";
      payload.branch = "";
      payload.accountName = "";
      payload.lastDigits = "";
    }
    this.saving.set(true);
    const request$ = this.isEditMode && this.data?.account?._id ? this.accountService.updateAccount(this.data.account._id, payload) : this.accountService.createAccount(payload);
    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (!res.success) {
          this.uiService.error(res.message || "Could not save account.");
          return;
        }
        this.uiService.success(this.isEditMode ? "Account updated." : "Account created.");
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not save account. Please try again.");
      }
    });
  }
  cancel() {
    this.dialogRef.close(false);
  }
  todayIso() {
    const now = /* @__PURE__ */ new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  toIsoDate(value) {
    if (!value) {
      return "";
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return "";
    }
    return parsed.toISOString().slice(0, 10);
  }
  static {
    this.\u0275fac = function AccountFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccountFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountFormComponent, selectors: [["app-account-form"]], decls: 20, vars: 14, consts: [[1, "account-dialog"], [1, "account-dialog__header"], [1, "account-dialog__title"], [1, "account-dialog__subtitle"], [1, "account-form", 3, "ngSubmit", "formGroup"], [1, "account-form__grid"], ["label", "Account name", "placeholder", "e.g. Main Cash, Prime Bank, bKash Merchant", "formControlName", "name", 3, "required", "error"], ["label", "Account type", "formControlName", "kind", 3, "options", "allowEmpty", "required", "error"], ["label", "Opening balance (\u09F3)", "type", "number", "align", "right", "step", "1", "placeholder", "0", "formControlName", "openingBalance", 3, "error"], ["label", "Opening date", "formControlName", "openingDate", 3, "error"], [1, "account-dialog__actions"], ["variant", "secondary", 3, "clicked"], ["variant", "primary", "type", "submit", 3, "loading"], ["label", "Bank name", "placeholder", "e.g. Prime Bank", "formControlName", "bankName", 3, "error"], ["label", "Branch", "placeholder", "e.g. Dhanmondi Branch", "formControlName", "branch", 3, "error"], ["label", "Account title", "placeholder", "Name on the bank account", "formControlName", "accountName", 3, "error"], ["label", "Last 4 digits", "placeholder", "e.g. 4821", "helperText", "Last 4 digits only; never enter a full account number.", "formControlName", "lastDigits", 3, "error"], ["label", "Provider / Wallet name", "placeholder", "e.g. bKash, Nagad, Rocket", "formControlName", "accountName", 3, "error"], ["label", "Last 4 digits (optional)", "placeholder", "e.g. 9012", "helperText", "Last 4 digits of wallet number only.", "formControlName", "lastDigits", 3, "error"]], template: function AccountFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h2", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 3);
        \u0275\u0275text(6, " Cash in hand, bank account (last 4 digits only), or mobile banking. ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(7, "form", 4);
        \u0275\u0275listener("ngSubmit", function AccountFormComponent_Template_form_ngSubmit_7_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(8, "div", 5);
        \u0275\u0275element(9, "app-input", 6)(10, "app-select", 7);
        \u0275\u0275conditionalCreate(11, AccountFormComponent_Conditional_11_Template, 4, 4);
        \u0275\u0275conditionalCreate(12, AccountFormComponent_Conditional_12_Template, 2, 2);
        \u0275\u0275element(13, "app-input", 8)(14, "app-date-input", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 10)(16, "app-button", 11);
        \u0275\u0275listener("clicked", function AccountFormComponent_Template_app_button_clicked_16_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(17, "Cancel");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "app-button", 12);
        \u0275\u0275text(19);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit account" : "New account", " ");
        \u0275\u0275advance(3);
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(2);
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("options", ctx.kindOptions)("allowEmpty", false)("required", true)("error", ctx.getError("kind"));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selectedKind === "bank" ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.selectedKind === "mobile" ? 12 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("openingBalance"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("openingDate"));
        \u0275\u0275advance(4);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Create account", " ");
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
      SelectComponent,
      DateInputComponent
    ], styles: ["\n.account-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  min-width: min(560px, 92vw);\n}\n.account-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n  padding-bottom: var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.account-dialog__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.account-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.account-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.account-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: var(--space-5);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 640px) {\n  .account-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=account-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountFormComponent, [{
    type: Component,
    args: [{ selector: "app-account-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent,
      DateInputComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="account-dialog">
  <div class="account-dialog__header">
    <div>
      <h2 class="account-dialog__title">
        {{ isEditMode ? 'Edit account' : 'New account' }}
      </h2>
      <p class="account-dialog__subtitle">
        Cash in hand, bank account (last 4 digits only), or mobile banking.
      </p>
    </div>
  </div>

  <form class="account-form" [formGroup]="form" (ngSubmit)="submit()">
    <div class="account-form__grid">
      <app-input
        label="Account name"
        placeholder="e.g. Main Cash, Prime Bank, bKash Merchant"
        [required]="true"
        formControlName="name"
        [error]="getError('name')"
      />

      <app-select
        label="Account type"
        [options]="kindOptions"
        [allowEmpty]="false"
        [required]="true"
        formControlName="kind"
        [error]="getError('kind')"
      />

      @if (selectedKind === 'bank') {
        <app-input
          label="Bank name"
          placeholder="e.g. Prime Bank"
          formControlName="bankName"
          [error]="getError('bankName')"
        />

        <app-input
          label="Branch"
          placeholder="e.g. Dhanmondi Branch"
          formControlName="branch"
          [error]="getError('branch')"
        />

        <app-input
          label="Account title"
          placeholder="Name on the bank account"
          formControlName="accountName"
          [error]="getError('accountName')"
        />

        <app-input
          label="Last 4 digits"
          placeholder="e.g. 4821"
          helperText="Last 4 digits only; never enter a full account number."
          formControlName="lastDigits"
          [error]="getError('lastDigits')"
        />
      }

      @if (selectedKind === 'mobile') {
        <app-input
          label="Provider / Wallet name"
          placeholder="e.g. bKash, Nagad, Rocket"
          formControlName="accountName"
          [error]="getError('accountName')"
        />

        <app-input
          label="Last 4 digits (optional)"
          placeholder="e.g. 9012"
          helperText="Last 4 digits of wallet number only."
          formControlName="lastDigits"
          [error]="getError('lastDigits')"
        />
      }

      <app-input
        label="Opening balance (\u09F3)"
        type="number"
        align="right"
        step="1"
        placeholder="0"
        formControlName="openingBalance"
        [error]="getError('openingBalance')"
      />

      <app-date-input
        label="Opening date"
        formControlName="openingDate"
        [error]="getError('openingDate')"
      />
    </div>

    <div class="account-dialog__actions">
      <app-button variant="secondary" (clicked)="cancel()">Cancel</app-button>
      <app-button variant="primary" type="submit" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Create account' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/account/account-form/account-form.component.scss */\n.account-dialog {\n  padding: var(--space-5);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  min-width: min(560px, 92vw);\n}\n.account-dialog__header {\n  margin-bottom: var(--space-4);\n  padding-bottom: var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.account-dialog__title {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.account-dialog__subtitle {\n  margin: 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.account-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-4);\n}\n.account-dialog__actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  margin-top: var(--space-5);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 640px) {\n  .account-form__grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=account-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountFormComponent, { className: "AccountFormComponent", filePath: "src/app/pages/account/account-form/account-form.component.ts", lineNumber: 66 });
})();

// src/app/pages/account/account-list/account-list.component.ts
var _c0 = ["kindTpl"];
var _c1 = ["statusTpl"];
var _c2 = ["actionsTpl"];
var _c3 = () => ["accounts", "create"];
var _c4 = () => ["accounts", "edit"];
function AccountListComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 5);
    \u0275\u0275listener("clicked", function AccountListComponent_Conditional_5_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openStatement());
    });
    \u0275\u0275element(1, "lucide-icon", 6);
    \u0275\u0275text(2, " Statements ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.FileSpreadsheetIcon)("size", 16);
  }
}
function AccountListComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 13);
    \u0275\u0275listener("clicked", function AccountListComponent_ng_container_6_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openNewAccount());
    });
    \u0275\u0275element(2, "lucide-icon", 6);
    \u0275\u0275text(3, " New account ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function AccountListComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 14)(2, "span", 15);
    \u0275\u0275text(3, "Total balance");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 16);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 17)(8, "span", 15);
    \u0275\u0275text(9, "Cash in hand");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 16);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 17)(14, "span", 15);
    \u0275\u0275text(15, "Bank accounts");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span", 16);
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "taka");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 17)(20, "span", 15);
    \u0275\u0275text(21, "Mobile banking");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 16);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "taka");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 4, ctx_r1.balancesSummary().totalBalance));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 6, ctx_r1.cashTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(18, 8, ctx_r1.bankTotal()));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(24, 10, ctx_r1.mobileTotal()));
  }
}
function AccountListComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.getKindTone(row_r4.kind));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getKindLabel(row_r4.kind), " ");
  }
}
function AccountListComponent_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r5 = ctx.$implicit;
    \u0275\u0275property("tone", row_r5.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r5.isActive ? "Active" : "Inactive", " ");
  }
}
function AccountListComponent_ng_template_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function AccountListComponent_ng_template_14_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r6);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openStatement(row_r7, $event));
    });
    \u0275\u0275element(1, "lucide-icon", 6);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Statement");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.FileSpreadsheetIcon)("size", 15);
  }
}
function AccountListComponent_ng_template_14_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 22);
    \u0275\u0275listener("click", function AccountListComponent_ng_template_14_ng_container_2_Template_button_click_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditAccount(row_r7, $event));
    });
    \u0275\u0275element(2, "lucide-icon", 6);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 23);
    \u0275\u0275listener("click", function AccountListComponent_ng_template_14_ng_container_2_Template_button_click_5_listener($event) {
      \u0275\u0275restoreView(_r8);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleActive(row_r7, $event));
    });
    \u0275\u0275element(6, "lucide-icon", 6);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const row_r7 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", row_r7.isActive);
    \u0275\u0275property("title", row_r7.isActive ? "Deactivate account" : "Activate account");
    \u0275\u0275attribute("aria-label", row_r7.isActive ? "Deactivate account" : "Activate account");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r7.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.isActive ? "Deactivate" : "Activate");
  }
}
function AccountListComponent_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275conditionalCreate(1, AccountListComponent_ng_template_14_Conditional_1_Template, 4, 2, "button", 20);
    \u0275\u0275template(2, AccountListComponent_ng_template_14_ng_container_2_Template, 9, 9, "ng-container", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.canSeeBank() ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(2, _c4));
  }
}
var AccountListComponent = class _AccountListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.dialog = inject(MatDialog);
    this.accountService = inject(AccountService);
    this.transactionService = inject(TransactionService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.CheckCircleIcon = CircleCheck;
    this.XCircleIcon = CircleX;
    this.BookOpenIcon = BookOpen;
    this.FileSpreadsheetIcon = FileSpreadsheet;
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
    this.balancesSummary = signal(null, ...ngDevMode ? [{ debugName: "balancesSummary" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeBank = computed(() => this.permissionService.canSeeBank(), ...ngDevMode ? [{ debugName: "canSeeBank" }] : (
      /* istanbul ignore next */
      []
    ));
    this.cashTotal = computed(() => (this.balancesSummary()?.accounts ?? []).filter((a) => a.kind === "cash").reduce((sum, a) => sum + a.balance, 0), ...ngDevMode ? [{ debugName: "cashTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.bankTotal = computed(() => (this.balancesSummary()?.accounts ?? []).filter((a) => a.kind === "bank").reduce((sum, a) => sum + a.balance, 0), ...ngDevMode ? [{ debugName: "bankTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.mobileTotal = computed(() => (this.balancesSummary()?.accounts ?? []).filter((a) => a.kind === "mobile").reduce((sum, a) => sum + a.balance, 0), ...ngDevMode ? [{ debugName: "mobileTotal" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = "";
    this.kindFilter = "";
    this.activeFilter = "";
    this.filterSelects = [
      {
        key: "kind",
        label: "Type",
        placeholder: "All types",
        options: [
          { label: "All types", value: "" },
          { label: "Cash in hand", value: "cash" },
          { label: "Bank", value: "bank" },
          { label: "Mobile banking", value: "mobile" }
        ]
      },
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
    this.buildColumns();
    this.loadAccounts();
    if (this.canSeeBank()) {
      this.loadBalancesSummary();
    }
  }
  buildColumns() {
    const showBalances = this.canSeeBank();
    const cols = [
      { key: "name", label: "Account" },
      {
        key: "kind",
        label: "Type",
        cellTemplate: this.kindTpl
      },
      {
        key: "details",
        label: "Details",
        hideOnMobile: true,
        formatter: (row) => this.formatDetails(row)
      }
    ];
    if (showBalances) {
      cols.push({
        key: "openingBalance",
        label: "Opening",
        type: "money",
        align: "right",
        hideOnMobile: true,
        formatter: (row) => formatTaka(row.openingBalance ?? 0)
      }, {
        key: "balance",
        label: "Live balance",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(row.balance ?? 0)
      });
    }
    cols.push({
      key: "isActive",
      label: "Status",
      cellTemplate: this.statusTpl
    }, {
      key: "actions",
      label: "Actions",
      align: "right",
      cellTemplate: this.actionsTpl
    });
    this.columns = cols;
  }
  loadAccounts() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search.trim()) {
      filter.search = this.search.trim();
    }
    if (this.kindFilter) {
      filter.kind = this.kindFilter;
    }
    if (this.activeFilter === "true") {
      filter.isActive = true;
    } else if (this.activeFilter === "false") {
      filter.isActive = false;
    }
    this.accountService.getAllAccounts(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.rows.set(res.data ?? []);
        this.totalCount.set(res.count ?? 0);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Could not load accounts.");
      }
    });
  }
  loadBalancesSummary() {
    this.transactionService.getBalances().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.balancesSummary.set(res.data);
        }
      },
      error: () => {
      }
    });
  }
  onFilterChange(state) {
    this.search = state.search;
    this.kindFilter = state.selectValues["kind"] || "";
    this.activeFilter = state.selectValues["active"] || "";
    this.currentPage.set(1);
    this.loadAccounts();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadAccounts();
  }
  openNewAccount() {
    const ref = this.dialog.open(AccountFormComponent, {
      data: {},
      maxWidth: "95vw"
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((saved) => {
      if (saved) {
        this.loadAccounts();
        if (this.canSeeBank()) {
          this.loadBalancesSummary();
        }
      }
    });
  }
  openEditAccount(account, event) {
    event?.stopPropagation();
    const ref = this.dialog.open(AccountFormComponent, {
      data: { account },
      maxWidth: "95vw"
    });
    ref.afterClosed().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((saved) => {
      if (saved) {
        this.loadAccounts();
        if (this.canSeeBank()) {
          this.loadBalancesSummary();
        }
      }
    });
  }
  toggleActive(account, event) {
    event.stopPropagation();
    const nextActive = !account.isActive;
    const actionLabel = nextActive ? "activate" : "deactivate";
    this.uiService.confirm({
      title: nextActive ? "Activate account" : "Deactivate account",
      message: `Are you sure you want to ${actionLabel} "${account.name}"?`,
      confirmLabel: nextActive ? "Activate" : "Deactivate",
      tone: nextActive ? "primary" : "danger"
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.accountService.setAccountActive(account._id, nextActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: (res) => {
          if (!res.success) {
            this.uiService.error(res.message || "Could not update account status.");
            return;
          }
          this.uiService.success(nextActive ? "Account activated." : "Account deactivated.");
          this.loadAccounts();
        },
        error: (err) => {
          this.uiService.error(err?.error?.message || "Could not update account status.");
        }
      });
    });
  }
  openCashBook() {
    this.router.navigate(["/money/cash-book"]);
  }
  openStatement(account, event) {
    event?.stopPropagation();
    this.router.navigate(["/money/statements"], {
      queryParams: account?._id ? { account: account._id } : void 0
    });
  }
  getKindLabel(kind) {
    if (kind === "bank") {
      return "Bank";
    }
    if (kind === "mobile") {
      return "Mobile banking";
    }
    return "Cash";
  }
  getKindTone(kind) {
    if (kind === "bank") {
      return "accent";
    }
    if (kind === "mobile") {
      return "positive";
    }
    return "neutral";
  }
  formatDetails(row) {
    if (row.kind === "bank") {
      const parts = [
        row.bankName,
        row.branch,
        row.lastDigits ? `\u2022\u2022\u2022\u2022 ${row.lastDigits}` : ""
      ].filter(Boolean);
      return parts.length ? parts.join(" \xB7 ") : "\u2014";
    }
    if (row.kind === "mobile") {
      const parts = [
        row.accountName,
        row.lastDigits ? `\u2022\u2022\u2022\u2022 ${row.lastDigits}` : ""
      ].filter(Boolean);
      return parts.length ? parts.join(" \xB7 ") : "\u2014";
    }
    return "Cash in hand";
  }
  static {
    this.\u0275fac = function AccountListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccountListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccountListComponent, selectors: [["app-account-list"]], viewQuery: function AccountListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.kindTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 17, vars: 14, consts: [["kindTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Accounts", "subtitle", "Cash in hand, bank accounts (last 4 digits only), and mobile banking"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "secondary"], [4, "appCan"], ["aria-label", "Account balances summary", 1, "summary-strip"], ["searchLabel", "Search", "searchPlaceholder", "Search by account name, bank, or branch", 3, "filterChange", "showSearch", "selects"], ["emptyTitle", "No accounts found", "emptyMessage", "No accounts match the current filter. Create an account to start recording money movements.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [1, "summary-strip__item", "summary-strip__item--primary"], [1, "summary-strip__label"], [1, "summary-strip__value"], [1, "summary-strip__item"], [3, "tone"], [1, "account-actions"], ["type", "button", "title", "Account statement", "aria-label", "Account statement", 1, "icon-btn"], ["type", "button", "title", "Account statement", "aria-label", "Account statement", 1, "icon-btn", 3, "click"], ["type", "button", "title", "Edit account", "aria-label", "Edit account", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"]], template: function AccountListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 3)(1, "app-page-header", 4)(2, "app-button", 5);
        \u0275\u0275listener("clicked", function AccountListComponent_Template_app_button_clicked_2_listener() {
          return ctx.openCashBook();
        });
        \u0275\u0275element(3, "lucide-icon", 6);
        \u0275\u0275text(4, " Cash book ");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, AccountListComponent_Conditional_5_Template, 3, 2, "app-button", 7);
        \u0275\u0275template(6, AccountListComponent_ng_container_6_Template, 4, 2, "ng-container", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(7, AccountListComponent_Conditional_7_Template, 25, 12, "div", 9);
        \u0275\u0275elementStart(8, "app-filter-row", 10);
        \u0275\u0275listener("filterChange", function AccountListComponent_Template_app_filter_row_filterChange_8_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(9, "app-data-table", 11);
        \u0275\u0275template(10, AccountListComponent_ng_template_10_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, AccountListComponent_ng_template_12_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(14, AccountListComponent_ng_template_14_Template, 3, 3, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(16, "app-pagination", 12);
        \u0275\u0275listener("pageChange", function AccountListComponent_Template_app_pagination_pageChange_16_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.BookOpenIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.canSeeBank() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(13, _c3));
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canSeeBank() && ctx.balancesSummary() ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("selects", ctx.filterSelects);
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance(7);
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
      BadgeComponent,
      TakaPipe
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.summary-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.account-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n  flex-wrap: wrap;\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 32px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 12px;\n  cursor: pointer;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background: var(--color-page);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n  border-color: rgba(176, 58, 46, 0.35);\n}\n@media (max-width: 768px) {\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 40px;\n  }\n}\n@media (max-width: 420px) {\n  .summary-strip[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=account-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccountListComponent, [{
    type: Component,
    args: [{ selector: "app-account-list", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Accounts"
    subtitle="Cash in hand, bank accounts (last 4 digits only), and mobile banking"
  >
    <app-button variant="secondary" (clicked)="openCashBook()">
      <lucide-icon [img]="BookOpenIcon" [size]="16" />
      Cash book
    </app-button>

    @if (canSeeBank()) {
      <app-button variant="secondary" (clicked)="openStatement()">
        <lucide-icon [img]="FileSpreadsheetIcon" [size]="16" />
        Statements
      </app-button>
    }

    <ng-container *appCan="['accounts', 'create']">
      <app-button variant="primary" (clicked)="openNewAccount()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        New account
      </app-button>
    </ng-container>
  </app-page-header>

  @if (canSeeBank() && balancesSummary()) {
    <div class="summary-strip" aria-label="Account balances summary">
      <div class="summary-strip__item summary-strip__item--primary">
        <span class="summary-strip__label">Total balance</span>
        <span class="summary-strip__value">{{
          balancesSummary()!.totalBalance | taka
        }}</span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Cash in hand</span>
        <span class="summary-strip__value">{{ cashTotal() | taka }}</span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Bank accounts</span>
        <span class="summary-strip__value">{{ bankTotal() | taka }}</span>
      </div>
      <div class="summary-strip__item">
        <span class="summary-strip__label">Mobile banking</span>
        <span class="summary-strip__value">{{ mobileTotal() | taka }}</span>
      </div>
    </div>
  }

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by account name, bank, or branch"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No accounts found"
    emptyMessage="No accounts match the current filter. Create an account to start recording money movements."
  />

  <ng-template #kindTpl let-row>
    <app-badge [tone]="getKindTone(row.kind)">
      {{ getKindLabel(row.kind) }}
    </app-badge>
  </ng-template>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="account-actions">
      @if (canSeeBank()) {
        <button
          type="button"
          class="icon-btn"
          title="Account statement"
          aria-label="Account statement"
          (click)="openStatement(row, $event)"
        >
          <lucide-icon [img]="FileSpreadsheetIcon" [size]="15" />
          <span>Statement</span>
        </button>
      }

      <ng-container *appCan="['accounts', 'edit']">
        <button
          type="button"
          class="icon-btn"
          title="Edit account"
          aria-label="Edit account"
          (click)="openEditAccount(row, $event)"
        >
          <lucide-icon [img]="PencilIcon" [size]="15" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          [class.icon-btn--danger]="row.isActive"
          [title]="row.isActive ? 'Deactivate account' : 'Activate account'"
          [attr.aria-label]="row.isActive ? 'Deactivate account' : 'Activate account'"
          (click)="toggleActive(row, $event)"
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
`, styles: ["/* src/app/pages/account/account-list/account-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.summary-strip {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.summary-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-1);\n  padding: var(--space-3) var(--space-4);\n  background: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.summary-strip__item--primary {\n  border-left: 3px solid var(--color-accent);\n}\n.summary-strip__label {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.summary-strip__value {\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.account-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-1);\n  flex-wrap: wrap;\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 32px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background: var(--color-surface);\n  color: var(--color-ink);\n  font-size: 12px;\n  cursor: pointer;\n}\n.icon-btn:hover {\n  background: var(--color-page);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n  border-color: rgba(176, 58, 46, 0.35);\n}\n@media (max-width: 768px) {\n  .summary-strip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .icon-btn {\n    min-height: 40px;\n  }\n}\n@media (max-width: 420px) {\n  .summary-strip {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n/*# sourceMappingURL=account-list.component.css.map */\n"] }]
  }], null, { kindTpl: [{
    type: ViewChild,
    args: ["kindTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccountListComponent, { className: "AccountListComponent", filePath: "src/app/pages/account/account-list/account-list.component.ts", lineNumber: 72 });
})();
export {
  AccountListComponent
};
//# sourceMappingURL=chunk-NTSFY6K7.js.map
