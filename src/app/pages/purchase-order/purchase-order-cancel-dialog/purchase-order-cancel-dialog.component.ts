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

export interface PurchaseOrderCancelDialogData {
  orderNo: string;
  supplierName?: string;
}

export interface PurchaseOrderCancelDialogResult {
  reason: string;
}

@Component({
  selector: 'app-purchase-order-cancel-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel purchase order</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.orderNo }}</strong>
        @if (data.supplierName) {
          ({{ data.supplierName }})
        }
        ? Cancelled orders cannot be reopened or received against.
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="po-cancel-reason">
          Cancellation reason <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="po-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this purchase order is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep order
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel purchase order
        </app-button>
      </div>
    </div>
  `,
  styles: [`
    .ui-dialog {
      padding: var(--space-5);
      min-width: 300px;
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
      font-size: 13px;
      font-weight: 500;
      color: var(--color-ink);
    }

    .ui-dialog__required {
      color: var(--color-danger);
      margin-left: 2px;
    }

    .ui-dialog__textarea {
      width: 100%;
      padding: var(--space-2) var(--space-3);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      background-color: var(--color-surface);
      color: var(--color-ink);
      font-family: var(--font-family-base);
      font-size: var(--font-size-body);
      line-height: 1.45;
      resize: vertical;
    }

    .ui-dialog__textarea:focus {
      outline: none;
      border-color: var(--color-accent);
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
  `],
})
export class PurchaseOrderCancelDialogComponent {
  readonly data = inject<PurchaseOrderCancelDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(
    MatDialogRef<
      PurchaseOrderCancelDialogComponent,
      PurchaseOrderCancelDialogResult | null
    >,
  );

  reason = '';
  readonly error = signal<string>('');

  onReasonChange(): void {
    if (this.error()) {
      this.error.set('');
    }
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  confirm(): void {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      this.error.set('Cancellation reason is required.');
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
}
