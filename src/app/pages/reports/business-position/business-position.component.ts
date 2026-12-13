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
import { BusinessPositionResult } from '../../../interfaces/common/report.interface';
import { ReportService } from '../../../services/common/report.service';
import { UiService } from '../../../services/core/ui.service';
import {
  DataTableColumn,
  ReportPageComponent,
  ReportQueryState,
  ReportTotalItem,
} from '../../../shared/ui';

interface PositionRow {
  key: string;
  section: string;
  item: string;
  amount: number;
  kind: 'item' | 'subtotal' | 'total';
  isNet?: boolean;
  link?: string;
}

function formatSignedTaka(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '৳ 0';
  }
  const rounded = Math.round(value);
  return rounded > 0 ? `+${formatTaka(rounded)}` : formatTaka(rounded);
}

@Component({
  selector: 'app-business-position',
  standalone: true,
  imports: [CommonModule, RouterLink, ReportPageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Business position"
      subtitle="Management summary, not an audited balance sheet"
      defaultPreset="today"
      [showSearch]="false"
      [totals]="totals()"
      [columns]="columns()"
      [rows]="positionRows()"
      [loading]="loading()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="business-position-summary"
      trackByKey="key"
      emptyTitle="No position data"
      emptyMessage="Unable to calculate business position for the selected date."
      (queryChange)="onQueryChange($event)"
    >
      <div reportExtra class="bp-extra">
        <div class="bp-disclaimer" role="note">
          <strong>Management summary, not an audited balance sheet.</strong>
          @if (result()?.asOfDate; as asOf) {
            <span class="bp-disclaimer__date">As of {{ asOf.slice(0, 10) }}</span>
          }
        </div>

        <div class="bp-links" aria-label="Aging and cash detail links">
          <span class="bp-links__label">Drill down:</span>
          <a routerLink="/money/aging" class="bp-link">Receivable aging</a>
          <a routerLink="/money/aging" [queryParams]="{ tab: 'payable' }" class="bp-link">Payable aging</a>
          <a routerLink="/reports/account-balances" class="bp-link">Account balances</a>
          <a routerLink="/stock/lots" class="bp-link">Stock lots</a>
        </div>
      </div>
    </app-report-page>

    <ng-template #sectionTpl let-row>
      <span class="bp-section" [class.bp-strong]="row.kind !== 'item'">
        {{ row.section }}
      </span>
    </ng-template>

    <ng-template #itemTpl let-row>
      <div class="bp-item" [class.bp-strong]="row.kind !== 'item'">
        <span>{{ row.item }}</span>
        @if (row.link) {
          <a [routerLink]="row.link" class="bp-inline-link">View aging</a>
        }
      </div>
    </ng-template>

    <ng-template #amountTpl let-row>
      <span
        class="bp-amount"
        [class.bp-strong]="row.kind !== 'item'"
        [class.bp-negative]="row.isNet && row.amount < 0"
      >
        {{ row.isNet ? formatSigned(row.amount) : formatMoney(row.amount) }}
      </span>
    </ng-template>
  `,
  styles: [`
    .bp-extra {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .bp-disclaimer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      background-color: var(--color-surface);
      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-sm);
      font-size: 13px;
      color: var(--color-ink);
    }

    .bp-disclaimer__date {
      color: var(--color-muted);
      font-variant-numeric: tabular-nums;
    }

    .bp-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      font-size: 13px;
    }

    .bp-links__label {
      color: var(--color-muted);
      font-weight: 500;
    }

    .bp-link,
    .bp-inline-link {
      color: var(--color-accent);
      text-decoration: none;
      font-weight: 500;
    }

    .bp-inline-link {
      font-size: 12px;
      margin-left: 8px;
    }

    .bp-link:hover,
    .bp-inline-link:hover {
      text-decoration: underline;
    }

    .bp-section {
      color: var(--color-muted);
    }

    .bp-item {
      display: flex;
      align-items: baseline;
      color: var(--color-ink);
    }

    .bp-amount {
      font-variant-numeric: tabular-nums;
      color: var(--color-ink);
    }

    .bp-strong {
      font-weight: 600;
      color: var(--color-ink);
    }

    .bp-negative {
      color: var(--color-danger);
    }
  `],
})
export class BusinessPositionComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly uiService = inject(UiService);

  @ViewChild('sectionTpl', { static: true })
  sectionTpl!: NonNullable<DataTableColumn<PositionRow>['cellTemplate']>;

  @ViewChild('itemTpl', { static: true })
  itemTpl!: NonNullable<DataTableColumn<PositionRow>['cellTemplate']>;

  @ViewChild('amountTpl', { static: true })
  amountTpl!: NonNullable<DataTableColumn<PositionRow>['cellTemplate']>;

  readonly loading = signal(false);
  readonly result = signal<BusinessPositionResult | null>(null);

  readonly totals = computed<ReportTotalItem[]>(() => {
    const res = this.result();
    if (!res) {
      return [];
    }
    return [
      { label: 'Cash & bank', value: formatTaka(res.cashAndBank.totalCashAndBank) },
      { label: 'Receivables', value: formatTaka(res.receivables.totalReceivables) },
      { label: 'Stock value', value: formatTaka(res.stock.totalValue) },
      { label: 'Payables', value: formatTaka(res.payables.totalPayables) },
      {
        label: 'Net business position',
        value: formatSignedTaka(res.netBusinessPosition),
        tone: res.netBusinessPosition < 0 ? 'danger' : 'default',
      },
    ];
  });

  readonly columns = computed<DataTableColumn<PositionRow>[]>(() => [
    { key: 'section', label: 'Section', cellTemplate: this.sectionTpl, width: '160px' },
    { key: 'item', label: 'Item', cellTemplate: this.itemTpl },
    { key: 'amount', label: 'Amount', align: 'right', cellTemplate: this.amountTpl },
  ]);

  readonly positionRows = computed<PositionRow[]>(() => {
    const res = this.result();
    if (!res) {
      return [];
    }
    return [
      {
        key: 'cash',
        section: 'Cash & bank',
        item: 'Cash in hand',
        amount: res.cashAndBank.cashBalance,
        kind: 'item',
      },
      {
        key: 'bank',
        section: 'Cash & bank',
        item: 'Bank accounts',
        amount: res.cashAndBank.bankBalance,
        kind: 'item',
      },
      {
        key: 'mobile',
        section: 'Cash & bank',
        item: 'Mobile banking',
        amount: res.cashAndBank.mobileBalance,
        kind: 'item',
      },
      {
        key: 'cashTotal',
        section: 'Cash & bank',
        item: 'Total cash & bank',
        amount: res.cashAndBank.totalCashAndBank,
        kind: 'subtotal',
      },
      {
        key: 'receivables',
        section: 'Receivables',
        item: 'Hospital receivables',
        amount: res.receivables.hospitals,
        kind: 'item',
        link: '/money/aging',
      },
      {
        key: 'stock',
        section: 'Stock',
        item: `Stock value (${res.stock.lotCount} lots, ${res.stock.totalUnits} units)`,
        amount: res.stock.totalValue,
        kind: 'item',
      },
      {
        key: 'totalAssets',
        section: 'Assets',
        item: 'Total assets (cash + receivables + stock)',
        amount: res.totalAssets,
        kind: 'subtotal',
      },
      {
        key: 'supPayable',
        section: 'Payables',
        item: 'Supplier payables',
        amount: -res.payables.suppliers,
        kind: 'item',
        link: '/money/aging',
      },
      {
        key: 'docPayable',
        section: 'Payables',
        item: 'Doctor payables',
        amount: -res.payables.doctors,
        kind: 'item',
      },
      {
        key: 'techPayable',
        section: 'Payables',
        item: 'Technician payables',
        amount: -res.payables.technicians,
        kind: 'item',
      },
      {
        key: 'totalPayables',
        section: 'Payables',
        item: 'Total payables',
        amount: -res.totalLiabilities,
        kind: 'subtotal',
      },
      {
        key: 'netPosition',
        section: 'Summary',
        item: 'Net business position (management summary)',
        amount: res.netBusinessPosition,
        kind: 'total',
        isNet: true,
      },
    ];
  });

  formatMoney(value: number): string {
    return formatTaka(value);
  }

  formatSigned(value: number): string {
    return formatSignedTaka(value);
  }

  onQueryChange(query: ReportQueryState): void {
    this.loading.set(true);
    this.reportService
      .getBusinessPosition(query.to || undefined)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.result.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(
            err?.error?.message ?? 'Failed to load business position summary',
          );
        },
      });
  }
}
