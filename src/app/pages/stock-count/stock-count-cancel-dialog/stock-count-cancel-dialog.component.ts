import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ButtonComponent } from '../../../shared/ui';

export interface StockCountCancelDialogData {
  countNo: string;
}

export interface StockCountCancelDialogResult {
  reason: string;
}

@Component({
  selector: 'app-stock-count-cancel-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="cancel-count-dialog" (ngSubmit)="submit()">
      <h2 class="cancel-count-dialog__title">
        Cancel stock count {{ data.countNo }}
      </h2>
      <p class="cancel-count-dialog__subtitle">
        No stock adjustments will be posted. Provide a reason for cancelling.
      </p>

      <div class="cancel-count-dialog__field">
        <label class="cancel-count-dialog__label" for="cancelReason">
          Reason <span class="cancel-count-dialog__req">*</span>
        </label>
        <textarea
          id="cancelReason"
          name="reason"
          rows="3"
          class="cancel-count-dialog__textarea"
          [(ngModel)]="reason"
          placeholder="Enter cancellation reason..."
          required
        ></textarea>
      </div>

      <div class="cancel-count-dialog__actions">
        <app-button variant="secondary" type="button" (clicked)="close()">
          Keep count
        </app-button>
        <app-button
          variant="danger"
          type="submit"
          [disabled]="!reason.trim()"
        >
          Cancel count
        </app-button>
      </div>
    </form>
  `,
  styles: [
    `
      .cancel-count-dialog {
        padding: var(--space-5);
        min-width: 300px;
        max-width: 440px;
        background-color: var(--color-surface);
        color: var(--color-ink);
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .cancel-count-dialog__title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
      }

      .cancel-count-dialog__subtitle {
        margin: calc(var(--space-2) * -1) 0 0 0;
        font-size: var(--font-size-caption);
        color: var(--color-muted);
      }

      .cancel-count-dialog__field {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      .cancel-count-dialog__label {
        font-size: var(--font-size-caption);
        font-weight: 500;
      }

      .cancel-count-dialog__req {
        color: var(--color-danger);
      }

      .cancel-count-dialog__textarea {
        padding: var(--space-2) var(--space-3);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        background-color: var(--color-surface);
        color: var(--color-ink);
        font-size: var(--font-size-body);
        font-family: inherit;
        resize: vertical;

        &:focus {
          outline: none;
          border-color: var(--color-accent);
        }
      }

      .cancel-count-dialog__actions {
        display: flex;
        justify-content: flex-end;
        gap: var(--space-2);
      }
    `,
  ],
})
export class StockCountCancelDialogComponent {
  readonly data = inject<StockCountCancelDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(
    MatDialogRef<
      StockCountCancelDialogComponent,
      StockCountCancelDialogResult | null
    >,
  );

  reason = '';

  submit(): void {
    const trimmed = this.reason.trim();
    if (!trimmed) {
      return;
    }
    this.dialogRef.close({ reason: trimmed });
  }

  close(): void {
    this.dialogRef.close(null);
  }
}
