import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/common/auth.service';
import { ButtonComponent, InputComponent } from '../../shared/ui';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    ButtonComponent,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  get emailError(): string | undefined {
    const ctrl = this.form.controls.email;
    if (!this.submitted() && !ctrl.touched) {
      return undefined;
    }
    if (ctrl.hasError('required')) {
      return 'Email is required.';
    }
    if (ctrl.hasError('email')) {
      return 'Enter a valid email address.';
    }
    return undefined;
  }

  get passwordError(): string | undefined {
    const ctrl = this.form.controls.password;
    if (!this.submitted() && !ctrl.touched) {
      return undefined;
    }
    if (ctrl.hasError('required')) {
      return 'Password is required.';
    }
    return undefined;
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.errorMessage.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();
    this.loading.set(true);

    this.authService
      .login({ email: email.trim().toLowerCase(), password })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          if (!res?.success || !res.data?.user) {
            this.errorMessage.set(
              res?.message || 'Unable to sign in. Please try again.',
            );
            return;
          }

          if (res.data.user.mustChangePassword) {
            void this.router.navigate(['/change-password']);
            return;
          }

          const navigateFrom = this.route.snapshot.queryParamMap.get('navigateFrom');
          const target =
            navigateFrom &&
            navigateFrom.startsWith('/') &&
            !navigateFrom.startsWith('/login')
              ? navigateFrom
              : '/dashboard';

          void this.router.navigateByUrl(target);
        },
        error: (err: unknown) => {
          this.errorMessage.set(this.extractErrorMessage(err));
        },
      });
  }

  private extractErrorMessage(err: unknown): string {
    if (err instanceof HttpErrorResponse) {
      if (err.status === 0) {
        return 'Cannot reach the server. Check your connection and try again.';
      }
      const msg = err.error?.message;
      if (Array.isArray(msg) && msg.length > 0) {
        return String(msg[0]);
      }
      if (typeof msg === 'string' && msg.trim().length > 0) {
        return msg;
      }
      if (err.status === 401) {
        return 'Invalid email or password.';
      }
    }
    return 'Unable to sign in. Please try again.';
  }
}
