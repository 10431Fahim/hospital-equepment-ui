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
  MoversMode,
  MoversReportResult,
  ReportPagination,
  SalesAnalysisDimension,
  SalesAnalysisReportResult,
} from '../../../interfaces/common/report.interface';
import { CategoryService } from '../../../services/common/category.service';
import { PermissionService } from '../../../services/common/permission.service';
import { ProductService } from '../../../services/common/product.service';
import { ReportService } from '../../../services/common/report.service';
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

type SalesAnalysisTab = 'analysis' | 'movers';

const TABS: TabItem[] = [
  { id: 'analysis', label: 'Sales breakdown' },
  { id: 'movers', label: 'Best & slowest movers' },
];

const DIMENSION_OPTIONS: SelectOption<SalesAnalysisDimension>[] = [
  { label: 'By product', value: 'product' },
  { label: 'By size', value: 'size' },
  { label: 'By category', value: 'category' },
  { label: 'By month', value: 'month' },
];

const MOVERS_MODE_OPTIONS: SelectOption<MoversMode>[] = [
  { label: 'All products', value: 'all' },
  { label: 'Best movers', value: 'best' },
  { label: 'Slowest movers', value: 'slowest' },
];

const ZERO_SALES_OPTIONS: SelectOption<string>[] = [
  { label: 'Include zero sales', value: 'true' },
  { label: 'Sold items only', value: 'false' },
];

