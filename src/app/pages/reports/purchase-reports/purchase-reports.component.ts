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
  PriceComparisonReportResult,
  PurchaseByLotReportResult,
  PurchaseBySupplierReportResult,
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
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  SelectComponent,
  SelectOption,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type PurchaseTab = 'by-supplier' | 'by-lot' | 'price-comparison';

const TABS: TabItem[] = [
  { id: 'by-supplier', label: 'By supplier' },
  { id: 'by-lot', label: 'By lot (landed cost)' },
  { id: 'price-comparison', label: 'Price comparison' },
];

@Component({
  selector: 'app-purchase-reports',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReportPageComponent,
    SelectComponent,
    TabsComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Purchase & price comparison"
      subtitle="Purchases by supplier and lot with landed cost breakdown and supplier price comparison"
      searchPlaceholder="Search supplier, receipt, lot, or product..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="exportFilename()"
      [trackByKey]="activeTab() === 'by-supplier' ? 'supplierId' : activeTab() === 'by-lot' ? 'key' : 'lotNumber'"
      (queryChange)="onQueryChange($event)"
    >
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

      @if (activeTab() !== 'by-supplier') {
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
      }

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

      <div reportExtra class="pr-extra">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />

        @if (activeTab() === 'price-comparison' && (priceResult()?.supplierSummary?.length ?? 0) > 0) {
          <section class="pr-summary-grid" aria-label="Supplier price summary">
            @for (sup of priceResult()!.supplierSummary; track sup.supplierId) {
              <div class="pr-sup-card">
                <div class="pr-sup-card__name">{{ sup.supplierName }}</div>
                <div class="pr-sup-card__meta">
                  {{ sup.lotCount }} lots · {{ sup.receiptCount }} receipts · {{ sup.totalQuantity }} pcs
                </div>
                @if (canSeeCost()) {
                  <div class="pr-sup-card__prices">
                    <span>Avg landed: <strong>{{ sup.avgLandedUnitCost | taka }}</strong></span>
                    <span>Range: {{ sup.minLandedUnitCost | taka }} – {{ sup.maxLandedUnitCost | taka }}</span>
                  </div>
                }
              </div>
            }
          </section>
        }
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row let-col="column">
      {{ row[col.key] ? (row[col.key] | date: 'dd MMM yyyy') : '—' }}
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '—' }}
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 195px;
      flex: 0 0 auto;
    }

    .pr-extra {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .pr-summary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 10px;
    }

    .pr-sup-card {
      background: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .pr-sup-card__name {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .pr-sup-card__meta {
      font-size: 12px;
      color: var(--color-muted);
    }

    .pr-sup-card__prices {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 12px;
      color: var(--color-ink);
      font-variant-numeric: tabular-nums;
    }

    @media (max-width: 767px) {
      .report-filter-slot {
        width: 100%;
      }
    }
  `],
})
export class PurchaseReportsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly supplierService = inject(SupplierService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  @ViewChild('dateTpl', { static: true })
  dateTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('moneyTpl', { static: true })
  moneyTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly tabs = TABS;

  readonly activeTab = signal<PurchaseTab>('by-supplier');
  readonly selectedSupplier = signal('');
  readonly selectedProduct = signal('');
  readonly selectedWarehouse = signal('');

  readonly supplierOptions = signal<SelectOption<string>[]>([]);
  readonly productOptions = signal<SelectOption<string>[]>([]);
  readonly warehouseOptions = signal<SelectOption<string>[]>([]);

  readonly loading = signal(false);
  readonly supplierResult = signal<PurchaseBySupplierReportResult | null>(null);
  readonly lotResult = signal<PurchaseByLotReportResult | null>(null);
  readonly priceResult = signal<PriceComparisonReportResult | null>(null);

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

  readonly exportFilename = computed(() => {
    switch (this.activeTab()) {
      case 'by-lot':
        return 'purchase-by-lot-report';
      case 'price-comparison':
        return 'price-comparison-report';
      default:
        return 'purchase-by-supplier-report';
    }
  });

  readonly rows = computed<Record<string, unknown>[]>(() => {
    switch (this.activeTab()) {
      case 'by-lot':
        return (this.lotResult()?.items ?? []) as unknown as Record<string, unknown>[];
      case 'price-comparison':
        return (this.priceResult()?.items ?? []) as unknown as Record<string, unknown>[];
      default:
        return (this.supplierResult()?.items ?? []) as unknown as Record<string, unknown>[];
    }
  });

  readonly pagination = computed(() => {
    switch (this.activeTab()) {
      case 'by-lot':
        return toReportPagination(this.lotResult()?.pagination);
      case 'price-comparison':
        return toReportPagination(this.priceResult()?.pagination);
      default:
        return toReportPagination(this.supplierResult()?.pagination);
    }
  });

  readonly exportDescriptor = computed(() => {
    switch (this.activeTab()) {
      case 'by-lot':
        return this.lotResult()?.export ?? null;
      case 'price-comparison':
        return this.priceResult()?.export ?? null;
      default:
        return this.supplierResult()?.export ?? null;
    }
  });

  readonly totals = computed<ReportTotalItem[]>(() => {
    const showCost = this.canSeeCost();
    if (this.activeTab() === 'by-lot') {
      const res = this.lotResult();
      if (!res) return [];
      const items: ReportTotalItem[] = [
        { label: 'Lot lines', value: String(res.totals.totalLines) },
        { label: 'Total qty', value: String(res.totals.totalQuantity) },
      ];
      if (showCost) {
        if (res.totals.totalExtraCost !== undefined) {
          items.push({ label: 'Extra costs', value: formatTaka(res.totals.totalExtraCost) });
        }
        if (res.totals.totalLandedCost !== undefined) {
          items.push({ label: 'Total landed cost', value: formatTaka(res.totals.totalLandedCost) });
        }
      }
      return items;
    }

    if (this.activeTab() === 'price-comparison') {
      const res = this.priceResult();
      if (!res) return [];
      return [
        { label: 'Purchase lots', value: String(res.totals.totalLots) },
        { label: 'Suppliers', value: String(res.totals.supplierCount) },
        { label: 'Total qty', value: String(res.totals.totalQuantity) },
      ];
    }

    const res = this.supplierResult();
    if (!res) return [];
    const items: ReportTotalItem[] = [
      { label: 'Suppliers', value: String(res.totals.supplierCount) },
      { label: 'Receipts', value: String(res.totals.receiptCount) },
      { label: 'Total qty', value: String(res.totals.totalQuantity) },
    ];
    if (showCost) {
      if (res.totals.totalLandedCost !== undefined) {
        items.push({ label: 'Total landed cost', value: formatTaka(res.totals.totalLandedCost) });
      }
      if (res.totals.payableToSupplier !== undefined) {
        items.push({
          label: 'Payable to suppliers',
          value: formatTaka(res.totals.payableToSupplier),
          tone: res.totals.payableToSupplier > 0 ? 'warning' : 'default',
        });
      }
    }
    return items;
  });

  readonly columns = computed<DataTableColumn<Record<string, unknown>>[]>(() => {
    const showCost = this.canSeeCost();
    if (this.activeTab() === 'by-lot') {
      const cols: DataTableColumn<Record<string, unknown>>[] = [
        { key: 'receiptNo', label: 'Receipt No', sortable: true },
        { key: 'date', label: 'Date', sortable: true, cellTemplate: this.dateTpl },
        { key: 'supplierName', label: 'Supplier', sortable: true },
        { key: 'lotNumber', label: 'Lot No', sortable: true },
        { key: 'productName', label: 'Product', sortable: true },
        { key: 'sizeLabel', label: 'Size', sortable: true },
        { key: 'quantity', label: 'Qty', type: 'number', sortable: true },
      ];
      if (showCost) {
        cols.push(
          { key: 'unitPrice', label: 'Unit price', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'lineExtraTotal', label: 'Extra cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'landedUnitCost', label: 'Landed unit', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'lineLandedTotal', label: 'Landed total', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        );
      }
      return cols;
    }

    if (this.activeTab() === 'price-comparison') {
      const cols: DataTableColumn<Record<string, unknown>>[] = [
        { key: 'supplierName', label: 'Supplier', sortable: true },
        { key: 'lotNumber', label: 'Lot No', sortable: true },
        { key: 'receiptNo', label: 'Receipt No', sortable: true },
        { key: 'date', label: 'Date', sortable: true, cellTemplate: this.dateTpl },
        { key: 'productName', label: 'Product', sortable: true },
        { key: 'sizeLabel', label: 'Size', sortable: true },
        { key: 'quantity', label: 'Qty', type: 'number', sortable: true },
      ];
      if (showCost) {
        cols.push(
          { key: 'unitPrice', label: 'Unit price', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'landedUnitCost', label: 'Landed unit cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
          { key: 'lineLandedTotal', label: 'Line total', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        );
      }
      return cols;
    }

    const cols: DataTableColumn<Record<string, unknown>>[] = [
      { key: 'supplierName', label: 'Supplier', sortable: true },
      { key: 'receiptCount', label: 'Receipts', type: 'number', sortable: true },
      { key: 'totalQuantity', label: 'Total qty', type: 'number', sortable: true },
      { key: 'lastPurchaseDate', label: 'Last purchase', sortable: true, cellTemplate: this.dateTpl },
    ];
    if (showCost) {
      cols.push(
        { key: 'invoiceAmount', label: 'Invoice amt', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'extraCostTotal', label: 'Extra cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'totalLandedCost', label: 'Landed cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'payableToSupplier', label: 'Payable', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
      );
    }
    return cols;
  });

  ngOnInit(): void {
    this.supplierService
      .getAllSuppliers({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.supplierOptions.set((res.data ?? []).map((s) => ({ label: s.name, value: s._id })));
        },
      });

    this.productService
      .getAllProducts({ isActive: true, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.productOptions.set(
            (res.data ?? []).map((p) => ({ label: p.name, value: p._id })),
          );
        },
      });

    this.setupService
      .getWarehouses({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.warehouseOptions.set((res.data ?? []).map((w) => ({ label: w.name, value: w._id })));
        },
      });
  }

  onTabChange(tabId: string): void {
    this.activeTab.set(tabId as PurchaseTab);
    this.sortBy.set('');
    this.sortOrder.set('');
    this.lastQuery = { ...this.lastQuery, page: 1, sortBy: '', sortOrder: '' };
    this.fetchReport();
  }

  onSupplierChange(value: string): void {
    this.selectedSupplier.set(value);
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

  onQueryChange(query: ReportQueryState): void {
    this.lastQuery = query;
    this.sortBy.set(query.sortBy);
    this.sortOrder.set(query.sortOrder);
    this.fetchReport();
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
      supplier: this.selectedSupplier() || undefined,
      warehouse: this.selectedWarehouse() || undefined,
    };

    if (this.activeTab() === 'by-lot') {
      this.reportService
        .getPurchaseByLotReport({
          ...base,
          product: this.selectedProduct() || undefined,
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.lotResult.set(res.data ?? null);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
            this.uiService.error(err?.error?.message ?? 'Failed to load purchase by lot report');
          },
        });
      return;
    }

    if (this.activeTab() === 'price-comparison') {
      this.reportService
        .getPriceComparisonReport({
          ...base,
          product: this.selectedProduct() || undefined,
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.priceResult.set(res.data ?? null);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
            this.uiService.error(err?.error?.message ?? 'Failed to load price comparison report');
          },
        });
      return;
    }

    this.reportService
      .getPurchaseBySupplierReport(base)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.supplierResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load purchase by supplier report');
        },
      });
  }
}
