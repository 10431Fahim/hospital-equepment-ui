import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { Download, LucideAngularModule } from 'lucide-angular';
import {
  BackupExportUser,
  BackupHistoryItem,
} from '../../../interfaces/common/platform-tools.interface';
import { PlatformToolsService } from '../../../services/common/platform-tools.service';
import { UiService } from '../../../services/core/ui.service';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';
import { ButtonComponent, EmptyStateComponent } from '../../../shared/ui';

@Component({
  selector: 'app-backup',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    ButtonComponent,
    EmptyStateComponent,
    DateDmyPipe,
  ],
  templateUrl: './backup.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .settings-card {
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      padding: var(--space-5);
      display: flex;
      flex-direction: column;
      gap: var(--space-5);
    }

    .backup-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--space-3);
    }

    .settings-card__title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .settings-card__subtitle {
      margin: var(--space-1) 0 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .settings-card__loading {
      margin: 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .backup-history__title {
      margin: 0 0 var(--space-3);
      font-size: 14px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .backup-table-wrap {
      overflow-x: auto;
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
    }

    .backup-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
      color: var(--color-ink);
    }

    .backup-table th,
    .backup-table td {
      padding: var(--space-2) var(--space-3);
      border-bottom: var(--border-width) solid var(--color-border);
      text-align: left;
      white-space: nowrap;
    }

    .backup-table th {
      background-color: var(--color-page);
      font-weight: 600;
      color: var(--color-muted);
      font-size: 12px;
    }

    .backup-table tbody tr:last-child td {
      border-bottom: none;
    }

    .backup-table tbody tr:hover {
      background-color: var(--color-row-hover);
    }

    .backup-table__num {
      text-align: right !important;
      font-variant-numeric: tabular-nums;
    }
  `],
})
export class BackupComponent implements OnInit {
  private readonly platformToolsService = inject(PlatformToolsService);
  private readonly uiService = inject(UiService);

  readonly downloadIcon = Download;

  readonly loading = signal(false);
  readonly exporting = signal(false);
  readonly history = signal<BackupHistoryItem[]>([]);

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading.set(true);
    this.platformToolsService.getBackupHistory().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && Array.isArray(res.data)) {
          this.history.set(res.data);
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error('Could not load backup history.');
      },
    });
  }

  onExportDatabase(): void {
    if (this.exporting()) {
      return;
    }
    this.exporting.set(true);
    this.platformToolsService.exportBackup().subscribe({
      next: (response) => {
        this.exporting.set(false);
        const blob = response.body;
        if (!blob) {
          this.uiService.error('Empty backup archive received.');
          return;
        }
        const filename =
          this.extractFilename(response.headers.get('Content-Disposition')) ||
          `hospital-inventory-backup-${new Date().toISOString().slice(0, 10)}.zip`;
        this.triggerDownload(blob, filename);
        this.uiService.success('Database backup exported');
        this.loadHistory();
      },
      error: () => {
        this.exporting.set(false);
        this.uiService.error('Could not export database backup.');
      },
    });
  }

  formatUser(user?: BackupExportUser | string): string {
    if (!user) {
      return 'Owner';
    }
    if (typeof user === 'string') {
      return user;
    }
    return user.name || user.role || 'Owner';
  }

  private extractFilename(contentDisposition: string | null): string | null {
    if (!contentDisposition) {
      return null;
    }
    const match = /filename\*?=(?:UTF-8''|")?([^";\n]+)"?/i.exec(
      contentDisposition,
    );
    return match?.[1] ? decodeURIComponent(match[1].trim()) : null;
  }

  private triggerDownload(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}