@Component({
  selector: 'app-sales-analysis',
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
      title="Sales analysis & movers"
      subtitle="Sales breakdown by product, size, category, or month, plus best and slowest moving items"
      searchPlaceholder="Search product, size, category, or month..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="activeTab() === 'analysis' ? 'sales-analysis-report' : 'movers-report'"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      @if (activeTab() === 'analysis') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Dimension"
            [options]="dimensionOptions"
            [value]="dimension()"
            (valueChange)="onDimensionChange($event)"
          />
        </div>
      } @else {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Ranking"
            [options]="moversModeOptions"
            [value]="moversMode()"
            (valueChange)="onMoversModeChange($event)"
          />
        </div>

        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Zero sales"
            [options]="zeroSalesOptions"
            [value]="includeZeroSales() ? 'true' : 'false'"
            (valueChange)="onZeroSalesChange($event)"
          />
        </div>
      }

      <div reportFilters class="report-filter-slot">
        <app-select
          label="Category"
          placeholder="All categories"
          [allowEmpty]="true"
          [options]="categoryOptions()"
          [value]="selectedCategory()"
          (valueChange)="onCategoryChange($event)"
        />
      </div>

      @if (activeTab() === 'analysis') {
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

      <div reportExtra class="sa-extra">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />

        @if (activeTab() === 'movers' && moversResult()?.summary; as ms) {
          @if (ms.bestMoving || ms.slowestMoving) {
            <div class="sa-movers-cards">
              @if (ms.bestMoving; as best) {
                <div class="sa-mover-card sa-mover-card--best">
                  <span class="sa-mover-card__tag">Best mover</span>
                  <span class="sa-mover-card__name">{{ best.productName }}</span>
                  <span class="sa-mover-card__meta">
                    {{ best.quantitySold }} sold · {{ best.grossSales | taka }}
                  </span>
                </div>
              }
              @if (ms.slowestMoving; as slow) {
                <div class="sa-mover-card sa-mover-card--slow">
                  <span class="sa-mover-card__tag">Slowest mover</span>
                  <span class="sa-mover-card__name">{{ slow.productName }}</span>
                  <span class="sa-mover-card__meta">
                    {{ slow.quantitySold }} sold · {{ slow.grossSales | taka }}
                  </span>
                </div>
              }
            </div>
          }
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

    .report-filter-slot--sm {
      width: 165px;
    }

    .sa-extra {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .sa-movers-cards {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .sa-mover-card {
      background: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .sa-mover-card__tag {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--color-muted);
    }

    .sa-mover-card--best .sa-mover-card__tag {
      color: var(--color-positive);
    }

    .sa-mover-card--slow .sa-mover-card__tag {
      color: var(--color-warning);
    }

    .sa-mover-card__name {
      font-size: 14px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .sa-mover-card__meta {
      font-size: 12px;
      color: var(--color-muted);
      font-variant-numeric: tabular-nums;
    }

    @media (max-width: 767px) {
      .report-filter-slot,
      .report-filter-slot--sm {
        width: 100%;
      }

      .sa-movers-cards {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class SalesAnalysisComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly categoryService = inject(CategoryService);
  private readonly productService = inject(ProductService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  @ViewChild('dateTpl', { static: true })
  dateTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('moneyTpl', { static: true })
  moneyTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly tabs = TABS;
  readonly dimensionOptions = DIMENSION_OPTIONS;
  readonly moversModeOptions = MOVERS_MODE_OPTIONS;
  readonly zeroSalesOptions = ZERO_SALES_OPTIONS;

  readonly activeTab = signal<SalesAnalysisTab>('analysis');
  readonly dimension = signal<SalesAnalysisDimension>('product');
  readonly moversMode = signal<MoversMode>('all');
  readonly includeZeroSales = signal(true);
  readonly selectedCategory = signal('');
  readonly selectedProduct = signal('');

  readonly categoryOptions = signal<SelectOption<string>[]>([]);
  readonly productOptions = signal<SelectOption<string>[]>([]);

  readonly loading = signal(false);
  readonly analysisResult = signal<SalesAnalysisReportResult | null>(null);
  readonly moversResult = signal<MoversReportResult | null>(null);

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

  readonly rows = computed<Record<string, unknown>[]>(() => {
    if (this.activeTab() === 'movers') {
      return (this.moversResult()?.items ?? []) as unknown as Record<string, unknown>[];
    }
    return (this.analysisResult()?.items ?? []) as unknown as Record<string, unknown>[];
  });

  readonly pagination = computed<ReportPagination | null>(() => {
    const res = this.activeTab() === 'movers' ? this.moversResult() : this.analysisResult();
    if (!res) return null;
    return {
      page: res.page,
      pageSize: res.pageSize,
      totalCount: res.total,
      totalPages: res.totalPages,
    };
  });

  readonly exportDescriptor = computed(() =>
    this.activeTab() === 'movers'
      ? this.moversResult()?.export ?? null
      : this.analysisResult()?.export ?? null,
  );

  readonly totals = computed<ReportTotalItem[]>(() => {
    if (this.activeTab() === 'movers') {
      const res = this.moversResult();
      if (!res) return [];
      return [
        { label: 'Products', value: String(res.summary.totalProducts) },
        { label: 'Total qty sold', value: String(res.summary.totalQuantitySold) },
        { label: 'Total gross sales', value: formatTaka(res.summary.totalGrossSales) },
      ];
    }
    const res = this.analysisResult();
    if (!res) return [];
    const items: ReportTotalItem[] = [
      { label: 'Groups', value: String(res.summary.rowCount) },
      { label: 'Cases', value: String(res.summary.caseCount) },
      { label: 'Total qty', value: String(res.summary.totalQuantity) },
      { label: 'Gross sales', value: formatTaka(res.summary.totalGrossSales) },
    ];
    if (this.canSeeCost()) {
      if (res.summary.totalCost !== undefined) {
        items.push({ label: 'Cost of items', value: formatTaka(res.summary.totalCost) });
      }
      if (res.summary.totalGrossMargin !== undefined) {
        items.push({
          label: 'Gross margin',
          value: formatTaka(res.summary.totalGrossMargin),
          tone: res.summary.totalGrossMargin >= 0 ? 'positive' : 'danger',
        });
      }
    }
    return items;
  });

  readonly columns = computed<DataTableColumn<Record<string, unknown>>[]>(() => {
    if (this.activeTab() === 'movers') {
      return [
        { key: 'productName', label: 'Product', sortable: true },
        { key: 'productCode', label: 'Code', sortable: true },
        { key: 'categoryName', label: 'Category', sortable: true },
        { key: 'quantitySold', label: 'Qty sold', type: 'number', sortable: true },
        { key: 'grossSales', label: 'Gross sales', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'caseCount', label: 'Cases', type: 'number', sortable: true },
        { key: 'lastSaleDate', label: 'Last sale', sortable: true, cellTemplate: this.dateTpl },
        { key: 'daysSinceLastSale', label: 'Days idle', type: 'number', sortable: true },
      ];
    }

    const cols: DataTableColumn<Record<string, unknown>>[] = [
      { key: 'label', label: this.dimensionLabel(), sortable: true },
      { key: 'caseCount', label: 'Cases', type: 'number', sortable: true },
      { key: 'quantity', label: 'Qty', type: 'number', sortable: true },
      { key: 'grossSales', label: 'Gross sales', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
    ];
    if (this.canSeeCost()) {
      cols.push(
        { key: 'costOfItems', label: 'Cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'grossMargin', label: 'Gross margin', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
      );
    }
    return cols;
  });

  ngOnInit(): void {
    this.categoryService
      .getAllCategories({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.categoryOptions.set((res.data ?? []).map((c) => ({ label: c.name, value: c._id })));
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
  }

  private dimensionLabel(): string {
    switch (this.dimension()) {
      case 'size':
        return 'Product & size';
      case 'category':
        return 'Category';
      case 'month':
        return 'Month';
      default:
        return 'Product';
    }
  }

  onTabChange(tabId: string): void {
    this.activeTab.set(tabId as SalesAnalysisTab);
    this.sortBy.set('');
    this.sortOrder.set('');
    this.lastQuery = { ...this.lastQuery, page: 1, sortBy: '', sortOrder: '' };
    this.fetchReport();
  }

  onDimensionChange(value: string): void {
    this.dimension.set((value as SalesAnalysisDimension) || 'product');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onMoversModeChange(value: string): void {
    this.moversMode.set((value as MoversMode) || 'all');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onZeroSalesChange(value: string): void {
    this.includeZeroSales.set(value !== 'false');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onCategoryChange(value: string): void {
    this.selectedCategory.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onProductChange(value: string): void {
    this.selectedProduct.set(value);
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
      categoryId: this.selectedCategory() || undefined,
    };

    if (this.activeTab() === 'movers') {
      this.reportService
        .getMoversReport({
          ...base,
          mode: this.moversMode(),
          includeZeroSales: this.includeZeroSales(),
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.moversResult.set(res.data ?? null);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
            this.uiService.error(err?.error?.message ?? 'Failed to load movers report');
          },
        });
      return;
    }

    this.reportService
      .getSalesAnalysis({
        ...base,
        dimension: this.dimension(),
        productId: this.selectedProduct() || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.analysisResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load sales analysis report');
        },
      });
  }
}
