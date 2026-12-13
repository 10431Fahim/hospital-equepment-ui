import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { AuditLogItem } from '../../interfaces/common/audit-log.interface';
import { BadgeComponent, ButtonComponent } from '../../shared/ui';

export interface AuditLogDetailDialogData {
  entry: AuditLogItem;
}

@Component({
  selector: 'app-audit-log-detail-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, ButtonComponent, BadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="audit-detail">
      <div class="audit-detail__header">
        <div>
          <h2 class="audit-detail__title">Audit log details</h2>
          <p class="audit-detail__meta">
            {{ formatTime(data.entry.createdAt || data.entry.timestamp) }}
            · {{ resolveUser(data.entry) }}
          </p>
        </div>
        <app-button variant="secondary" size="sm" (clicked)="close()">
          Close
        </app-button>
      </div>

      <div class="audit-detail__summary">
        <div class="summary-item">
          <span class="summary-item__label">Module</span>
          <span class="summary-item__value">{{ data.entry.module || '—' }}</span>
        </div>
        <div class="summary-item">
          <span class="summary-item__label">Action</span>
          <app-badge tone="neutral">{{ data.entry.action || '—' }}</app-badge>
        </div>
        <div class="summary-item">
          <span class="summary-item__label">Document no</span>
          <span class="summary-item__value">{{ data.entry.documentNo || '—' }}</span>
        </div>
        <div class="summary-item summary-item--full">
          <span class="summary-item__label">Reason</span>
          <span class="summary-item__value">{{ data.entry.reason || '—' }}</span>
        </div>
      </div>

      <div class="audit-detail__diff">
        <div class="diff-pane">
          <div class="diff-pane__title">Old value</div>
          <pre class="diff-pane__code">{{ formatJson(data.entry.oldValue) }}</pre>
        </div>
        <div class="diff-pane">
          <div class="diff-pane__title">New value</div>
          <pre class="diff-pane__code">{{ formatJson(data.entry.newValue) }}</pre>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .audit-detail {
      padding: var(--space-5);
      background-color: var(--color-surface);
      color: var(--color-ink);
      min-width: 300px;
    }

    .audit-detail__header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--space-3);
      margin-bottom: var(--space-4);
    }

    .audit-detail__title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .audit-detail__meta {
      margin: var(--space-1) 0 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .audit-detail__summary {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--space-3);
      padding: var(--space-3);
      background-color: var(--color-page);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      margin-bottom: var(--space-4);
    }

    .summary-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
      align-items: flex-start;
    }

    .summary-item--full {
      grid-column: 1 / -1;
    }

    .summary-item__label {
      font-size: 12px;
      color: var(--color-muted);
    }

    .summary-item__value {
      font-size: var(--font-size-body);
      font-weight: 500;
      color: var(--color-ink);
    }

    .audit-detail__diff {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-3);
    }

    .diff-pane {
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      overflow: hidden;
      background-color: var(--color-page);
    }

    .diff-pane__title {
      padding: var(--space-2) var(--space-3);
      font-size: 12px;
      font-weight: 600;
      color: var(--color-muted);
      background-color: var(--color-surface);
      border-bottom: var(--border-width) solid var(--color-border);
    }

    .diff-pane__code {
      margin: 0;
      padding: var(--space-3);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      line-height: 1.45;
      color: var(--color-ink);
      max-height: 320px;
      overflow: auto;
      white-space: pre-wrap;
      word-break: break-word;
    }

    @media (max-width: 700px) {
      .audit-detail__summary {
        grid-template-columns: 1fr;
      }

      .audit-detail__diff {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class AuditLogDetailDialogComponent {
  readonly data = inject<AuditLogDetailDialogData>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(
    MatDialogRef<AuditLogDetailDialogComponent>,
  );

  close(): void {
    this.dialogRef.close();
  }

  resolveUser(entry: AuditLogItem): string {
    if (entry.userName) {
      return entry.userName;
    }
    if (entry.userId && typeof entry.userId === 'object') {
      return entry.userId.name || entry.userId.email || 'System';
    }
    return entry.userEmail || 'System';
  }

  formatTime(value?: string): string {
    if (!value) {
      return '—';
    }
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) {
      return '—';
    }
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${dd}-${mm}-${yyyy} ${hh}:${min}`;
  }

  formatJson(val?: Record<string, unknown> | null): string {
    if (!val || (typeof val === 'object' && Object.keys(val).length === 0)) {
      return '— (none)';
    }
    try {
      return JSON.stringify(val, null, 2);
    } catch {
      return String(val);
    }
  }
}
