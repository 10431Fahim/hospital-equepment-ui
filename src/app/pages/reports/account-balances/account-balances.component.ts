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
import { RouterLink } from '@angular/router';
import { formatTaka } from '../../../core/utils/money.util';
import {
  AccountBalanceReportItem,
  AccountBalancesResult,
  CashAccountKind,
} from '../../../interfaces/common/report.interface';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
} from '../../../shared/ui';

@Component({
  selector: 'app-account-balances',
  standalone: true,
  imports: [CommonModule, RouterLink, ReportPageComponent, BadgeComponent, TakaPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Account balances"
      subtitle="Cash, bank, and mobile account balances as of the selected end date"
      defaultPreset="today"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.accounts ?? []"
      [loading]="loading()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="account-balances-report"
      trackByKey="accountId"
      emptyTitle="No accounts found"
      emptyMessage="No cash, bank, or mobile accounts are configured."
      (queryChange)="onQueryChange($event)"
    >
      <div reportExtra class="ab-links" aria-label="Related cash and aging links">
        <span class="ab-links__label">Related:</span>
        <a routerLink="/money/aging" class="ab-link">Receivable &amp; payable aging</a>
        <a routerLink="/reports/cash-flow" class="ab-link">Cash flow</a>
        <a routerLink="/money/statements" class="ab-link">Account statements</a>
        <a routerLink="/money/reconciliation" class="ab-link">Reconciliation</a>
      </div>
    </app-report-page>

    <ng-template #nameTpl let-row>
      <div class="acc-cell">
        <span class="acc-cell__name">{{ row.name }}</span>
        @if (row.bankName || row.accountNumber) {
          <span class="acc-cell__sub">
            {{ row.bankName }}{{ row.bankName && row.accountNumber ? ' · ' : '' }}{{ row.accountNumber }}
          </span>
        }
      </div>
    </ng-template>

    <ng-template #kindTpl let-row>
      <app-badge [tone]="kindTone(row.kind)">{{ kindLabel(row.kind) }}</app-badge>
    </ng-template>

    <ng-template #statusTpl let-row>
      <app-badge [tone]="row.isActive === false ? 'neutral' : 'positive'">
        {{ row.isActive === false ? 'Inactive' : 'Active' }}
      </app-badge>
    </ng-template>

    <ng-template #balanceTpl let-row>
      <span class="balance-val" [class.balance-val--negative]="row.balance < 0">
        {{ row.balance | taka }}
      </span>
    </ng-template>
  `,
  styles: [`
    .ab-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      font-size: 13px;
    }

    .ab-links__label {
      color: var(--color-muted);
      font-weight: 500;
    }

    .ab-link {
      color: var(--color-accent);
      text-decoration: none;
      font-weight: 500;
    }

    .ab-link:hover {
      text-decoration: underline;
    }

    .acc-cell {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .acc-cell__name {
      font-weight: 500;
      color: var(--color-ink);
    }

    .acc-cell__sub {
      font-size: 12px;
      color: var(--color-muted);
    }

    .balance-val {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      color: var(--color-ink);
    }

    .balance-val--negative {
      color: var(--color-danger);
    }
  `],
})
export class AccountBalancesComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('nameTpl', { static: true })
  nameTpl!: NonNullable<DataTableColumn<AccountBalanceReportItem>['cellTemplate']>;

  @ViewChild('kindTpl', { static: true })
  kindTpl!: NonNullable<DataTableColumn<AccountBalanceReportItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<AccountBalanceReportItem>['cellTemplate']>;

  @ViewChild('balanceTpl', { static: true })
  balanceTpl!: NonNullable<DataTableColumn<AccountBalanceReportItem>['cellTemplate']>;

  readonly loading = signal(false);
  readonly result = signal<AccountBalancesResult | null>(null);

  readonly totals = computed<ReportTotalItem[]>(() => {
    const res = this.result();
    if (!res) {
      return [];
    }
    return [
      { label: 'Cash in hand', value: formatTaka(res.summaryByKind.cash) },
      { label: 'Bank accounts', value: formatTaka(res.summaryByKind.bank) },
      { label: 'Mobile banking', value: formatTaka(res.summaryByKind.mobile) },
      {
        label: 'Total balance',
        value: formatTaka(res.totalBalance),
        tone: res.totalBalance < 0 ? 'danger' : 'default',
      },
    ];
  });

  readonly columns = computed<DataTableColumn<AccountBalanceReportItem>[]>(() => [
    { key: 'name', label: 'Account', cellTemplate: this.nameTpl },
    { key: 'kind', label: 'Type', cellTemplate: this.kindTpl },
    { key: 'isActive', label: 'Status', cellTemplate: this.statusTpl },
    { key: 'balance', label: 'Balance', type: 'money', cellTemplate: this.balanceTpl },
  ]);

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
    this.loading.set(true);
    this.reportService
      .getAccountBalances(query.to || undefined)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.result.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message ?? 'Failed to load account balances report',
          );
        },
      });
  }
}
