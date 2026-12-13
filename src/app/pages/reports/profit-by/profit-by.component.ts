import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { formatTaka } from '../../../core/utils/money.util';
import {
  ProfitByDimension,
  ProfitByResult,
  ProfitByRow,
  ProfitBySortField,
  ReportExportDescriptor,
  ReportPagination,
} from '../../../interfaces/common/report.interface';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import {
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

const DIMENSION_OPTIONS: SelectOption<ProfitByDimension>[] = [
  { label: 'Lot', value: 'lot' },
  { label: 'Product', value: 'product' },
  { label: 'Size', value: 'size' },
  { label: 'Category', value: 'category' },
  { label: 'Hospital', value: 'hospital' },
  { label: 'Doctor', value: 'doctor' },
  { label: 'Technician', value: 'technician' },
  { label: 'Case', value: 'case' },
];

const DIMENSION_LABELS: Record<ProfitByDimension, string> = {
  lot: 'Lot',
  product: 'Product',
  size: 'Size',
  category: 'Category',
  hospital: 'Hospital',
  doctor: 'Doctor',
  technician: 'Technician',
  case: 'Case',
};

function formatSignedTaka(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '৳ 0';
  }
  const rounded = Math.round(value);
  return rounded > 0 ? `+${formatTaka(rounded)}` : formatTaka(rounded);
}

