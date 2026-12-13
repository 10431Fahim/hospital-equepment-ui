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
import { formatTaka } from '../../../core/utils/money.util';
import {
  DoctorSalesBreakdownByHospital,
  DoctorSalesBreakdownByMonth,
  DoctorSalesBreakdownByProduct,
  DoctorSalesGroupBy,
  DoctorSalesItem,
  DoctorSalesResult,
} from '../../../interfaces/common/report.interface';
import { HospitalService } from '../../../services/common/hospital.service';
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
} from '../../../shared/ui';

const GROUP_BY_OPTIONS: SelectOption<DoctorSalesGroupBy>[] = [
  { label: 'By hospital', value: 'hospital' },
  { label: 'By product', value: 'product' },
  { label: 'By month', value: 'month' },
];

@Component({
  selector: 'app-doctor-sales',
  standalone: true,
  imports: [CommonModule, ReportPageComponent, SelectComponent, TakaPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Doctor-wise sales"
      subtitle="Doctor ranking, breakdown, and monthly sales trend"
      searchPlaceholder="Search doctor name or speciality..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="doctor-sales-report"
      trackByKey="doctorId"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Hospital"
          placeholder="All hospitals"
          [allowEmpty]="true"
          [options]="hospitalOptions()"
          [value]="selectedHospital()"
          (valueChange)="onHospitalChange($event)"
        />
      </div>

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

      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Breakdown"
          [options]="groupByOptions"
          [value]="groupBy()"
          (valueChange)="onGroupByChange($event)"
        />
      </div>

      @if (trend().length > 0) {
        <section reportExtra class="trend-card" aria-label="Monthly sales trend">
          <div class="trend-card__header">Monthly trend</div>
          <div class="trend-bars">
            @for (item of trend(); track item.month) {
              <div class="trend-row">
                <span class="trend-row__month">{{ item.month }}</span>
                <div class="trend-row__track">
                  <div
                    class="trend-row__fill"
                    [style.width.%]="getTrendPercent(item.salesValue)"
                  ></div>
                </div>
                <span class="trend-row__meta">
                  {{ item.caseCount }} cases · {{ item.quantity }} pcs ·
                  <strong>{{ item.salesValue | taka }}</strong>
                </span>
              </div>
            }
          </div>
        </section>
      }
    </app-report-page>

    <ng-template #rankTpl let-row>
      <span class="rank-badge">#{{ row.rank }}</span>
    </ng-template>

    <ng-template #doctorTpl let-row>
      <div class="doctor-cell">
        <span class="doctor-cell__name">{{ row.title ? row.title + ' ' : '' }}{{ row.doctorName }}</span>
        @if (row.speciality) {
          <span class="doctor-cell__sub">{{ row.speciality }}</span>
        }
      </div>
    </ng-template>

    <ng-template #breakdownTpl let-row>
      <div class="breakdown-list">
        @for (item of getTopBreakdown(row); track $index) {
          <span class="breakdown-chip">{{ item }}</span>
        }
        @if ((row.breakdown?.length ?? 0) === 0) {
          <span class="text-muted">—</span>
        }
      </div>
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 200px;
      flex: 0 0 auto;
    }

    .report-filter-slot--sm {
      width: 155px;
    }

    .trend-card {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
    }

    .trend-card__header {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .trend-bars {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .trend-row {
      display: grid;
      grid-template-columns: 76px 1fr auto;
      align-items: center;
      gap: var(--space-3);
      font-size: 13px;
      font-variant-numeric: tabular-nums;
    }

    .trend-row__month {
      font-weight: 500;
      color: var(--color-ink);
    }

    .trend-row__track {
      height: 8px;
      background-color: var(--color-page);
      border-radius: var(--radius);
      overflow: hidden;
    }

    .trend-row__fill {
      height: 100%;
      background-color: var(--color-accent);
      border-radius: var(--radius);
    }

    .trend-row__meta {
      color: var(--color-muted);
      text-align: right;
      white-space: nowrap;
    }

    .trend-row__meta strong {
      color: var(--color-ink);
    }

    .rank-badge {
      font-weight: 600;
      color: var(--color-accent);
      font-variant-numeric: tabular-nums;
    }

    .doctor-cell {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .doctor-cell__name {
      font-weight: 500;
      color: var(--color-ink);
    }

    .doctor-cell__sub {
      font-size: 12px;
      color: var(--color-muted);
    }

    .breakdown-list {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }

    .breakdown-chip {
      display: inline-block;
      padding: 2px 6px;
      font-size: 11px;
      background-color: var(--color-page);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius);
      color: var(--color-ink);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }

    .text-muted {
      color: var(--color-muted);
    }

    @media (max-width: 767px) {
      .report-filter-slot,
      .report-filter-slot--sm {
        width: 100%;
        flex: 1 1 100%;
      }

      .trend-row {
        grid-template-columns: 70px 1fr;
      }

      .trend-row__meta {
        grid-column: 1 / -1;
        text-align: left;
      }
    }
  `],
})
export class DoctorSalesComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly hospitalService = inject(HospitalService);
  private readonly productService = inject(ProductService);
  private readonly uiService = inject(UiService);

  @ViewChild('rankTpl', { static: true })
  rankTpl!: NonNullable<DataTableColumn<DoctorSalesItem>['cellTemplate']>;

  @ViewChild('doctorTpl', { static: true })
  doctorTpl!: NonNullable<DataTableColumn<DoctorSalesItem>['cellTemplate']>;

  @ViewChild('breakdownTpl', { static: true })
  breakdownTpl!: NonNullable<DataTableColumn<DoctorSalesItem>['cellTemplate']>;

  readonly groupByOptions = GROUP_BY_OPTIONS;
  readonly hospitalOptions = signal<SelectOption<string>[]>([]);
  readonly productOptions = signal<SelectOption<string>[]>([]);
  readonly selectedHospital = signal('');
  readonly selectedProduct = signal('');
  readonly groupBy = signal<DoctorSalesGroupBy>('hospital');
  readonly loading = signal(false);
  readonly result = signal<DoctorSalesResult | null>(null);
  readonly sortBy = signal('rank');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('asc');

  private latestQuery: ReportQueryState | null = null;

  readonly trend = computed(() => this.result()?.trend ?? []);

  readonly maxTrendSales = computed(() =>
    Math.max(1, ...this.trend().map((t) => t.salesValue)),
  );

  readonly totals = computed<ReportTotalItem[]>(() => {
    const t = this.result()?.totals;
    if (!t) {
      return [];
    }
    return [
      { label: 'Doctors', value: String(t.totalDoctors) },
      { label: 'Cases', value: String(t.totalCases) },
      { label: 'Stents / items', value: String(t.totalQuantity) },
      { label: 'Sales value', value: formatTaka(t.totalSalesValue) },
      { label: 'Office amount', value: formatTaka(t.totalOfficeAmount), tone: 'positive' },
    ];
  });

  readonly columns = computed<DataTableColumn<DoctorSalesItem>[]>(() => [
    { key: 'rank', label: 'Rank', sortable: true, cellTemplate: this.rankTpl, width: '70px' },
    { key: 'doctorName', label: 'Doctor', sortable: true, cellTemplate: this.doctorTpl },
    { key: 'caseCount', label: 'Cases', type: 'number', sortable: true },
    { key: 'quantity', label: 'Items', type: 'number', sortable: true },
    { key: 'salesValue', label: 'Sales value', type: 'money', sortable: true },
    { key: 'officeAmount', label: 'Office amount', type: 'money', sortable: true, hideOnMobile: true },
    {
      key: 'breakdown',
      label:
        this.groupBy() === 'product'
          ? 'By product'
          : this.groupBy() === 'month'
            ? 'By month'
            : 'By hospital',
      cellTemplate: this.breakdownTpl,
      hideOnMobile: true,
    },
  ]);

  ngOnInit(): void {
    this.hospitalService
      .getAllHospitals({ isActive: true, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.hospitalOptions.set(
            (res.data ?? []).map((h) => ({
              label: h.shortName ? `${h.name} (${h.shortName})` : h.name,
              value: h._id,
            })),
          );
        },
      });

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
  }

  onQueryChange(query: ReportQueryState): void {
    this.latestQuery = query;
    this.sortBy.set(query.sortBy || 'rank');
    this.sortOrder.set(query.sortOrder);
    this.loadReport();
  }

  onHospitalChange(value: string): void {
    this.selectedHospital.set(value);
    this.resetPageAndLoad();
  }

  onProductChange(value: string): void {
    this.selectedProduct.set(value);
    this.resetPageAndLoad();
  }

  onGroupByChange(value: string): void {
    this.groupBy.set((value as DoctorSalesGroupBy) || 'hospital');
    this.resetPageAndLoad();
  }

  getTrendPercent(salesValue: number): number {
    return Math.round((salesValue / this.maxTrendSales()) * 100);
  }

  getTopBreakdown(row: DoctorSalesItem): string[] {
    if (this.groupBy() === 'product') {
      return (row.byProduct ?? []).slice(0, 3).map((p: DoctorSalesBreakdownByProduct) =>
        `${p.productName}: ${p.quantity}`,
      );
    }
    if (this.groupBy() === 'month') {
      return (row.byMonth ?? []).slice(0, 3).map((m: DoctorSalesBreakdownByMonth) =>
        `${m.month}: ${m.caseCount}c (${formatTaka(m.salesValue)})`,
      );
    }
    return (row.byHospital ?? []).slice(0, 3).map((h: DoctorSalesBreakdownByHospital) =>
      `${h.shortName || h.hospitalName}: ${h.caseCount}c`,
    );
  }

  private resetPageAndLoad(): void {
    if (this.latestQuery) {
      this.latestQuery = { ...this.latestQuery, page: 1 };
    }
    this.loadReport();
  }

  private loadReport(): void {
    if (!this.latestQuery) {
      return;
    }
    this.loading.set(true);
    this.reportService
      .getDoctorSales({
        from: this.latestQuery.from || undefined,
        to: this.latestQuery.to || undefined,
        hospital: this.selectedHospital() || undefined,
        product: this.selectedProduct() || undefined,
        groupBy: this.groupBy(),
        search: this.latestQuery.search || undefined,
        sortBy: this.latestQuery.sortBy || undefined,
        sortOrder: this.latestQuery.sortOrder || undefined,
        page: this.latestQuery.page,
        pageSize: this.latestQuery.pageSize,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success && res.data) {
            this.result.set(res.data);
          }
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load doctor sales report');
        },
      });
  }
}
