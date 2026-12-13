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
  Upload,
  XCircle,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { formatTaka } from '../../../core/utils/money.util';
import {
  FilterPurchaseReceiptPayload,
  PurchaseReceiptItem,
  PurchaseReceiptStatus,
} from '../../../interfaces/common/purchase-receipt.interface';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import { SupplierItem } from '../../../interfaces/common/supplier.interface';
import { PurchaseReceiptService } from '../../../services/common/purchase-receipt.service';
import { SetupService } from '../../../services/common/setup.service';
import { SupplierService } from '../../../services/common/supplier.service';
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
  PurchaseReceiptCancelDialogComponent,
  PurchaseReceiptCancelDialogResult,
} from '../purchase-receipt-cancel-dialog/purchase-receipt-cancel-dialog.component';
import {
  getPurchaseReceiptStatusLabel,
  getPurchaseReceiptStatusTone,
  getPurchaseReceiptSupplierName,
  getPurchaseReceiptTotalQty,
  getPurchaseReceiptWarehouseName,
} from '../purchase-receipt.utils';

@Component({
  selector: 'app-purchase-receipt-list',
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
  templateUrl: './purchase-receipt-list.component.html',
  styleUrl: './purchase-receipt-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PurchaseReceiptListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly purchaseReceiptService = inject(PurchaseReceiptService);
  private readonly supplierService = inject(SupplierService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly UploadIcon = Upload;
  readonly EyeIcon = Eye;
  readonly PencilIcon = Pencil;
  readonly XCircleIcon = XCircle;

  @ViewChild('receiptNoTpl', { static: true })
  receiptNoTpl!: NonNullable<
    DataTableColumn<PurchaseReceiptItem>['cellTemplate']
  >;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<PurchaseReceiptItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<PurchaseReceiptItem>['cellTemplate']>;

  readonly rows = signal<PurchaseReceiptItem[]>([]);
  readonly suppliers = signal<SupplierItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private supplierFilter = '';
  private warehouseFilter = '';
  private statusFilter = '';
  private startDate = '';
  private endDate = '';

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());

  readonly pageTotalQty = computed(() =>
    this.rows().reduce((sum, r) => sum + getPurchaseReceiptTotalQty(r), 0),
  );

  readonly pageInvoiceTotal = computed(() =>
    this.rows().reduce((sum, r) => sum + (Number(r.totalAmount) || 0), 0),
  );

  readonly pageExtraCostTotal = computed(() =>
    this.rows().reduce((sum, r) => sum + (Number(r.extraCostTotal) || 0), 0),
  );

  readonly pagePayableTotal = computed(() =>
    this.rows().reduce(
      (sum, r) => sum + (Number(r.payableToSupplier) || 0),
      0,
    ),
  );

  readonly filterSelects = computed<FilterSelectConfig[]>(() => {
    const sortedSuppliers = [...this.suppliers()].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    const sortedWarehouses = [...this.warehouses()].sort((a, b) =>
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
        key: 'warehouse',
        label: 'Warehouse',
        placeholder: 'All warehouses',
        options: [
          { label: 'All warehouses', value: '' },
          ...sortedWarehouses.map((w) => ({
            label: w.name,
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
          { label: 'Posted', value: 'posted' },
          { label: 'Cancelled', value: 'cancelled' },
        ],
      },
    ];
  });

  columns: DataTableColumn<PurchaseReceiptItem>[] = [];

  ngOnInit(): void {
    this.buildColumns();
    this.loadLookups();
    this.loadPurchaseReceipts();
  }

  private buildColumns(): void {
    const cols: DataTableColumn<PurchaseReceiptItem>[] = [
      {
        key: 'receiptNo',
        label: 'Receipt no',
        cellTemplate: this.receiptNoTpl,
      },
      {
        key: 'date',
        label: 'Date',
        type: 'date',
      },
      {
        key: 'supplier',
        label: 'Supplier',
        formatter: (row) => getPurchaseReceiptSupplierName(row),
      },
      {
        key: 'supplierInvoiceNo',
        label: 'Invoice no',
        hideOnMobile: true,
      },
      {
        key: 'warehouse',
        label: 'Warehouse',
        hideOnMobile: true,
        formatter: (row) => getPurchaseReceiptWarehouseName(row),
      },
      {
        key: 'qty',
        label: 'Lots / qty',
        align: 'right',
        formatter: (row) =>
          `${row.lines?.length ?? 0} / ${getPurchaseReceiptTotalQty(row)}`,
      },
    ];

    if (this.canSeeCost()) {
      cols.push(
        {
          key: 'totalAmount',
          label: 'Invoice total',
          align: 'right',
          formatter: (row) => formatTaka(row.totalAmount ?? 0),
        },
        {
          key: 'extraCostTotal',
          label: 'Extra costs',
          align: 'right',
          hideOnMobile: true,
          formatter: (row) => formatTaka(row.extraCostTotal ?? 0),
        },
      );
    }

    cols.push(
      {
        key: 'status',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'actions',
        label: '',
        align: 'right',
        width: '120px',
        cellTemplate: this.actionsTpl,
      },
    );

    this.columns = cols;
  }

  onFiltersChanged(state: FilterRowState): void {
    this.search = state.search;
    this.supplierFilter = state.selectValues['supplier'] ?? '';
    this.warehouseFilter = state.selectValues['warehouse'] ?? '';
    this.statusFilter = state.selectValues['status'] ?? '';
    this.startDate = state.fromDate;
    this.endDate = state.toDate;
    this.currentPage.set(1);
    this.loadPurchaseReceipts();
  }

  onPageChanged(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadPurchaseReceipts();
  }

  onRowClick(row: PurchaseReceiptItem): void {
    this.openDetail(row);
  }

  openCreate(): void {
    void this.router.navigate(['/purchase/receipts/new']);
  }

  openBulkUpload(): void {
    void this.router.navigate(['/purchase/receipts/bulk-upload']);
  }

  openDetail(row: PurchaseReceiptItem): void {
    void this.router.navigate(['/purchase/receipts', row._id]);
  }

  openEdit(row: PurchaseReceiptItem): void {
    if (row.status === 'cancelled') {
      return;
    }
    void this.router.navigate(['/purchase/receipts', row._id, 'edit']);
  }

  cancelReceipt(row: PurchaseReceiptItem): void {
    if (row.status === 'cancelled') {
      return;
    }
    const dialogRef = this.dialog.open(PurchaseReceiptCancelDialogComponent, {
      data: {
        receiptNo: row.receiptNo,
        supplierName: getPurchaseReceiptSupplierName(row),
      },
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(
        (result: PurchaseReceiptCancelDialogResult | null | undefined) => {
          if (!result?.reason) {
            return;
          }
          this.purchaseReceiptService
            .cancelPurchaseReceipt(row._id, { reason: result.reason })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
              next: (res) => {
                if (res.success) {
                  this.uiService.success(
                    res.message || 'Purchase receipt cancelled',
                  );
                  this.loadPurchaseReceipts();
                } else {
                  this.uiService.error(
                    res.message || 'Could not cancel purchase receipt',
                  );
                }
              },
              error: (err) => {
                this.uiService.error(
                  err?.error?.message ||
                    'Failed to cancel purchase receipt. Please try again.',
                );
              },
            });
        },
      );
  }

  statusLabel(status: PurchaseReceiptStatus): string {
    return getPurchaseReceiptStatusLabel(status);
  }

  statusTone(status: PurchaseReceiptStatus) {
    return getPurchaseReceiptStatusTone(status);
  }

  private loadLookups(): void {
    forkJoin({
      suppliers: this.supplierService.getAllSuppliers({
        page: 1,
        pageSize: 200,
      }),
      warehouses: this.setupService.getWarehouses({ page: 1, pageSize: 100 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ suppliers, warehouses }) => {
          this.suppliers.set(suppliers.data ?? []);
          this.warehouses.set(warehouses.data ?? []);
        },
      });
  }

  private loadPurchaseReceipts(): void {
    this.loading.set(true);
    const filter: FilterPurchaseReceiptPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.supplierFilter) {
      filter.supplier = this.supplierFilter;
    }
    if (this.warehouseFilter) {
      filter.warehouse = this.warehouseFilter;
    }
    if (this.statusFilter) {
      filter.status = this.statusFilter as PurchaseReceiptStatus;
    }
    if (this.startDate) {
      filter.startDate = this.startDate;
    }
    if (this.endDate) {
      filter.endDate = this.endDate;
    }

    this.purchaseReceiptService
      .getAllPurchaseReceipts(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success) {
            this.rows.set(res.data ?? []);
            this.totalCount.set(res.count ?? res.data?.length ?? 0);
          } else {
            this.uiService.error(
              res.message || 'Could not load purchase receipts',
            );
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error(
            'Failed to load purchase receipts. Please try again.',
          );
        },
      });
  }
}
