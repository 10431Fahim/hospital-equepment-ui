import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ButtonComponent } from '../button/button.component';

export interface ConfirmDialogData {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'primary' | 'danger';
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ui-dialog">
      <h2 class="ui-dialog__title">{{ data.title || 'Confirm action' }}</h2>
      <p class="ui-dialog__message">{{ data.message }}</p>
      <div class="ui-dialog__actions">
        <app-button variant="secondary" (clicked)="close(false)">
          {{ data.cancelLabel || 'Cancel' }}
        </app-button>
        <app-button
          [variant]="data.tone === 'danger' ? 'danger' : 'primary'"
          (clicked)="close(true)"
        >
          {{ data.confirmLabel || 'Confirm' }}
        </app-button>
      </div>
    </div>
  `,
  styles: [`
    .ui-dialog {
      padding: var(--space-5);
      min-width: 280px;
      max-width: 440px;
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
      margin: 0 0 var(--space-5) 0;
      font-size: var(--font-size-body);
      color: var(--color-muted);
      line-height: 1.45;
    }

    .ui-dialog__actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--space-2);
    }
  `],
})
export class ConfirmDialogComponent {
  readonly data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<ConfirmDialogComponent, boolean>);

  close(result: boolean): void {
    this.dialogRef.close(result);
  }
}
