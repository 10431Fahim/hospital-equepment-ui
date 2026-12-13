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
import { RouterLink } from '@angular/router';
import { formatTaka } from '../../../core/utils/money.util';
import {
  CashAccountKind,
  CashFlowAccountSummary,
  CashFlowReportResult,
} from '../../../interfaces/common/report.interface';
import { AccountService } from '../../../services/common/account.service';
import { ReportService } from '../../../services/common/report.service';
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
} from '../../../shared/ui';

function formatSignedTaka(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '৳ 0';
  }
  const rounded = Math.round(value);
  return rounded > 0 ? `+${formatTaka(rounded)}` : formatTaka(rounded);
}

@Component({
  selector: 'app-cash-flow',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReportPageComponent,
    SelectComponent,
    BadgeComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Cash flow"
      subtitle="Cash in and out by category, transfers, and opening/closing balance per account"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.accounts ?? []"
      [loading]="loading()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="cash-flow-report"
      trackByKey="accountId"
      emptyTitle="No cash flow data"
      emptyMessage="No posted transactions found for the selected period."
      (queryChange)="onQueryChange($event)"
    >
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

      <div reportExtra class="cf-extra">
        <div class="cf-links" aria-label="Related cash and aging reports">
          <span class="cf-links__label">Related:</span>
          <a routerLink="/money/aging" class="cf-link">Receivable &amp; payable aging</a>
          <a routerLink="/money/cash-book" class="cf-link">Daily cash book</a>
          <a routerLink="/money/statements" class="cf-link">Account statements</a>
          <a routerLink="/reports/account-balances" class="cf-link">Account balances</a>
        </div>

        @if (result(); as res) {
          <div class="cf-categories">
            <section class="cf-panel" aria-label="Cash in by category">
              <header class="cf-panel__header">
                <span class="cf-panel__title">Cash in by category</span>
                <span class="cf-panel__total">{{ res.totals.totalCashIn | taka }}</span>
              </header>
              @if (res.cashIn.length === 0) {
                <p class="cf-panel__empty">No cash in transactions in this period.</p>
              } @else {
                <div class="cf-panel__list">
                  @for (cat of res.cashIn; track cat.categoryId ?? cat.categoryName) {
                    <div class="cf-cat-row">
                      <span class="cf-cat-row__name">
                        {{ cat.categoryName }}
                        <span class="cf-cat-row__count">({{ cat.count }})</span>
                      </span>
                      <span class="cf-cat-row__amount">{{ cat.amount | taka }}</span>
                    </div>
                  }
                </div>
              }
            </section>

            <section class="cf-panel" aria-label="Cash out by category">
              <header class="cf-panel__header">
                <span class="cf-panel__title">Cash out by category</span>
                <span class="cf-panel__total">{{ res.totals.totalCashOut | taka }}</span>
              </header>
              @if (res.cashOut.length === 0) {
                <p class="cf-panel__empty">No cash out transactions in this period.</p>
              } @else {
                <div class="cf-panel__list">
                  @for (cat of res.cashOut; track cat.categoryId ?? cat.categoryName) {
                    <div class="cf-cat-row">
                      <span class="cf-cat-row__name">
                        {{ cat.categoryName }}
                        <span class="cf-cat-row__count">({{ cat.count }})</span>
                      </span>
                      <span class="cf-cat-row__amount">{{ cat.amount | taka }}</span>
                    </div>
                  }
                </div>
              }
            </section>
          </div>

          @if (res.transfers.count > 0) {
            <div class="cf-transfers-note">
              Internal transfers ({{ res.transfers.count }}):
              In {{ res.transfers.transferIn | taka }},
              Out {{ res.transfers.transferOut | taka }} — excluded from cash in/out totals.
            </div>
          }
        }
      </div>
    </app-report-page>

    <ng-template #kindTpl let-row>
      <app-badge [tone]="kindTone(row.kind)">{{ kindLabel(row.kind) }}</app-badge>
    </ng-template>

    <ng-template #closingTpl let-row>
      <span class="amount-num" [class.amount-num--negative]="row.closingBalance < 0">
        {{ row.closingBalance | taka }}
      </span>
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 210px;
      flex: 0 0 auto;
    }

    .cf-extra {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .cf-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      font-size: 13px;
    }

    .cf-links__label {
      color: var(--color-muted);
      font-weight: 500;
    }

    .cf-link {
      color: var(--color-accent);
      text-decoration: none;
      font-weight: 500;
    }

    .cf-link:hover {
      text-decoration: underline;
    }

    .cf-categories {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .cf-panel {
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: 12px 14px;
    }

    .cf-panel__header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding-bottom: 8px;
      margin-bottom: 8px;
      border-bottom: var(--border-width) solid var(--color-border);
    }

    .cf-panel__title {
      font-size: 13px;
      font-weight: 600;
      color: var(--color-ink);
    }

    .cf-panel__total {
      font-size: 14px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      color: var(--color-ink);
    }

    .cf-panel__empty {
      margin: 0;
      font-size: 13px;
      color: var(--color-muted);
    }

    .cf-panel__list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .cf-cat-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      font-size: 13px;
    }

    .cf-cat-row__name {
      color: var(--color-ink);
    }

    .cf-cat-row__count {
      color: var(--color-muted);
      font-size: 12px;
    }

    .cf-cat-row__amount {
      font-variant-numeric: tabular-nums;
      color: var(--color-ink);
    }

    .cf-transfers-note {
      padding: 8px 12px;
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-sm);
      font-size: 12px;
      color: var(--color-muted);
    }

    .amount-num {
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }

    .amount-num--negative {
      color: var(--color-danger);
    }

    @media (max-width: 768px) {
      .cf-categories {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class CashFlowComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly accountService = inject(AccountService);
  private readonly uiService = inject(UiService);

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<CashFlowAccountSummary>['cellTemplate']>;

  @ViewChild('closingTpl', { static: true })
  closingTpl!: NonNullable<DataTableColumn<CashFlowAccountSummary>['cellTemplate']>;

  readonly loading = signal(false);
  readonly result = signal<CashFlowReportResult | null>(null);
  readonly accountOptions = signal<SelectOption<string>[]>([]);
  readonly selectedAccount = signal('');
  private lastQuery: ReportQueryState | null = null;

  readonly totals = computed<ReportTotalItem[]>(() => {
    const t = this.result()?.totals;
    if (!t) {
      return [];
    }
    return [
      { label: 'Opening balance', value: formatTaka(t.openingBalance) },
      { label: 'Total cash in', value: formatTaka(t.totalCashIn), tone: 'positive' },
      { label: 'Total cash out', value: formatTaka(t.totalCashOut) },
      {
        label: 'Net cash flow',
        value: formatSignedTaka(t.netCashFlow),
        tone: t.netCashFlow < 0 ? 'danger' : 'default',
      },
      {
        label: 'Closing balance',
        value: formatTaka(t.closingBalance),
        tone: t.closingBalance < 0 ? 'danger' : 'default',
      },
    ];
  });

  readonly columns = computed<DataTableColumn<CashFlowAccountSummary>[]>(() => [
    { key: 'name', label: 'Account' },
    { key: 'kind', label: 'Type', cellTemplate: this.kindTpl },
    { key: 'openingBalance', label: 'Opening', type: 'money' },
    { key: 'cashIn', label: 'Cash in', type: 'money' },
    { key: 'cashOut', label: 'Cash out', type: 'money' },
    { key: 'transferIn', label: 'Transfer in', type: 'money' },
    { key: 'transferOut', label: 'Transfer out', type: 'money' },
    {
      key: 'closingBalance',
      label: 'Closing',
      type: 'money',
      cellTemplate: this.closingTpl,
    },
  ]);

  ngOnInit(): void {
    this.accountService
      .getAllAccounts({ page: 1, pageSize: 100 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          const items = res.data ?? [];
          this.accountOptions.set(
            items.map((a) => ({ label: a.name, value: a._id })),
          );
        },
      });
  }

  kindLabel(kind: CashAccountKind): string {
    switch (kind) {
      case 'cash':
        return 'Cash';
      case 'bank':
        return 'Bank';
      case 'mobile':
        return 'Mobile';
      default:
        return kind;
    }
  }

  kindTone(kind: CashAccountKind): 'neutral' | 'accent' | 'warning' {
    switch (kind) {
      case 'bank':
        return 'accent';
      case 'mobile':
        return 'warning';
      default:
        return 'neutral';
    }
  }

  onQueryChange(query: ReportQueryState): void {
    this.lastQuery = query;
    this.loadReport(query);
  }

  onAccountChange(value: string): void {
    this.selectedAccount.set(value || '');
    if (this.lastQuery) {
      this.loadReport(this.lastQuery);
    }
  }

  private loadReport(query: ReportQueryState): void {
    this.loading.set(true);
    this.reportService
      .getCashFlow({
        from: query.from || undefined,
        to: query.to || undefined,
        account: this.selectedAccount() || undefined,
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
            err?.error?.message ?? 'Failed to load cash flow report',
          );
        },
      });
  }
}
