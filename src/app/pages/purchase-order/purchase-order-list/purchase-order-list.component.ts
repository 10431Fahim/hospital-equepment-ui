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
  Eye,
  LucideAngularModule,
  Pencil,
  Plus,
  XCircle,
} from 'lucide-angular';
import {
  FilterPurchaseOrderPayload,
  PurchaseOrderItem,
  PurchaseOrderStatus,
} from '../../../interfaces/common/purchase-order.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { PurchaseOrderService } from '../../../services/common/purchase-order.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { formatDateDMY, formatTaka } from '../../../core/utils/money.util';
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
  PurchaseOrderCancelDialogComponent,
  PurchaseOrderCancelDialogResult,
} from '../purchase-order-cancel-dialog/purchase-order-cancel-dialog.component';
import {
  getPurchaseOrderReceivedQty,
  getPurchaseOrderStatusLabel,
  getPurchaseOrderStatusTone,
  getPurchaseOrderSupplierName,
  getPurchaseOrderTotalAmount,
  getPurchaseOrderTotalQty,
} from '../purchase-order.utils';

@Component({
  selector: 'app-purchase-order-list',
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
  templateUrl: './purchase-order-list.component.html',
  styleUrl: './purchase-order-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseOrderListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly purchaseOrderService = inject(PurchaseOrderService);
  private readonly supplierService = inject(SupplierService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly EyeIcon = Eye;
  readonly PencilIcon = Pencil;
  readonly XCircleIcon = XCircle;

  @ViewChild('orderNoTpl', { static: true })
  orderNoTpl!: NonNullable<DataTableColumn<PurchaseOrderItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<PurchaseOrderItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<PurchaseOrderItem>['cellTemplate']>;

  readonly rows = signal<PurchaseOrderItem[]>([]);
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
          { label: 'Open', value: 'open' },
          { label: 'Partly received', value: 'partly-received' },
          { label: 'Received', value: 'received' },
          { label: 'Cancelled', value: 'cancelled' },
        ],
      },
    ];
  });

  columns: DataTableColumn<PurchaseOrderItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadSuppliers();
    this.loadPurchaseOrders();
  }

  private buildColumns(): void {
    const cols: DataTableColumn<PurchaseOrderItem>[] = [
      {
        key: 'orderNo',
        label: 'Order no',
        cellTemplate: this.orderNoTpl,
      },
      {
        key: 'date',
        label: 'Date',
        type: 'date',
      },
      {
        key: 'supplier',
        label: 'Supplier',
        formatter: (row) => getPurchaseOrderSupplierName(row),
      },
      {
        key: 'expectedDate',
        label: 'Expected date',
        hideOnMobile: true,
        formatter: (row) =>
          row.expectedDate ? formatDateDMY(row.expectedDate) : '—',
      },
      {
        key: 'lines',
        label: 'Qty (Recv / Ord)',
        align: 'right',
        formatter: (row) =>
          `${getPurchaseOrderReceivedQty(row)} / ${getPurchaseOrderTotalQty(row)}`,
      },
    ];

    if (this.canSeeCost()) {
      cols.push({
        key: 'totalAmount',
        label: 'Expected total',
        type: 'money',
        align: 'right',
        formatter: (row) => formatTaka(getPurchaseOrderTotalAmount(row)),
      });
    }

    cols.push(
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
    this.loadPurchaseOrders();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadPurchaseOrders();
  }

  openNewOrder(): void {
    void this.router.navigate(['/purchase/orders/new']);
  }

  openDetail(row: PurchaseOrderItem): void {
    void this.router.navigate(['/purchase/orders', row._id]);
  }

  openEdit(row: PurchaseOrderItem): void {
    void this.router.navigate(['/purchase/orders', row._id, 'edit']);
  }

  canEditOrder(row: PurchaseOrderItem): boolean {
    return row.status === 'open';
  }

  canCancelOrder(row: PurchaseOrderItem): boolean {
    return row.status === 'open' || row.status === 'partly-received';
  }

  getStatusLabel(status: PurchaseOrderStatus): string {
    return getPurchaseOrderStatusLabel(status);
  }

  getStatusTone(status: PurchaseOrderStatus) {
    return getPurchaseOrderStatusTone(status);
  }

  getSupplierName(row: PurchaseOrderItem): string {
    return getPurchaseOrderSupplierName(row);
  }

  cancelOrder(row: PurchaseOrderItem): void {
    if (!this.canCancelOrder(row)) {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseOrderCancelDialogComponent, {
      data: {
        orderNo: row.orderNo,
        supplierName: getPurchaseOrderSupplierName(row),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result: PurchaseOrderCancelDialogResult | null | undefined) => {
        if (!result?.reason) {
          return;
        }
        this.purchaseOrderService
          .cancelPurchaseOrder(row._id, { reason: result.reason })
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (res) => {
              if (res.success) {
                this.uiService.success(
                  res.message || 'Purchase order cancelled',
                );
                this.loadPurchaseOrders();
              } else {
                this.uiService.error(
                  res.message || 'Could not cancel purchase order',
                );
              }
            },
            error: () => {
              this.uiService.error(
                'Failed to cancel purchase order. Please try again.',
              );
            },
          });
      });
  }

  private loadSuppliers(): void {
    this.supplierService
      .getAllSuppliers({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success && Array.isArray(res.data)) {
            this.suppliers.set(res.data);
          }
        },
      });
  }

  private loadPurchaseOrders(): void {
    this.loading.set(true);
    const filter: FilterPurchaseOrderPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.supplierFilter) {
      filter.supplier = this.supplierFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter as PurchaseOrderStatus;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }

    this.purchaseOrderService
      .getAllPurchaseOrders(filter)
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
          this.uiService.error('Failed to load purchase orders');
        },
      });
  }
}
