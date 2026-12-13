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
  ArrowDownLeft,
  ArrowUpRight,
  Eye,
  LucideAngularModule,
  XCircle,
} from 'lucide-angular';
import {
  FilterSettlementPayload,
  SettlementItem,
  SettlementStatus,
  SettlementType,
} from '../../../interfaces/common/settlement.interface';
import { SettlementService } from '../../../services/common/settlement.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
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
  SettlementCancelDialogComponent,
  SettlementCancelDialogResult,
} from '../settlement-cancel-dialog/settlement-cancel-dialog.component';
import {
  SETTLEMENT_STATUS_OPTIONS,
  SETTLEMENT_TYPE_OPTIONS,
  getSettlementAccountName,
  getSettlementAdvanceAmount,
  getSettlementNo,
  getSettlementPartyName,
  getSettlementStatusLabel,
  getSettlementStatusTone,
  getSettlementType,
  getSettlementTypeLabel,
} from '../settlement.utils';

@Component({
  selector: 'app-settlement-list',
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
    TakaPipe,
  ],
  templateUrl: './settlement-list.component.html',
  styleUrl: './settlement-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettlementListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly settlementService = inject(SettlementService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly ArrowDownLeftIcon = ArrowDownLeft;
  readonly ArrowUpRightIcon = ArrowUpRight;
  readonly EyeIcon = Eye;
  readonly XCircleIcon = XCircle;

  @ViewChild('typeTpl', { static: true })
  typeTpl!: NonNullable<DataTableColumn<SettlementItem>['cellTemplate']>;

  @ViewChild('amountTpl', { static: true })
  amountTpl!: NonNullable<DataTableColumn<SettlementItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<SettlementItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<SettlementItem>['cellTemplate']>;

  readonly rows = signal<SettlementItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalItems = signal(0);

  readonly search = signal('');
  readonly fromDate = signal('');
  readonly toDate = signal('');
  readonly typeFilter = signal<SettlementType | ''>('');
  readonly statusFilter = signal<SettlementStatus | ''>('');

  readonly canCancel = computed(() =>
    this.permissionService.can('collectionsPayments', 'cancel'),
  );

  readonly filterSelects = computed<FilterSelectConfig[]>(() => [
    {
      key: 'type',
      label: 'Type',
      placeholder: 'All types',
      options: SETTLEMENT_TYPE_OPTIONS,
      value: this.typeFilter(),
    },
    {
      key: 'status',
      label: 'Status',
      placeholder: 'All statuses',
      options: SETTLEMENT_STATUS_OPTIONS,
      value: this.statusFilter(),
    },
  ]);

  readonly columns = computed<DataTableColumn<SettlementItem>[]>(() => [
    {
      key: 'settlementNo',
      label: 'Voucher no',
      width: '120px',
      formatter: (row) => getSettlementNo(row),
    },
    {
      key: 'date',
      label: 'Date',
      type: 'date',
      width: '110px',
    },
    {
      key: 'type',
      label: 'Type',
      cellTemplate: this.typeTpl,
    },
    {
      key: 'party',
      label: 'Party',
      formatter: (row) => getSettlementPartyName(row),
    },
    {
      key: 'account',
      label: 'Account',
      hideOnMobile: true,
      formatter: (row) => getSettlementAccountName(row),
    },
    {
      key: 'method',
      label: 'Method',
      hideOnMobile: true,
      formatter: (row) => row.method || '—',
    },
    {
      key: 'amount',
      label: 'Amount',
      type: 'money',
      align: 'right',
      cellTemplate: this.amountTpl,
    },
    {
      key: 'status',
      label: 'Status',
      width: '105px',
      cellTemplate: this.statusTpl,
    },
    {
      key: 'actions',
      label: 'Actions',
      align: 'right',
      width: '140px',
      cellTemplate: this.actionsTpl,
    },
  ]);

  readonly getSettlementType = getSettlementType;
  readonly getSettlementTypeLabel = getSettlementTypeLabel;
  readonly getSettlementStatusTone = getSettlementStatusTone;
  readonly getSettlementStatusLabel = getSettlementStatusLabel;
  readonly getSettlementAdvanceAmount = getSettlementAdvanceAmount;

  ngOnInit(): void {
    this.loadSettlements();
  }

  loadSettlements(): void {
    this.loading.set(true);
    const filter: FilterSettlementPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };

    const s = this.search().trim();
    if (s) filter.search = s;
    if (this.fromDate()) filter.from = this.fromDate();
    if (this.toDate()) filter.to = this.toDate();
    if (this.typeFilter()) filter.type = this.typeFilter() as SettlementType;
    if (this.statusFilter()) {
      filter.status = this.statusFilter() as SettlementStatus;
    }

    this.settlementService
      .getAllSettlements(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.rows.set(res.data ?? []);
          this.totalItems.set(res.count ?? res.data?.length ?? 0);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load collections and payments.');
        },
      });
  }

  onFiltersChange(state: FilterRowState): void {
    this.search.set(state.search);
    this.fromDate.set(state.fromDate);
    this.toDate.set(state.toDate);
    this.typeFilter.set((state.selectValues['type'] as SettlementType) || '');
    this.statusFilter.set(
      (state.selectValues['status'] as SettlementStatus) || '',
    );
    this.currentPage.set(1);
    this.loadSettlements();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadSettlements();
  }

  openNew(type: SettlementType): void {
    void this.router.navigate(['/money/collections-payments/new'], {
      queryParams: { type },
    });
  }

  openDetail(row: SettlementItem): void {
    void this.router.navigate(['/money/collections-payments', row._id]);
  }

  cancelSettlement(row: SettlementItem, event: Event): void {
    event.stopPropagation();
    if (row.status !== 'posted' || !this.canCancel()) {
      return;
    }
    const dialogRef = this.dialog.open<
      SettlementCancelDialogComponent,
      { settlementNo: string; partyName?: string },
      SettlementCancelDialogResult | undefined
    >(SettlementCancelDialogComponent, {
      data: {
        settlementNo: getSettlementNo(row),
        partyName: getSettlementPartyName(row),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (!result?.reason) return;
        this.settlementService
          .cancelSettlement(row._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success('Settlement cancelled.');
                this.loadSettlements();
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel settlement.',
                );
              }
            },
            error: (err) => {
              this.uiService.error(
                err?.error?.message || 'Could not cancel settlement.',
              );
            },
          });
      });
  }
}
