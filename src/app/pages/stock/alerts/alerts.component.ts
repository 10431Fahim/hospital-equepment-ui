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
import { Router } from '@angular/router';
import { Boxes, LucideAngularModule, RefreshCw } from 'lucide-angular';
import { formatDateDMY } from '../../../core/utils/money.util';
import {
  StockAlertLotItem,
  StockAlertsData,
  StockLowStockItem,
} from '../../../interfaces/common/stock.interface';
import { StockInsightService } from '../../../services/common/stock-insight.service';
import { UiService } from '../../../services/core/ui.service';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  PageHeaderComponent,
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

export interface ExpiringAlertRow extends StockAlertLotItem {
  windowDays: number;
}

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    TabsComponent,
    DataTableComponent,
    BadgeComponent,
  ],
  templateUrl: './alerts.component.html',
  styleUrl: './alerts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly stockInsightService = inject(StockInsightService);
  private readonly uiService = inject(UiService);

  readonly BoxesIcon = Boxes;
  readonly RefreshCwIcon = RefreshCw;

  @ViewChild('expiringLotTpl', { static: true })
  expiringLotTpl!: NonNullable<
    DataTableColumn<ExpiringAlertRow>['cellTemplate']
  >;

  @ViewChild('expiringWindowTpl', { static: true })
  expiringWindowTpl!: NonNullable<
    DataTableColumn<ExpiringAlertRow>['cellTemplate']
  >;

  @ViewChild('expiredLotTpl', { static: true })
  expiredLotTpl!: NonNullable<
    DataTableColumn<StockAlertLotItem>['cellTemplate']
  >;

  @ViewChild('expiredDaysTpl', { static: true })
  expiredDaysTpl!: NonNullable<
    DataTableColumn<StockAlertLotItem>['cellTemplate']
  >;

  @ViewChild('lowStockDeficitTpl', { static: true })
  lowStockDeficitTpl!: NonNullable<
    DataTableColumn<StockLowStockItem>['cellTemplate']
  >;

  readonly alertsData = signal<StockAlertsData | null>(null);
  readonly loading = signal(false);
  readonly activeTab = signal<'expiring' | 'expired' | 'lowStock'>('expiring');

  readonly expiringRows = computed<ExpiringAlertRow[]>(() => {
    const buckets = this.alertsData()?.expiringSoon ?? [];
    return buckets.flatMap((b) =>
      b.lots.map((lot) => ({
        ...lot,
        windowDays: b.windowDays,
      })),
    );
  });

  readonly expiredRows = computed<StockAlertLotItem[]>(
    () => this.alertsData()?.expired ?? [],
  );

  readonly lowStockRows = computed<StockLowStockItem[]>(
    () => this.alertsData()?.lowStock ?? [],
  );

  readonly expiringCount = computed(
    () =>
      this.alertsData()?.summary?.expiringSoonCount ??
      this.expiringRows().length,
  );

  readonly expiredCount = computed(
    () =>
      this.alertsData()?.summary?.expiredCount ?? this.expiredRows().length,
  );

  readonly lowStockCount = computed(
    () =>
      this.alertsData()?.summary?.lowStockCount ?? this.lowStockRows().length,
  );

  readonly tabs = computed<TabItem[]>(() => [
    {
      id: 'expiring',
      label: 'Expiring in 30/60/90 days',
      count: this.expiringCount(),
    },
    {
      id: 'expired',
      label: 'Expired with stock',
      count: this.expiredCount(),
    },
    {
      id: 'lowStock',
      label: 'Below reorder level',
      count: this.lowStockCount(),
    },
  ]);

  expiringColumns: DataTableColumn<ExpiringAlertRow>[] = [];
  expiredColumns: DataTableColumn<StockAlertLotItem>[] = [];
  lowStockColumns: DataTableColumn<StockLowStockItem>[] = [];

  ngOnInit(): void {
    this.expiringColumns = [
      {
        key: 'product',
        label: 'Product',
        formatter: (row) => row.product?.name || '—',
      },
      {
        key: 'sizeLabel',
        label: 'Size',
        formatter: (row) => row.sizeLabel || row.variant?.sizeLabel || '—',
      },
      {
        key: 'lotNumber',
        label: 'Lot',
        cellTemplate: this.expiringLotTpl,
      },
      {
        key: 'warehouse',
        label: 'Warehouse',
        hideOnMobile: true,
        formatter: (row) => row.warehouse?.name || '—',
      },
      {
        key: 'expiry',
        label: 'Expiry',
        type: 'date',
        formatter: (row) => formatDateDMY(row.expiry),
      },
      {
        key: 'window',
        label: 'Remaining',
        cellTemplate: this.expiringWindowTpl,
      },
      {
        key: 'currentQty',
        label: 'Stock',
        type: 'number',
        align: 'right',
      },
    ];

    this.expiredColumns = [
      {
        key: 'product',
        label: 'Product',
        formatter: (row) => row.product?.name || '—',
      },
      {
        key: 'sizeLabel',
        label: 'Size',
        formatter: (row) => row.sizeLabel || row.variant?.sizeLabel || '—',
      },
      {
        key: 'lotNumber',
        label: 'Lot',
        cellTemplate: this.expiredLotTpl,
      },
      {
        key: 'warehouse',
        label: 'Warehouse',
        hideOnMobile: true,
        formatter: (row) => row.warehouse?.name || '—',
      },
      {
        key: 'expiry',
        label: 'Expiry',
        type: 'date',
        formatter: (row) => formatDateDMY(row.expiry),
      },
      {
        key: 'daysExpired',
        label: 'Expired',
        cellTemplate: this.expiredDaysTpl,
      },
      {
        key: 'currentQty',
        label: 'Stock',
        type: 'number',
        align: 'right',
      },
    ];

    this.lowStockColumns = [
      {
        key: 'product',
        label: 'Product',
        formatter: (row) => row.product?.name || '—',
      },
      {
        key: 'sizeLabel',
        label: 'Size',
        formatter: (row) => row.sizeLabel || row.variant?.sizeLabel || '—',
      },
      {
        key: 'availableQty',
        label: 'Available',
        type: 'number',
        align: 'right',
      },
      {
        key: 'reorderLevel',
        label: 'Reorder level',
        type: 'number',
        align: 'right',
      },
      {
        key: 'deficit',
        label: 'Short by',
        type: 'number',
        align: 'right',
        cellTemplate: this.lowStockDeficitTpl,
      },
    ];

    this.loadAlerts();
  }

  loadAlerts(): void {
    this.loading.set(true);
    this.stockInsightService
      .getAlerts()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.alertsData.set(res.data ?? null);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load stock alerts');
        },
      });
  }

  onTabChange(tabId: string): void {
    if (tabId === 'expiring' || tabId === 'expired' || tabId === 'lowStock') {
      this.activeTab.set(tabId);
    }
  }

  openLot(row: StockAlertLotItem): void {
    this.router.navigate(['/stock/lots'], {
      queryParams: { lot: row.lotId, search: row.lotNumber },
    });
  }

  openProductLots(row: StockLowStockItem): void {
    this.router.navigate(['/stock/lots'], {
      queryParams: { product: row.product?._id },
    });
  }

  openAllLots(): void {
    this.router.navigate(['/stock/lots']);
  }

  getExpiringTone(row: ExpiringAlertRow): BadgeTone {
    const days = row.daysRemaining ?? row.windowDays;
    if (days <= 30) {
      return 'danger';
    }
    return 'warning';
  }
}
