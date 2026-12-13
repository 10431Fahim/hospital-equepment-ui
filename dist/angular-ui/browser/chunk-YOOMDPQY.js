import {
  CategoryService
} from "./chunk-CDJLCFNB.js";
import {
  CanDirective
} from "./chunk-VYXM7MXP.js";
import {
  ProductService
} from "./chunk-AXJ54A2X.js";
import {
  BadgeComponent,
  DataTableComponent,
  FilterRowComponent,
  PaginationComponent
} from "./chunk-XHAS3GEB.js";
import "./chunk-65ST5QK6.js";
import {
  UiService,
  takeUntilDestroyed
} from "./chunk-2KSLMDII.js";
import "./chunk-W4OCWDZP.js";
import {
  CircleCheck,
  CircleX,
  LucideAngularComponent,
  LucideAngularModule,
  Pencil,
  Plus
} from "./chunk-YPDKENCC.js";
import "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ButtonComponent,
  CommonModule,
  Router
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/product/product-list/product-list.component.ts
var _c0 = ["nameTpl"];
var _c1 = ["statusTpl"];
var _c2 = ["actionsTpl"];
var _c3 = () => ["products", "create"];
var _c4 = () => ["products", "edit"];
function ProductListComponent_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "app-button", 9);
    \u0275\u0275listener("clicked", function ProductListComponent_ng_container_2_Template_app_button_clicked_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openAddProduct());
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275text(3, " Add product ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function ProductListComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r3.code);
  }
}
function ProductListComponent_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 14);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = ctx.$implicit;
    \u0275\u0275property("tone", row_r4.isActive ? "positive" : "neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r4.isActive ? "Active" : "Inactive", " ");
  }
}
function ProductListComponent_ng_template_9_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "button", 16);
    \u0275\u0275listener("click", function ProductListComponent_ng_template_9_ng_container_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const row_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openEditProduct(row_r6));
    });
    \u0275\u0275element(2, "lucide-icon", 10);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Edit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 17);
    \u0275\u0275listener("click", function ProductListComponent_ng_template_9_ng_container_1_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r5);
      const row_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleProductActive(row_r6));
    });
    \u0275\u0275element(6, "lucide-icon", 10);
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const row_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("img", ctx_r1.PencilIcon)("size", 15);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("icon-btn--danger", row_r6.isActive);
    \u0275\u0275property("title", row_r6.isActive ? "Deactivate product" : "Activate product");
    \u0275\u0275advance();
    \u0275\u0275property("img", row_r6.isActive ? ctx_r1.XCircleIcon : ctx_r1.CheckCircleIcon)("size", 15);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(row_r6.isActive ? "Deactivate" : "Activate");
  }
}
function ProductListComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275template(1, ProductListComponent_ng_template_9_ng_container_1_Template, 9, 8, "ng-container", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("appCan", \u0275\u0275pureFunction0(1, _c4));
  }
}
var ProductListComponent = class _ProductListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.productService = inject(ProductService);
    this.categoryService = inject(CategoryService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.PencilIcon = Pencil;
    this.CheckCircleIcon = CircleCheck;
    this.XCircleIcon = CircleX;
    this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageSize = signal(20, ...ngDevMode ? [{ debugName: "pageSize" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.search = "";
    this.categoryFilter = "";
    this.activeFilter = "";
    this.filterSelects = computed(() => {
      const topCategories = this.categories().filter((c) => !c.parent).sort((a, b) => a.name.localeCompare(b.name));
      return [
        {
          key: "category",
          label: "Category",
          placeholder: "All categories",
          options: [
            { label: "All categories", value: "" },
            ...topCategories.map((cat) => ({
              label: cat.isActive ? cat.name : `${cat.name} (Inactive)`,
              value: cat._id
            }))
          ]
        },
        {
          key: "active",
          label: "Status",
          placeholder: "All",
          options: [
            { label: "All", value: "" },
            { label: "Active", value: "true" },
            { label: "Inactive", value: "false" }
          ]
        }
      ];
    }, ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.columns = [
      {
        key: "name",
        label: "Product",
        cellTemplate: this.nameTpl
      },
      {
        key: "category",
        label: "Category",
        formatter: (row) => this.formatCategory(row)
      },
      {
        key: "brand",
        label: "Brand / Model",
        hideOnMobile: true,
        formatter: (row) => this.formatBrandModel(row)
      },
      {
        key: "unit",
        label: "Unit",
        hideOnMobile: true,
        formatter: (row) => row.unit || "piece"
      },
      {
        key: "defaultSellingPrice",
        label: "Default price",
        type: "money",
        align: "right"
      },
      {
        key: "reorderLevel",
        label: "Reorder level",
        align: "right",
        hideOnMobile: true,
        formatter: (row) => String(row.reorderLevel ?? 0)
      },
      {
        key: "isActive",
        label: "Status",
        cellTemplate: this.statusTpl
      },
      {
        key: "actions",
        label: "Actions",
        align: "right",
        cellTemplate: this.actionsTpl
      }
    ];
    this.loadCategories();
    this.loadProducts();
  }
  formatCategory(row) {
    const catName = typeof row.category === "object" && row.category !== null ? row.category.name : "\u2014";
    const subName = typeof row.subCategory === "object" && row.subCategory !== null ? row.subCategory.name : "";
    return subName ? `${catName} > ${subName}` : catName;
  }
  formatBrandModel(row) {
    const parts = [row.brand?.trim(), row.model?.trim()].filter(Boolean);
    return parts.length > 0 ? parts.join(" / ") : "\u2014";
  }
  onFilterChange(state) {
    this.search = state.search.trim();
    this.categoryFilter = state.selectValues["category"] ?? "";
    this.activeFilter = state.selectValues["active"] ?? "";
    this.currentPage.set(1);
    this.loadProducts();
  }
  onPageChange(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
    this.loadProducts();
  }
  loadCategories() {
    this.categoryService.getAllCategories({ page: 1, pageSize: 200 }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success) {
          this.categories.set(res.data ?? []);
        }
      }
    });
  }
  loadProducts() {
    this.loading.set(true);
    const filter = {
      page: this.currentPage(),
      pageSize: this.pageSize()
    };
    if (this.search) {
      filter.search = this.search;
    }
    if (this.categoryFilter) {
      filter.category = this.categoryFilter;
    }
    if (this.activeFilter === "true") {
      filter.isActive = true;
    } else if (this.activeFilter === "false") {
      filter.isActive = false;
    }
    this.productService.getAllProducts(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.rows.set(res.data ?? []);
          this.totalCount.set(res.count ?? (res.data?.length || 0));
        } else {
          this.uiService.error(res.message || "Could not load products.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Could not load products.");
      }
    });
  }
  openAddProduct() {
    this.router.navigate(["/setup/products/new"]);
  }
  openEditProduct(product) {
    this.router.navigate(["/setup/products", product._id]);
  }
  toggleProductActive(product) {
    if (product.isActive) {
      this.uiService.confirm({
        title: "Deactivate product",
        message: `Deactivate "${product.name}"? It will no longer appear in new purchases or cases.`,
        confirmLabel: "Deactivate",
        tone: "danger"
      }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((confirmed) => {
        if (confirmed) {
          this.applySetActive(product, false);
        }
      });
      return;
    }
    this.applySetActive(product, true);
  }
  applySetActive(product, isActive) {
    this.productService.setProductActive(product._id, isActive).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        if (res.success) {
          this.uiService.success(res.message || (isActive ? "Product activated." : "Product deactivated."));
          this.loadProducts();
        } else {
          this.uiService.error(res.message || "Could not update product status.");
        }
      },
      error: (err) => {
        this.uiService.error(err?.error?.message || "Could not update product status.");
      }
    });
  }
  static {
    this.\u0275fac = function ProductListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductListComponent, selectors: [["app-product-list"]], viewQuery: function ProductListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.nameTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.statusTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 12, vars: 10, consts: [["nameTpl", ""], ["statusTpl", ""], ["actionsTpl", ""], [1, "page"], ["title", "Products", "subtitle", "Manage products, categories, selling prices, and size variants"], [4, "appCan"], ["searchLabel", "Search", "searchPlaceholder", "Search by name, code, brand, or model", 3, "filterChange", "showSearch", "selects"], ["emptyTitle", "No products found", "emptyMessage", "No products match the current filter. Try clearing filters or add a new product.", 3, "columns", "rows", "loading"], [3, "pageChange", "currentPage", "pageSize", "totalCount"], ["variant", "primary", 3, "clicked"], [3, "img", "size"], [1, "product-name-cell"], [1, "product-name-cell__name"], [1, "product-name-cell__code"], [3, "tone"], [1, "product-actions"], ["type", "button", "title", "Edit product", "aria-label", "Edit product", 1, "icon-btn", 3, "click"], ["type", "button", 1, "icon-btn", 3, "click", "title"]], template: function ProductListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 3)(1, "app-page-header", 4);
        \u0275\u0275template(2, ProductListComponent_ng_container_2_Template, 4, 2, "ng-container", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "app-filter-row", 6);
        \u0275\u0275listener("filterChange", function ProductListComponent_Template_app_filter_row_filterChange_3_listener($event) {
          return ctx.onFilterChange($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(4, "app-data-table", 7);
        \u0275\u0275template(5, ProductListComponent_ng_template_5_Template, 5, 2, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(7, ProductListComponent_ng_template_7_Template, 2, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(9, ProductListComponent_ng_template_9_Template, 2, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementStart(11, "app-pagination", 8);
        \u0275\u0275listener("pageChange", function ProductListComponent_Template_app_pagination_pageChange_11_listener($event) {
          return ctx.onPageChange($event);
        });
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275property("appCan", \u0275\u0275pureFunction0(9, _c3));
        \u0275\u0275advance();
        \u0275\u0275property("showSearch", true)("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.rows())("loading", ctx.loading());
        \u0275\u0275advance(7);
        \u0275\u0275property("currentPage", ctx.currentPage())("pageSize", ctx.pageSize())("totalCount", ctx.totalCount());
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], styles: ["\n.page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.product-name-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.product-name-cell__name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-name-cell__code[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.product-actions[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .product-actions[_ngcontent-%COMP%] {\n    justify-content: flex-start;\n  }\n  .icon-btn[_ngcontent-%COMP%] {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=product-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductListComponent, [{
    type: Component,
    args: [{ selector: "app-product-list", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      CanDirective,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<section class="page">
  <app-page-header
    title="Products"
    subtitle="Manage products, categories, selling prices, and size variants"
  >
    <ng-container *appCan="['products', 'create']">
      <app-button variant="primary" (clicked)="openAddProduct()">
        <lucide-icon [img]="PlusIcon" [size]="16" />
        Add product
      </app-button>
    </ng-container>
  </app-page-header>

  <app-filter-row
    [showSearch]="true"
    searchLabel="Search"
    searchPlaceholder="Search by name, code, brand, or model"
    [selects]="filterSelects()"
    (filterChange)="onFilterChange($event)"
  />

  <app-data-table
    [columns]="columns"
    [rows]="rows()"
    [loading]="loading()"
    emptyTitle="No products found"
    emptyMessage="No products match the current filter. Try clearing filters or add a new product."
  />

  <ng-template #nameTpl let-row>
    <div class="product-name-cell">
      <span class="product-name-cell__name">{{ row.name }}</span>
      <span class="product-name-cell__code">{{ row.code }}</span>
    </div>
  </ng-template>

  <ng-template #statusTpl let-row>
    <app-badge [tone]="row.isActive ? 'positive' : 'neutral'">
      {{ row.isActive ? 'Active' : 'Inactive' }}
    </app-badge>
  </ng-template>

  <ng-template #actionsTpl let-row>
    <div class="product-actions">
      <ng-container *appCan="['products', 'edit']">
        <button
          type="button"
          class="icon-btn"
          title="Edit product"
          aria-label="Edit product"
          (click)="openEditProduct(row)"
        >
          <lucide-icon [img]="PencilIcon" [size]="15" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          class="icon-btn"
          [class.icon-btn--danger]="row.isActive"
          [title]="row.isActive ? 'Deactivate product' : 'Activate product'"
          (click)="toggleProductActive(row)"
        >
          <lucide-icon
            [img]="row.isActive ? XCircleIcon : CheckCircleIcon"
            [size]="15"
          />
          <span>{{ row.isActive ? 'Deactivate' : 'Activate' }}</span>
        </button>
      </ng-container>
    </div>
  </ng-template>

  <app-pagination
    [currentPage]="currentPage()"
    [pageSize]="pageSize()"
    [totalCount]="totalCount()"
    (pageChange)="onPageChange($event)"
  />
</section>
`, styles: ["/* src/app/pages/product/product-list/product-list.component.scss */\n.page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.product-name-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.product-name-cell__name {\n  font-weight: 500;\n  color: var(--color-ink);\n}\n.product-name-cell__code {\n  font-size: 12px;\n  color: var(--color-muted);\n  font-variant-numeric: tabular-nums;\n}\n.product-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: var(--space-1);\n}\n.icon-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 28px;\n  padding: 2px var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-ink);\n  font-family: var(--font-family-base);\n  font-size: 12px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n.icon-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.icon-btn--danger {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .product-actions {\n    justify-content: flex-start;\n  }\n  .icon-btn {\n    min-height: 36px;\n    padding: 4px var(--space-2);\n  }\n}\n/*# sourceMappingURL=product-list.component.css.map */\n"] }]
  }], null, { nameTpl: [{
    type: ViewChild,
    args: ["nameTpl", { static: true }]
  }], statusTpl: [{
    type: ViewChild,
    args: ["statusTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductListComponent, { className: "ProductListComponent", filePath: "src/app/pages/product/product-list/product-list.component.ts", lineNumber: 62 });
})();
export {
  ProductListComponent
};
//# sourceMappingURL=chunk-YOOMDPQY.js.map
