import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  ArrowDownUp,
  LucideAngularModule,
  Plus,
  QrCode,
  Receipt,
  RefreshCw,
} from 'lucide-angular';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { formatDateDMY, formatTaka } from '../../core/utils/money.util';
import {
  DashboardCharts,
  DashboardDetailQuery,
  DashboardSummary,
  MonthlyCashFlowPoint,
  MonthlySalesProfitPoint,
} from '../../interfaces/common/dashboard.interface';
import { PermissionService } from '../../services/core/permission.service';
import { DashboardService } from '../../services/common/dashboard.service';
import { ButtonComponent } from '../../shared/ui/button/button.component';
import { EmptyStateComponent } from '../../shared/ui/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/ui/page-header/page-header.component';
import { CashChartComponent } from './charts/cash-chart.component';
import { SalesProfitChartComponent } from './charts/sales-profit-chart.component';

interface KpiMetric {
  id: string;
  label: string;
  value: string;
  subtext: string;
  tone?: 'default' | 'positive' | 'danger' | 'warning';
  detailQuery?: DashboardDetailQuery;
}

const ENDPOINT_ROUTE_MAP: Record<string, string> = {
  '/report-other/sales-analysis': '/reports/sales-analysis',
  '/report-hospital/supply-summary': '/reports/hospital-supply',
  '/report-doctor/doctor-sales': '/reports/doctor-sales',
  '/report-stock/stock': '/reports/stock-report',
  '/report-stock/expiry': '/reports/expiry-report',
  '/report-stock/low-stock': '/reports/low-stock',
  '/ledger/receivable-aging': '/money/aging',
  '/ledger/payable-summary': '/money/aging',
  '/report-other/expenses': '/reports/expense-report',
  '/report-cash/account-balances': '/reports/account-balances',
  '/report-cash/cash-flow': '/reports/cash-flow',
  '/report-profit/profit-loss': '/reports/profit-loss',
};

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    RouterLink,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    EmptyStateComponent,
    SalesProfitChartComponent,
    CashChartComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly dashboardService = inject(DashboardService);
  private readonly permissionService = inject(PermissionService);
  private readonly router = inject(Router);

  readonly canSeeProfit = computed(() => this.permissionService.canSeeProfit());
  readonly canSeeBank = computed(() => this.permissionService.canSeeBank());

  readonly plusIcon = Plus;
  readonly receiptIcon = Receipt;
  readonly cashIcon = ArrowDownUp;
  readonly scanIcon = QrCode;
  readonly refreshIcon = RefreshCw;

  readonly loading = signal(true);
  readonly error = signal('');
  readonly summary = signal<DashboardSummary | null>(null);
  readonly charts = signal<DashboardCharts | null>(null);

  readonly subtitle = computed(() => {
    const s = this.summary();
    if (!s) {
      return 'Key figures, expiring lots, dues, and monthly summaries.';
    }
    const asOf = formatDateDMY(s.asOfDate) || s.asOfDate;
    const within60 = s.alerts.expirySummary?.days60?.count ?? 0;
    if (within60 > 0) {
      return `As of ${asOf} · ${within60} ${within60 === 1 ? 'lot expires' : 'lots expire'} within 60 days`;
    }
    if (s.alerts.expiringLotsCount > 0) {
      const n = s.alerts.expiringLotsCount;
      return `As of ${asOf} · ${n} ${n === 1 ? 'lot' : 'lots'} expiring or expired`;
    }
    return `As of ${asOf} · No lots expiring soon`;
  });

  readonly kpiMetrics = computed<KpiMetric[]>(() => {
    const s = this.summary();
    if (!s) {
      return [];
    }

    const metrics: KpiMetric[] = [];

    if (this.canSeeBank() && s.cashAndBank) {
      const accCount = s.cashAndBank.accounts.length;
      metrics.push({
        id: 'cash-bank',
        label: 'Cash and banks',
        value: formatTaka(s.cashAndBank.totalBalance),
        subtext: `${accCount} ${accCount === 1 ? 'account' : 'accounts'}`,
        detailQuery: s.cashAndBank.detailQuery,
      });
    }

    metrics.push({
      id: 'sales-month',
      label: 'Sales this month',
      value: formatTaka(s.sales.thisMonth.amount),
      subtext: `Today ${formatTaka(s.sales.today.amount)} (${s.sales.thisMonth.quantity} qty)`,
      detailQuery: s.sales.thisMonth.detailQuery,
    });

    if (this.canSeeProfit() && s.profit) {
      const net = s.profit.netProfit;
      const netSign = net > 0 ? '+' : '';
      metrics.push({
        id: 'gross-profit',
        label: 'Gross profit',
        value: formatTaka(s.profit.grossProfit),
        subtext: `Net ${netSign}${formatTaka(net)}`,
        tone: net < 0 ? 'danger' : 'default',
        detailQuery: s.profit.detailQuery,
      });
    }

    metrics.push({
      id: 'receivable',
      label: 'Receivable',
      value: formatTaka(s.receivableAndPayable.receivableTotal),
      subtext: `${s.receivableAndPayable.receivablePartiesCount} parties`,
      detailQuery: s.receivableAndPayable.receivableDetailQuery,
    });

    metrics.push({
      id: 'payable',
      label: 'Payable',
      value: formatTaka(s.receivableAndPayable.payableTotal),
      subtext: `${s.receivableAndPayable.payablePartiesCount} parties`,
      detailQuery: s.receivableAndPayable.payableDetailQuery,
    });

    metrics.push({
      id: 'stock-value',
      label: s.stockInHand.value !== undefined ? 'Stock value' : 'Stock in hand',
      value:
        s.stockInHand.value !== undefined
          ? formatTaka(s.stockInHand.value)
          : `${s.stockInHand.totalQty} units`,
      subtext: `${s.stockInHand.count} products · ${s.stockInHand.totalQty} units`,
      detailQuery: s.stockInHand.detailQuery,
    });

    return metrics;
  });

  readonly expiryAlertsText = computed(() => {
    const s = this.summary();
    if (!s) {
      return '';
    }
    const within60 = s.alerts.expirySummary?.days60?.count ?? 0;
    const expired = s.alerts.expirySummary?.expired?.count ?? 0;
    if (within60 > 0) {
      return `${within60} ${within60 === 1 ? 'lot expires' : 'lots expire'} within 60 days`;
    }
    if (expired > 0) {
      return `${expired} ${expired === 1 ? 'lot is' : 'lots are'} already expired`;
    }
    if (s.alerts.expiringLotsCount > 0) {
      const n = s.alerts.expiringLotsCount;
      return `${n} ${n === 1 ? 'lot' : 'lots'} expiring within 90 days`;
    }
    return 'No lots expiring within 90 days';
  });

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading.set(true);
    this.error.set('');

    forkJoin({
      summary: this.dashboardService.getSummary({ topLimit: 5 }).pipe(
        catchError((err) => {
          this.error.set(
            err?.error?.message || 'Could not load dashboard summary.',
          );
          return of(null);
        }),
      ),
      charts: this.dashboardService
        .getCharts({ months: 6 })
        .pipe(catchError(() => of(null))),
    }).subscribe(({ summary, charts }) => {
      if (summary?.success && summary.data) {
        this.summary.set(summary.data);
      } else if (!this.error()) {
        this.error.set('Could not load dashboard summary.');
      }

      if (charts?.success && charts.data) {
        this.charts.set(charts.data);
      }

      this.loading.set(false);
    });
  }

  openDetail(detailQuery?: DashboardDetailQuery): void {
    if (!detailQuery) {
      return;
    }
    const route = ENDPOINT_ROUTE_MAP[detailQuery.endpoint];
    if (!route) {
      return;
    }
    const queryParams: Record<string, string> = {};
    if (detailQuery.filter) {
      for (const [key, val] of Object.entries(detailQuery.filter)) {
        if (val !== undefined && val !== null && val !== '') {
          queryParams[key] = String(val);
        }
      }
    }
    if (detailQuery.endpoint === '/ledger/receivable-aging') {
      queryParams['tab'] = 'receivable';
    } else if (detailQuery.endpoint === '/ledger/payable-summary') {
      queryParams['tab'] = 'payable';
    }
    void this.router.navigate([route], { queryParams });
  }

  onSalesChartClick(point: MonthlySalesProfitPoint): void {
    this.openDetail(point.detailQuery);
  }

  onCashChartClick(point: MonthlyCashFlowPoint): void {
    this.openDetail(point.detailQuery);
  }

  formatMoney(value: number | undefined | null): string {
    return formatTaka(value ?? 0);
  }
}
