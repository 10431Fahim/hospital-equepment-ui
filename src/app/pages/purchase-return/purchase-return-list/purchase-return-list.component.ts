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
import { LucideAngularModule, Plus, XCircle } from 'lucide-angular';
import { formatTaka } from '../../../core/utils/money.util';
import {
  FilterPurchaseReturnPayload,
  PurchaseReturnItem,
  PurchaseReturnStatus,
} from '../../../interfaces/common/purchase-return.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { PurchaseReturnService } from '../../../services/common/purchase-return.service';
import { SupplierService } from '../../../services/common/supplier.service';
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
  PurchaseReturnCancelDialogComponent,
  PurchaseReturnCancelDialogResult,
} from '../purchase-return-cancel-dialog/purchase-return-cancel-dialog.component';
import {
  getPurchaseReturnReceiptLabel,
  getPurchaseReturnStatusLabel,
  getPurchaseReturnStatusTone,
  getPurchaseReturnSupplierName,
  getPurchaseReturnTotalQty,
} from '../purchase-return.utils';

@Component({
  selector: 'app-purchase-return-list',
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
  templateUrl: './purchase-return-list.component.html',
  styleUrl: './purchase-return-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseReturnListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly purchaseReturnService = inject(PurchaseReturnService);
  private readonly supplierService = inject(SupplierService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly XCircleIcon = XCircle;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<PurchaseReturnItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<PurchaseReturnItem>['cellTemplate']>;

  readonly rows = signal<PurchaseReturnItem[]>([]);
  readonly suppliers = signal<SupplierItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private supplierFilter = '';
  private statusFilter = '';
  private startDate = '';
  private endDate = '';

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());

  readonly filterSelects = computed<FilterSelectConfig[]>(() => {
    const sortedSuppliers = [...this.suppliers()].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    return [
      {
        key: 'supplier',
        label: 'Supplier',
        placeholder: 'All suppliers',
        options: [
          { label: 'All suppliers', value: '' },
          ...sortedSuppliers.map((s) => ({
            label: s.isActive ? s.name : `${s.name} (Inactive)`,
            value: s._id,
          })),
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
  });

  columns: DataTableColumn<PurchaseReturnItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadSuppliers();
    this.loadPurchaseReturns();
  }

  private buildColumns(): void {
    const cols: DataTableColumn<PurchaseReturnItem>[] = [
      {
        key: 'returnNo',
        label: 'Return no',
      },
      {
        key: 'date',
        label: 'Date',
        type: 'date',
      },
      {
        key: 'supplier',
        label: 'Supplier',
        formatter: (row) => getPurchaseReturnSupplierName(row),
      },
      {
        key: 'receipt',
        label: 'Receipt',
        hideOnMobile: true,
        formatter: (row) => getPurchaseReturnReceiptLabel(row),
      },
      {
        key: 'lines',
        label: 'Return qty',
        align: 'right',
        formatter: (row) => String(getPurchaseReturnTotalQty(row)),
      },
    ];

    if (this.canSeeCost()) {
      cols.push({
        key: 'total',
        label: 'Total value',
        type: 'money',
        align: 'right',
        formatter: (row) => formatTaka(row.total ?? 0),
      });
    }

    cols.push(
      {
        key: 'reason',
        label: 'Reason',
        hideOnMobile: true,
        formatter: (row) => row.reason || '—',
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

  onFilterChange(state: FilterRowState): void {
    this.search = state.search;
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.supplierFilter = state.selectValues['supplier'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.currentPage.set(1);
    this.loadPurchaseReturns();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadPurchaseReturns();
  }

  openNewReturn(): void {
    void this.router.navigate(['/purchase/returns/new']);
  }

  canCancelReturn(row: PurchaseReturnItem): boolean {
    return row.status === 'posted';
  }

  getStatusLabel(status: PurchaseReturnStatus): string {
    return getPurchaseReturnStatusLabel(status);
  }

  getStatusTone(status: PurchaseReturnStatus) {
    return getPurchaseReturnStatusTone(status);
  }

  cancelReturn(row: PurchaseReturnItem): void {
    if (!this.canCancelReturn(row)) {
      return;
    }

    const dialogRef = this.dialog.open(PurchaseReturnCancelDialogComponent, {
      data: {
        returnNo: row.returnNo,
        supplierName: getPurchaseReturnSupplierName(row),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(
        (result: PurchaseReturnCancelDialogResult | null | undefined) => {
          if (!result?.reason) {
            return;
          }
          this.purchaseReturnService
            .cancelPurchaseReturn(row._id, { reason: result.reason })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
              next: (res) => {
                if (res.success) {
                  this.uiService.success(
                    res.message || 'Purchase return cancelled',
                  );
                  this.loadPurchaseReturns();
                } else {
                  this.uiService.error(
                    res.message || 'Could not cancel purchase return',
                  );
                }
              },
              error: () => {
                this.uiService.error(
                  'Failed to cancel purchase return. Please try again.',
                );
              },
            });
        },
      );
  }

  private loadSuppliers(): void {
    this.supplierService
      .getAllSuppliers({ pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && Array.isArray(res.data)) {
            this.suppliers.set(res.data);
          }
        },
        error: () => {
          // Non-blocking: supplier filter falls back to empty list
        },
      });
  }

  private loadPurchaseReturns(): void {
    this.loading.set(true);
    const filter: FilterPurchaseReturnPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search.trim()) {
      filter.search = this.search.trim();
    }
    if (this.supplierFilter) {
      filter.supplier = this.supplierFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter as PurchaseReturnStatus;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }

    this.purchaseReturnService
      .getAllPurchaseReturns(filter)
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
          this.uiService.error('Failed to load purchase returns');
        },
      });
  }
}
