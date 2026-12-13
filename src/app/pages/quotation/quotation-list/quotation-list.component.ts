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
import {
  ArrowRightCircle,
  LucideAngularModule,
  Pencil,
  Plus,
  Printer,
  XCircle,
} from 'lucide-angular';
import { formatDateDMY, formatTaka } from '../../../core/utils/money.util';
import {
  FilterQuotationPayload,
  QuotationItem,
  QuotationStatus,
} from '../../../interfaces/common/billing-document.interface';
import { HospitalItem } from '../../../interfaces/common/hospital.interface';
import { HospitalService } from '../../../services/common/hospital.service';
import { QuotationService } from '../../../services/common/quotation.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
  BadgeTone,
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
  selector: 'app-quotation-list',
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
  templateUrl: './quotation-list.component.html',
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
export class QuotationListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly quotationService = inject(QuotationService);
  private readonly hospitalService = inject(HospitalService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly PrinterIcon = Printer;
  readonly PencilIcon = Pencil;
  readonly XCircleIcon = XCircle;
  readonly ArrowRightCircleIcon = ArrowRightCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<QuotationItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<QuotationItem>['cellTemplate']>;

  readonly rows = signal<QuotationItem[]>([]);
  readonly hospitals = signal<HospitalItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private hospitalFilter = '';
  private statusFilter = '';
  private fromDate = '';
  private toDate = '';

  readonly canCreate = computed(() =>
    this.permissionService.can('cases', 'create'),
  );
  readonly canEditPerm = computed(() =>
    this.permissionService.can('cases', 'edit'),
  );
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
        { value: 'open', label: 'Open' },
        { value: 'converted', label: 'Converted' },
        { value: 'cancelled', label: 'Cancelled' },
      ],
    },
  ]);

  readonly columns = computed<DataTableColumn<QuotationItem>[]>(() => [
    {
      key: 'quotationNo',
      label: 'Quotation no',
      accessor: (r) => r.quotationNo,
      width: '136px',
    },
    {
      key: 'date',
      label: 'Date',
      accessor: (r) => formatDateDMY(r.date),
      width: '108px',
    },
    {
      key: 'validUntil',
      label: 'Valid until',
      accessor: (r) => (r.validUntil ? formatDateDMY(r.validUntil) : '—'),
      width: '108px',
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
      key: 'patient',
      label: 'Patient',
      accessor: (r) => r.patientName || '—',
    },
    {
      key: 'total',
      label: 'Total',
      align: 'right',
      numeric: true,
      accessor: (r) => formatTaka(this.getTotalAmount(r)),
      width: '124px',
    },
    {
      key: 'status',
      label: 'Status',
      cellTemplate: this.statusTpl,
      width: '110px',
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      cellTemplate: this.actionsTpl,
      width: '210px',
    },
  ]);

  ngOnInit(): void {
    this.hospitalService
      .getAllHospitals({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => this.hospitals.set(res.data ?? []),
      });
    this.loadQuotations();
  }

  loadQuotations(): void {
    this.loading.set(true);
    const filter: FilterQuotationPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search.trim()) filter.search = this.search.trim();
    if (this.hospitalFilter) filter.hospital = this.hospitalFilter;
    if (this.statusFilter) filter.status = this.statusFilter as QuotationStatus;
    if (this.fromDate) filter.fromDate = this.fromDate;
    if (this.toDate) filter.toDate = this.toDate;

    this.quotationService
      .getAllQuotations(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? res.data?.length ?? 0);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load quotations.');
        },
      });
  }

  onFiltersChange(state: FilterRowState): void {
    this.search = state.search;
    this.fromDate = state.fromDate;
    this.toDate = state.toDate;
    this.hospitalFilter = state.selectValues['hospital'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.currentPage.set(1);
    this.loadQuotations();
  }

  onClearFilters(): void {
    this.search = '';
    this.fromDate = '';
    this.toDate = '';
    this.hospitalFilter = '';
    this.statusFilter = '';
    this.currentPage.set(1);
    this.loadQuotations();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadQuotations();
  }

  openNew(): void {
    this.router.navigate(['/sales/quotations/new']);
  }

  openEdit(row: QuotationItem): void {
    this.router.navigate(['/sales/quotations', row._id, 'edit']);
  }

  openPrint(row: QuotationItem): void {
    this.router.navigate(['/sales/quotations', row._id, 'print']);
  }

  convertToCase(row: QuotationItem): void {
    this.router.navigate(['/sales/cases/new'], {
      queryParams: { quotationId: row._id },
    });
  }

  cancelQuotation(row: QuotationItem): void {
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
        title: 'Cancel quotation',
        itemLabel: row.quotationNo,
        message: 'Cancelled quotations cannot be edited or converted to cases.',
        keepLabel: 'Keep quotation',
        confirmLabel: 'Cancel quotation',
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) return;
        this.quotationService
          .cancelQuotation(row._id, result.reason)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success('Quotation cancelled.');
                this.loadQuotations();
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel quotation.',
                );
              }
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel quotation.',
              );
            },
          });
      });
  }

  getTotalAmount(row: QuotationItem): number {
    return (row.lines ?? []).reduce(
      (sum, l) => sum + Number(l.quantity || 0) * Number(l.unitPrice || 0),
      0,
    );
  }

  getStatusTone(status: QuotationStatus): BadgeTone {
    switch (status) {
      case 'open':
        return 'accent';
      case 'converted':
        return 'positive';
      default:
        return 'neutral';
    }
  }
}