@Component({
  selector: 'app-profit-by',
  standalone: true,
  imports: [CommonModule, ReportPageComponent, SelectComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Profit by dimension"
      subtitle="Sales, cost, gross profit, and margin across lots, products, sizes, categories, hospitals, doctors, technicians, and cases"
      searchPlaceholder="Search by name, code, or lot..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="'profit-by-' + dimension()"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Dimension"
          [options]="dimensionOptions"
          [value]="dimension()"
          (valueChange)="onDimensionChange($event)"
        />
      </div>

      @if (warningCount() > 0) {
        <div reportExtra class="pb-warning" role="status">
          <strong>{{ warningCount() }}</strong>
          {{ warningCount() === 1 ? 'case has' : 'cases have' }} missing lot cost and
          {{ warningCount() === 1 ? 'is' : 'are' }} excluded from cost totals.
        </div>
      }
    </app-report-page>

    <ng-template #labelTpl let-row>
      <div class="label-cell">
        <span class="label-cell__main">{{ row.label }}</span>
        @if (row.secondaryLabel) {
          <span class="label-cell__sub">{{ row.secondaryLabel }}</span>
        }
      </div>
    </ng-template>

    <ng-template #profitTpl let-row>
      <span class="profit-val" [class.profit-val--negative]="row.grossProfit < 0">
        {{ formatProfit(row.grossProfit) }}
      </span>
    </ng-template>

    <ng-template #marginTpl let-row>
      <span class="margin-val" [class.profit-val--negative]="row.marginPercent < 0">
        {{ row.marginPercent.toFixed(1) }}%
      </span>
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 170px;
      flex: 0 0 auto;
    }

    .pb-warning {
      padding: 10px 14px;
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-warning);
      border-radius: var(--radius-sm);
      color: var(--color-ink);
      font-size: 13px;
    }

    .label-cell {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .label-cell__main {
      font-weight: 500;
      color: var(--color-ink);
    }

    .label-cell__sub {
      font-size: 12px;
      color: var(--color-muted);
    }

    .profit-val,
    .margin-val {
      font-variant-numeric: tabular-nums;
      font-weight: 500;
      color: var(--color-ink);
    }

    .profit-val--negative {
      color: var(--color-danger);
    }
  `],
})
export class ProfitByComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('labelTpl', { static: true })
  labelTpl!: NonNullable<DataTableColumn<ProfitByRow>['cellTemplate']>;

  @ViewChild('profitTpl', { static: true })
  profitTpl!: NonNullable<DataTableColumn<ProfitByRow>['cellTemplate']>;

  @ViewChild('marginTpl', { static: true })
  marginTpl!: NonNullable<DataTableColumn<ProfitByRow>['cellTemplate']>;

  readonly dimensionOptions = DIMENSION_OPTIONS;
  readonly loading = signal(false);
  readonly result = signal<ProfitByResult | null>(null);
  readonly dimension = signal<ProfitByDimension>('product');
  readonly sortBy = signal<ProfitBySortField>('grossProfit');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('desc');
  private lastQuery: ReportQueryState | null = null;

  readonly warningCount = computed(() => this.result()?.casesWithoutCostCount ?? 0);

  readonly pagination = computed<ReportPagination | null>(() => {
    const p = this.result()?.pagination;
    if (!p) {
      return null;
    }
    return {
      page: p.page,
      pageSize: p.pageSize,
      totalCount: p.total,
      totalPages: p.totalPages,
    };
  });

  readonly totals = computed<ReportTotalItem[]>(() => {
    const t = this.result()?.totals;
    if (!t) {
      return [];
    }
    return [
      { label: 'Cases', value: String(t.caseCount) },
      { label: 'Items', value: String(t.quantity) },
      { label: 'Net sales', value: formatTaka(t.sales) },
      { label: 'Cost', value: formatTaka(t.cost) },
      {
        label: 'Gross profit',
        value: formatSignedTaka(t.grossProfit),
        sublabel: `${t.marginPercent.toFixed(1)}% margin`,
        tone: t.grossProfit < 0 ? 'danger' : 'default',
      },
    ];
  });

  readonly columns = computed<DataTableColumn<ProfitByRow>[]>(() => [
    {
      key: 'label',
      label: DIMENSION_LABELS[this.dimension()],
      sortable: true,
      cellTemplate: this.labelTpl,
    },
    { key: 'caseCount', label: 'Cases', type: 'number', sortable: true },
    { key: 'quantity', label: 'Qty', type: 'number', sortable: true },
    { key: 'grossSales', label: 'Gross sales', type: 'money', sortable: true },
    { key: 'sales', label: 'Net sales', type: 'money', sortable: true },
    { key: 'cost', label: 'Cost', type: 'money', sortable: true },
    {
      key: 'grossProfit',
      label: 'Gross profit',
      type: 'money',
      sortable: true,
      cellTemplate: this.profitTpl,
    },
    {
      key: 'marginPercent',
      label: 'Margin',
      align: 'right',
      sortable: true,
      cellTemplate: this.marginTpl,
    },
  ]);

  readonly exportDescriptor = computed<ReportExportDescriptor | null>(() => {
    const res = this.result();
    if (!res) {
      return null;
    }
    const dimLabel = DIMENSION_LABELS[res.dimension];
    return {
      title: `Profit by ${dimLabel}`,
      subtitle: `${res.range.from.slice(0, 10)} to ${res.range.to.slice(0, 10)}`,
      columns: [
        { key: 'label', label: dimLabel, type: 'text', align: 'left' },
        { key: 'secondaryLabel', label: 'Details', type: 'text', align: 'left' },
        { key: 'caseCount', label: 'Cases', type: 'number', align: 'right' },
        { key: 'quantity', label: 'Qty', type: 'number', align: 'right' },
        { key: 'grossSales', label: 'Gross sales', type: 'currency', align: 'right' },
        { key: 'sales', label: 'Net sales', type: 'currency', align: 'right' },
        { key: 'cost', label: 'Cost', type: 'currency', align: 'right' },
        { key: 'grossProfit', label: 'Gross profit', type: 'currency', align: 'right' },
        { key: 'marginPercent', label: 'Margin %', type: 'number', align: 'right' },
      ],
      rows: res.items.map((item) => ({ ...item })),
      totals: {
        label: 'Total',
        caseCount: res.totals.caseCount,
        quantity: res.totals.quantity,
        grossSales: res.totals.grossSales,
        sales: res.totals.sales,
        cost: res.totals.cost,
        grossProfit: res.totals.grossProfit,
        marginPercent: res.totals.marginPercent,
      },
    };
  });

  formatProfit(value: number): string {
    return formatSignedTaka(value);
  }

  onQueryChange(query: ReportQueryState): void {
    this.lastQuery = query;
    this.sortBy.set((query.sortBy as ProfitBySortField) || 'grossProfit');
    this.sortOrder.set(query.sortOrder || 'desc');
    this.loadReport(query);
  }

  onDimensionChange(value: string): void {
    this.dimension.set((value as ProfitByDimension) || 'product');
    if (this.lastQuery) {
      this.loadReport({ ...this.lastQuery, page: 1 });
    }
  }

  private loadReport(query: ReportQueryState): void {
    this.loading.set(true);
    this.reportService
      .getProfitBy({
        from: query.from || undefined,
        to: query.to || undefined,
        dimension: this.dimension(),
        search: query.search || undefined,
        sortBy: (query.sortBy as ProfitBySortField) || 'grossProfit',
        sortOrder: query.sortOrder || 'desc',
        page: query.page,
        pageSize: query.pageSize,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.result.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message ?? 'Failed to load profit by dimension report',
          );
        },
      });
  }
}
