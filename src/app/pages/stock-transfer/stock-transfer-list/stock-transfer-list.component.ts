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
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import {
  FilterStockTransferPayload,
  StockTransferItem,
  StockTransferStatus,
} from '../../../interfaces/common/stock-transfer.interface';
import { SetupService } from '../../../services/common/setup.service';
import { StockTransferService } from '../../../services/common/stock-transfer.service';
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
  StockTransferCancelDialogComponent,
  StockTransferCancelDialogResult,
} from '../stock-transfer-cancel-dialog/stock-transfer-cancel-dialog.component';
import {
  getStockTransferStatusLabel,
  getStockTransferStatusTone,
  getStockTransferTotalQty,
  getStockTransferWarehouseName,
} from '../stock-transfer.utils';

@Component({
  selector: 'app-stock-transfer-list',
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
  templateUrl: './stock-transfer-list.component.html',
  styleUrl: './stock-transfer-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockTransferListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly stockTransferService = inject(StockTransferService);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly EyeIcon = Eye;
  readonly XCircleIcon = XCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<StockTransferItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<StockTransferItem>['cellTemplate']>;

  readonly rows = signal<StockTransferItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private fromWarehouseFilter = '';
  private toWarehouseFilter = '';
  private statusFilter = '';
  private startDate = '';
  private endDate = '';

  readonly filterSelects = computed<FilterSelectConfig[]>(() => {
    const sorted = [...this.warehouses()].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    const warehouseOptions = sorted.map((w) => ({
      label: w.isActive ? w.name : `${w.name} (Inactive)`,
      value: w._id,
    }));

    return [
      {
        key: 'fromWarehouse',
        label: 'From warehouse',
        placeholder: 'All warehouses',
        options: [{ label: 'All warehouses', value: '' }, ...warehouseOptions],
      },
      {
        key: 'toWarehouse',
        label: 'To warehouse',
        placeholder: 'All warehouses',
        options: [{ label: 'All warehouses', value: '' }, ...warehouseOptions],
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
  });

  columns: DataTableColumn<StockTransferItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadWarehouses();
    this.loadTransfers();
  }

  private buildColumns(): void {
    this.columns = [
      {
        key: 'transferNo',
        label: 'Transfer no',
      },
      {
        key: 'date',
        label: 'Date',
        type: 'date',
      },
      {
        key: 'fromWarehouse',
        label: 'From warehouse',
        formatter: (row) => getStockTransferWarehouseName(row.fromWarehouse),
      },
      {
        key: 'toWarehouse',
        label: 'To warehouse',
        formatter: (row) => getStockTransferWarehouseName(row.toWarehouse),
      },
      {
        key: 'lines',
        label: 'Qty',
        align: 'right',
        formatter: (row) => String(getStockTransferTotalQty(row)),
      },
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
    ];
  }

  loadTransfers(): void {
    this.loading.set(true);
    const filter: FilterStockTransferPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.fromWarehouseFilter) {
      filter.fromWarehouse = this.fromWarehouseFilter;
    }
    if (this.toWarehouseFilter) {
      filter.toWarehouse = this.toWarehouseFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter as StockTransferStatus;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }

    this.stockTransferService
      .getAllTransfers(filter)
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
          this.uiService.error('Could not load stock transfers');
        },
      });
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.fromWarehouseFilter = state.selectValues['fromWarehouse'] ?? '';
    this.toWarehouseFilter = state.selectValues['toWarehouse'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadTransfers();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadTransfers();
  }

  openNewTransfer(): void {
    void this.router.navigate(['/stock/transfers/new']);
  }

  openDetail(row: StockTransferItem): void {
    void this.router.navigate(['/stock/transfers', row._id]);
  }

  canCancelTransfer(row: StockTransferItem): boolean {
    return row.status === 'posted';
  }

  cancelTransfer(row: StockTransferItem, event: Event): void {
    event.stopPropagation();
    if (!this.canCancelTransfer(row)) {
      return;
    }
    const dialogRef = this.dialog.open(StockTransferCancelDialogComponent, {
      data: {
        transferNo: row.transferNo,
        fromWarehouseName: getStockTransferWarehouseName(row.fromWarehouse),
        toWarehouseName: getStockTransferWarehouseName(row.toWarehouse),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: StockTransferCancelDialogResult | null | undefined) => {
        if (!result?.reason) {
          return;
        }
        this.stockTransferService
          .cancelTransfer(row._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success(
                  res.message || 'Stock transfer cancelled',
                );
                this.loadTransfers();
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel stock transfer',
                );
              }
            },
            error: () => {
              this.uiService.error(
                'Failed to cancel stock transfer. Please try again.',
              );
            },
          });
      });
  }

  getStatusLabel(status: StockTransferStatus): string {
    return getStockTransferStatusLabel(status);
  }

  getStatusTone(status: StockTransferStatus) {
    return getStockTransferStatusTone(status);
  }

  private loadWarehouses(): void {
    this.setupService
      .getWarehouses({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && Array.isArray(res.data)) {
            this.warehouses.set(res.data);
          }
        },
        error: () => {
          // Non-fatal: filter dropdown will just be empty
        },
      });
  }
}
