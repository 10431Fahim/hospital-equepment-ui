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

export interface StockTransferCancelDialogData {
  transferNo: string;
  fromWarehouseName?: string;
  toWarehouseName?: string;
}

export interface StockTransferCancelDialogResult {
  reason: string;
}

@Component({
  selector: 'app-stock-transfer-cancel-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">Cancel stock transfer</h2>
      <p class="ui-dialog__message">
        Cancel <strong>{{ data.transferNo }}</strong>
        @if (data.fromWarehouseName && data.toWarehouseName) {
          ({{ data.fromWarehouseName }} → {{ data.toWarehouseName }})
        }
        ? Cancelling reverses the transfer and returns stock to the source
        warehouse.
      </p>

      <div class="ui-dialog__field">
        <label class="ui-dialog__label" for="st-cancel-reason">
          Cancellation reason
          <span class="ui-dialog__required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="st-cancel-reason"
          class="ui-dialog__textarea"
          [class.ui-dialog__textarea--error]="!!error()"
          rows="3"
          placeholder="Enter why this stock transfer is being cancelled"
          [(ngModel)]="reason"
          (ngModelChange)="onReasonChange()"
        ></textarea>
        @if (error()) {
          <p class="ui-dialog__error" role="alert">{{ error() }}</p>
        }
      </div>

      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="cancel()">
          Keep transfer
        </app-button>
        <app-button variant="danger" (clicked)="confirm()">
          Cancel transfer
        </app-button>
      </div>
    </div>
  `,
  styles: [
    `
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
        justify-content: flex-end;
        gap: var(--space-2);
      }
    `,
  ],
})
export class StockTransferCancelDialogComponent {
  private readonly dialogRef = inject(
    MatDialogRef<
      StockTransferCancelDialogComponent,
      StockTransferCancelDialogResult | null
    >,
  );
  readonly data = inject<StockTransferCancelDialogData>(MAT_DIALOG_DATA);

  reason = '';
  readonly error = signal('');

  onReasonChange(): void {
    if (this.error() && this.reason.trim()) {
      this.error.set('');
    }
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  confirm(): void {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      this.error.set('Cancellation reason is required');
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }
}
