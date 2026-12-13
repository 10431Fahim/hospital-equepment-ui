import { CommonModule, DatePipe } from '@angular/common';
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
  ExpiryReportItem,
  ExpiryReportResult,
  ExpiryWindowFilter,
  toReportPagination,
} from '../../../interfaces/common/report.interface';
import { PermissionService } from '../../../services/common/permission.service';
import { ProductService } from '../../../services/common/product.service';
import { ReportService } from '../../../services/common/report.service';
import { SetupService } from '../../../services/common/setup.service';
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

const WINDOW_OPTIONS: SelectOption<ExpiryWindowFilter>[] = [
  { label: 'All (expired + ≤ 90d)', value: 'all' },
  { label: 'Already expired', value: 'expired' },
  { label: 'Expiring in 30 days', value: '30' },
  { label: 'Expiring in 60 days', value: '60' },
  { label: 'Expiring in 90 days', value: '90' },
];

@Component({
  selector: 'app-expiry-report',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReportPageComponent,
    SelectComponent,
    BadgeComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Expiry report"
      subtitle="Expired lots and lots expiring within 30, 60, or 90 days"
      defaultPreset="today"
      searchPlaceholder="Search lot, product, or warehouse..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="result()?.items ?? []"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="result()?.export ?? null"
      exportFilename="expiry-report"
      trackByKey="lotId"
      emptyTitle="No expiring lots"
      emptyMessage="No lots match the selected expiry window."
      (queryChange)="onQueryChange($event)"
    >
      <div reportFilters class="report-filter-slot">
        <app-select
          label="Expiry window"
          [options]="windowOptions"
          [value]="selectedWindow()"
          (valueChange)="onWindowChange($event)"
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

      <div reportFilters class="report-filter-slot">
        <app-select
          label="Warehouse"
          placeholder="All warehouses"
          [allowEmpty]="true"
          [options]="warehouseOptions()"
          [value]="selectedWarehouse()"
          (valueChange)="onWarehouseChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #expiryDateTpl let-row>
      {{ row.expiryDate | date: 'dd MMM yyyy' }}
    </ng-template>

    <ng-template #windowTpl let-row>
      <app-badge [tone]="windowTone(row.window)">
        {{ windowLabel(row.window) }}
      </app-badge>
    </ng-template>

    <ng-template #daysTpl let-row>
      @if (row.window === 'expired') {
        <span class="exp-danger">{{ row.daysExpired }}d ago</span>
      } @else {
        <span>{{ row.daysRemaining }}d left</span>
      }
    </ng-template>

    <ng-template #moneyTpl let-row let-col="column">
      {{ row[col.key] !== undefined && row[col.key] !== null ? (row[col.key] | taka) : '—' }}
    </ng-template>
  `,
  styles: [`
    .report-filter-slot {
      width: 195px;
      flex: 0 0 auto;
    }

    .exp-danger {
      color: var(--color-danger);
      font-weight: 600;
    }

    @media (max-width: 767px) {
      .report-filter-slot {
        width: 100%;
      }
    }
  `],
})
export class ExpiryReportComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  @ViewChild('expiryDateTpl', { static: true })
  expiryDateTpl!: NonNullable<DataTableColumn<ExpiryReportItem>['cellTemplate']>;

  @ViewChild('windowTpl', { static: true })
  windowTpl!: NonNullable<DataTableColumn<ExpiryReportItem>['cellTemplate']>;

  @ViewChild('daysTpl', { static: true })
  daysTpl!: NonNullable<DataTableColumn<ExpiryReportItem>['cellTemplate']>;

  @ViewChild('moneyTpl', { static: true })
  moneyTpl!: NonNullable<DataTableColumn<ExpiryReportItem>['cellTemplate']>;

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly windowOptions = WINDOW_OPTIONS;

  readonly selectedWindow = signal<ExpiryWindowFilter>('all');
  readonly selectedProduct = signal('');
  readonly selectedWarehouse = signal('');
  readonly productOptions = signal<SelectOption<string>[]>([]);
  readonly warehouseOptions = signal<SelectOption<string>[]>([]);

  readonly loading = signal(false);
  readonly result = signal<ExpiryReportResult | null>(null);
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
    preset: 'today',
  };

  readonly pagination = computed(() => toReportPagination(this.result()?.pagination));

  readonly totals = computed<ReportTotalItem[]>(() => {
    const res = this.result();
    if (!res) return [];
    const s = res.summary;
    const items: ReportTotalItem[] = [
      {
        label: 'Expired',
        value: `${s.expired.count} lots (${s.expired.totalQty} pcs)`,
        tone: s.expired.count > 0 ? 'danger' : 'default',
      },
      {
        label: 'Within 30 days',
        value: `${s.days30.count} lots (${s.days30.totalQty} pcs)`,
        tone: s.days30.count > 0 ? 'warning' : 'default',
      },
      {
        label: '31–60 days',
        value: `${s.days60.count} lots (${s.days60.totalQty} pcs)`,
      },
      {
        label: '61–90 days',
        value: `${s.days90.count} lots (${s.days90.totalQty} pcs)`,
      },
    ];
    if (this.canSeeCost() && res.totals.totalStockValue !== undefined) {
      items.push({
        label: 'Filtered value',
        value: formatTaka(res.totals.totalStockValue),
      });
    }
    return items;
  });

  readonly columns = computed<DataTableColumn<ExpiryReportItem>[]>(() => {
    const cols: DataTableColumn<ExpiryReportItem>[] = [
      { key: 'lotNumber', label: 'Lot No', sortable: true },
      { key: 'productName', label: 'Product', sortable: true },
      { key: 'sizeLabel', label: 'Size', sortable: true },
      { key: 'warehouseName', label: 'Warehouse', sortable: true },
      { key: 'expiryDate', label: 'Expiry date', sortable: true, cellTemplate: this.expiryDateTpl },
      { key: 'window', label: 'Status', sortable: true, cellTemplate: this.windowTpl },
      { key: 'daysRemaining', label: 'Remaining', cellTemplate: this.daysTpl },
      { key: 'currentQty', label: 'Qty', type: 'number', sortable: true },
    ];
    if (this.canSeeCost()) {
      cols.push(
        { key: 'landedUnitCost', label: 'Unit cost', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
        { key: 'stockValue', label: 'Stock value', type: 'money', sortable: true, cellTemplate: this.moneyTpl },
      );
    }
    return cols;
  });

  ngOnInit(): void {
    this.productService
      .getAllProducts({ isActive: true, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.productOptions.set(
            (res.data ?? []).map((p) => ({ label: p.name, value: p._id })),
          );
        },
      });

    this.setupService
      .getWarehouses({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.warehouseOptions.set((res.data ?? []).map((w) => ({ label: w.name, value: w._id })));
        },
      });
  }

  windowTone(w: ExpiryReportItem['window']): 'danger' | 'warning' | 'neutral' {
    if (w === 'expired') return 'danger';
    if (w === '30' || w === '60') return 'warning';
    return 'neutral';
  }

  windowLabel(w: ExpiryReportItem['window']): string {
    return w === 'expired' ? 'Expired' : `${w} days`;
  }

  onWindowChange(value: string): void {
    this.selectedWindow.set((value as ExpiryWindowFilter) || 'all');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onProductChange(value: string): void {
    this.selectedProduct.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onWarehouseChange(value: string): void {
    this.selectedWarehouse.set(value);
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
    this.reportService
      .getExpiryReport({
        window: this.selectedWindow(),
        asOfDate: this.lastQuery.to || undefined,
        search: this.lastQuery.search || undefined,
        sortBy: this.lastQuery.sortBy || undefined,
        sortOrder: (this.lastQuery.sortOrder || undefined) as 'asc' | 'desc' | undefined,
        page: this.lastQuery.page,
        pageSize: this.lastQuery.pageSize,
        product: this.selectedProduct() || undefined,
        warehouse: this.selectedWarehouse() || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.result.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load expiry report');
        },
      });
  }
}
