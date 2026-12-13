import {
  UserService
} from "./chunk-NBFZKCVJ.js";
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
  History,
  KeyRound,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus,
  ShieldCheck,
  UserCheck,
  UserX
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  RouterLink,
  RouterModule
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  ViewChild,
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
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/user/user-form/user-form.component.ts
function UserFormComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-input", 10);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("required", true)("error", ctx_r0.getError("password"));
  }
}
function UserFormComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 12);
    \u0275\u0275element(1, "input", 16);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Active account (user can sign in)");
    \u0275\u0275elementEnd()();
  }
}
function UserFormComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 12);
    \u0275\u0275element(1, "input", 17);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Require password change on first sign-in");
    \u0275\u0275elementEnd()();
  }
}
var UserFormComponent = class _UserFormComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.userService = inject(UserService);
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
    this.isEditMode = Boolean(this.data?.user?._id);
    this.roleOptions = [
      { label: "Owner", value: "owner" },
      { label: "Manager", value: "manager" },
      { label: "Staff", value: "staff" }
    ];
    this.form = this.fb.nonNullable.group({
      name: ["", [Validators.required, Validators.maxLength(120)]],
      email: ["", [Validators.required, Validators.email]],
      phone: [""],
      role: ["staff", [Validators.required]],
      password: [""],
      isActive: [true],
      mustChangePassword: [true]
    });
  }
  ngOnInit() {
    const user = this.data?.user;
    if (user) {
      this.form.patchValue({
        name: user.name ?? "",
        email: user.email ?? "",
        phone: user.phone ?? "",
        role: user.role ?? "staff",
        isActive: user.isActive ?? true,
        mustChangePassword: user.mustChangePassword ?? false
      });
      this.form.controls.email.disable();
    } else {
      this.form.controls.password.setValidators([
        Validators.required,
        Validators.minLength(6)
      ]);
      this.form.controls.password.updateValueAndValidity();
    }
  }
  getError(controlName) {
    const ctrl = this.form.controls[controlName];
    if (!ctrl.errors || !ctrl.touched && !this.submitted()) {
      return "";
    }
    if (ctrl.errors["required"]) {
      switch (controlName) {
        case "name":
          return "Please enter the user name.";
        case "email":
          return "Please enter an email address.";
        case "role":
          return "Please select a role.";
        case "password":
          return "Please enter an initial password.";
        default:
          return "This field is required.";
      }
    }
    if (ctrl.errors["email"]) {
      return "Please enter a valid email address.";
    }
    if (ctrl.errors["minlength"]) {
      return "Password must be at least 6 characters.";
    }
    if (ctrl.errors["maxlength"]) {
      return "Name is too long (maximum 120 characters).";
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
    const user = this.data?.user;
    if (this.isEditMode && user && user.isActive && !raw.isActive) {
      this.uiService.confirm({
        title: "Deactivate user",
        message: `Deactivate ${user.name}? They will no longer be able to sign in.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.saveUser(raw, user._id);
        }
      });
      return;
    }
    this.saveUser(raw, user?._id);
  }
  saveUser(raw, userId) {
    this.saving.set(true);
    if (this.isEditMode && userId) {
      this.userService.updateUser(userId, {
        name: raw.name.trim(),
        phone: raw.phone.trim(),
        role: raw.role,
        isActive: raw.isActive
      }).subscribe({
        next: (res) => {
          this.saving.set(false);
          if (res.success) {
            this.uiService.success(res.message || "User updated.");
            this.dialogRef.close(true);
          } else {
            this.uiService.error(res.message || "Could not update user.");
          }
        },
        error: (err) => {
          this.saving.set(false);
          this.uiService.error(err?.error?.message || "Could not update user. Please try again.");
        }
      });
      return;
    }
    this.userService.createUser({
      name: raw.name.trim(),
      email: raw.email.trim().toLowerCase(),
      phone: raw.phone.trim() || void 0,
      role: raw.role,
      password: raw.password,
      mustChangePassword: raw.mustChangePassword
    }).subscribe({
      next: (res) => {
        this.saving.set(false);
        if (res.success) {
          this.uiService.success(res.message || "User created.");
          this.dialogRef.close(true);
        } else {
          this.uiService.error(res.message || "Could not create user.");
        }
      },
      error: (err) => {
        this.saving.set(false);
        this.uiService.error(err?.error?.message || "Could not create user. Please try again.");
      }
    });
  }
  cancel() {
    this.dialogRef.close(false);
  }
  static {
    this.\u0275fac = function UserFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserFormComponent, selectors: [["app-user-form"]], decls: 21, vars: 17, consts: [[1, "user-form-dialog"], [1, "user-form-dialog__header"], [1, "user-form-dialog__title"], [1, "user-form-dialog__subtitle"], ["novalidate", "", 1, "user-form", 3, "ngSubmit", "formGroup"], [1, "user-form__grid"], ["label", "Full name", "placeholder", "e.g. Tariqul Islam", "formControlName", "name", 3, "required", "error"], ["label", "Email address", "type", "email", "placeholder", "name@company.com", "formControlName", "email", 3, "required", "readonly", "error"], ["label", "Phone number", "type", "tel", "placeholder", "01XXXXXXXXX", "formControlName", "phone", 3, "error"], ["label", "Role", "placeholder", "Select role", "formControlName", "role", 3, "required", "options", "error"], ["label", "Initial password", "type", "password", "placeholder", "Minimum 6 characters", "helperText", "Share this password with the user so they can sign in.", "formControlName", "password", 3, "required", "error"], [1, "user-form__checks"], [1, "user-form__checkbox"], [1, "user-form-dialog__actions"], ["type", "button", "variant", "secondary", 3, "clicked", "disabled"], ["type", "submit", "variant", "primary", 3, "loading"], ["type", "checkbox", "formControlName", "isActive"], ["type", "checkbox", "formControlName", "mustChangePassword"]], template: function UserFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
        \u0275\u0275text(3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "form", 4);
        \u0275\u0275listener("ngSubmit", function UserFormComponent_Template_form_ngSubmit_6_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275elementStart(7, "div", 5);
        \u0275\u0275element(8, "app-input", 6)(9, "app-input", 7)(10, "app-input", 8)(11, "app-select", 9);
        \u0275\u0275conditionalCreate(12, UserFormComponent_Conditional_12_Template, 1, 2, "app-input", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 11);
        \u0275\u0275conditionalCreate(14, UserFormComponent_Conditional_14_Template, 4, 0, "label", 12)(15, UserFormComponent_Conditional_15_Template, 4, 0, "label", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "div", 13)(17, "app-button", 14);
        \u0275\u0275listener("clicked", function UserFormComponent_Template_app_button_clicked_17_listener() {
          return ctx.cancel();
        });
        \u0275\u0275text(18, " Cancel ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "app-button", 15);
        \u0275\u0275text(20);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Edit user" : "Add user", " ");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Update user details, role, and account status." : "Create a new account with an initial password.", " ");
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance(2);
        \u0275\u0275property("required", true)("error", ctx.getError("name"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("readonly", ctx.isEditMode)("error", ctx.getError("email"));
        \u0275\u0275advance();
        \u0275\u0275property("error", ctx.getError("phone"));
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("options", ctx.roleOptions)("error", ctx.getError("role"));
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.isEditMode ? 12 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.isEditMode ? 14 : 15);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.saving());
        \u0275\u0275advance(2);
        \u0275\u0275property("loading", ctx.saving());
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.isEditMode ? "Save changes" : "Create user", " ");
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
    ], styles: ["\n.user-form-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n}\n.user-form-dialog__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.user-form-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.user-form-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.user-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.user-form__grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.user-form__checks[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.user-form__checkbox[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.user-form__checkbox[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.user-form-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .user-form__grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=user-form.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserFormComponent, [{
    type: Component,
    args: [{ selector: "app-user-form", standalone: true, imports: [
      CommonModule,
      ReactiveFormsModule,
      MatDialogModule,
      ButtonComponent,
      InputComponent,
      SelectComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="user-form-dialog">
  <div class="user-form-dialog__header">
    <h2 class="user-form-dialog__title">
      {{ isEditMode ? 'Edit user' : 'Add user' }}
    </h2>
    <p class="user-form-dialog__subtitle">
      {{
        isEditMode
          ? 'Update user details, role, and account status.'
          : 'Create a new account with an initial password.'
      }}
    </p>
  </div>

  <form [formGroup]="form" (ngSubmit)="onSubmit()" class="user-form" novalidate>
    <div class="user-form__grid">
      <app-input
        label="Full name"
        placeholder="e.g. Tariqul Islam"
        [required]="true"
        [error]="getError('name')"
        formControlName="name"
      />

      <app-input
        label="Email address"
        type="email"
        placeholder="name@company.com"
        [required]="true"
        [readonly]="isEditMode"
        [error]="getError('email')"
        formControlName="email"
      />

      <app-input
        label="Phone number"
        type="tel"
        placeholder="01XXXXXXXXX"
        [error]="getError('phone')"
        formControlName="phone"
      />

      <app-select
        label="Role"
        placeholder="Select role"
        [required]="true"
        [options]="roleOptions"
        [error]="getError('role')"
        formControlName="role"
      />

      @if (!isEditMode) {
        <app-input
          label="Initial password"
          type="password"
          placeholder="Minimum 6 characters"
          [required]="true"
          [error]="getError('password')"
          helperText="Share this password with the user so they can sign in."
          formControlName="password"
        />
      }
    </div>

    <div class="user-form__checks">
      @if (isEditMode) {
        <label class="user-form__checkbox">
          <input type="checkbox" formControlName="isActive" />
          <span>Active account (user can sign in)</span>
        </label>
      } @else {
        <label class="user-form__checkbox">
          <input type="checkbox" formControlName="mustChangePassword" />
          <span>Require password change on first sign-in</span>
        </label>
      }
    </div>

    <div class="user-form-dialog__actions">
      <app-button
        type="button"
        variant="secondary"
        [disabled]="saving()"
        (clicked)="cancel()"
      >
        Cancel
      </app-button>
      <app-button type="submit" variant="primary" [loading]="saving()">
        {{ isEditMode ? 'Save changes' : 'Create user' }}
      </app-button>
    </div>
  </form>
</div>
`, styles: ["/* src/app/pages/user/user-form/user-form.component.scss */\n.user-form-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n}\n.user-form-dialog__header {\n  margin-bottom: var(--space-4);\n}\n.user-form-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.user-form-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.user-form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.user-form__grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-3);\n}\n.user-form__checks {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-2);\n}\n.user-form__checkbox {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  cursor: pointer;\n}\n.user-form__checkbox input {\n  width: 16px;\n  height: 16px;\n  accent-color: var(--color-accent);\n}\n.user-form-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n  padding-top: var(--space-2);\n  border-top: var(--border-width) solid var(--color-border);\n}\n@media (max-width: 600px) {\n  .user-form__grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=user-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserFormComponent, { className: "UserFormComponent", filePath: "src/app/pages/user/user-form/user-form.component.ts", lineNumber: 49 });
})();

// src/app/pages/user/user-login-history-dialog/user-login-history-dialog.component.ts
var _c0 = ["statusTpl"];
function UserLoginHistoryDialogComponent_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275property("tone", row_r1.success ? "positive" : "danger");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r1.success ? "Success" : "Failed", " ");
  }
}
var UserLoginHistoryDialogComponent = class _UserLoginHistoryDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.userService = inject(UserService);
    this.uiService = inject(UiService);
    this.dialogRef = inject(MatDialogRef);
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
    this.pageSize = signal(10, ...ngDevMode ? [{ debugName: "pageSize" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.columns = [
      {
        key: "createdAt",
        label: "Time",
        formatter: (row) => this.formatDateTime(row.createdAt || row.loggedInAt)
      },
      {
        key: "success",
        label: "Status",
        cellTemplate: this.statusTpl
      },
      {
        key: "ipAddress",
        label: "IP address",
        formatter: (row) => row.ipAddress || "\u2014"
      },
      {
        key: "userAgent",
        label: "Device / Browser",
        hideOnMobile: true,
        formatter: (row) => this.summarizeAgent(row.userAgent)
      },
      {
        key: "failureReason",
        label: "Note",
        formatter: (row) => row.failureReason || (row.success ? "Signed in" : "\u2014")
      }
    ];
    this.loadHistory();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadHistory();
  }
  loadHistory() {
    this.loading.set(true);
    this.userService.getLoginHistory({
      userId: this.data.user._id,
      page: this.currentPage(),
      pageSize: this.pageSize()
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load login history.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load login history.");
      }
    });
  }
  close() {
    this.dialogRef.close();
  }
  formatDateTime(value) {
    if (!value) {
      return "\u2014";
    }
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) {
      return "\u2014";
    }
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
  }
  summarizeAgent(ua) {
    if (!ua) {
      return "\u2014";
    }
    return ua.length > 48 ? `${ua.slice(0, 48)}...` : ua;
  }
  static {
    this.\u0275fac = function UserLoginHistoryDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserLoginHistoryDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserLoginHistoryDialogComponent, selectors: [["app-user-login-history-dialog"]], viewQuery: function UserLoginHistoryDialogComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
      }
    }, decls: 13, vars: 8, consts: [["statusTpl", ""], [1, "history-dialog"], [1, "history-dialog__header"], [1, "history-dialog__title"], [1, "history-dialog__subtitle"], ["variant", "secondary", "size", "sm", 3, "clicked"], ["emptyTitle", "No login history", "emptyMessage", "No sign-in attempts recorded for this user yet.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], [3, "tone"]], template: function UserLoginHistoryDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "div")(3, "h2", 3);
        \u0275\u0275text(4, "Login history");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "app-button", 5);
        \u0275\u0275listener("clicked", function UserLoginHistoryDialogComponent_Template_app_button_clicked_7_listener() {
          return ctx.close();
        });
        \u0275\u0275text(8, " Close ");
        \u0275\u0275elementEnd()();
        \u0275\u0275element(9, "app-data-table", 6);
        \u0275\u0275template(10, UserLoginHistoryDialogComponent_ng_template_10_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(12, "app-pagination", 7);
        \u0275\u0275listener("pageChange", function UserLoginHistoryDialogComponent_Template_app_pagination_pageChange_12_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate2(" ", ctx.data.user.name, " (", ctx.data.user.email, ") ");
        \u0275\u0275advance(3);
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance(3);
        \u0275\u0275property("currentPage", ctx.currentPage())("pageSize", ctx.pageSize())("totalCount", ctx.totalCount());
      }
    }, dependencies: [
      CommonModule,
      MatDialogModule,
      ButtonComponent,
      BadgeComponent,
      DataTableComponent,
      PaginationComponent
    ], styles: ["\n.history-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  width: 100%;\n}\n.history-dialog__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  margin-bottom: var(--space-4);\n}\n.history-dialog__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.history-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=user-login-history-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserLoginHistoryDialogComponent, [{
    type: Component,
    args: [{ selector: "app-user-login-history-dialog", standalone: true, imports: [
      CommonModule,
      MatDialogModule,
      ButtonComponent,
      BadgeComponent,
      DataTableComponent,
      PaginationComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="history-dialog">
      <div class="history-dialog__header">
        <div>
          <h2 class="history-dialog__title">Login history</h2>
          <p class="history-dialog__subtitle">
            {{ data.user.name }} ({{ data.user.email }})
          </p>
        </div>
        <app-button variant="secondary" size="sm" (clicked)="close()">
          Close
        </app-button>
      </div>

      <app-data-table
        [columns]="columns"
        [rows]="rows()"
        [loading]="loading()"
        emptyTitle="No login history"
        emptyMessage="No sign-in attempts recorded for this user yet."
      />

      <ng-template #statusTpl let-row>
        <app-badge [tone]="row.success ? 'positive' : 'danger'">
          {{ row.success ? 'Success' : 'Failed' }}
        </app-badge>
      </ng-template>

      <app-pagination
        [currentPage]="currentPage()"
        [pageSize]="pageSize()"
        [totalCount]="totalCount()"
        (pageChange)="onPageChange($event)"
      />
    </div>
  `, styles: ["/* angular:styles/component:scss;0b5328e0a849e26a7975f845a116a0b2a827ae01b259602e8f51ef2d9cbbdcbc;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/user/user-login-history-dialog/user-login-history-dialog.component.ts */\n.history-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  width: 100%;\n}\n.history-dialog__header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: var(--space-3);\n  margin-bottom: var(--space-4);\n}\n.history-dialog__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.history-dialog__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n/*# sourceMappingURL=user-login-history-dialog.component.css.map */\n"] }]
  }], null, { statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserLoginHistoryDialogComponent, { className: "UserLoginHistoryDialogComponent", filePath: "src/app/pages/user/user-login-history-dialog/user-login-history-dialog.component.ts", lineNumber: 114 });
})();

// src/app/pages/user/user-reset-password-dialog/user-reset-password-dialog.component.ts
function UserResetPasswordDialogComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1, " This generates a new temporary password and requires the user to change it on their next sign-in. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 4)(3, "app-button", 5);
    \u0275\u0275listener("clicked", function UserResetPasswordDialogComponent_Conditional_8_Template_app_button_clicked_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close(false));
    });
    \u0275\u0275text(4, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "app-button", 6);
    \u0275\u0275listener("clicked", function UserResetPasswordDialogComponent_Conditional_8_Template_app_button_clicked_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.confirmReset());
    });
    \u0275\u0275text(6, " Generate temporary password ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275advance(2);
    \u0275\u0275property("loading", ctx_r1.loading());
  }
}
function UserResetPasswordDialogComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 8);
    \u0275\u0275text(2, "Temporary password");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 9)(4, "code", 10);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "app-button", 11);
    \u0275\u0275listener("clicked", function UserResetPasswordDialogComponent_Conditional_9_Template_app_button_clicked_6_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.copyPassword());
    });
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 12);
    \u0275\u0275text(9, " Shown once only. Copy and share this password securely now \u2014 you will not be able to view it again after closing this dialog. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 4)(11, "app-button", 13);
    \u0275\u0275listener("clicked", function UserResetPasswordDialogComponent_Conditional_9_Template_app_button_clicked_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close(true));
    });
    \u0275\u0275text(12, " Done ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.temporaryPassword());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.copied() ? "Copied" : "Copy", " ");
  }
}
var UserResetPasswordDialogComponent = class _UserResetPasswordDialogComponent {
  constructor() {
    this.data = inject(MAT_DIALOG_DATA);
    this.userService = inject(UserService);
    this.uiService = inject(UiService);
    this.dialogRef = inject(MatDialogRef);
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.temporaryPassword = signal("", ...ngDevMode ? [{ debugName: "temporaryPassword" }] : (
      /* istanbul ignore next */
      []
    ));
    this.copied = signal(false, ...ngDevMode ? [{ debugName: "copied" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  confirmReset() {
    this.loading.set(true);
    this.userService.resetPassword(this.data.user._id).subscribe({
      next: (res) => {
        this.loading.set(false);
        const temp = res?.data?.temporaryPassword;
        if (res.success && temp) {
          this.temporaryPassword.set(temp);
          this.uiService.success("Temporary password generated.");
        } else {
          this.uiService.error(res.message || "Could not reset password.");
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(err?.error?.message || "Could not reset password. Please try again.");
      }
    });
  }
  copyPassword() {
    const value = this.temporaryPassword();
    if (!value || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText(value).then(() => {
      this.copied.set(true);
      this.uiService.success("Password copied to clipboard.");
    });
  }
  close(updated) {
    this.dialogRef.close(updated);
  }
  static {
    this.\u0275fac = function UserResetPasswordDialogComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserResetPasswordDialogComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserResetPasswordDialogComponent, selectors: [["app-user-reset-password-dialog"]], decls: 10, vars: 3, consts: [[1, "reset-dialog"], [1, "reset-dialog__title"], [1, "reset-dialog__subtitle"], [1, "reset-dialog__note"], [1, "reset-dialog__actions"], ["variant", "secondary", 3, "clicked", "disabled"], ["variant", "danger", 3, "clicked", "loading"], [1, "reset-dialog__result"], [1, "reset-dialog__result-label"], [1, "reset-dialog__password-row"], [1, "reset-dialog__password"], ["variant", "secondary", "size", "sm", 3, "clicked"], [1, "reset-dialog__warning"], ["variant", "primary", 3, "clicked"]], template: function UserResetPasswordDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h2", 1);
        \u0275\u0275text(2, "Reset password");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "p", 2);
        \u0275\u0275text(4, " Reset the password for ");
        \u0275\u0275elementStart(5, "strong");
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(8, UserResetPasswordDialogComponent_Conditional_8_Template, 7, 2)(9, UserResetPasswordDialogComponent_Conditional_9_Template, 13, 2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.data.user.name);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" (", ctx.data.user.email, "). ");
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.temporaryPassword() ? 8 : 9);
      }
    }, dependencies: [CommonModule, MatDialogModule, ButtonComponent], styles: ["\n.reset-dialog[_ngcontent-%COMP%] {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-width: 460px;\n}\n.reset-dialog__title[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.reset-dialog__subtitle[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-3) 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.reset-dialog__note[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-5) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  line-height: 1.45;\n}\n.reset-dialog__result[_ngcontent-%COMP%] {\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  margin-bottom: var(--space-4);\n}\n.reset-dialog__result-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-muted);\n  margin-bottom: var(--space-1);\n}\n.reset-dialog__password-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  margin-bottom: var(--space-2);\n}\n.reset-dialog__password[_ngcontent-%COMP%] {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n  word-break: break-all;\n}\n.reset-dialog__warning[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-warning);\n  line-height: 1.4;\n}\n.reset-dialog__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=user-reset-password-dialog.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserResetPasswordDialogComponent, [{
    type: Component,
    args: [{ selector: "app-user-reset-password-dialog", standalone: true, imports: [CommonModule, MatDialogModule, ButtonComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="reset-dialog">
      <h2 class="reset-dialog__title">Reset password</h2>
      <p class="reset-dialog__subtitle">
        Reset the password for <strong>{{ data.user.name }}</strong>
        ({{ data.user.email }}).
      </p>

      @if (!temporaryPassword()) {
        <p class="reset-dialog__note">
          This generates a new temporary password and requires the user to change
          it on their next sign-in.
        </p>

        <div class="reset-dialog__actions">
          <app-button
            variant="secondary"
            [disabled]="loading()"
            (clicked)="close(false)"
          >
            Cancel
          </app-button>
          <app-button
            variant="danger"
            [loading]="loading()"
            (clicked)="confirmReset()"
          >
            Generate temporary password
          </app-button>
        </div>
      } @else {
        <div class="reset-dialog__result">
          <div class="reset-dialog__result-label">Temporary password</div>
          <div class="reset-dialog__password-row">
            <code class="reset-dialog__password">{{ temporaryPassword() }}</code>
            <app-button variant="secondary" size="sm" (clicked)="copyPassword()">
              {{ copied() ? 'Copied' : 'Copy' }}
            </app-button>
          </div>
          <p class="reset-dialog__warning">
            Shown once only. Copy and share this password securely now \u2014 you will
            not be able to view it again after closing this dialog.
          </p>
        </div>

        <div class="reset-dialog__actions">
          <app-button variant="primary" (clicked)="close(true)">
            Done
          </app-button>
        </div>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;c39b6dad261b068ca68ecbd967b24152958c2c158915e69e3560a6630fccb8b4;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/pages/user/user-reset-password-dialog/user-reset-password-dialog.component.ts */\n.reset-dialog {\n  padding: var(--space-5);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  min-width: 300px;\n  max-width: 460px;\n}\n.reset-dialog__title {\n  margin: 0 0 var(--space-1) 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.reset-dialog__subtitle {\n  margin: 0 0 var(--space-3) 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.reset-dialog__note {\n  margin: 0 0 var(--space-5) 0;\n  font-size: var(--font-size-body);\n  color: var(--color-ink);\n  line-height: 1.45;\n}\n.reset-dialog__result {\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  margin-bottom: var(--space-4);\n}\n.reset-dialog__result-label {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--color-muted);\n  margin-bottom: var(--space-1);\n}\n.reset-dialog__password-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-2);\n  margin-bottom: var(--space-2);\n}\n.reset-dialog__password {\n  font-family:\n    ui-monospace,\n    SFMono-Regular,\n    Menlo,\n    monospace;\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n  word-break: break-all;\n}\n.reset-dialog__warning {\n  margin: 0;\n  font-size: 12px;\n  color: var(--color-warning);\n  line-height: 1.4;\n}\n.reset-dialog__actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=user-reset-password-dialog.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserResetPasswordDialogComponent, { className: "UserResetPasswordDialogComponent", filePath: "src/app/pages/user/user-reset-password-dialog/user-reset-password-dialog.component.ts", lineNumber: 155 });
})();

// src/app/pages/user/user-list/user-list.component.ts
var _c02 = ["roleTpl"];
var _c1 = ["statusTpl"];
var _c2 = ["actionsTpl"];
var _c3 = () => ["users", "create"];
var _c4 = () => ["users", "edit"];
function UserListComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 12);
    \u0275\u0275listener("clicked", function UserListComponent_ng_container_6_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddUser());
    });
    \u0275\u0275element(2, "lucide-icon", 7);
    \u0275\u0275text(3, " Add user ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function UserListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx_r1.roleTone(row_r3.role));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.roleLabel(row_r3.role), " ");
  }
}
function UserListComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275property("tone", row_r4.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.isActive ? "Active" : "Inactive", " ");
  }
}
function UserListComponent_ng_template_13_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 16);
    \u0275\u0275listener("click", function UserListComponent_ng_template_13_ng_container_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditUser(row_r7));
    });
    \u0275\u0275element(2, "lucide-icon", 7);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 17);
    \u0275\u0275listener("click", function UserListComponent_ng_template_13_ng_container_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r6);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleUserActive(row_r7));
    });
    \u0275\u0275element(6, "lucide-icon", 7);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 18);
    \u0275\u0275listener("click", function UserListComponent_ng_template_13_ng_container_1_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r6);
      const row_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openResetPassword(row_r7));
    });
    \u0275\u0275element(10, "lucide-icon", 7);
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "Reset password");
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
    \u0275\u0275property("title", row_r7.isActive ? "Deactivate user" : "Activate user");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r7.isActive ? ctx_r1.UserXIcon : ctx_r1.UserCheckIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r7.isActive ? "Deactivate" : "Activate");
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.KeyRoundIcon)("size", 15);
  }
}
function UserListComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275template(1, UserListComponent_ng_template_13_ng_container_1_Template, 13, 10, "ng-container", 8);
    \u0275\u0275elementStart(2, "button", 15);
    \u0275\u0275listener("click", function UserListComponent_ng_template_13_Template_button_click_2_listener() {
      const row_r7 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openLoginHistory(row_r7));
    });
    \u0275\u0275element(3, "lucide-icon", 7);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "History");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(3, _c4));
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.HistoryIcon)("size", 15);
  }
}
var UserListComponent = class _UserListComponent {
  constructor() {
    this.userService = inject(UserService);
    this.uiService = inject(UiService);
    this.dialog = inject(MatDialog);
    this.PlusIcon = Plus;
    this.ShieldCheckIcon = ShieldCheck;
    this.PencilIcon = Pencil;
    this.KeyRoundIcon = KeyRound;
    this.HistoryIcon = History;
    this.UserCheckIcon = UserCheck;
    this.UserXIcon = UserX;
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
    this.roleFilter = "";
    this.filterSelects = [
      {
        key: "role",
        label: "Role",
        placeholder: "All roles",
        options: [
          { label: "All roles", value: "" },
          { label: "Owner", value: "owner" },
          { label: "Manager", value: "manager" },
          { label: "Staff", value: "staff" }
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
    this.columns = [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      {
        key: "phone",
        label: "Phone",
        formatter: (row) => row.phone || "\u2014"
      },
      {
        key: "role",
        label: "Role",
        cellTemplate: this.roleTpl
      },
      {
        key: "isActive",
        label: "Status",
        cellTemplate: this.statusTpl
      },
      {
        key: "lastLoginAt",
        label: "Last login",
        type: "date",
        hideOnMobile: true
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        cellTemplate: this.actionsTpl
      }
    ];
    this.loadUsers();
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.roleFilter = state.selectValues["role"] ?? "";
    this.activeFilter = state.selectValues["active"] ?? "";
    this.currentPage.set(1);
    this.loadUsers();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadUsers();
  }
  loadUsers() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.roleFilter === "owner" || this.roleFilter === "manager" || this.roleFilter === "staff") {
      filter.role = this.roleFilter;
    }
    if (this.activeFilter === "true") {
      filter.isActive = true;
    } else if (this.activeFilter === "false") {
      filter.isActive = false;
    }
    this.userService.getAllUsers(filter).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load users.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load users.");
      }
    });
  }
  openAddUser() {
    const ref = this.dialog.open(UserFormComponent, {
      width: "560px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadUsers();
      }
    });
  }
  openEditUser(user) {
    const ref = this.dialog.open(UserFormComponent, {
      data: { user },
      width: "560px",
      maxWidth: "94vw",
      autoFocus: false
    });
    ref.afterClosed().subscribe((saved) => {
      if (saved) {
        this.loadUsers();
      }
    });
  }
  toggleUserActive(user) {
    if (user.isActive) {
      this.uiService.confirm({
        title: "Deactivate user",
        message: `Deactivate ${user.name}? They will no longer be able to sign in.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(user, false);
        }
      });
      return;
    }
    this.applySetActive(user, true);
  }
  applySetActive(user, isActive) {
    this.userService.setUserActive(user._id, isActive).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(isActive ? `${user.name} activated.` : `${user.name} deactivated.`);
          this.loadUsers();
        } else {
          this.uiService.error(res.message || "Could not update user status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update user status.");
      }
    });
  }
  openResetPassword(user) {
    this.dialog.open(UserResetPasswordDialogComponent, {
      data: { user },
      width: "460px",
      maxWidth: "94vw",
      autoFocus: false
    });
  }
  openLoginHistory(user) {
    this.dialog.open(UserLoginHistoryDialogComponent, {
      data: { user },
      width: "760px",
      maxWidth: "96vw",
      autoFocus: false
    });
  }
  roleTone(role) {
    if (role === "owner") {
      return "accent";
    }
    if (role === "manager") {
      return "positive";
    }
    return "neutral";
  }
  roleLabel(role) {
    if (role === "owner") {
      return "Owner";
    }
    if (role === "manager") {
      return "Manager";
    }
    return "Staff";
  }
  static {
    this.\u0275fac = function UserListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserListComponent, selectors: [["app-user-list"]], viewQuery: function UserListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c02, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.roleTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 16, vars: 12, consts: [["roleTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Users", "subtitle", "Manage user accounts, roles, password resets, and login history"], ["routerLink", "/setup/permissions", 1, "page__link-btn"], ["variant", "secondary"], [3, "img", "size"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by name, email, or phone", 3, "filterChange", "showSearch", "selects"], ["emptyTitle", "No users found", "emptyMessage", "No users match the current filter. Try clearing filters or add a new user.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "tone"], [1, "user-actions"], ["type", "button", "title", "Login history", 1, "icon-btn", 3, "click"], ["type", "button", "title", "Edit user", "aria-label", "Edit user", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"], ["type", "button", "title", "Reset password", 1, "icon-btn", 3, "click"]], template: function UserListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 3)(1, "app-page-header", 4)(2, "a", 5)(3, "app-button", 6);
        \u0275\u0275element(4, "lucide-icon", 7);
        \u0275\u0275text(5, " Permission matrix ");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(6, UserListComponent_ng_container_6_Template, 4, 2, "ng-container", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "app-filter-row", 9);
        \u0275\u0275listener("filterChange", function UserListComponent_Template_app_filter_row_filterChange_7_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "app-data-table", 10);
        \u0275\u0275template(9, UserListComponent_ng_template_9_Template, 2, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, UserListComponent_ng_template_11_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(13, UserListComponent_ng_template_13_Template, 6, 4, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(15, "app-pagination", 11);
        \u0275\u0275listener("pageChange", function UserListComponent_Template_app_pagination_pageChange_15_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.ShieldCheckIcon)("size", 16);
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(11, _c3));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("selects", ctx.filterSelects);
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance(7);
        \u0275\u0275property("currentPage", ctx.currentPage())("pageSize", ctx.pageSize())("totalCount", ctx.totalCount());
      }
    }, dependencies: [
      CommonModule,
      RouterModule,
      RouterLink,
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
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.page__link-btn[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.user-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .user-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=user-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserListComponent, [{
    type: Component,
    args: [{ selector: "app-user-list", standalone: true, imports: [
      CommonModule,
      RouterModule,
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
    title="Users"
    subtitle="Manage user accounts, roles, password resets, and login history"
  >
    <a routerLink="/setup/permissions" class="page__link-btn">
      <app-button variant="secondary">
        <lucide-icon [img]="ShieldCheckIcon" [size]="16" />
        Permission matrix
      </app-button>
    </a>

    <ng-container *appCan="['users', 'create']">
      <app-button variant="primary" (clicked)="openAddUser()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add user
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by name, email, or phone"
    [selects]="filterSelects"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No users found"
    emptyMessage="No users match the current filter. Try clearing filters or add a new user."
  />

  <ng-template #roleTpl let-row>
    <app-badge [tone]="roleTone(row.role)">
      {{ roleLabel(row.role) }}
    </app-badge>
  </ng-template>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="user-actions">
      <ng-container *appCan="['users', 'edit']">
        <button
          type="button"
          class="icon-btn"
          title="Edit user"
          aria-label="Edit user"
          (click)="openEditUser(row)"
        >
          <lucide-icon [img]="PencilIcon" [size]="15" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          [class.icon-btn--danger]="row.isActive"
          [title]="row.isActive ? 'Deactivate user' : 'Activate user'"
          (click)="toggleUserActive(row)"
        >
          <lucide-icon
            [img]="row.isActive ? UserXIcon : UserCheckIcon"
            [size]="15"
          />
          <span>{{ row.isActive ? 'Deactivate' : 'Activate' }}</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          title="Reset password"
          (click)="openResetPassword(row)"
        >
          <lucide-icon [img]="KeyRoundIcon" [size]="15" />
          <span>Reset password</span>
        </button>
      </ng-container>

      <button
        type="button"
        class="icon-btn"
        title="Login history"
        (click)="openLoginHistory(row)"
      >
        <lucide-icon [img]="HistoryIcon" [size]="15" />
        <span>History</span>
      </button>
    </div>
  </ng-template>

  <app-pagination
    [currentPage]="currentPage()"
    [pageSize]="pageSize()"
    [totalCount]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</section>
`, styles: ["/* src/app/pages/user/user-list/user-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.page__link-btn {\n  text-decoration: none;\n}\n.user-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .user-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=user-list.component.css.map */\n"] }]
  }], null, { roleTpl: [{
    type: ViewChild,
    args: ["roleTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserListComponent, { className: "UserListComponent", filePath: "src/app/pages/user/user-list/user-list.component.ts", lineNumber: 67 });
})();
export {
  UserListComponent
};
//# sourceMappingURL=chunk-T56PE4C4.js.map
