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
  HospitalSupplyBreakdownByMonth,
  HospitalSupplyBreakdownByProduct,
  HospitalSupplyGroupBy,
  HospitalSupplySummaryItem,
  HospitalSupplySummaryResult,
} from '../../../interfaces/common/report.interface';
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

const GROUP_BY_OPTIONS: SelectOption<HospitalSupplyGroupBy>[] = [
  { label: 'By product', value: 'product' },
  { label: 'By month', value: 'month' },
];

@Component({
  selector: 'app-hospital-supply',
  standalone: true,
  imports: [CommonModule, ReportPageComponent, SelectComponent, TakaPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Hospital supply & sales summary"
      subtitle="Ranking of hospitals by supply value, billing, collections, and due"
      searchPlaceholder="Search hospital name..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="result()?.pagination ?? null"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="hospital-supply-summary"
      trackByKey="hospitalId"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Breakdown"
          [options]="groupByOptions"
          [value]="groupBy()"
          (valueChange)="onGroupByChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #rankTpl let-row>
      <span class="rank-badge">#{{ row.rank }}</span>
    </ng-template>

    <ng-template #dueTpl let-row>
      <span [class.text-danger]="row.due > 0">{{ row.due | taka }}</span>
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
      width: 170px;
      flex: 0 0 auto;
    }

    .rank-badge {
      font-weight: 600;
      color: var(--color-accent);
      font-variant-numeric: tabular-nums;
    }

    .text-danger {
      color: var(--color-danger);
      font-weight: 500;
    }

    .text-muted {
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

    @media (max-width: 767px) {
      .report-filter-slot {
        width: 100%;
        flex: 1 1 100%;
      }
    }
  `],
})
export class HospitalSupplyComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('rankTpl', { static: true })
  rankTpl!: NonNullable<DataTableColumn<HospitalSupplySummaryItem>['cellTemplate']>;

  @ViewChild('dueTpl', { static: true })
  dueTpl!: NonNullable<DataTableColumn<HospitalSupplySummaryItem>['cellTemplate']>;

  @ViewChild('breakdownTpl', { static: true })
  breakdownTpl!: NonNullable<DataTableColumn<HospitalSupplySummaryItem>['cellTemplate']>;

  readonly groupByOptions = GROUP_BY_OPTIONS;
  readonly groupBy = signal<HospitalSupplyGroupBy>('product');
  readonly loading = signal(false);
  readonly result = signal<HospitalSupplySummaryResult | null>(null);
  readonly sortBy = signal('rank');
  readonly sortOrder = signal<'asc' | 'desc' | ''>('asc');

  private latestQuery: ReportQueryState | null = null;

  readonly totals = computed<ReportTotalItem[]>(() => {
    const t = this.result()?.totals;
    if (!t) {
      return [];
    }
    return [
      { label: 'Hospitals', value: String(t.totalHospitals) },
      { label: 'Items supplied', value: String(t.totalQuantity) },
      { label: 'Supply value', value: formatTaka(t.totalValue) },
      { label: 'Billed', value: formatTaka(t.totalBilled) },
      { label: 'Collected', value: formatTaka(t.totalCollected), tone: 'positive' },
      { label: 'Due', value: formatTaka(t.totalDue), tone: t.totalDue > 0 ? 'danger' : 'default' },
    ];
  });

  readonly columns = computed<DataTableColumn<HospitalSupplySummaryItem>[]>(() => [
    { key: 'rank', label: 'Rank', sortable: true, cellTemplate: this.rankTpl, width: '70px' },
    { key: 'hospitalName', label: 'Hospital', sortable: true },
    { key: 'quantity', label: 'Items', type: 'number', sortable: true },
    { key: 'value', label: 'Value', type: 'money', sortable: true },
    { key: 'billed', label: 'Billed', type: 'money', sortable: true },
    { key: 'collected', label: 'Collected', type: 'money', sortable: true, hideOnMobile: true },
    { key: 'due', label: 'Due', type: 'money', sortable: true, cellTemplate: this.dueTpl },
    {
      key: 'breakdown',
      label: this.groupBy() === 'month' ? 'By month' : 'By product',
      cellTemplate: this.breakdownTpl,
      hideOnMobile: true,
    },
  ]);

  onQueryChange(query: ReportQueryState): void {
    this.latestQuery = query;
    this.sortBy.set(query.sortBy || 'rank');
    this.sortOrder.set(query.sortOrder);
    this.loadReport();
  }

  onGroupByChange(value: string): void {
    this.groupBy.set((value as HospitalSupplyGroupBy) || 'product');
    if (this.latestQuery) {
      this.latestQuery = { ...this.latestQuery, page: 1 };
    }
    this.loadReport();
  }

  getTopBreakdown(row: HospitalSupplySummaryItem): string[] {
    if (this.groupBy() === 'month') {
      return (row.byMonth ?? []).slice(0, 3).map((m: HospitalSupplyBreakdownByMonth) =>
        `${m.month}: ${m.quantity} (${formatTaka(m.value)})`,
      );
    }
    return (row.byProduct ?? []).slice(0, 3).map((p: HospitalSupplyBreakdownByProduct) =>
      `${p.productName}: ${p.quantity}`,
    );
  }

  private loadReport(): void {
    if (!this.latestQuery) {
      return;
    }
    this.loading.set(true);
    this.reportService
      .getHospitalSupplySummary({
        from: this.latestQuery.from || undefined,
        to: this.latestQuery.to || undefined,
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
          this.uiService.error(err?.error?.message ?? 'Failed to load hospital supply summary');
        },
      });
  }
}
