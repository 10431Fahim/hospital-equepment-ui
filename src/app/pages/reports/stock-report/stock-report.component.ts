import { CommonModule, DatePipe } from '@angular/common';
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
import { formatTaka } from '../../../core/utils/money.util';
import {
  LotsCostVarianceItem,
  LotsCostVarianceReportResult,
  StockReportGroupBy,
  StockReportItem,
  StockReportResult,
  toReportPagination,
} from '../../../interfaces/common/report.interface';
import { PermissionService } from '../../../services/common/permission.service';
import { ProductService } from '../../../services/common/product.service';
import { ReportService } from '../../../services/common/report.service';
import { SetupService } from '../../../services/common/setup.service';
import { SupplierService } from '../../../services/common/supplier.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type StockReportTab = 'stock' | 'cost-variance';

const GROUP_BY_OPTIONS: SelectOption<StockReportGroupBy>[] = [
  { label: 'By product', value: 'product' },
  { label: 'By size', value: 'size' },
  { label: 'By lot', value: 'lot' },
];

const IN_STOCK_OPTIONS: SelectOption<string>[] = [
  { label: 'In stock only', value: 'true' },
  { label: 'All (incl. zero)', value: 'false' },
];

@Component({
  selector: 'app-stock-report',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReportPageComponent,
    SelectComponent,
    TabsComponent,
    BadgeComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Stock & valuation report"
      subtitle="Current stock by product, size, or lot with cost valuation and lot cost variance"
      searchPlaceholder="Search product, code, size, or lot..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="activeTab() === 'stock' ? 'stock-report' : 'lots-cost-variance-report'"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      @if (activeTab() === 'stock') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Group by"
            [options]="groupByOptions"
            [value]="groupBy()"
            (valueChange)="onGroupByChange($event)"
          />
        </div>
      }

      <div reportFilters class="report-filter-slot">
        <app-select
          label="Product"
          placeholder="All products"
          [allowEmpty]="true"
          [options]="productOptions()"
          [value]="selectedProduct()"
          (valueChange)="onProductChange($event)"
        />
      </div>

      <div reportFilters class="report-filter-slot">
        <app-select
          label="Warehouse"
          placeholder="All warehouses"
          [allowEmpty]="true"
          [options]="warehouseOptions()"
          [value]="selectedWarehouse()"
          (valueChange)="onWarehouseChange($event)"
        />
      </div>

      @if (activeTab() === 'stock') {
        <div reportFilters class="report-filter-slot">
          <app-select
            label="Supplier"
            placeholder="All suppliers"
            [allowEmpty]="true"
            [options]="supplierOptions()"
            [value]="selectedSupplier()"
            (valueChange)="onSupplierChange($event)"
          />
        </div>
      }

      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Stock filter"
          [options]="inStockOptions"
          [value]="onlyInStock() ? 'true' : 'false'"
          (valueChange)="onInStockChange($event)"
        />
      </div>

      <div reportExtra class="sr-tabs-wrap">
        <app-tabs
          [tabs]="tabs()"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #expiryTpl let-row>
      {{ row.expiryDate ? (row.expiryDate | date: 'dd MMM yyyy') : '—' }}
    </ng-template>

    <ng-template #qtyTpl let-row>
      <span class="qty-num">{{ row.currentQty ?? row.totalQty }}</span>
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '—' }}
    </ng-template>

    <ng-template #varianceTpl let-row>
      @if (row.costVariance !== undefined && row.costVariance !== null) {
        <app-badge [tone]="row.costVariance > 0 ? 'warning' : 'neutral'">
          {{ row.costVariance | taka }}
        </app-badge>
      } @else {
        <span>—</span>
      }
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 195px;
      flex: 0 0 auto;
    }

    .report-filter-slot--sm {
      width: 155px;
    }

    .sr-tabs-wrap {
      margin-bottom: 4px;
    }

    .qty-num {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }

    @media (max-width: 767px) {
      .report-filter-slot,
      .report-filter-slot--sm {
        width: 100%;
      }
    }
  `],
})
export class StockReportComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly supplierService = inject(SupplierService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  @ViewChild('expiryTpl', { static: true })
  expiryTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('qtyTpl', { static: true })
  qtyTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('moneyTpl', { static: true })
  moneyTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('varianceTpl', { static: true })
  varianceTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly groupByOptions = GROUP_BY_OPTIONS;
  readonly inStockOptions = IN_STOCK_OPTIONS;

  readonly activeTab = signal<StockReportTab>('stock');
  readonly groupBy = signal<StockReportGroupBy>('product');
  readonly selectedProduct = signal('');
  readonly selectedWarehouse = signal('');
  readonly selectedSupplier = signal('');
  readonly onlyInStock = signal(true);

  readonly productOptions = signal<SelectOption<string>[]>([]);
  readonly warehouseOptions = signal<SelectOption<string>[]>([]);
  readonly supplierOptions = signal<SelectOption<string>[]>([]);

  readonly loading = signal(false);
  readonly stockResult = signal<StockReportResult | null>(null);
  readonly varianceResult = signal<LotsCostVarianceReportResult | null>(null);

  readonly sortBy = signal('');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('');

  private lastQuery: ReportQueryState = {
    from: '',
    to: '',
    search: '',
    sortBy: '',
    sortOrder: '',
    page: 1,
    pageSize: 50,
    preset: 'this_month',
  };

  readonly tabs = computed<TabItem[]>(() => {
    const list: TabItem[] = [
      { id: 'stock', label: 'Stock valuation' },
    ];
    if (this.canSeeCost()) {
      list.push({ id: 'cost-variance', label: 'Lots with different costs' });
    }
    return list;
  });

  readonly rows = computed<Record<string, unknown>[]>(() => {
    if (this.activeTab() === 'cost-variance') {
      return (this.varianceResult()?.items ?? []) as unknown as Record<string, unknown>[];
    }
    return (this.stockResult()?.items ?? []) as unknown as Record<string, unknown>[];
  });

  readonly pagination = computed(() => {
    const p =
      this.activeTab() === 'cost-variance'
        ? this.varianceResult()?.pagination
        : this.stockResult()?.pagination;
    return toReportPagination(p);
  });

  readonly exportDescriptor = computed(() =>
    this.activeTab() === 'cost-variance'
      ? this.varianceResult()?.export ?? null
      : this.stockResult()?.export ?? null,
  );

  readonly totals = computed<ReportTotalItem[]>(() => {
    if (this.activeTab() === 'cost-variance') {
      const res = this.varianceResult();
      if (!res) return [];
      return [
        { label: 'Product / size groups', value: String(res.totals.totalGroups) },
        { label: 'Lots compared', value: String(res.totals.totalLots) },
      ];
    }
    const res = this.stockResult();
    if (!res) return [];
    const items: ReportTotalItem[] = [
      { label: 'Total items', value: String(res.totals.totalItems) },
      { label: 'Total qty', value: String(res.totals.totalQty) },
    ];
    if (this.canSeeCost() && res.totals.totalStockValue !== undefined) {
      items.push({
        label: 'Total stock value',
        value: formatTaka(res.totals.totalStockValue),
        tone: 'positive',
      });
    }
    return items;
  });

  readonly columns = computed<DataTableColumn<Record<string, unknown>>[]>(() => {
    const showCost = this.canSeeCost();
    if (this.activeTab() === 'cost-variance') {
      const cols: DataTableColumn<Record<string, unknown>>[] = [
        { key: 'productName', label: 'Product', sortable: true },
        { key: 'productCode', label: 'Code', sortable: true },
        { key: 'sizeLabel', label: 'Size', sortable: true },
        { key: 'lotCount', label: 'Lots', type: 'number', sortable: true },
        { key: 'totalQty', label: 'Total qty', type: 'number', sortable: true, cellTemplate: this.qtyTpl },
      ];
      if (showCost) {
        cols.push(
          { key: 'minLandedUnitCost', label: 'Min cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'maxLandedUnitCost', label: 'Max cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          {
            key: 'costVariance',
            label: 'Variance',
            type: 'money',
            sortable: true,
            cellTemplate: this.varianceTpl,
          },
        );
      }
      return cols;
    }

    const gb = this.groupBy();
    const cols: DataTableColumn<Record<string, unknown>>[] = [];
    if (gb === 'lot') {
      cols.push({ key: 'lotNumber', label: 'Lot No', sortable: true });
    }
    cols.push(
      { key: 'productName', label: 'Product', sortable: true },
      { key: 'productCode', label: 'Code', sortable: true },
    );
    if (gb !== 'product') {
      cols.push({ key: 'sizeLabel', label: 'Size', sortable: true });
    }
    if (gb === 'lot') {
      cols.push(
        { key: 'warehouseName', label: 'Warehouse', sortable: true },
        { key: 'supplierName', label: 'Supplier', sortable: true },
        {
          key: 'expiryDate',
          label: 'Expiry',
          sortable: true,
          cellTemplate: this.expiryTpl,
        },
      );
    } else {
      cols.push({ key: 'lotCount', label: 'Lots', type: 'number', sortable: true });
    }
    cols.push({
      key: 'currentQty',
      label: 'Qty',
      type: 'number',
      sortable: true,
      cellTemplate: this.qtyTpl,
    });
    if (showCost) {
      if (gb === 'lot') {
        cols.push(
          { key: 'unitCost', label: 'Unit cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'landedUnitCost', label: 'Landed cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        );
      } else {
        cols.push(
          { key: 'minLandedUnitCost', label: 'Min cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'maxLandedUnitCost', label: 'Max cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        );
      }
      cols.push({ key: 'stockValue', label: 'Stock value', type: 'money', sortable: true, cellTemplate: this.moneyTpl });
    }
    return cols;
  });

  ngOnInit(): void {
    this.loadFilterOptions();
  }

  onTabChange(tabId: string): void {
    this.activeTab.set(tabId as StockReportTab);
    this.sortBy.set('');
    this.sortOrder.set('');
    this.lastQuery = { ...this.lastQuery, page: 1, sortBy: '', sortOrder: '' };
    this.fetchReport();
  }

  onGroupByChange(value: string): void {
    this.groupBy.set((value as StockReportGroupBy) || 'product');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onProductChange(value: string): void {
    this.selectedProduct.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onWarehouseChange(value: string): void {
    this.selectedWarehouse.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onSupplierChange(value: string): void {
    this.selectedSupplier.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onInStockChange(value: string): void {
    this.onlyInStock.set(value !== 'false');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onQueryChange(query: ReportQueryState): void {
    this.lastQuery = query;
    this.sortBy.set(query.sortBy);
    this.sortOrder.set(query.sortOrder);
    this.fetchReport();
  }

  private loadFilterOptions(): void {
    this.productService
      .getAllProducts({ isActive: true, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.productOptions.set(
            (res.data ?? []).map((p) => ({
              label: p.name,
              value: p._id,
            })),
          );
        },
      });

    this.setupService
      .getWarehouses({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.warehouseOptions.set(
            (res.data ?? []).map((w) => ({ label: w.name, value: w._id })),
          );
        },
      });

    this.supplierService
      .getAllSuppliers({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.supplierOptions.set(
            (res.data ?? []).map((s) => ({ label: s.name, value: s._id })),
          );
        },
      });
  }

  private fetchReport(): void {
    this.loading.set(true);
    const base = {
      from: this.lastQuery.from || undefined,
      to: this.lastQuery.to || undefined,
      search: this.lastQuery.search || undefined,
      sortBy: this.lastQuery.sortBy || undefined,
      sortOrder: (this.lastQuery.sortOrder || undefined) as 'asc' | 'desc' | undefined,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize,
      product: this.selectedProduct() || undefined,
      warehouse: this.selectedWarehouse() || undefined,
      onlyInStock: this.onlyInStock(),
    };

    if (this.activeTab() === 'cost-variance') {
      this.reportService
        .getLotsCostVarianceReport(base)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.varianceResult.set(res.data ?? null);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
            this.uiService.error(err?.error?.message ?? 'Failed to load lots cost variance report');
          },
        });
      return;
    }

    this.reportService
      .getStockReport({
        ...base,
        groupBy: this.groupBy(),
        supplier: this.selectedSupplier() || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.stockResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load stock report');
        },
      });
  }
}
