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
  ExpenseReportGroupBy,
  ExpenseReportResult,
  ExpenseReportRow,
  ReportPagination,
} from '../../../interfaces/common/report.interface';
import { AccountService } from '../../../services/common/account.service';
import { ExpenseService } from '../../../services/common/expense.service';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  DataTableColumn,
  InputComponent,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
  SelectComponent,
  SelectOption,
} from '../../../shared/ui';

const GROUP_BY_OPTIONS: SelectOption<ExpenseReportGroupBy>[] = [
  { label: 'By category', value: 'category' },
  { label: 'By month', value: 'month' },
  { label: 'By account', value: 'account' },
  { label: 'Budget vs actual', value: 'budget-vs-actual' },
];

function currentYearMonth(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

@Component({
  selector: 'app-expense-report',
  standalone: true,
  imports: [
    CommonModule,
    ReportPageComponent,
    SelectComponent,
    InputComponent,
    BadgeComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Expense report"
      subtitle="Expenses by category, month, or account, and monthly budget vs actual comparison"
      searchPlaceholder="Search category, month, or account..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="expense-report"
      trackByKey="key"
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot report-filter-slot--sm">
        <app-select
          label="Group by"
          [options]="groupByOptions"
          [value]="groupBy()"
          (valueChange)="onGroupByChange($event)"
        />
      </div>

      @if (groupBy() === 'budget-vs-actual') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-input
            label="Month (YYYY-MM)"
            placeholder="2026-12"
            [value]="selectedMonth()"
            (valueChange)="onMonthChange($event)"
          />
        </div>
      } @else {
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

        <div reportFilters class="report-filter-slot">
          <app-select
            label="Account"
            placeholder="All accounts"
            [allowEmpty]="true"
            [options]="accountOptions()"
            [value]="selectedAccount()"
            (valueChange)="onAccountChange($event)"
          />
        </div>
      }
    </app-report-page>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '—' }}
    </ng-template>

    <ng-template #varianceTpl let-row>
      @if (row.variance !== undefined && row.variance !== null) {
        <span
          class="exp-var"
          [class.exp-var--over]="row.variance < 0"
          [class.exp-var--under]="row.variance >= 0"
        >
          {{ row.variance | taka }}
        </span>
      } @else {
        <span>—</span>
      }
    </ng-template>

    <ng-template #utilTpl let-row>
      @if (row.utilizationPercent !== undefined && row.utilizationPercent !== null) {
        <app-badge [tone]="row.utilizationPercent > 100 ? 'danger' : row.utilizationPercent >= 85 ? 'warning' : 'positive'">
          {{ row.utilizationPercent | number: '1.0-1' }}%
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
      width: 170px;
    }

    .exp-var {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }

    .exp-var--over {
      color: var(--color-danger);
    }

    .exp-var--under {
      color: var(--color-positive);
    }

    @media (max-width: 767px) {
      .report-filter-slot,
      .report-filter-slot--sm {
        width: 100%;
      }
    }
  `],
})
export class ExpenseReportComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly expenseService = inject(ExpenseService);
  private readonly accountService = inject(AccountService);
  private readonly uiService = inject(UiService);

  @ViewChild('moneyTpl', { static: true })
  moneyTpl!: NonNullable<DataTableColumn<ExpenseReportRow>['cellTemplate']>;

  @ViewChild('varianceTpl', { static: true })
  varianceTpl!: NonNullable<DataTableColumn<ExpenseReportRow>['cellTemplate']>;

  @ViewChild('utilTpl', { static: true })
  utilTpl!: NonNullable<DataTableColumn<ExpenseReportRow>['cellTemplate']>;

  readonly groupByOptions = GROUP_BY_OPTIONS;
  readonly groupBy = signal<ExpenseReportGroupBy>('category');
  readonly selectedMonth = signal(currentYearMonth());
  readonly selectedCategory = signal('');
  readonly selectedAccount = signal('');

  readonly categoryOptions = signal<SelectOption<string>[]>([]);
  readonly accountOptions = signal<SelectOption<string>[]>([]);

  readonly loading = signal(false);
  readonly result = signal<ExpenseReportResult | null>(null);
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

  readonly pagination = computed<ReportPagination | null>(() => {
    const res = this.result();
    if (!res) return null;
    return {
      page: res.page,
      pageSize: res.pageSize,
      totalCount: res.total,
      totalPages: res.totalPages,
    };
  });

  readonly totals = computed<ReportTotalItem[]>(() => {
    const res = this.result();
    if (!res) return [];
    if (res.groupBy === 'budget-vs-actual') {
      return [
        { label: 'Month', value: res.summary.month ?? this.selectedMonth() },
        { label: 'Total budget', value: formatTaka(res.summary.totalBudget ?? 0) },
        { label: 'Total actual', value: formatTaka(res.summary.totalActual ?? 0) },
        {
          label: 'Variance',
          value: formatTaka(res.summary.totalVariance ?? 0),
          tone: (res.summary.totalVariance ?? 0) < 0 ? 'danger' : 'positive',
        },
      ];
    }
    return [
      { label: 'Groups', value: String(res.summary.rowCount ?? 0) },
      { label: 'Entries', value: String(res.summary.expenseCount ?? 0) },
      { label: 'Total expenses', value: formatTaka(res.summary.totalAmount ?? 0) },
    ];
  });

  readonly columns = computed<DataTableColumn<ExpenseReportRow>[]>(() => {
    if (this.groupBy() === 'budget-vs-actual') {
      return [
        { key: 'categoryName', label: 'Category', sortable: true },
        { key: 'expenseCount', label: 'Entries', type: 'number', sortable: true },
        { key: 'budget', label: 'Budget', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'actual', label: 'Actual', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'variance', label: 'Variance', type: 'money', sortable: true, cellTemplate: this.varianceTpl },
        { key: 'utilizationPercent', label: 'Used %', sortable: true, cellTemplate: this.utilTpl },
      ];
    }

    return [
      { key: 'label', label: this.groupByLabel(), sortable: true },
      { key: 'expenseCount', label: 'Entries', type: 'number', sortable: true },
      { key: 'totalAmount', label: 'Total amount', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
    ];
  });

  ngOnInit(): void {
    this.expenseService
      .getAllCategories({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.categoryOptions.set((res.data ?? []).map((c) => ({ label: c.name, value: c._id })));
        },
      });

    this.accountService
      .getAllAccounts({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.accountOptions.set((res.data ?? []).map((a) => ({ label: a.name, value: a._id })));
        },
      });
  }

  private groupByLabel(): string {
    switch (this.groupBy()) {
      case 'month':
        return 'Month';
      case 'account':
        return 'Account';
      default:
        return 'Category';
    }
  }

  onGroupByChange(value: string): void {
    this.groupBy.set((value as ExpenseReportGroupBy) || 'category');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onMonthChange(value: string): void {
    this.selectedMonth.set(value.trim());
    if (/^\d{4}-\d{2}$/.test(value.trim())) {
      this.lastQuery = { ...this.lastQuery, page: 1 };
      this.fetchReport();
    }
  }

  onCategoryChange(value: string): void {
    this.selectedCategory.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onAccountChange(value: string): void {
    this.selectedAccount.set(value);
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
    const monthParam = /^\d{4}-\d{2}$/.test(this.selectedMonth())
      ? this.selectedMonth()
      : undefined;

    this.reportService
      .getExpensesReport({
        groupBy: this.groupBy(),
        month: this.groupBy() === 'budget-vs-actual' ? monthParam : undefined,
        from: this.lastQuery.from || undefined,
        to: this.lastQuery.to || undefined,
        search: this.lastQuery.search || undefined,
        sortBy: this.lastQuery.sortBy || undefined,
        sortOrder: (this.lastQuery.sortOrder || undefined) as 'asc' | 'desc' | undefined,
        page: this.lastQuery.page,
        pageSize: this.lastQuery.pageSize,
        categoryId: this.selectedCategory() || undefined,
        accountId: this.selectedAccount() || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.result.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load expense report');
        },
      });
  }
}
