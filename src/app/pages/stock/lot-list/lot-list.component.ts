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
import { ActivatedRoute, Router } from '@angular/router';
import {
  BellRing,
  History,
  LucideAngularModule,
  Plus,
} from 'lucide-angular';
import { forkJoin } from 'rxjs';
import { formatDateDMY, formatTaka } from '../../../core/utils/money.util';
import { CategoryItem } from '../../../interfaces/common/category.interface';
import { ProductItem } from '../../../interfaces/common/product.interface';
import { WarehouseItem } from '../../../interfaces/common/setup.interface';
import {
  FilterLotsPayload,
  StockLotItem,
  StockPopulatedProduct,
  StockPopulatedVariant,
  StockPopulatedWarehouse,
} from '../../../interfaces/common/stock.interface';
import { CategoryService } from '../../../services/common/category.service';
import { ProductService } from '../../../services/common/product.service';
import { SetupService } from '../../../services/common/setup.service';
import { StockService } from '../../../services/common/stock.service';
import { PermissionService } from '../../../services/core/permission.service';
import { UiService } from '../../../services/core/ui.service';
import { TakaPipe } from '../../../shared/pipes/taka.pipe';
import {
  BadgeComponent,
  BadgeTone,
  ButtonComponent,
  DataTableColumn,
  DataTableComponent,
  FilterRowComponent,
  FilterRowState,
  FilterSelectConfig,
  PageChangeEvent,
  PageHeaderComponent,
  PaginationComponent,
} from '../../../shared/ui';

const MS_PER_DAY = 86_400_000;

