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
import { Eye, LucideAngularModule, Plus, QrCode } from 'lucide-angular';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import {
  FilterStockCountPayload,
  StockCountItem,
  StockCountStatus,
} from '../../../interfaces/common/stock-count.interface';
import { SetupService } from '../../../services/common/setup.service';
import { StockCountService } from '../../../services/common/stock-count.service';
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
  StartStockCountDialogComponent,
  StartStockCountDialogResult,
} from '../start-stock-count-dialog/start-stock-count-dialog.component';
import {
  getStockCountStatusLabel,
  getStockCountStatusTone,
  getStockCountUserName,
  getStockCountWarehouseName,
} from '../stock-count.utils';

@Component({
  selector: 'app-stock-count-list',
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
  templateUrl: './stock-count-list.component.html',
  styleUrl: './stock-count-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockCountListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly stockCountService = inject(StockCountService);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly EyeIcon = Eye;
  readonly QrCodeIcon = QrCode;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<StockCountItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<StockCountItem>['cellTemplate']>;

  readonly rows = signal<StockCountItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private warehouseFilter = '';
  private statusFilter = '';
  private startDate = '';
  private endDate = '';

  readonly filterSelects = computed<FilterSelectConfig[]>(() => {
    const sorted = [...this.warehouses()].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    return [
      {
        key: 'warehouse',
        label: 'Warehouse',
        placeholder: 'All warehouses',
        options: [
          { label: 'All warehouses', value: '' },
          ...sorted.map((w) => ({
            label: w.isActive ? w.name : `${w.name} (Inactive)`,
            value: w._id,
          })),
        ],
      },
      {
        key: 'status',
        label: 'Status',
        placeholder: 'All statuses',
        options: [
          { label: 'All statuses', value: '' },
          { label: 'Draft', value: 'draft' },
          { label: 'Submitted', value: 'submitted' },
          { label: 'Approved', value: 'approved' },
          { label: 'Cancelled', value: 'cancelled' },
        ],
      },
    ];
  });

  columns: DataTableColumn<StockCountItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadWarehouses();
    this.loadCounts();
  }

  private buildColumns(): void {
    this.columns = [
      {
        key: 'countNo',
        label: 'Count no',
      },
      {
        key: 'startedAt',
        label: 'Started',
        type: 'date',
      },
      {
        key: 'warehouse',
        label: 'Warehouse',
        formatter: (row) => getStockCountWarehouseName(row.warehouse),
      },
      {
        key: 'lines',
        label: 'Lots',
        align: 'right',
        formatter: (row) => String(row.lines?.length ?? 0),
      },
      {
        key: 'createdBy',
        label: 'Started by',
        hideOnMobile: true,
        formatter: (row) => getStockCountUserName(row.createdBy),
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

  loadCounts(): void {
    this.loading.set(true);
    const filter: FilterStockCountPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.warehouseFilter) {
      filter.warehouse = this.warehouseFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter as StockCountStatus;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }

    this.stockCountService
      .getAll(filter)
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
          this.uiService.error('Could not load stock counts');
        },
      });
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.warehouseFilter = state.selectValues['warehouse'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadCounts();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadCounts();
  }

  openStartCount(): void {
    if (this.warehouses().length === 0) {
      this.uiService.error('No warehouses available. Create a warehouse first.');
      return;
    }

    const dialogRef = this.dialog.open(StartStockCountDialogComponent, {
      data: { warehouses: this.warehouses() },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: StartStockCountDialogResult | null | undefined) => {
        if (!result?.warehouse) {
          return;
        }
        this.stockCountService
          .start({ warehouse: result.warehouse, note: result.note })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success && res.data?._id) {
                this.uiService.success(res.message || 'Stock count started');
                void this.router.navigate(['/stock/counts', res.data._id]);
              } else {
                this.uiService.error(
                  res.message || 'Could not start stock count',
                );
              }
            },
            error: (err: { error?: { message?: string } }) => {
              this.uiService.error(
                err?.error?.message || 'Failed to start stock count',
              );
            },
          });
      });
  }

  openDetail(row: StockCountItem): void {
    void this.router.navigate(['/stock/counts', row._id]);
  }

  openLotLabels(): void {
    void this.router.navigate(['/stock/lot-labels']);
  }

  getStatusLabel(status: StockCountStatus): string {
    return getStockCountStatusLabel(status);
  }

  getStatusTone(status: StockCountStatus) {
    return getStockCountStatusTone(status);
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
          // Non-fatal
        },
      });
  }
}
