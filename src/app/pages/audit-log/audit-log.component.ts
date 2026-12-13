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
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Eye, LucideAngularModule } from 'lucide-angular';
import {
  AuditLogItem,
  FilterAuditLogPayload,
} from '../../interfaces/common/audit-log.interface';
import { AuditLogService } from '../../services/common/audit-log.service';
import { PERMISSION_MODULES } from '../../services/common/permission-admin.service';
import { UserService } from '../../services/common/user.service';
import { UiService } from '../../services/core/ui.service';
import {
  BadgeComponent,
  BadgeTone,
  DataTableColumn,
  DataTableComponent,
  FilterRowComponent,
  FilterRowState,
  FilterSelectConfig,
  PageChangeEvent,
  PageHeaderComponent,
  PaginationComponent,
  SelectOption,
} from '../../shared/ui';
import { AuditLogDetailDialogComponent } from './audit-log-detail-dialog.component';

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    LucideAngularModule,
    PageHeaderComponent,
    FilterRowComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
  ],
  templateUrl: './audit-log.component.html',
  styleUrl: './audit-log.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditLogComponent implements OnInit {
  private readonly auditLogService = inject(AuditLogService);
  private readonly userService = inject(UserService);
  private readonly uiService = inject(UiService);
  private readonly dialog = inject(MatDialog);

  readonly EyeIcon = Eye;

  @ViewChild('actionTpl', { static: true })
  actionTpl!: NonNullable<DataTableColumn<AuditLogItem>['cellTemplate']>;

  @ViewChild('detailBtnTpl', { static: true })
  detailBtnTpl!: NonNullable<DataTableColumn<AuditLogItem>['cellTemplate']>;

  readonly rows = signal<AuditLogItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  readonly filterSelects = signal<FilterSelectConfig[]>([
    {
      key: 'userId',
      label: 'User',
      placeholder: 'All users',
      options: [{ label: 'All users', value: '' }],
    },
    {
      key: 'module',
      label: 'Module',
      placeholder: 'All modules',
      options: [
        { label: 'All modules', value: '' },
        ...PERMISSION_MODULES.map((m) => ({ label: m.label, value: m.key })),
      ],
    },
    {
      key: 'action',
      label: 'Action',
      placeholder: 'All actions',
      options: [
        { label: 'All actions', value: '' },
        { label: 'Create', value: 'create' },
        { label: 'Update', value: 'update' },
        { label: 'Cancel', value: 'cancel' },
        { label: 'Reset password', value: 'reset_password' },
        { label: 'Activate', value: 'activate' },
        { label: 'Deactivate', value: 'deactivate' },
      ],
    },
  ]);

  private filterState: FilterRowState = {
    search: '',
    fromDate: '',
    toDate: '',
    selectValues: {},
  };

  columns: DataTableColumn<AuditLogItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'createdAt',
        label: 'Time',
        formatter: (row) => this.formatTime(row.createdAt || row.timestamp),
      },
      {
        key: 'userName',
        label: 'User',
        formatter: (row) => this.resolveUser(row),
      },
      { key: 'module', label: 'Module' },
      {
        key: 'action',
        label: 'Action',
        cellTemplate: this.actionTpl,
      },
      {
        key: 'documentNo',
        label: 'Document no',
        formatter: (row) => row.documentNo || '—',
      },
      {
        key: 'reason',
        label: 'Reason',
        hideOnMobile: true,
        formatter: (row) => row.reason || '—',
      },
      {
        key: 'details',
        label: 'Details',
        align: 'right',
        cellTemplate: this.detailBtnTpl,
      },
    ];

    this.loadUsersForFilter();
    this.loadAuditLogs();
  }

  onFilterChange(state: FilterRowState): void {
    this.filterState = state;
    this.currentPage.set(1);
    this.loadAuditLogs();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadAuditLogs();
  }

  openDetail(entry: AuditLogItem): void {
    this.dialog.open(AuditLogDetailDialogComponent, {
      data: { entry },
      width: '780px',
      maxWidth: '96vw',
      autoFocus: false,
    });
  }

  actionTone(action: string): BadgeTone {
    const normalized = (action || '').toLowerCase();
    if (normalized === 'create' || normalized === 'activate') {
      return 'positive';
    }
    if (normalized === 'cancel' || normalized === 'deactivate') {
      return 'danger';
    }
    if (normalized === 'update' || normalized === 'edit') {
      return 'accent';
    }
    return 'neutral';
  }

  private loadUsersForFilter(): void {
    this.userService.getAllUsers({ page: 1, pageSize: 200 }).subscribe({
      next: (res) => {
        if (res.success && Array.isArray(res.data)) {
          const userOptions: SelectOption<string>[] = [
            { label: 'All users', value: '' },
            ...res.data.map((u) => ({
              label: `${u.name} (${u.role})`,
              value: u._id,
            })),
          ];
          this.filterSelects.update((current) =>
            current.map((s) =>
              s.key === 'userId' ? { ...s, options: userOptions } : s,
            ),
          );
        }
      },
    });
  }

  private loadAuditLogs(): void {
    this.loading.set(true);
    const payload: FilterAuditLogPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };

    if (this.filterState.fromDate) {
      payload.fromDate = this.filterState.fromDate;
    }
    if (this.filterState.toDate) {
      payload.toDate = this.filterState.toDate;
    }
    if (this.filterState.search.trim()) {
      payload.documentNo = this.filterState.search.trim();
      payload.search = this.filterState.search.trim();
    }
    const userId = this.filterState.selectValues['userId'];
    if (userId) {
      payload.userId = userId;
    }
    const mod = this.filterState.selectValues['module'];
    if (mod) {
      payload.module = mod;
    }
    const action = this.filterState.selectValues['action'];
    if (action) {
      payload.action = action;
    }

    this.auditLogService.getAllAuditLogs(payload).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || 'Could not load audit log.');
        }
      },
      error: (err) => {
        this.loading.set(false);
        if (err?.status === 404) {
          this.rows.set([]);
          this.totalCount.set(0);
          return;
        }
        this.uiService.error('Could not load audit log.');
      },
    });
  }

  private resolveUser(entry: AuditLogItem): string {
    if (entry.userName) {
      return entry.userName;
    }
    if (entry.userId && typeof entry.userId === 'object') {
      return entry.userId.name || entry.userId.email || 'System';
    }
    return entry.userEmail || 'System';
  }

  private formatTime(value?: string): string {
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
}
