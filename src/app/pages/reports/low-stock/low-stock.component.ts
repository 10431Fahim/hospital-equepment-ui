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
import {
  LowStockReportItem,
  LowStockReportResult,
  toReportPagination,
} from '../../../interfaces/common/report.interface';
import { ProductService } from '../../../services/common/product.service';
import { ReportService } from '../../../services/common/report.service';
import { SetupService } from '../../../services/common/setup.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

const ZERO_FILTER_OPTIONS: SelectOption<string>[] = [
  { label: 'All below reorder', value: 'false' },
  { label: 'Out of stock (0) only', value: 'true' },
];

@Component({
  selector: 'app-low-stock',
  standalone: true,
  imports: [CommonModule, ReportPageComponent, SelectComponent, BadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Low stock report"
      subtitle="Products and sizes at or below their reorder level"
      defaultPreset="today"
      searchPlaceholder="Search product, code, or size..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="low-stock-report"
      trackByKey="key"
      emptyTitle="Stock levels healthy"
      emptyMessage="No products or sizes are currently below their reorder level."
      (queryChange)="onQueryChange($event)"
    >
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

      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Threshold"
          [options]="zeroFilterOptions"
          [value]="onlyZero() ? 'true' : 'false'"
          (valueChange)="onOnlyZeroChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #availTpl let-row>
      <app-badge [tone]="row.availableQty <= 0 ? 'danger' : 'warning'">
        {{ row.availableQty }}
      </app-badge>
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 195px;
      flex: 0 0 auto;
    }

    .report-filter-slot--sm {
      width: 175px;
    }

    @media (max-width: 767px) {
      .report-filter-slot,
      .report-filter-slot--sm {
        width: 100%;
      }
    }
  `],
})
export class LowStockComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly uiService = inject(UiService);

  @ViewChild('availTpl', { static: true })
  availTpl!: NonNullable<DataTableColumn<LowStockReportItem>['cellTemplate']>;

  readonly zeroFilterOptions = ZERO_FILTER_OPTIONS;
  readonly selectedProduct = signal('');
  readonly selectedWarehouse = signal('');
  readonly onlyZero = signal(false);

  readonly productOptions = signal<SelectOption<string>[]>([]);
  readonly warehouseOptions = signal<SelectOption<string>[]>([]);

  readonly loading = signal(false);
  readonly result = signal<LowStockReportResult | null>(null);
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
    preset: 'today',
  };

  readonly pagination = computed(() => toReportPagination(this.result()?.pagination));

  readonly totals = computed<ReportTotalItem[]>(() => {
    const res = this.result();
    if (!res) return [];
    return [
      {
        label: 'Low stock items',
        value: String(res.totals.totalItems),
        tone: res.totals.totalItems > 0 ? 'warning' : 'default',
      },
      {
        label: 'Total shortage',
        value: String(res.totals.totalShortage),
        tone: res.totals.totalShortage > 0 ? 'danger' : 'default',
      },
    ];
  });

  readonly columns = computed<DataTableColumn<LowStockReportItem>[]>(() => [
    { key: 'productName', label: 'Product', sortable: true },
    { key: 'productCode', label: 'Code', sortable: true },
    { key: 'sizeLabel', label: 'Size', sortable: true },
    { key: 'availableQty', label: 'Available', type: 'number', sortable: true, cellTemplate: this.availTpl },
    { key: 'reorderLevel', label: 'Reorder level', type: 'number', sortable: true },
    { key: 'shortage', label: 'Shortage', type: 'number', sortable: true },
    { key: 'lotCount', label: 'Active lots', type: 'number', sortable: true },
  ]);

  ngOnInit(): void {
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

  onOnlyZeroChange(value: string): void {
    this.onlyZero.set(value === 'true');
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
    this.reportService
      .getLowStockReport({
        search: this.lastQuery.search || undefined,
        sortBy: this.lastQuery.sortBy || undefined,
        sortOrder: (this.lastQuery.sortOrder || undefined) as 'asc' | 'desc' | undefined,
        page: this.lastQuery.page,
        pageSize: this.lastQuery.pageSize,
        product: this.selectedProduct() || undefined,
        warehouse: this.selectedWarehouse() || undefined,
        onlyZero: this.onlyZero(),
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.result.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load low stock report');
        },
      });
  }
}
