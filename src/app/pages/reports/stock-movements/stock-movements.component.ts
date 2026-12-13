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
  CountDifferencesReportResult,
  StockMovementsReportResult,
  WriteOffReturnKind,
  WriteOffsReturnsReportResult,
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
  TabItem,
  TabsComponent,
} from '../../../shared/ui';

type StockMovementsTab = 'movements' | 'count-differences' | 'write-offs-returns';

const TABS: TabItem[] = [
  { id: 'movements', label: 'Movement history' },
  { id: 'count-differences', label: 'Count differences' },
  { id: 'write-offs-returns', label: 'Write-offs & returns' },
];

const MOVEMENT_TYPE_OPTIONS: SelectOption<string>[] = [
  { label: 'In', value: 'in' },
  { label: 'Out', value: 'out' },
  { label: 'Adjustment', value: 'adjustment' },
  { label: 'Transfer in', value: 'transfer_in' },
  { label: 'Transfer out', value: 'transfer_out' },
  { label: 'Write-off', value: 'write_off' },
];

const RETURN_KIND_OPTIONS: SelectOption<WriteOffReturnKind>[] = [
  { label: 'All types', value: 'all' },
  { label: 'Write-offs', value: 'write-off' },
  { label: 'Purchase returns', value: 'purchase-return' },
  { label: 'Sales returns', value: 'sales-return' },
];

const ONLY_DIFF_OPTIONS: SelectOption<string>[] = [
  { label: 'Differences only', value: 'true' },
  { label: 'All counted lines', value: 'false' },
];

