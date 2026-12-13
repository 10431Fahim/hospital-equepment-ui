import {
  AuthService
} from "./chunk-PTCTNOKO.js";
import {
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  InputComponent,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  RequiredValidator,
  Validators,
  ɵNgNoValidate
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  HttpErrorResponse,
  RouterLink
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  finalize,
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

// src/app/pages/change-password/change-password.component.ts
function ChangePasswordComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " You must change your temporary password before continuing. ");
  }
}
function ChangePasswordComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Update your account password. ");
  }
}
function ChangePasswordComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage(), " ");
  }
}
function ChangePasswordComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function ChangePasswordComponent_Conditional_17_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onLogout());
    });
    \u0275\u0275text(1, " Sign out ");
    \u0275\u0275elementEnd();
  }
}
function ChangePasswordComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275text(1, " Back to dashboard ");
    \u0275\u0275elementEnd();
  }
}
function passwordsMatchValidator(group) {
  const next = group.get("newPassword")?.value;
  const confirm = group.get("confirmPassword")?.value;
  if (next && confirm && next !== confirm) {
    return { passwordMismatch: true };
  }
  return null;
}
var ChangePasswordComponent = class _ChangePasswordComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.authService = inject(AuthService);
    this.uiService = inject(UiService);
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.errorMessage = signal(null, ...ngDevMode ? [{ debugName: "errorMessage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.submitted = signal(false, ...ngDevMode ? [{ debugName: "submitted" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isForced = computed(() => Boolean(this.authService.currentUser()?.mustChangePassword), ...ngDevMode ? [{ debugName: "isForced" }] : (
      /* istanbul ignore next */
      []
    ));
    this.form = this.fb.nonNullable.group({
      oldPassword: ["", [Validators.required]],
      newPassword: ["", [Validators.required, Validators.minLength(6)]],
      confirmPassword: ["", [Validators.required]]
    }, { validators: passwordsMatchValidator });
  }
  get oldPasswordError() {
    const ctrl = this.form.controls.oldPassword;
    if (!this.submitted() && !ctrl.touched) {
      return void 0;
    }
    if (ctrl.hasError("required")) {
      return "Current password is required.";
    }
    return void 0;
  }
  get newPasswordError() {
    const ctrl = this.form.controls.newPassword;
    if (!this.submitted() && !ctrl.touched) {
      return void 0;
    }
    if (ctrl.hasError("required")) {
      return "New password is required.";
    }
    if (ctrl.hasError("minlength")) {
      return "New password must be at least 6 characters.";
    }
    return void 0;
  }
  get confirmPasswordError() {
    const ctrl = this.form.controls.confirmPassword;
    if (!this.submitted() && !ctrl.touched) {
      return void 0;
    }
    if (ctrl.hasError("required")) {
      return "Please confirm your new password.";
    }
    if (this.form.hasError("passwordMismatch")) {
      return "Passwords do not match.";
    }
    return void 0;
  }
  onSubmit() {
    this.submitted.set(true);
    this.errorMessage.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { oldPassword, newPassword } = this.form.getRawValue();
    this.loading.set(true);
    this.authService.changePassword({ oldPassword, newPassword }).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (res) => {
        if (!res?.success) {
          this.errorMessage.set(res?.message || "Unable to change password. Please try again.");
          return;
        }
        this.uiService.success("Password changed. Please sign in with your new password.");
        this.authService.clearSession(true);
      },
      error: (err) => {
        this.errorMessage.set(this.extractErrorMessage(err));
      }
    });
  }
  onLogout() {
    this.authService.logout(true);
  }
  extractErrorMessage(err) {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return "Cannot reach the server. Check your connection and try again.";
      }
      const msg = err.error?.message;
      if (Array.isArray(msg) && msg.length > 0) {
        return String(msg[0]);
      }
      if (typeof msg === "string" && msg.trim().length > 0) {
        return msg;
      }
    }
    return "Unable to change password. Please try again.";
  }
  static {
    this.\u0275fac = function ChangePasswordComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ChangePasswordComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChangePasswordComponent, selectors: [["app-change-password"]], decls: 19, vars: 12, consts: [[1, "auth-page"], ["aria-labelledby", "change-password-heading", 1, "auth-card"], [1, "auth-card__header"], ["id", "change-password-heading", 1, "auth-card__title"], [1, "auth-card__subtitle"], ["role", "alert", 1, "auth-card__alert"], ["novalidate", "", 1, "auth-card__form", 3, "ngSubmit", "formGroup"], ["label", "Current password", "type", "password", "placeholder", "Enter current password", "autocomplete", "current-password", "formControlName", "oldPassword", 3, "required", "error"], ["label", "New password", "type", "password", "placeholder", "At least 6 characters", "autocomplete", "new-password", "formControlName", "newPassword", 3, "required", "error"], ["label", "Confirm new password", "type", "password", "placeholder", "Re-enter new password", "autocomplete", "new-password", "formControlName", "confirmPassword", 3, "required", "error"], [1, "auth-card__actions"], ["type", "submit", "variant", "primary", 3, "fullWidth", "loading"], [1, "auth-card__footer"], ["type", "button", 1, "auth-card__link"], ["routerLink", "/dashboard", 1, "auth-card__link"], ["type", "button", 1, "auth-card__link", 3, "click"]], template: function ChangePasswordComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "main", 0)(1, "section", 1)(2, "header", 2)(3, "h1", 3);
        \u0275\u0275text(4, " Change password ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 4);
        \u0275\u0275conditionalCreate(6, ChangePasswordComponent_Conditional_6_Template, 1, 0)(7, ChangePasswordComponent_Conditional_7_Template, 1, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(8, ChangePasswordComponent_Conditional_8_Template, 2, 1, "div", 5);
        \u0275\u0275elementStart(9, "form", 6);
        \u0275\u0275listener("ngSubmit", function ChangePasswordComponent_Template_form_ngSubmit_9_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(10, "app-input", 7)(11, "app-input", 8)(12, "app-input", 9);
        \u0275\u0275elementStart(13, "div", 10)(14, "app-button", 11);
        \u0275\u0275text(15, " Update password ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "footer", 12);
        \u0275\u0275conditionalCreate(17, ChangePasswordComponent_Conditional_17_Template, 2, 0, "button", 13)(18, ChangePasswordComponent_Conditional_18_Template, 2, 0, "a", 14);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275conditional(ctx.isForced() ? 6 : 7);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.errorMessage() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.oldPasswordError);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.newPasswordError);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.confirmPasswordError);
        \u0275\u0275advance(2);
        \u0275\u0275property("fullWidth", true)("loading", ctx.loading());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.isForced() ? 17 : 18);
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
      RouterLink,
      InputComponent,
      ButtonComponent
    ], styles: ["\n.auth-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: var(--space-4);\n  background-color: var(--color-page);\n}\n.auth-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 380px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-6);\n}\n.auth-card__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-5);\n}\n.auth-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.25;\n}\n.auth-card__subtitle[_ngcontent-%COMP%] {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n  line-height: 1.4;\n}\n.auth-card__alert[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: rgba(176, 58, 46, 0.06);\n  color: var(--color-danger);\n  font-size: 13px;\n  line-height: 1.4;\n}\n.auth-card__form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.auth-card__actions[_ngcontent-%COMP%] {\n  margin-top: var(--space-2);\n}\n.auth-card__footer[_ngcontent-%COMP%] {\n  margin-top: var(--space-4);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n  text-align: center;\n}\n.auth-card__link[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 0;\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-accent);\n  text-decoration: none;\n  cursor: pointer;\n}\n.auth-card__link[_ngcontent-%COMP%]:hover {\n  color: var(--color-accent-hover);\n  text-decoration: underline;\n}\n@media (max-width: 420px) {\n  .auth-card[_ngcontent-%COMP%] {\n    padding: var(--space-5) var(--space-4);\n  }\n}\n/*# sourceMappingURL=change-password.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChangePasswordComponent, [{
    type: Component,
    args: [{ standalone: true, selector: "app-change-password", imports: [
      CommonModule,
      ReactiveFormsModule,
      RouterLink,
      InputComponent,
      ButtonComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<main class="auth-page">\n  <section class="auth-card" aria-labelledby="change-password-heading">\n    <header class="auth-card__header">\n      <h1 id="change-password-heading" class="auth-card__title">\n        Change password\n      </h1>\n      <p class="auth-card__subtitle">\n        @if (isForced()) {\n          You must change your temporary password before continuing.\n        } @else {\n          Update your account password.\n        }\n      </p>\n    </header>\n\n    @if (errorMessage()) {\n      <div class="auth-card__alert" role="alert">\n        {{ errorMessage() }}\n      </div>\n    }\n\n    <form class="auth-card__form" [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>\n      <app-input\n        label="Current password"\n        type="password"\n        placeholder="Enter current password"\n        autocomplete="current-password"\n        [required]="true"\n        [error]="oldPasswordError"\n        formControlName="oldPassword"\n      />\n\n      <app-input\n        label="New password"\n        type="password"\n        placeholder="At least 6 characters"\n        autocomplete="new-password"\n        [required]="true"\n        [error]="newPasswordError"\n        formControlName="newPassword"\n      />\n\n      <app-input\n        label="Confirm new password"\n        type="password"\n        placeholder="Re-enter new password"\n        autocomplete="new-password"\n        [required]="true"\n        [error]="confirmPasswordError"\n        formControlName="confirmPassword"\n      />\n\n      <div class="auth-card__actions">\n        <app-button\n          type="submit"\n          variant="primary"\n          [fullWidth]="true"\n          [loading]="loading()"\n        >\n          Update password\n        </app-button>\n      </div>\n    </form>\n\n    <footer class="auth-card__footer">\n      @if (isForced()) {\n        <button type="button" class="auth-card__link" (click)="onLogout()">\n          Sign out\n        </button>\n      } @else {\n        <a routerLink="/dashboard" class="auth-card__link">\n          Back to dashboard\n        </a>\n      }\n    </footer>\n  </section>\n</main>\n', styles: ["/* src/app/pages/change-password/change-password.component.scss */\n.auth-page {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: var(--space-4);\n  background-color: var(--color-page);\n}\n.auth-card {\n  width: 100%;\n  max-width: 380px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-6);\n}\n.auth-card__header {\n  margin-bottom: var(--space-5);\n}\n.auth-card__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.25;\n}\n.auth-card__subtitle {\n  margin: var(--space-1) 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n  line-height: 1.4;\n}\n.auth-card__alert {\n  margin-bottom: var(--space-4);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: rgba(176, 58, 46, 0.06);\n  color: var(--color-danger);\n  font-size: 13px;\n  line-height: 1.4;\n}\n.auth-card__form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.auth-card__actions {\n  margin-top: var(--space-2);\n}\n.auth-card__footer {\n  margin-top: var(--space-4);\n  padding-top: var(--space-3);\n  border-top: var(--border-width) solid var(--color-border);\n  text-align: center;\n}\n.auth-card__link {\n  background: none;\n  border: none;\n  padding: 0;\n  font-family: var(--font-family-base);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-accent);\n  text-decoration: none;\n  cursor: pointer;\n}\n.auth-card__link:hover {\n  color: var(--color-accent-hover);\n  text-decoration: underline;\n}\n@media (max-width: 420px) {\n  .auth-card {\n    padding: var(--space-5) var(--space-4);\n  }\n}\n/*# sourceMappingURL=change-password.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChangePasswordComponent, { className: "ChangePasswordComponent", filePath: "src/app/pages/change-password/change-password.component.ts", lineNumber: 48 });
})();
export {
  ChangePasswordComponent
};
//# sourceMappingURL=chunk-75COVPA7.js.map
