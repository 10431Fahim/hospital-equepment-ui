import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import { ButtonComponent } from '../../../shared/ui';

export interface StartStockCountDialogData {
  warehouses: WarehouseItem[];
}

export interface StartStockCountDialogResult {
  warehouse: string;
  note?: string;
}

@Component({
  selector: 'app-start-stock-count-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="start-count-dialog" (ngSubmit)="submit()">
      <h2 class="start-count-dialog__title">Start physical stock count</h2>
      <p class="start-count-dialog__subtitle">
        Freezes current lot quantities in the selected warehouse as the system
        baseline.
      </p>

      <div class="start-count-dialog__field">
        <label class="start-count-dialog__label" for="scWarehouse">
          Warehouse <span class="start-count-dialog__req">*</span>
        </label>
        <select
          id="scWarehouse"
          name="warehouse"
          class="start-count-dialog__control"
          [(ngModel)]="warehouseId"
          required
        >
          <option value="" disabled>Select warehouse</option>
          @for (wh of data.warehouses; track wh._id) {
            <option [value]="wh._id">
              {{ wh.name }}{{ wh.isActive ? '' : ' (Inactive)' }}
            </option>
          }
        </select>
      </div>

      <div class="start-count-dialog__field">
        <label class="start-count-dialog__label" for="scNote">Note</label>
        <input
          id="scNote"
          name="note"
          type="text"
          class="start-count-dialog__control"
          [(ngModel)]="note"
          placeholder="Optional note (e.g. Monthly audit)"
          maxlength="200"
        />
      </div>

      <div class="start-count-dialog__actions">
        <app-button variant="secondary" type="button" (clicked)="close()">
          Cancel
        </app-button>
        <app-button
          variant="primary"
          type="submit"
          [disabled]="!warehouseId"
        >
          Start count
        </app-button>
      </div>
    </form>
  `,
  styles: [
    `
      .start-count-dialog {
        padding: var(--space-5);
        min-width: 300px;
        max-width: 440px;
        background-color: var(--color-surface);
        color: var(--color-ink);
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }

      .start-count-dialog__title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
      }

      .start-count-dialog__subtitle {
        margin: calc(var(--space-2) * -1) 0 0 0;
        font-size: var(--font-size-caption);
        color: var(--color-muted);
        line-height: 1.45;
      }

      .start-count-dialog__field {
        display: flex;
        flex-direction: column;
        gap: var(--space-1);
      }

      .start-count-dialog__label {
        font-size: var(--font-size-caption);
        font-weight: 500;
        color: var(--color-ink);
      }

      .start-count-dialog__req {
        color: var(--color-danger);
      }

      .start-count-dialog__control {
        height: 38px;
        padding: 0 var(--space-3);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        background-color: var(--color-surface);
        color: var(--color-ink);
        font-size: var(--font-size-body);

        &:focus {
          outline: none;
          border-color: var(--color-accent);
        }
      }

      .start-count-dialog__actions {
        display: flex;
        justify-content: flex-end;
        gap: var(--space-2);
        margin-top: var(--space-1);
      }
    `,
  ],
})
export class StartStockCountDialogComponent {
  readonly data = inject<StartStockCountDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(
    MatDialogRef<
      StartStockCountDialogComponent,
      StartStockCountDialogResult | null
    >,
  );

  warehouseId =
    this.data.warehouses.find((w) => w.isActive)?._id ??
    this.data.warehouses[0]?._id ??
    '';
  note = '';

  submit(): void {
    if (!this.warehouseId) {
      return;
    }
    this.dialogRef.close({
      warehouse: this.warehouseId,
      note: this.note.trim() || undefined,
    });
  }

  close(): void {
    this.dialogRef.close(null);
  }
}
