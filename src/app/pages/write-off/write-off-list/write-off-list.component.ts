import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Eye, LucideAngularModule, Plus, XCircle } from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import {
  FilterWriteOffPayload,
  WriteOffItem,
  WriteOffReason,
  WriteOffStatus,
} from '../../../interfaces/common/write-off.interface';
import { WriteOffService } from '../../../services/common/write-off.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  FilterRowComponent,
  FilterRowState,
  FilterSelectConfig,
  PageChangeEvent,
  PageHeaderComponent,
  PaginationComponent,
} from '../../../shared/ui';
import {
  WriteOffCancelDialogComponent,
  WriteOffCancelDialogResult,
} from '../write-off-cancel-dialog/write-off-cancel-dialog.component';
import {
  getWriteOffReasonLabel,
  getWriteOffReasonTone,
  getWriteOffStatusLabel,
  getWriteOffStatusTone,
  getWriteOffTotalQty,
} from '../write-off.utils';

@Component({
  selector: 'app-write-off-list',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
  ],
  templateUrl: './write-off-list.component.html',
  styleUrl: './write-off-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WriteOffListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly writeOffService = inject(WriteOffService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly EyeIcon = Eye;
  readonly XCircleIcon = XCircle;

  @ViewChild('reasonTpl', { static: true })
  reasonTpl!: NonNullable<DataTableColumn<WriteOffItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<WriteOffItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<WriteOffItem>['cellTemplate']>;

  readonly rows = signal<WriteOffItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private reasonFilter = '';
  private statusFilter = '';
  private startDate = '';
  private endDate = '';

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());

  readonly filterSelects: FilterSelectConfig[] = [
    {
      key: 'reason',
      label: 'Reason',
      placeholder: 'All reasons',
      options: [
        { label: 'All reasons', value: '' },
        { label: 'Damaged', value: 'damaged' },
        { label: 'Expired', value: 'expired' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      key: 'status',
      label: 'Status',
      placeholder: 'All statuses',
      options: [
        { label: 'All statuses', value: '' },
        { label: 'Posted', value: 'posted' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
  ];

  columns: DataTableColumn<WriteOffItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadWriteOffs();
  }

  private buildColumns(): void {
    const cols: DataTableColumn<WriteOffItem>[] = [
      {
        key: 'writeOffNo',
        label: 'Write-off no',
      },
      {
        key: 'date',
        label: 'Date',
        type: 'date',
      },
      {
        key: 'reason',
        label: 'Reason',
        cellTemplate: this.reasonTpl,
      },
      {
        key: 'lines',
        label: 'Qty',
        align: 'right',
        formatter: (row) => String(getWriteOffTotalQty(row)),
      },
    ];

    if (this.canSeeCost()) {
      cols.push({
        key: 'totalLoss',
        label: 'Loss value',
        type: 'money',
        align: 'right',
        formatter: (row) => formatTaka(row.totalLoss ?? 0),
      });
    }

    cols.push(
      {
        key: 'note',
        label: 'Note',
        hideOnMobile: true,
        formatter: (row) => row.note || '—',
      },
      {
        key: 'status',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        cellTemplate: this.actionsTpl,
      },
    );

    this.columns = cols;
  }

  loadWriteOffs(): void {
    this.loading.set(true);
    const filter: FilterWriteOffPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.reasonFilter) {
      filter.reason = this.reasonFilter as WriteOffReason;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter as WriteOffStatus;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }

    this.writeOffService
      .getAllWriteOffs(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && Array.isArray(res.data)) {
            this.rows.set(res.data);
            this.totalCount.set(res.count ?? res.data.length);
          } else {
            this.rows.set([]);
            this.totalCount.set(0);
          }
        },
        error: () => {
          this.loading.set(false);
          this.rows.set([]);
          this.totalCount.set(0);
          this.uiService.error('Could not load write-offs');
        },
      });
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.reasonFilter = state.selectValues['reason'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadWriteOffs();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadWriteOffs();
  }

  openNewWriteOff(): void {
    void this.router.navigate(['/stock/write-offs/new']);
  }

  openDetail(row: WriteOffItem): void {
    void this.router.navigate(['/stock/write-offs', row._id]);
  }

  canCancelWriteOff(row: WriteOffItem): boolean {
    return row.status === 'posted';
  }

  cancelWriteOff(row: WriteOffItem, event: Event): void {
    event.stopPropagation();
    if (!this.canCancelWriteOff(row)) {
      return;
    }
    const dialogRef = this.dialog.open(WriteOffCancelDialogComponent, {
      data: {
        writeOffNo: row.writeOffNo,
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: WriteOffCancelDialogResult | null | undefined) => {
        if (!result?.reason) {
          return;
        }
        this.writeOffService
          .cancelWriteOff(row._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success(res.message || 'Write-off cancelled');
                this.loadWriteOffs();
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel write-off',
                );
              }
            },
            error: () => {
              this.uiService.error(
                'Failed to cancel write-off. Please try again.',
              );
            },
          });
      });
  }

  getReasonLabel(reason: WriteOffReason): string {
    return getWriteOffReasonLabel(reason);
  }

  getReasonTone(reason: WriteOffReason) {
    return getWriteOffReasonTone(reason);
  }

  getStatusLabel(status: WriteOffStatus): string {
    return getWriteOffStatusLabel(status);
  }

  getStatusTone(status: WriteOffStatus) {
    return getWriteOffStatusTone(status);
  }
}
