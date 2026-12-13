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
import {
  CheckCircle2,
  LucideAngularModule,
  Pencil,
  Plus,
  XCircle,
} from 'lucide-angular';
import { CategoryItem } from '../../../interfaces/common/category.interface';
import {
  FilterProductPayload,
  ProductCategorySummary,
  ProductItem,
} from '../../../interfaces/common/product.interface';
import { CategoryService } from '../../../services/common/category.service';
import { ProductService } from '../../../services/common/product.service';
import { UiService } from '../../../services/core/ui.service';
import { CanDirective } from '../../../shared/directives/can.directive';
import {
  BadgeComponent,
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

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    CanDirective,
    PageHeaderComponent,
    ButtonComponent,
    FilterRowComponent,
    DataTableComponent,
    PaginationComponent,
    BadgeComponent,
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly categoryService = inject(CategoryService);
  private readonly uiService = inject(UiService);

  readonly PlusIcon = Plus;
  readonly PencilIcon = Pencil;
  readonly CheckCircleIcon = CheckCircle2;
  readonly XCircleIcon = XCircle;

  @ViewChild('nameTpl', { static: true })
  nameTpl!: NonNullable<DataTableColumn<ProductItem>['cellTemplate']>;

  @ViewChild('statusTpl', { static: true })
  statusTpl!: NonNullable<DataTableColumn<ProductItem>['cellTemplate']>;

  @ViewChild('actionsTpl', { static: true })
  actionsTpl!: NonNullable<DataTableColumn<ProductItem>['cellTemplate']>;

  readonly rows = signal<ProductItem[]>([]);
  readonly categories = signal<CategoryItem[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly pageSize = signal(20);
  readonly totalCount = signal(0);

  private search = '';
  private categoryFilter = '';
  private activeFilter = '';

  readonly filterSelects = computed<FilterSelectConfig[]>(() => {
    const topCategories = this.categories()
      .filter((c) => !c.parent)
      .sort((a, b) => a.name.localeCompare(b.name));

    return [
      {
        key: 'category',
        label: 'Category',
        placeholder: 'All categories',
        options: [
          { label: 'All categories', value: '' },
          ...topCategories.map((cat) => ({
            label: cat.isActive ? cat.name : `${cat.name} (Inactive)`,
            value: cat._id,
          })),
        ],
      },
      {
        key: 'active',
        label: 'Status',
        placeholder: 'All',
        options: [
          { label: 'All', value: '' },
          { label: 'Active', value: 'true' },
          { label: 'Inactive', value: 'false' },
        ],
      },
    ];
  });

  columns: DataTableColumn<ProductItem>[] = [];

  ngOnInit(): void {
    this.columns = [
      {
        key: 'name',
        label: 'Product',
        cellTemplate: this.nameTpl,
      },
      {
        key: 'category',
        label: 'Category',
        formatter: (row) => this.formatCategory(row),
      },
      {
        key: 'brand',
        label: 'Brand / Model',
        hideOnMobile: true,
        formatter: (row) => this.formatBrandModel(row),
      },
      {
        key: 'unit',
        label: 'Unit',
        hideOnMobile: true,
        formatter: (row) => row.unit || 'piece',
      },
      {
        key: 'defaultSellingPrice',
        label: 'Default price',
        type: 'money',
        align: 'right',
      },
      {
        key: 'reorderLevel',
        label: 'Reorder level',
        align: 'right',
        hideOnMobile: true,
        formatter: (row) => String(row.reorderLevel ?? 0),
      },
      {
        key: 'isActive',
        label: 'Status',
        cellTemplate: this.statusTpl,
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        cellTemplate: this.actionsTpl,
      },
    ];

    this.loadCategories();
    this.loadProducts();
  }

  formatCategory(row: ProductItem): string {
    const catName =
      typeof row.category === 'object' && row.category !== null
        ? (row.category as ProductCategorySummary).name
        : '—';
    const subName =
      typeof row.subCategory === 'object' && row.subCategory !== null
        ? (row.subCategory as ProductCategorySummary).name
        : '';
    return subName ? `${catName} > ${subName}` : catName;
  }

  formatBrandModel(row: ProductItem): string {
    const parts = [row.brand?.trim(), row.model?.trim()].filter(Boolean);
    return parts.length > 0 ? parts.join(' / ') : '—';
  }

  onFilterChange(state: FilterRowState): void {
    this.search = state.search.trim();
    this.categoryFilter = state.selectValues['category'] ?? '';
    this.activeFilter = state.selectValues['active'] ?? '';
    this.currentPage.set(1);
    this.loadProducts();
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadProducts();
  }

  private loadCategories(): void {
    this.categoryService
      .getAllCategories({ page: 1, pageSize: 200 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.categories.set(res.data ?? []);
          }
        },
      });
  }

  loadProducts(): void {
    this.loading.set(true);
    const filter: FilterProductPayload = {
      page: this.currentPage(),
      pageSize: this.pageSize(),
    };

    if (this.search) {
      filter.search = this.search;
    }
    if (this.categoryFilter) {
      filter.category = this.categoryFilter;
    }
    if (this.activeFilter === 'true') {
      filter.isActive = true;
    } else if (this.activeFilter === 'false') {
      filter.isActive = false;
    }

    this.productService
      .getAllProducts(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          if (res.success) {
            this.rows.set(res.data ?? []);
            this.totalCount.set(res.count ?? (res.data?.length || 0));
          } else {
            this.uiService.error(res.message || 'Could not load products.');
          }
        },
        error: () => {
          this.loading.set(false);
          this.uiService.error('Could not load products.');
        },
      });
  }

  openAddProduct(): void {
    this.router.navigate(['/setup/products/new']);
  }

  openEditProduct(product: ProductItem): void {
    this.router.navigate(['/setup/products', product._id]);
  }

  toggleProductActive(product: ProductItem): void {
    if (product.isActive) {
      this.uiService
        .confirm({
          title: 'Deactivate product',
          message: `Deactivate "${product.name}"? It will no longer appear in new purchases or cases.`,
          confirmLabel: 'Deactivate',
          tone: 'danger',
        })
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((confirmed) => {
          if (confirmed) {
            this.applySetActive(product, false);
          }
        });
      return;
    }

    this.applySetActive(product, true);
  }

  private applySetActive(product: ProductItem, isActive: boolean): void {
    this.productService
      .setProductActive(product._id, isActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          if (res.success) {
            this.uiService.success(
              res.message ||
                (isActive ? 'Product activated.' : 'Product deactivated.'),
            );
            this.loadProducts();
          } else {
            this.uiService.error(
              res.message || 'Could not update product status.',
            );
          }
        },
        error: (err) => {
          this.uiService.error(
            err?.error?.message || 'Could not update product status.',
          );
        },
      });
  }
}