@Component({
  selector: 'app-lot-list',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
    TakaPipe,
  ],
  templateUrl: './lot-list.component.html',
  styleUrl: './lot-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LotListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly stockService = inject(StockService);
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly setupService = inject(SetupService);
  private readonly permissionService = inject(PermissionService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly HistoryIcon = History;
  readonly BellRingIcon = BellRing;

  @ViewChild('lotTpl', { static: true })
  lotTpl!: NonNullable<DataTableColumn<StockLotItem>['cellTemplate']>;

  @ViewChild('expiryTpl', { static: true })
  expiryTpl!: NonNullable<DataTableColumn<StockLotItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<StockLotItem>['cellTemplate']>;

  readonly allLots = signal<StockLotItem[]>([]);
  readonly products = signal<ProductItem[]>([]);
  readonly categories = signal<CategoryItem[]>([]);
  readonly warehouses = signal<WarehouseItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);

  private search = '';
  private productFilter = '';
  private categoryFilter = '';
  private warehouseFilter = '';
  private expiryFilter = '';
  private stockFilter = '';
  private highlightedLotId = '';

  readonly initialSearch = signal('');
  readonly canSeeCost = computed(() => this.permissionService.canSeeCost());
  readonly canCreateOpening = computed(
    () =>
      this.permissionService.isOwner() &&
      this.permissionService.can('stock', 'create'),
  );

  private readonly productById = computed(() => {
    const map = new Map<string, ProductItem>();
    for (const p of this.products()) {
      map.set(p._id, p);
    }
    return map;
  });

  private readonly productTotalQty = computed(() => {
    const map = new Map<string, number>();
    for (const lot of this.allLots()) {
      const pid = this.getProductId(lot);
      if (pid) {
        map.set(pid, (map.get(pid) ?? 0) + (Number(lot.currentQty) || 0));
      }
    }
    return map;
  });

  readonly filteredLots = computed(() => {
    let list = this.allLots();

    if (this.highlightedLotId) {
      const exact = list.filter((l) => l._id === this.highlightedLotId);
      if (exact.length > 0) {
        list = exact;
      }
    }

    if (this.categoryFilter) {
      list = list.filter((lot) => {
        const pid = this.getProductId(lot);
        const prod = pid ? this.productById().get(pid) : undefined;
        const catId =
          typeof prod?.category === 'string'
            ? prod.category
            : prod?.category?._id;
        return catId === this.categoryFilter;
      });
    }

    if (this.expiryFilter) {
      const now = Date.now();
      list = list.filter((lot) => {
        const expStr = lot.lotFields?.expiryDate;
        if (!expStr) {
          return false;
        }
        const expMs = new Date(expStr).getTime();
        if (Number.isNaN(expMs)) {
          return false;
        }
        const diffDays = Math.ceil((expMs - now) / MS_PER_DAY);
        if (this.expiryFilter === 'expired') {
          return diffDays < 0 && (Number(lot.currentQty) || 0) > 0;
        }
        const days = Number(this.expiryFilter);
        return diffDays >= 0 && diffDays <= days && (Number(lot.currentQty) || 0) > 0;
      });
    }

    if (this.stockFilter === 'in_stock') {
      list = list.filter((lot) => (Number(lot.currentQty) || 0) > 0);
    } else if (this.stockFilter === 'low_stock') {
      list = list.filter((lot) => {
        const pid = this.getProductId(lot);
        const prod = pid ? this.productById().get(pid) : undefined;
        const reorder = Number(prod?.reorderLevel ?? 0);
        if (reorder <= 0) {
          return false;
        }
        const total = this.productTotalQty().get(pid) ?? 0;
        return total < reorder;
      });
    }

    if (this.search) {
      const term = this.search.toLowerCase();
      list = list.filter((lot) => {
        const lotNo = (lot.lotNumber ?? '').toLowerCase();
        const prodName = this.getProductName(lot).toLowerCase();
        const size = this.getSizeLabel(lot).toLowerCase();
        return (
          lotNo.includes(term) || prodName.includes(term) || size.includes(term)
        );
      });
    }

    return list;
  });

  readonly totalCount = computed(() => this.filteredLots().length);

  readonly pagedRows = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filteredLots().slice(start, start + this.pageSize());
  });

  readonly totalUnits = computed(() =>
    this.filteredLots().reduce((sum, l) => sum + (Number(l.currentQty) || 0), 0),
  );

  readonly totalStockValue = computed(() =>
    this.filteredLots().reduce((sum, l) => sum + this.getLotValue(l), 0),
  );

  readonly filterSelects = computed<FilterSelectConfig[]>(() => [
    {
      key: 'product',
      label: 'Product',
      placeholder: 'All products',
      value: this.productFilter,
      options: [...this.products()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((p) => ({ label: p.name, value: p._id })),
    },
    {
      key: 'category',
      label: 'Category',
      placeholder: 'All categories',
      value: this.categoryFilter,
      options: [...this.categories()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((c) => ({ label: c.name, value: c._id })),
    },
    {
      key: 'warehouse',
      label: 'Warehouse',
      placeholder: 'All warehouses',
      value: this.warehouseFilter,
      options: [...this.warehouses()]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((w) => ({ label: w.name, value: w._id })),
    },
    {
      key: 'expiry',
      label: 'Expiry',
      placeholder: 'Any expiry',
      value: this.expiryFilter,
      options: [
        { label: 'Expiring in 30 days', value: '30' },
        { label: 'Expiring in 60 days', value: '60' },
        { label: 'Expiring in 90 days', value: '90' },
        { label: 'Expired with stock', value: 'expired' },
      ],
    },
    {
      key: 'stock',
      label: 'Stock',
      placeholder: 'All lots',
      value: this.stockFilter,
      options: [
        { label: 'In stock only', value: 'in_stock' },
        { label: 'Low stock only', value: 'low_stock' },
      ],
    },
  ]);

  columns: DataTableColumn<StockLotItem>[] = [];

  ngOnInit(): void {
    this.columns = this.buildColumns();

    this.route.queryParams
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        this.highlightedLotId = params['lot'] || '';
        this.productFilter = params['product'] || '';
        const qSearch = params['search'] || '';
        if (qSearch) {
          this.search = qSearch;
          this.initialSearch.set(qSearch);
        }
        this.currentPage.set(1);
        this.loadLots();
      });

    this.loadLookups();
  }

  private buildColumns(): DataTableColumn<StockLotItem>[] {
    const base: DataTableColumn<StockLotItem>[] = [
      {
        key: 'product',
        label: 'Product',
        formatter: (row) => this.getProductName(row),
      },
      {
        key: 'variant',
        label: 'Size',
        formatter: (row) => this.getSizeLabel(row) || '—',
      },
      {
        key: 'lotNumber',
        label: 'Lot',
        cellTemplate: this.lotTpl,
      },
      {
        key: 'currentQty',
        label: 'Quantity',
        type: 'number',
        align: 'right',
      },
      {
        key: 'expiry',
        label: 'Expiry',
        cellTemplate: this.expiryTpl,
      },
      {
        key: 'warehouse',
        label: 'Warehouse',
        hideOnMobile: true,
        formatter: (row) => this.getWarehouseName(row) || '—',
      },
    ];

    if (this.canSeeCost()) {
      base.push(
        {
          key: 'unitCost',
          label: 'Unit cost',
          type: 'money',
          align: 'right',
          hideOnMobile: true,
          formatter: (row) => formatTaka(this.getUnitCost(row)),
        },
        {
          key: 'value',
          label: 'Value',
          type: 'money',
          align: 'right',
          formatter: (row) => formatTaka(this.getLotValue(row)),
        },
      );
    }

    base.push({
      key: 'actions',
      label: '',
      align: 'right',
      width: '90px',
      cellTemplate: this.actionsTpl,
    });

    return base;
  }

  private loadLookups(): void {
    forkJoin({
      products: this.productService.getAllProducts({ pageSize: 200 }),
      categories: this.categoryService.getAllCategories({ pageSize: 200 }),
      warehouses: this.setupService.getWarehouses({ pageSize: 100 }),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ products, categories, warehouses }) => {
          this.products.set(products.data ?? []);
          this.categories.set(categories.data ?? []);
          this.warehouses.set(warehouses.data ?? []);
        },
      });
  }

  loadLots(): void {
    this.loading.set(true);
    const filter: FilterLotsPayload = {
      page: 1,
      pageSize: 200,
    };
    if (this.productFilter) {
      filter.product = this.productFilter;
    }
    if (this.warehouseFilter) {
      filter.warehouse = this.warehouseFilter;
    }
    if (this.stockFilter === 'in_stock') {
      filter.onlyInStock = true;
    }

    this.stockService
      .getAllLots(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.allLots.set(res.data ?? []);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Failed to load stock lots');
        },
      });
  }

  onFiltersChanged(state: FilterRowState): void {
    this.highlightedLotId = '';
    this.search = state.search.trim();
    const prevProduct = this.productFilter;
    const prevWarehouse = this.warehouseFilter;

    this.productFilter = state.selectValues['product'] ?? '';
    this.categoryFilter = state.selectValues['category'] ?? '';
    this.warehouseFilter = state.selectValues['warehouse'] ?? '';
    this.expiryFilter = state.selectValues['expiry'] ?? '';
    this.stockFilter = state.selectValues['stock'] ?? '';
    this.currentPage.set(1);

    if (
      prevProduct !== this.productFilter ||
      prevWarehouse !== this.warehouseFilter
    ) {
      this.loadLots();
    }
  }

  onPageChanged(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
  }

  openOpeningStock(): void {
    this.router.navigate(['/stock/opening']);
  }

  openMovements(lot?: StockLotItem): void {
    if (lot) {
      this.router.navigate(['/stock/movements'], {
        queryParams: { lot: lot._id, lotNumber: lot.lotNumber },
      });
      return;
    }
    this.router.navigate(['/stock/movements']);
  }

  openAlerts(): void {
    this.router.navigate(['/stock/alerts']);
  }

  getProductId(lot: StockLotItem): string {
    return typeof lot.product === 'string' ? lot.product : lot.product?._id ?? '';
  }

  getProductName(lot: StockLotItem): string {
    if (typeof lot.product === 'object' && lot.product) {
      return (lot.product as StockPopulatedProduct).name;
    }
    return (typeof lot.product === 'string' ? this.productById().get(lot.product)?.name : undefined) ?? '—';
  }

  getSizeLabel(lot: StockLotItem): string {
    if (typeof lot.variant === 'object' && lot.variant) {
      const v = lot.variant as StockPopulatedVariant;
      return v.sizeLabel || v.name || '';
    }
    return '';
  }

  getWarehouseName(lot: StockLotItem): string {
    if (typeof lot.warehouse === 'object' && lot.warehouse) {
      return (lot.warehouse as StockPopulatedWarehouse).name;
    }
    return '';
  }

  getUnitCost(lot: StockLotItem): number {
    return Number(lot.landedUnitCost ?? lot.unitCost ?? 0);
  }

  getLotValue(lot: StockLotItem): number {
    return (Number(lot.currentQty) || 0) * this.getUnitCost(lot);
  }

  formatExpiry(lot: StockLotItem): string {
    return formatDateDMY(lot.lotFields?.expiryDate) || '—';
  }

  getExpiryTone(lot: StockLotItem): BadgeTone | null {
    const expStr = lot.lotFields?.expiryDate;
    if (!expStr || (Number(lot.currentQty) || 0) <= 0) {
      return null;
    }
    const expMs = new Date(expStr).getTime();
    if (Number.isNaN(expMs)) {
      return null;
    }
    const days = Math.ceil((expMs - Date.now()) / MS_PER_DAY);
    if (days < 0) {
      return 'danger';
    }
    if (days <= 30) {
      return 'danger';
    }
    if (days <= 90) {
      return 'warning';
    }
    return null;
  }

  getExpiryBadgeLabel(lot: StockLotItem): string {
    const expStr = lot.lotFields?.expiryDate;
    if (!expStr) {
      return '';
    }
    const days = Math.ceil((new Date(expStr).getTime() - Date.now()) / MS_PER_DAY);
    if (days < 0) {
      return 'Expired';
    }
    if (days <= 90) {
      return `${days}d`;
    }
    return '';
  }
}
