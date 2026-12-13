import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  TemplateRef,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import {
  LoginHistoryItem,
  UserItem,
} from '../../../interfaces/common/user.interface';
import { UserService } from '../../../services/common/user.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  PageChangeEvent,
  PaginationComponent,
} from '../../../shared/ui';

export interface LoginHistoryDialogData {
  user: UserItem;
}

@Component({
  selector: 'app-user-login-history-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    ButtonComponent,
    BadgeComponent,
    DataTableComponent,
    PaginationComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="history-dialog">
      <div class="history-dialog__header">
        <div>
          <h2 class="history-dialog__title">Login history</h2>
          <p class="history-dialog__subtitle">
            {{ data.user.name }} ({{ data.user.email }})
          </p>
        </div>
        <app-button variant="secondary" size="sm" (clicked)="close()">
          Close
        </app-button>
      </div>

      <app-data-table
        [columns]="columns"
        [rows]="rows()"
        [loading]="loading()"
        emptyTitle="No login history"
        emptyMessage="No sign-in attempts recorded for this user yet."
      />

      <ng-template #statusTpl let-row>
        <app-badge [tone]="row.success ? 'positive' : 'danger'">
          {{ row.success ? 'Success' : 'Failed' }}
        </app-badge>
      </ng-template>

      <app-pagination
        [currentPage]="currentPage()"
        [pageSize]="pageSize()"
        [totalCount]="totalCount()"
        (pageChange)="onPageChange($event)"
      />
    </div>
  `,
  styles: [`
    .history-dialog {
      padding: var(--space-5);
      background-color: var(--color-surface);
      color: var(--color-ink);
      min-width: 300px;
      width: 100%;
    }

    .history-dialog__header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--space-3);
      margin-bottom: var(--space-4);
    }

    .history-dialog__title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .history-dialog__subtitle {
      margin: var(--space-1) 0 0;
      font-size: 13px;
      color: var(--color-muted);
    }
  `],
})
export class UserLoginHistoryDialogComponent implements OnInit {
  readonly data = inject<LoginHistoryDialogData>(MAT_DIALOG_DATA);
  private readonly userService = inject(UserService);
  private readonly uiService = inject(UiService);
  private readonly dialogRef = inject(
    MatDialogRef<UserLoginHistoryDialogComponent>,
  );

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<LoginHistoryItem>['cellTemplate']>;

  readonly rows = signal<LoginHistoryItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(10);
  readonly totalCount = signal(0);

  columns: DataTableColumn<LoginHistoryItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'createdAt',
        label: 'Time',
        formatter: (row) => this.formatDateTime(row.createdAt || row.loggedInAt),
      },
      {
        key: 'success',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'ipAddress',
        label: 'IP address',
        formatter: (row) => row.ipAddress || '—',
      },
      {
        key: 'userAgent',
        label: 'Device / Browser',
        hideOnMobile: true,
        formatter: (row) => this.summarizeAgent(row.userAgent),
      },
      {
        key: 'failureReason',
        label: 'Note',
        formatter: (row) => row.failureReason || (row.success ? 'Signed in' : '—'),
      },
    ];

    this.loadHistory();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading.set(true);
    this.userService
      .getLoginHistory({
        userId: this.data.user._id,
        page: this.currentPage(),
        pageSize: this.pageSize(),
      })
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success) {
            this.rows.set(res.data ?? []);
            this.totalCount.set(res.count ?? (res.data?.length || 0));
          } else {
            this.uiService.error(res.message || 'Could not load login history.');
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load login history.');
        },
      });
  }

  close(): void {
    this.dialogRef.close();
  }

  private formatDateTime(value?: string | null): string {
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

  private summarizeAgent(ua?: string | null): string {
    if (!ua) {
      return '—';
    }
    return ua.length > 48 ? `${ua.slice(0, 48)}...` : ua;
  }
}