@Component({
  selector: 'app-stock-movements',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ReportPageComponent,
    SelectComponent,
    TabsComponent,
    BadgeComponent,
    TakaPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-report-page
      title="Stock movements, counts & write-offs"
      subtitle="Audit trail of stock movements, physical count variances, write-offs, and returns"
      searchPlaceholder="Search lot, product, ref no, or note..."
      [totals]="totals()"
      [columns]="columns()"
      [rows]="rows()"
      [loading]="loading()"
      [sortActive]="sortBy()"
      [sortDirection]="sortOrder()"
      [pagination]="pagination()"
      [exportDescriptor]="exportDescriptor()"
      [exportFilename]="exportFilename()"
      [trackByKey]="activeTab() === 'movements' ? '_id' : 'key'"
      (queryChange)="onQueryChange($event)"
    >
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

      @if (activeTab() !== 'count-differences') {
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
      }

      @if (activeTab() === 'movements') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Movement type"
            placeholder="All types"
            [allowEmpty]="true"
            [options]="movementTypeOptions"
            [value]="selectedMovementType()"
            (valueChange)="onMovementTypeChange($event)"
          />
        </div>
      }

      @if (activeTab() === 'count-differences') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Lines"
            [options]="onlyDiffOptions"
            [value]="onlyDifferences() ? 'true' : 'false'"
            (valueChange)="onOnlyDiffChange($event)"
          />
        </div>
      }

      @if (activeTab() === 'write-offs-returns') {
        <div reportFilters class="report-filter-slot report-filter-slot--sm">
          <app-select
            label="Kind"
            [options]="returnKindOptions"
            [value]="selectedKind()"
            (valueChange)="onKindChange($event)"
          />
        </div>
      }

      <div reportExtra class="sm-tabs-wrap">
        <app-tabs
          [tabs]="tabs"
          [activeTab]="activeTab()"
          (tabChange)="onTabChange($event)"
        />
      </div>
    </app-report-page>

    <ng-template #dateTpl let-row let-col="column">
      {{ row[col.key] ? (row[col.key] | date: 'dd MMM yyyy') : '—' }}
    </ng-template>

    <ng-template #typeTpl let-row let-col="column">
      <app-badge [tone]="badgeTone(row[col.key])">{{ row[col.key] }}</app-badge>
    </ng-template>

    <ng-template #diffTpl let-row>
      <span
        class="diff-num"
        [class.diff-num--neg]="row.difference < 0"
        [class.diff-num--pos]="row.difference > 0"
      >
        {{ row.difference > 0 ? '+' + row.difference : row.difference }}
      </span>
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

    .report-filter-slot--sm {
      width: 165px;
    }

    .sm-tabs-wrap {
      margin-bottom: 4px;
    }

    .diff-num {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }

    .diff-num--neg {
      color: var(--color-danger);
    }

    .diff-num--pos {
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
export class StockMovementsComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly reportService = inject(ReportService);
  private readonly productService = inject(ProductService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  @ViewChild('dateTpl', { static: true })
  dateTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('typeTpl', { static: true })
  typeTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('diffTpl', { static: true })
  diffTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  @ViewChild('moneyTpl', { static: true })
  moneyTpl!: NonNullable<DataTableColumn<Record<string, unknown>>['cellTemplate']>;

  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly tabs = TABS;
  readonly movementTypeOptions = MOVEMENT_TYPE_OPTIONS;
  readonly returnKindOptions = RETURN_KIND_OPTIONS;
  readonly onlyDiffOptions = ONLY_DIFF_OPTIONS;

  readonly activeTab = signal<StockMovementsTab>('movements');
  readonly selectedWarehouse = signal('');
  readonly selectedProduct = signal('');
  readonly selectedMovementType = signal('');
  readonly onlyDifferences = signal(true);
  readonly selectedKind = signal<WriteOffReturnKind>('all');

  readonly warehouseOptions = signal<SelectOption<string>[]>([]);
  readonly productOptions = signal<SelectOption<string>[]>([]);

  readonly loading = signal(false);
  readonly movementsResult = signal<StockMovementsReportResult | null>(null);
  readonly countDiffResult = signal<CountDifferencesReportResult | null>(null);
  readonly writeOffsResult = signal<WriteOffsReturnsReportResult | null>(null);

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

  readonly exportFilename = computed(() => {
    switch (this.activeTab()) {
      case 'count-differences':
        return 'stock-count-differences-report';
      case 'write-offs-returns':
        return 'write-offs-returns-report';
      default:
        return 'stock-movements-report';
    }
  });

  readonly rows = computed<Record<string, unknown>[]>(() => {
    switch (this.activeTab()) {
      case 'count-differences':
        return (this.countDiffResult()?.items ?? []) as unknown as Record<string, unknown>[];
      case 'write-offs-returns':
        return (this.writeOffsResult()?.items ?? []) as unknown as Record<string, unknown>[];
      default:
        return (this.movementsResult()?.items ?? []) as unknown as Record<string, unknown>[];
    }
  });

  readonly pagination = computed(() => {
    switch (this.activeTab()) {
      case 'count-differences':
        return toReportPagination(this.countDiffResult()?.pagination);
      case 'write-offs-returns':
        return toReportPagination(this.writeOffsResult()?.pagination);
      default:
        return toReportPagination(this.movementsResult()?.pagination);
    }
  });

  readonly exportDescriptor = computed(() => {
    switch (this.activeTab()) {
      case 'count-differences':
        return this.countDiffResult()?.export ?? null;
      case 'write-offs-returns':
        return this.writeOffsResult()?.export ?? null;
      default:
        return this.movementsResult()?.export ?? null;
    }
  });

  readonly totals = computed<ReportTotalItem[]>(() => {
    const showCost = this.canSeeCost();
    if (this.activeTab() === 'count-differences') {
      const res = this.countDiffResult();
      if (!res) return [];
      const items: ReportTotalItem[] = [
        { label: 'Counted lines', value: String(res.totals.totalLines) },
        { label: 'Shortage qty', value: String(res.totals.totalShortageQty), tone: 'danger' },
        { label: 'Excess qty', value: String(res.totals.totalExcessQty), tone: 'positive' },
        { label: 'Net difference', value: String(res.totals.netDifferenceQty) },
      ];
      if (showCost && res.totals.netDifferenceValue !== undefined) {
        items.push({
          label: 'Net diff value',
          value: formatTaka(res.totals.netDifferenceValue),
        });
      }
      return items;
    }
    if (this.activeTab() === 'write-offs-returns') {
      const res = this.writeOffsResult();
      if (!res) return [];
      const items: ReportTotalItem[] = [
        { label: 'Total lines', value: String(res.totals.totalLines) },
        { label: 'Total qty', value: String(res.totals.totalQuantity) },
        { label: 'Write-offs', value: String(res.totals.writeOffQty) },
        { label: 'Purchase returns', value: String(res.totals.purchaseReturnQty) },
        { label: 'Sales returns', value: String(res.totals.salesReturnQty) },
      ];
      if (showCost && res.totals.totalAmount !== undefined) {
        items.push({ label: 'Total amount', value: formatTaka(res.totals.totalAmount) });
      }
      return items;
    }
    const res = this.movementsResult();
    if (!res) return [];
    return [
      { label: 'Movements', value: String(res.totals.totalMovements) },
      { label: 'Total in', value: String(res.totals.totalIn), tone: 'positive' },
      { label: 'Total out', value: String(res.totals.totalOut), tone: 'warning' },
      { label: 'Net qty', value: String(res.totals.netQuantity) },
    ];
  });

  readonly columns = computed<DataTableColumn<Record<string, unknown>>[]>(() => {
    const showCost = this.canSeeCost();
    if (this.activeTab() === 'count-differences') {
      const cols: DataTableColumn<Record<string, unknown>>[] = [
        { key: 'countNo', label: 'Count No', sortable: true },
        { key: 'startedAt', label: 'Date', sortable: true, cellTemplate: this.dateTpl },
        { key: 'warehouseName', label: 'Warehouse', sortable: true },
        { key: 'lotNumber', label: 'Lot No', sortable: true },
        { key: 'productName', label: 'Product', sortable: true },
        { key: 'sizeLabel', label: 'Size', sortable: true },
        { key: 'systemQty', label: 'System', type: 'number', sortable: true },
        { key: 'countedQty', label: 'Counted', type: 'number', sortable: true },
        { key: 'difference', label: 'Diff', type: 'number', sortable: true, cellTemplate: this.diffTpl },
      ];
      if (showCost) {
        cols.push({
          key: 'differenceValue',
          label: 'Diff value',
          type: 'money',
          sortable: true,
          cellTemplate: this.moneyTpl,
        });
      }
      return cols;
    }

    if (this.activeTab() === 'write-offs-returns') {
      const cols: DataTableColumn<Record<string, unknown>>[] = [
        { key: 'kind', label: 'Type', sortable: true, cellTemplate: this.typeTpl },
        { key: 'documentNo', label: 'Doc No', sortable: true },
        { key: 'date', label: 'Date', sortable: true, cellTemplate: this.dateTpl },
        { key: 'partyName', label: 'Party / Context', sortable: true },
        { key: 'lotNumber', label: 'Lot No', sortable: true },
        { key: 'productName', label: 'Product', sortable: true },
        { key: 'sizeLabel', label: 'Size', sortable: true },
        { key: 'quantity', label: 'Qty', type: 'number', sortable: true },
      ];
      if (showCost) {
        cols.push({
          key: 'amount',
          label: 'Amount',
          type: 'money',
          sortable: true,
          cellTemplate: this.moneyTpl,
        });
      }
      cols.push({ key: 'reason', label: 'Reason' });
      return cols;
    }

    return [
      { key: 'date', label: 'Date', sortable: true, cellTemplate: this.dateTpl },
      { key: 'type', label: 'Type', sortable: true, cellTemplate: this.typeTpl },
      { key: 'lotNumber', label: 'Lot No', sortable: true },
      { key: 'productName', label: 'Product', sortable: true },
      { key: 'sizeLabel', label: 'Size', sortable: true },
      { key: 'warehouseName', label: 'Warehouse', sortable: true },
      { key: 'quantity', label: 'Qty', type: 'number', sortable: true },
      { key: 'refNo', label: 'Ref No', sortable: true },
      { key: 'note', label: 'Note' },
    ];
  });

  ngOnInit(): void {
    this.setupService
      .getWarehouses({ isActive: true })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.warehouseOptions.set((res.data ?? []).map((w) => ({ label: w.name, value: w._id })));
        },
      });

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
  }

  badgeTone(val: unknown): 'positive' | 'warning' | 'danger' | 'neutral' {
    const s = String(val ?? '').toLowerCase();
    if (s === 'in' || s === 'transfer_in' || s === 'sales-return') return 'positive';
    if (s === 'write_off' || s === 'write-off') return 'danger';
    if (s === 'out' || s === 'transfer_out' || s === 'purchase-return') return 'warning';
    return 'neutral';
  }

  onTabChange(tabId: string): void {
    this.activeTab.set(tabId as StockMovementsTab);
    this.sortBy.set('');
    this.sortOrder.set('');
    this.lastQuery = { ...this.lastQuery, page: 1, sortBy: '', sortOrder: '' };
    this.fetchReport();
  }

  onWarehouseChange(value: string): void {
    this.selectedWarehouse.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onProductChange(value: string): void {
    this.selectedProduct.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onMovementTypeChange(value: string): void {
    this.selectedMovementType.set(value);
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onOnlyDiffChange(value: string): void {
    this.onlyDifferences.set(value !== 'false');
    this.lastQuery = { ...this.lastQuery, page: 1 };
    this.fetchReport();
  }

  onKindChange(value: string): void {
    this.selectedKind.set((value as WriteOffReturnKind) || 'all');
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
    const base = {
      from: this.lastQuery.from || undefined,
      to: this.lastQuery.to || undefined,
      search: this.lastQuery.search || undefined,
      sortBy: this.lastQuery.sortBy || undefined,
      sortOrder: (this.lastQuery.sortOrder || undefined) as 'asc' | 'desc' | undefined,
      page: this.lastQuery.page,
      pageSize: this.lastQuery.pageSize,
      warehouse: this.selectedWarehouse() || undefined,
    };

    if (this.activeTab() === 'count-differences') {
      this.reportService
        .getCountDifferencesReport({
          ...base,
          onlyDifferences: this.onlyDifferences(),
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.countDiffResult.set(res.data ?? null);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
            this.uiService.error(err?.error?.message ?? 'Failed to load count differences report');
          },
        });
      return;
    }

    if (this.activeTab() === 'write-offs-returns') {
      this.reportService
        .getWriteOffsReturnsReport({
          ...base,
          kind: this.selectedKind(),
          product: this.selectedProduct() || undefined,
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (res) => {
            this.writeOffsResult.set(res.data ?? null);
            this.loading.set(false);
          },
          error: (err) => {
            this.loading.set(false);
            this.uiService.error(err?.error?.message ?? 'Failed to load write-offs & returns report');
          },
        });
      return;
    }

    this.reportService
      .getStockMovementsReport({
        ...base,
        product: this.selectedProduct() || undefined,
        type: this.selectedMovementType() || undefined,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.movementsResult.set(res.data ?? null);
          this.loading.set(false);
        },
        error: (err) => {
          this.loading.set(false);
          this.uiService.error(err?.error?.message ?? 'Failed to load stock movements report');
        },
      });
  }
}
