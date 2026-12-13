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
import { formatDateDMY, formatTaka } from '../../../core/utils/money.util';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import {
  FilterSalesReturnPayload,
  SalesReturnItem,
  SalesReturnStatus,
} from '../../../interfaces/common/sales-return.interface';
import { HospitalService } from '../../../services/common/hospital.service';
import { SalesReturnService } from '../../../services/common/sales-return.service';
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
  SalesCaseCancelDialogComponent,
  SalesCaseCancelDialogResult,
} from '../../sales-case/sales-case-cancel-dialog/sales-case-cancel-dialog.component';

@Component({
  selector: 'app-sales-return-list',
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
  templateUrl: './sales-return-list.component.html',
  styles: [
    `
      .page {
        display: flex;
        flex-direction: column;
        gap: var(--space-4);
      }
      .row-actions {
        display: inline-flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--space-1);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesReturnListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly salesReturnService = inject(SalesReturnService);
  private readonly hospitalService = inject(HospitalService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly EyeIcon = Eye;
  readonly XCircleIcon = XCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<SalesReturnItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<SalesReturnItem>['cellTemplate']>;

  readonly rows = signal<SalesReturnItem[]>([]);
  readonly hospitals = signal<HospitalItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private hospitalFilter = '';
  private statusFilter = '';
  private startDate = '';
  private endDate = '';

  readonly canCancelPerm = computed(() =>
    this.permissionService.can('cases', 'cancel'),
  );

  readonly filterSelects = computed<FilterSelectConfig[]>(() => [
    {
      key: 'hospital',
      label: 'Hospital',
      placeholder: 'All hospitals',
      options: [...this.hospitals()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((h) => ({ value: h._id, label: h.shortName || h.name })),
    },
    {
      key: 'status',
      label: 'Status',
      placeholder: 'All statuses',
      options: [
        { value: 'posted', label: 'Posted' },
        { value: 'cancelled', label: 'Cancelled' },
      ],
    },
  ]);

  readonly columns = computed<DataTableColumn<SalesReturnItem>[]>(() => [
    {
      key: 'creditNoteNo',
      label: 'Credit note',
      accessor: (r) => r.creditNoteNo,
      width: '140px',
    },
    {
      key: 'date',
      label: 'Date',
      accessor: (r) => formatDateDMY(r.date),
      width: '110px',
    },
    {
      key: 'caseNo',
      label: 'Case',
      accessor: (r) =>
        typeof r.case === 'string' ? r.case : r.case?.caseNo || '—',
      width: '130px',
    },
    {
      key: 'hospital',
      label: 'Hospital',
      accessor: (r) =>
        typeof r.hospital === 'string'
          ? r.hospital
          : r.hospital?.shortName || r.hospital?.name || '—',
    },
    {
      key: 'reason',
      label: 'Reason',
      accessor: (r) => r.reason || '—',
    },
    {
      key: 'creditAmount',
      label: 'Credit amount',
      align: 'right',
      numeric: true,
      accessor: (r) => formatTaka(r.creditAmount ?? 0),
      width: '130px',
    },
    {
      key: 'status',
      label: 'Status',
      cellTemplate: this.statusTpl,
      width: '105px',
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      cellTemplate: this.actionsTpl,
      width: '100px',
    },
  ]);

  ngOnInit(): void {
    this.hospitalService
      .getAllHospitals({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => this.hospitals.set(res.data ?? []),
      });
    this.loadReturns();
  }

  loadReturns(): void {
    this.loading.set(true);
    const filter: FilterSalesReturnPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search.trim()) filter.search = this.search.trim();
    if (this.hospitalFilter) filter.hospital = this.hospitalFilter;
    if (this.statusFilter) filter.status = this.statusFilter as SalesReturnStatus;
    if (this.startDate) filter.startDate = this.startDate;
    if (this.endDate) filter.endDate = this.endDate;

    this.salesReturnService
      .getAllSalesReturns(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? res.data?.length ?? 0);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load sales returns.');
        },
      });
  }

  onFiltersChange(state: FilterRowState): void {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.hospitalFilter = state.selectValues['hospital'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.currentPage.set(1);
    this.loadReturns();
  }

  onClearFilters(): void {
    this.search = '';
    this.startDate = '';
    this.endDate = '';
    this.hospitalFilter = '';
    this.statusFilter = '';
    this.currentPage.set(1);
    this.loadReturns();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadReturns();
  }

  openNew(): void {
    this.router.navigate(['/sales/returns/new']);
  }

  openCase(row: SalesReturnItem): void {
    const caseId = typeof row.case === 'string' ? row.case : row.case?._id;
    if (caseId) {
      this.router.navigate(['/sales/cases', caseId]);
    }
  }

  cancelReturn(row: SalesReturnItem): void {
    const dialogRef = this.dialog.open<
      SalesCaseCancelDialogComponent,
      {
        title: string;
        itemLabel: string;
        message: string;
        keepLabel: string;
        confirmLabel: string;
      },
      SalesCaseCancelDialogResult
    >(SalesCaseCancelDialogComponent, {
      data: {
        title: 'Cancel sales return',
        itemLabel: row.creditNoteNo,
        message: 'Cancelling reverses the stock return and credit note.',
        keepLabel: 'Keep return',
        confirmLabel: 'Cancel return',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) return;
        this.salesReturnService
          .cancelSalesReturn(row._id, result.reason)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success('Sales return cancelled.');
                this.loadReturns();
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel sales return.',
                );
              }
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel sales return.',
              );
            },
          });
      });
  }
}
