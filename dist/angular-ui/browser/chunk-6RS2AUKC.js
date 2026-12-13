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
import "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import "./chunk-SINYN4PS.js";
import {
  ActivatedRoute,
  ButtonComponent,
  CommonModule,
  HttpErrorResponse,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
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
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-3NNACKLW.js";

// src/app/pages/login/login.component.ts
function LoginComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.errorMessage(), " ");
  }
}
var LoginComponent = class _LoginComponent {
  constructor() {
    this.fb = inject(FormBuilder);
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.route = inject(ActivatedRoute);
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
    this.form = this.fb.nonNullable.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required]]
    });
  }
  get emailError() {
    const ctrl = this.form.controls.email;
    if (!this.submitted() && !ctrl.touched) {
      return void 0;
    }
    if (ctrl.hasError("required")) {
      return "Email is required.";
    }
    if (ctrl.hasError("email")) {
      return "Enter a valid email address.";
    }
    return void 0;
  }
  get passwordError() {
    const ctrl = this.form.controls.password;
    if (!this.submitted() && !ctrl.touched) {
      return void 0;
    }
    if (ctrl.hasError("required")) {
      return "Password is required.";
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
    const { email, password } = this.form.getRawValue();
    this.loading.set(true);
    this.authService.login({ email: email.trim().toLowerCase(), password }).pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (res) => {
        if (!res?.success || !res.data?.user) {
          this.errorMessage.set(res?.message || "Unable to sign in. Please try again.");
          return;
        }
        if (res.data.user.mustChangePassword) {
          void this.router.navigate(["/change-password"]);
          return;
        }
        const navigateFrom = this.route.snapshot.queryParamMap.get("navigateFrom");
        const target = navigateFrom && navigateFrom.startsWith("/") && !navigateFrom.startsWith("/login") ? navigateFrom : "/dashboard";
        void this.router.navigateByUrl(target);
      },
      error: (err) => {
        this.errorMessage.set(this.extractErrorMessage(err));
      }
    });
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
      if (err.status === 401) {
        return "Invalid email or password.";
      }
    }
    return "Unable to sign in. Please try again.";
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LoginComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 18, vars: 8, consts: [[1, "auth-page"], ["aria-labelledby", "login-heading", 1, "auth-card"], [1, "auth-card__header"], [1, "auth-card__brand"], ["aria-hidden", "true", 1, "auth-card__mark"], ["id", "login-heading", 1, "auth-card__title"], [1, "auth-card__subtitle"], ["role", "alert", 1, "auth-card__alert"], ["novalidate", "", 1, "auth-card__form", 3, "ngSubmit", "formGroup"], ["label", "Email", "type", "email", "placeholder", "name@company.com", "autocomplete", "email", "formControlName", "email", 3, "required", "error"], ["label", "Password", "type", "password", "placeholder", "Enter your password", "autocomplete", "current-password", "formControlName", "password", 3, "required", "error"], [1, "auth-card__actions"], ["type", "submit", "variant", "primary", 3, "fullWidth", "loading"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "main", 0)(1, "section", 1)(2, "header", 2)(3, "div", 3)(4, "span", 4);
        \u0275\u0275text(5, "H");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div")(7, "h1", 5);
        \u0275\u0275text(8, "Sign in");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "p", 6);
        \u0275\u0275text(10, "Hospital Inventory Management");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275conditionalCreate(11, LoginComponent_Conditional_11_Template, 2, 1, "div", 7);
        \u0275\u0275elementStart(12, "form", 8);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_12_listener() {
          return ctx.onSubmit();
        });
        \u0275\u0275element(13, "app-input", 9)(14, "app-input", 10);
        \u0275\u0275elementStart(15, "div", 11)(16, "app-button", 12);
        \u0275\u0275text(17, " Sign in ");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(11);
        \u0275\u0275conditional(ctx.errorMessage() ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.form);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.emailError);
        \u0275\u0275advance();
        \u0275\u0275property("required", true)("error", ctx.passwordError);
        \u0275\u0275advance(2);
        \u0275\u0275property("fullWidth", true)("loading", ctx.loading());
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
      InputComponent,
      ButtonComponent
    ], styles: ["\n.auth-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: var(--space-4);\n  background-color: var(--color-page);\n}\n.auth-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 380px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-6);\n}\n.auth-card__header[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-5);\n}\n.auth-card__brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.auth-card__mark[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: var(--radius);\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.auth-card__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.25;\n}\n.auth-card__subtitle[_ngcontent-%COMP%] {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.auth-card__alert[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: rgba(176, 58, 46, 0.06);\n  color: var(--color-danger);\n  font-size: 13px;\n  line-height: 1.4;\n}\n.auth-card__form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.auth-card__actions[_ngcontent-%COMP%] {\n  margin-top: var(--space-2);\n}\n@media (max-width: 420px) {\n  .auth-card[_ngcontent-%COMP%] {\n    padding: var(--space-5) var(--space-4);\n  }\n}\n/*# sourceMappingURL=login.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ standalone: true, selector: "app-login", imports: [
      CommonModule,
      ReactiveFormsModule,
      InputComponent,
      ButtonComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<main class="auth-page">\n  <section class="auth-card" aria-labelledby="login-heading">\n    <header class="auth-card__header">\n      <div class="auth-card__brand">\n        <span class="auth-card__mark" aria-hidden="true">H</span>\n        <div>\n          <h1 id="login-heading" class="auth-card__title">Sign in</h1>\n          <p class="auth-card__subtitle">Hospital Inventory Management</p>\n        </div>\n      </div>\n    </header>\n\n    @if (errorMessage()) {\n      <div class="auth-card__alert" role="alert">\n        {{ errorMessage() }}\n      </div>\n    }\n\n    <form class="auth-card__form" [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>\n      <app-input\n        label="Email"\n        type="email"\n        placeholder="name@company.com"\n        autocomplete="email"\n        [required]="true"\n        [error]="emailError"\n        formControlName="email"\n      />\n\n      <app-input\n        label="Password"\n        type="password"\n        placeholder="Enter your password"\n        autocomplete="current-password"\n        [required]="true"\n        [error]="passwordError"\n        formControlName="password"\n      />\n\n      <div class="auth-card__actions">\n        <app-button\n          type="submit"\n          variant="primary"\n          [fullWidth]="true"\n          [loading]="loading()"\n        >\n          Sign in\n        </app-button>\n      </div>\n    </form>\n  </section>\n</main>\n', styles: ["/* src/app/pages/login/login.component.scss */\n.auth-page {\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: var(--space-4);\n  background-color: var(--color-page);\n}\n.auth-card {\n  width: 100%;\n  max-width: 380px;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  padding: var(--space-6);\n}\n.auth-card__header {\n  margin-bottom: var(--space-5);\n}\n.auth-card__brand {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.auth-card__mark {\n  width: 34px;\n  height: 34px;\n  border-radius: var(--radius);\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.auth-card__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.25;\n}\n.auth-card__subtitle {\n  margin: 2px 0 0;\n  font-size: 13px;\n  color: var(--color-muted);\n}\n.auth-card__alert {\n  margin-bottom: var(--space-4);\n  padding: var(--space-3);\n  border: var(--border-width) solid var(--color-danger);\n  border-radius: var(--radius);\n  background-color: rgba(176, 58, 46, 0.06);\n  color: var(--color-danger);\n  font-size: 13px;\n  line-height: 1.4;\n}\n.auth-card__form {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.auth-card__actions {\n  margin-top: var(--space-2);\n}\n@media (max-width: 420px) {\n  .auth-card {\n    padding: var(--space-5) var(--space-4);\n  }\n}\n/*# sourceMappingURL=login.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/app/pages/login/login.component.ts", lineNumber: 32 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-6RS2AUKC.js.map
