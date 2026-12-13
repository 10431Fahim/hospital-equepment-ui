import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { UserItem } from '../../../interfaces/common/user.interface';
import { UserService } from '../../../services/common/user.service';
import { UiService } from '../../../services/core/ui.service';
import { ButtonComponent } from '../../../shared/ui';

export interface ResetPasswordDialogData {
  user: UserItem;
}

@Component({
  selector: 'app-user-reset-password-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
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
            Shown once only. Copy and share this password securely now — you will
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
  `,
  styles: [`
    .reset-dialog {
      padding: var(--space-5);
      background-color: var(--color-surface);
      color: var(--color-ink);
      min-width: 300px;
      max-width: 460px;
    }

    .reset-dialog__title {
      margin: 0 0 var(--space-1) 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .reset-dialog__subtitle {
      margin: 0 0 var(--space-3) 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .reset-dialog__note {
      margin: 0 0 var(--space-5) 0;
      font-size: var(--font-size-body);
      color: var(--color-ink);
      line-height: 1.45;
    }

    .reset-dialog__result {
      padding: var(--space-3);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-page);
      margin-bottom: var(--space-4);
    }

    .reset-dialog__result-label {
      font-size: 12px;
      font-weight: 500;
      color: var(--color-muted);
      margin-bottom: var(--space-1);
    }

    .reset-dialog__password-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-2);
      margin-bottom: var(--space-2);
    }

    .reset-dialog__password {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 15px;
      font-weight: 600;
      color: var(--color-ink);
      word-break: break-all;
    }

    .reset-dialog__warning {
      margin: 0;
      font-size: 12px;
      color: var(--color-warning);
      line-height: 1.4;
    }

    .reset-dialog__actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--space-2);
    }
  `],
})
export class UserResetPasswordDialogComponent {
  readonly data = inject<ResetPasswordDialogData>(MAT_DIALOG_DATA);
  private readonly userService = inject(UserService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<UserResetPasswordDialogComponent, boolean>,
  );

  readonly loading = signal(false);
  readonly temporaryPassword = signal('');
  readonly copied = signal(false);

  confirmReset(): void {
    this.loading.set(true);
    this.userService.resetPassword(this.data.user._id).subscribe({
      next: (res) => {
        this.loading.set(false);
        const temp = res?.data?.temporaryPassword;
        if (res.success && temp) {
          this.temporaryPassword.set(temp);
          this.uiService.success('Temporary password generated.');
        } else {
          this.uiService.error(res.message || 'Could not reset password.');
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.uiService.error(
          err?.error?.message || 'Could not reset password. Please try again.',
        );
      },
    });
  }

  copyPassword(): void {
    const value = this.temporaryPassword();
    if (!value || typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText(value).then(() => {
      this.copied.set(true);
      this.uiService.success('Password copied to clipboard.');
    });
  }

  close(updated: boolean): void {
    this.dialogRef.close(updated);
  }
}
