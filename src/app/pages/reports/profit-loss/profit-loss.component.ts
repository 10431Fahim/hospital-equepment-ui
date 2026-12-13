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
  ProfitLossCompareMode,
  ProfitLossPeriodEntry,
  ProfitLossResult,
  ProfitLossStatement,
  ReportExportColumn,
  ReportExportDescriptor,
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

type WaterfallRowKind = 'item' | 'deduction' | 'expense' | 'subtotal' | 'total';

interface WaterfallRow {
  key: string;
  label: string;
  note?: string;
  kind: WaterfallRowKind;
  isProfitLine?: boolean;
  current: number;
  previous?: number;
  variance?: number;
  ytd?: number;
  [monthKey: string]: unknown;
}

const COMPARE_OPTIONS: SelectOption<ProfitLossCompareMode>[] = [
  { label: 'Month by month', value: 'month-by-month' },
  { label: 'Previous period', value: 'previous-period' },
  { label: 'No comparison', value: 'none' },
];

const YTD_OPTIONS: SelectOption<'yes' | 'no'>[] = [
  { label: 'Include YTD', value: 'yes' },
  { label: 'Hide YTD', value: 'no' },
];

function formatSignedTaka(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '—';
  }
  const rounded = Math.round(value);
  if (rounded > 0) {
    return `+${formatTaka(rounded)}`;
  }
  return formatTaka(rounded);
}

