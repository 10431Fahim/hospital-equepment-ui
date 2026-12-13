import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ButtonComponent } from '../../../shared/ui';

export interface ExpenseCancelDialogData {
  expenseNo: string;
  categoryName?: string;
}

export interface ExpenseCancelDialogResult {
  reason: string;
}

@Component({
  selector: 'app-expense-cancel-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel expense</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.expenseNo }}</strong>
        @if (data.categoryName) {
          ({{ data.categoryName }})
        }
        ? Expenses cannot be deleted. Cancelling reverses the linked cash-out
        transaction and account balance effect, and keeps an audit log entry.
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="expense-cancel-reason">
          Cancellation reason
          <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="expense-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this expense is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep expense
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel expense
        </app-button>
      </div>
    </div>
  `,
  styles: [
    `
      .ui-dialog {
        padding: var(--space-5);
        min-width: min(320px, 90vw);
        max-width: 460px;
        background-color: var(--color-surface);
        color: var(--color-ink);
      }

      .ui-dialog__title {
        margin: 0 0 var(--space-2) 0;
        font-size: 16px;
        font-weight: 600;
        color: var(--color-ink);
      }

      .ui-dialog__message {
        margin: 0 0 var(--space-4) 0;
        font-size: var(--font-size-body);
        color: var(--color-muted);
        line-height: 1.45;
      }

      .ui-dialog__field {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
        margin-bottom: var(--space-5);
      }

      .ui-dialog__label {
        font-size: var(--font-size-label);
        font-weight: 500;
        color: var(--color-ink);
      }

      .ui-dialog__required {
        color: var(--color-danger);
        margin-left: 2px;
      }

      .ui-dialog__textarea {
        width: 100%;
        box-sizing: border-box;
        padding: var(--space-2) var(--space-3);
        border: var(--border-width) solid var(--color-border);
        border-radius: var(--radius-control);
        background-color: var(--color-surface);
        color: var(--color-ink);
        font-family: var(--font-family-base);
        font-size: var(--font-size-body);
        resize: vertical;
      }

      .ui-dialog__textarea:focus {
        outline: none;
        border-color: var(--color-accent);
        box-shadow: 0 0 0 2px var(--color-accent-soft);
      }

      .ui-dialog__textarea--error {
        border-color: var(--color-danger);
      }

      .ui-dialog__error {
        margin: 0;
        font-size: 12px;
        color: var(--color-danger);
      }

      .ui-dialog__actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--space-2);
      }
    `,
  ],
})
export class ExpenseCancelDialogComponent {
  private readonly dialogRef = inject(
    MatDialogRef<ExpenseCancelDialogComponent, ExpenseCancelDialogResult>,
  );
  readonly data = inject<ExpenseCancelDialogData>(MAT_DIALOG_DATA);

  reason = '';
  readonly error = signal('');

  onReasonChange(): void {
    if (this.error() && this.reason.trim()) {
      this.error.set('');
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }

  confirm(): void {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      this.error.set('Please enter a cancellation reason.');
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
}
