import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/common/auth.service';
import { UiService } from '../../services/core/ui.service';
import { ButtonComponent, InputComponent } from '../../shared/ui';

function passwordsMatchValidator(
  group: AbstractControl,
): ValidationErrors | null {
  const next = group.get('newPassword')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (next && confirm && next !== confirm) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  standalone: true,
  selector: 'app-change-password',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    InputComponent,
    ButtonComponent,
  ],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChangePasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly uiService = inject(UiService);

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly submitted = signal(false);

  readonly isForced = computed(() =>
    Boolean(this.authService.currentUser()?.mustChangePassword),
  );

  readonly form = this.fb.nonNullable.group(
    {
      oldPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatchValidator },
  );

  get oldPasswordError(): string | undefined {
    const ctrl = this.form.controls.oldPassword;
    if (!this.submitted() && !ctrl.touched) {
      return undefined;
    }
    if (ctrl.hasError('required')) {
      return 'Current password is required.';
    }
    return undefined;
  }

  get newPasswordError(): string | undefined {
    const ctrl = this.form.controls.newPassword;
    if (!this.submitted() && !ctrl.touched) {
      return undefined;
    }
    if (ctrl.hasError('required')) {
      return 'New password is required.';
    }
    if (ctrl.hasError('minlength')) {
      return 'New password must be at least 6 characters.';
    }
    return undefined;
  }

  get confirmPasswordError(): string | undefined {
    const ctrl = this.form.controls.confirmPassword;
    if (!this.submitted() && !ctrl.touched) {
      return undefined;
    }
    if (ctrl.hasError('required')) {
      return 'Please confirm your new password.';
    }
    if (this.form.hasError('passwordMismatch')) {
      return 'Passwords do not match.';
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

    const { oldPassword, newPassword } = this.form.getRawValue();
    this.loading.set(true);

    this.authService
      .changePassword({ oldPassword, newPassword })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          if (!res?.success) {
            this.errorMessage.set(
              res?.message || 'Unable to change password. Please try again.',
            );
            return;
          }

          this.uiService.success(
            'Password changed. Please sign in with your new password.',
          );
          this.authService.clearSession(true);
        },
        error: (err: unknown) => {
          this.errorMessage.set(this.extractErrorMessage(err));
        },
      });
  }

  onLogout(): void {
    this.authService.logout(true);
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
    }
    return 'Unable to change password. Please try again.';
  }
}