@Component({
  selector: 'app-profit-loss',
  standalone: true,
  imports: [CommonModule, ReportPageComponent, SelectComponent],
  templateUrl: './profit-loss.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    .report-filter-slot {
      width: 175px;
      flex: 0 0 auto;
    }

    .report-filter-slot--sm {
      width: 145px;
    }

    .pl-warning {
      padding: 10px 14px;
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-warning);
      border-radius: var(--radius-sm);
      color: var(--color-ink);
      font-size: 13px;
    }

    .pl-line {
      display: flex;
      align-items: baseline;
      gap: 8px;
      color: var(--color-ink);
    }

    .pl-line--indent {
      padding-left: 16px;
      color: var(--color-muted);
    }

    .pl-line--subtotal,
    .pl-line--total {
      font-weight: 600;
      color: var(--color-ink);
    }

    .pl-line__note {
      font-size: 12px;
      color: var(--color-muted);
      font-weight: 400;
    }

    .pl-amount {
      font-variant-numeric: tabular-nums;
      color: var(--color-ink);
    }

    .pl-amount--bold {
      font-weight: 600;
    }

    .pl-amount--negative {
      color: var(--color-danger);
    }
  `],
})
export class ProfitLossComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('lineTpl', { static: true })
  lineTpl!: NonNullable<DataTableColumn<WaterfallRow>['cellTemplate']>;

  @ViewChild('currentTpl', { static: true })
  currentTpl!: NonNullable<DataTableColumn<WaterfallRow>['cellTemplate']>;

  @ViewChild('previousTpl', { static: true })
  previousTpl!: NonNullable<DataTableColumn<WaterfallRow>['cellTemplate']>;

  @ViewChild('varianceTpl', { static: true })
  varianceTpl!: NonNullable<DataTableColumn<WaterfallRow>['cellTemplate']>;

  @ViewChild('ytdTpl', { static: true })
  ytdTpl!: NonNullable<DataTableColumn<WaterfallRow>['cellTemplate']>;

  @ViewChild('monthTpl', { static: true })
  monthTpl!: NonNullable<DataTableColumn<WaterfallRow>['cellTemplate']>;

  readonly compareOptions = COMPARE_OPTIONS;
  readonly ytdOptions = YTD_OPTIONS;

  readonly loading = signal(false);
  readonly result = signal<ProfitLossResult | null>(null);
  readonly compareMode = signal<ProfitLossCompareMode>('month-by-month');
  readonly includeYtd = signal(true);
  private lastQuery: ReportQueryState | null = null;

  readonly warningCount = computed(() => this.result()?.current.casesWithoutCostCount ?? 0);

  readonly totals = computed<ReportTotalItem[]>(() => {
    const cur = this.result()?.current;
    if (!cur) {
      return [];
    }
    return [
      { label: 'Sales (gross)', value: formatTaka(cur.salesGross) },
      { label: 'Net sales', value: formatTaka(cur.netSales) },
      {
        label: 'Gross profit',
        value: formatSignedTaka(cur.grossProfit),
        sublabel: `${cur.grossMarginPercent.toFixed(1)}% margin`,
        tone: cur.grossProfit < 0 ? 'danger' : 'default',
      },
      {
        label: 'Contribution',
        value: formatSignedTaka(cur.contribution),
        tone: cur.contribution < 0 ? 'danger' : 'default',
      },
      {
        label: cur.netProfit < 0 ? 'Net loss' : 'Net profit',
        value: formatSignedTaka(cur.netProfit),
        sublabel: `${cur.netMarginPercent.toFixed(1)}% margin`,
        tone: cur.netProfit < 0 ? 'danger' : 'default',
      },
    ];
  });

  readonly monthEntries = computed<ProfitLossPeriodEntry[]>(() => {
    const res = this.result();
    if (!res || res.compare !== 'month-by-month') {
      return [];
    }
    return res.months ?? [];
  });

  readonly columns = computed<DataTableColumn<WaterfallRow>[]>(() => {
    const res = this.result();
    const cols: DataTableColumn<WaterfallRow>[] = [
      { key: 'label', label: 'Line item', cellTemplate: this.lineTpl },
      {
        key: 'current',
        label: 'Selected period',
        align: 'right',
        cellTemplate: this.currentTpl,
      },
    ];

    if (res?.compare === 'previous-period' && res.previous) {
      cols.push(
        {
          key: 'previous',
          label: 'Previous period',
          align: 'right',
          cellTemplate: this.previousTpl,
        },
        {
          key: 'variance',
          label: 'Change',
          align: 'right',
          cellTemplate: this.varianceTpl,
        },
      );
    }

    for (const month of this.monthEntries()) {
      cols.push({
        key: `month_${month.key}`,
        label: month.label,
        align: 'right',
        cellTemplate: this.monthTpl,
      });
    }

    if (res?.ytd) {
      cols.push({
        key: 'ytd',
        label: 'Year to date',
        align: 'right',
        cellTemplate: this.ytdTpl,
      });
    }

    return cols;
  });

  readonly waterfallRows = computed<WaterfallRow[]>(() => {
    const res = this.result();
    if (!res) {
      return [];
    }

    const cur = res.current;
    const prev = res.previous;
    const ytd = res.ytd?.statement;
    const months = this.monthEntries();

    const makeRow = (
      key: string,
      label: string,
      kind: WaterfallRowKind,
      getter: (s: ProfitLossStatement) => number,
      options?: { note?: string; isProfitLine?: boolean; negate?: boolean },
    ): WaterfallRow => {
      const sign = options?.negate ? -1 : 1;
      const curVal = sign * getter(cur);
      const prevVal = prev ? sign * getter(prev) : undefined;
      const row: WaterfallRow = {
        key,
        label,
        note: options?.note,
        kind,
        isProfitLine: options?.isProfitLine ?? false,
        current: curVal,
        ...(prevVal !== undefined
          ? { previous: prevVal, variance: curVal - prevVal }
          : {}),
        ...(ytd ? { ytd: sign * getter(ytd) } : {}),
      };
      for (const m of months) {
        row[`month_${m.key}`] = sign * getter(m.statement);
      }
      return row;
    };

    // Collect all expense category names across current, previous, months, and YTD
    const expenseCategories = new Map<string, string>();
    const collectExpenses = (s?: ProfitLossStatement) => {
      if (!s) return;
      for (const line of s.expensesByCategory) {
        if (!expenseCategories.has(line.categoryId)) {
          expenseCategories.set(line.categoryId, line.categoryName);
        }
      }
    };
    collectExpenses(cur);
    collectExpenses(prev);
    collectExpenses(ytd);
    for (const m of months) {
      collectExpenses(m.statement);
    }

    const getExpenseAmount = (s: ProfitLossStatement, categoryId: string): number =>
      s.expensesByCategory.find((e) => e.categoryId === categoryId)?.amount ?? 0;

    const rows: WaterfallRow[] = [
      makeRow('salesGross', 'Sales (gross)', 'item', (s) => s.salesGross, {
        note: `${cur.caseCount} cases`,
      }),
      makeRow('doctorDiscount', 'Less: Discounts', 'deduction', (s) => s.doctorDiscount, {
        negate: true,
      }),
      makeRow(
        'patientPartyLess',
        'Less: Patient party less',
        'deduction',
        (s) => s.patientPartyLess,
        { negate: true },
      ),
      makeRow(
        'hospitalCharges',
        'Less: Hospital charges',
        'deduction',
        (s) => s.hospitalCharges,
        { negate: true },
      ),
      makeRow('netSales', 'Net sales', 'subtotal', (s) => s.netSales),
      makeRow(
        'costOfItemsSold',
        'Less: Cost of items sold',
        'deduction',
        (s) => s.costOfItemsSold,
        { negate: true },
      ),
      makeRow('grossProfit', 'Gross profit', 'subtotal', (s) => s.grossProfit, {
        isProfitLine: true,
        note: `${cur.grossMarginPercent.toFixed(1)}%`,
      }),
      makeRow('doctorPay', 'Less: Doctor pay', 'deduction', (s) => s.doctorPay, {
        negate: true,
      }),
      makeRow(
        'technicianPay',
        'Less: Technician pay',
        'deduction',
        (s) => s.technicianPay,
        { negate: true },
      ),
      makeRow('contribution', 'Contribution', 'subtotal', (s) => s.contribution, {
        isProfitLine: true,
      }),
    ];

    for (const [catId, catName] of expenseCategories.entries()) {
      rows.push(
        makeRow(
          `exp_${catId}`,
          catName,
          'expense',
          (s) => getExpenseAmount(s, catId),
          { negate: true },
        ),
      );
    }

    const hasWriteOffs =
      cur.writeOffLoss > 0 ||
      (prev?.writeOffLoss ?? 0) > 0 ||
      (ytd?.writeOffLoss ?? 0) > 0 ||
      months.some((m) => m.statement.writeOffLoss > 0);
    if (hasWriteOffs) {
      rows.push(
        makeRow('writeOffLoss', 'Stock write-off loss', 'expense', (s) => s.writeOffLoss, {
          negate: true,
        }),
      );
    }

    rows.push(
      makeRow(
        'totalExpenses',
        'Less: Total expenses',
        'deduction',
        (s) => s.totalExpenses + s.writeOffLoss,
        { negate: true },
      ),
      makeRow('netProfit', 'Net profit or loss', 'total', (s) => s.netProfit, {
        isProfitLine: true,
        note: `${cur.netMarginPercent.toFixed(1)}%`,
      }),
    );

    return rows;
  });

  readonly exportDescriptor = computed<ReportExportDescriptor | null>(() => {
    const res = this.result();
    const rows = this.waterfallRows();
    if (!res || rows.length === 0) {
      return null;
    }

    const exportCols: ReportExportColumn[] = this.columns().map((c) => ({
      key: c.key,
      label: c.label,
      type: c.key === 'label' ? 'text' : 'currency',
      align: c.key === 'label' ? 'left' : 'right',
    }));

    return {
      title: 'Profit and Loss Statement',
      subtitle: `${res.range.from.slice(0, 10)} to ${res.range.to.slice(0, 10)}`,
      columns: exportCols,
      rows: rows.map((row) => {
        const out: Record<string, unknown> = { label: row.label };
        for (const col of exportCols) {
          if (col.key !== 'label') {
            out[col.key] = row[col.key] ?? 0;
          }
        }
        return out;
      }),
    };
  });

  onQueryChange(query: ReportQueryState): void {
    this.lastQuery = query;
    this.loadReport(query);
  }

  onCompareChange(value: string): void {
    this.compareMode.set((value as ProfitLossCompareMode) || 'month-by-month');
    if (this.lastQuery) {
      this.loadReport(this.lastQuery);
    }
  }

  onYtdChange(value: string): void {
    this.includeYtd.set(value !== 'no');
    if (this.lastQuery) {
      this.loadReport(this.lastQuery);
    }
  }

  formatRowAmount(row: WaterfallRow, value: unknown): string {
    const num = typeof value === 'number' ? value : Number(value);
    if (Number.isNaN(num)) {
      return '—';
    }
    if (row.isProfitLine) {
      return formatSignedTaka(num);
    }
    return formatTaka(num);
  }

  formatSignedAmount(value: unknown): string {
    const num = typeof value === 'number' ? value : Number(value);
    return formatSignedTaka(Number.isNaN(num) ? null : num);
  }

  isNegativeProfit(row: WaterfallRow, value: unknown): boolean {
    const num = typeof value === 'number' ? value : Number(value);
    return !Number.isNaN(num) && row.isProfitLine === true && num < 0;
  }

  private loadReport(query: ReportQueryState): void {
    this.loading.set(true);
    this.reportService
      .getProfitLoss({
        from: query.from || undefined,
        to: query.to || undefined,
        compare: this.compareMode(),
        ytd: this.includeYtd(),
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
            err?.error?.message ?? 'Failed to load profit and loss report',
          );
        },
      });
  }
}
