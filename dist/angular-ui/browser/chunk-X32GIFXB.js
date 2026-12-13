import {
  CategoryService
} from "./chunk-CDJLCFNB.js";
import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  StockService
} from "./chunk-DMGSLFKB.js";
import {
  TakaPipe
} from "./chunk-BVUPQJGO.js";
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
import {
  formatDateDMY,
  formatTaka
} from "./chunk-W4OCWDZP.js";
import {
  BellRing,
  History,
  LucideAngularComponent,
  LucideAngularModule,
  Plus
} from "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import {
  PageHeaderComponent
} from "./chunk-SINYN4PS.js";
import {
  ActivatedRoute,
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
  forkJoin,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/pages/stock/lot-list/lot-list.component.ts
var _c0 = ["lotTpl"];
var _c1 = ["expiryTpl"];
var _c2 = ["actionsTpl"];
function LotListComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 15);
    \u0275\u0275listener("clicked", function LotListComponent_Conditional_10_Template_app_button_clicked_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openOpeningStock());
    });
    \u0275\u0275element(1, "lucide-icon", 6);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Opening stock");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.PlusIcon)("size", 16);
  }
}
function LotListComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "span", 10);
    \u0275\u0275text(2, "Total stock value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 16);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "taka");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 1, ctx_r1.totalStockValue()));
  }
}
function LotListComponent_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(row_r3.lotNumber);
  }
}
function LotListComponent_ng_template_28_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "app-badge", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("tone", ctx);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getExpiryBadgeLabel(row_r4));
  }
}
function LotListComponent_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18)(1, "span", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, LotListComponent_ng_template_28_Conditional_3_Template, 2, 2, "app-badge", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_6_0;
    const row_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatExpiry(row_r4));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_6_0 = ctx_r1.getExpiryTone(row_r4)) ? 3 : -1, tmp_6_0);
  }
}
function LotListComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-button", 21);
    \u0275\u0275listener("clicked", function LotListComponent_ng_template_30_Template_app_button_clicked_0_listener() {
      const row_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.openMovements(row_r6));
    });
    \u0275\u0275element(1, "lucide-icon", 6);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "History");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.HistoryIcon)("size", 15);
  }
}
var MS_PER_DAY = 864e5;
var LotListComponent = class _LotListComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.router = inject(Router);
    this.route = inject(ActivatedRoute);
    this.stockService = inject(StockService);
    this.productService = inject(ProductService);
    this.categoryService = inject(CategoryService);
    this.setupService = inject(SetupService);
    this.permissionService = inject(PermissionService);
    this.uiService = inject(UiService);
    this.PlusIcon = Plus;
    this.HistoryIcon = History;
    this.BellRingIcon = BellRing;
    this.allLots = signal([], ...ngDevMode ? [{ debugName: "allLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.products = signal([], ...ngDevMode ? [{ debugName: "products" }] : (
      /* istanbul ignore next */
      []
    ));
    this.categories = signal([], ...ngDevMode ? [{ debugName: "categories" }] : (
      /* istanbul ignore next */
      []
    ));
    this.warehouses = signal([], ...ngDevMode ? [{ debugName: "warehouses" }] : (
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
    this.search = "";
    this.productFilter = "";
    this.categoryFilter = "";
    this.warehouseFilter = "";
    this.expiryFilter = "";
    this.stockFilter = "";
    this.highlightedLotId = "";
    this.initialSearch = signal("", ...ngDevMode ? [{ debugName: "initialSearch" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canSeeCost = computed(() => this.permissionService.canSeeCost(), ...ngDevMode ? [{ debugName: "canSeeCost" }] : (
      /* istanbul ignore next */
      []
    ));
    this.canCreateOpening = computed(() => this.permissionService.isOwner() && this.permissionService.can("stock", "create"), ...ngDevMode ? [{ debugName: "canCreateOpening" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productById = computed(() => {
      const map = /* @__PURE__ */ new Map();
      for (const p of this.products()) {
        map.set(p._id, p);
      }
      return map;
    }, ...ngDevMode ? [{ debugName: "productById" }] : (
      /* istanbul ignore next */
      []
    ));
    this.productTotalQty = computed(() => {
      const map = /* @__PURE__ */ new Map();
      for (const lot of this.allLots()) {
        const pid = this.getProductId(lot);
        if (pid) {
          map.set(pid, (map.get(pid) ?? 0) + (Number(lot.currentQty) || 0));
        }
      }
      return map;
    }, ...ngDevMode ? [{ debugName: "productTotalQty" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filteredLots = computed(() => {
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
          const prod = pid ? this.productById().get(pid) : void 0;
          const catId = typeof prod?.category === "string" ? prod.category : prod?.category?._id;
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
          if (this.expiryFilter === "expired") {
            return diffDays < 0 && (Number(lot.currentQty) || 0) > 0;
          }
          const days = Number(this.expiryFilter);
          return diffDays >= 0 && diffDays <= days && (Number(lot.currentQty) || 0) > 0;
        });
      }
      if (this.stockFilter === "in_stock") {
        list = list.filter((lot) => (Number(lot.currentQty) || 0) > 0);
      } else if (this.stockFilter === "low_stock") {
        list = list.filter((lot) => {
          const pid = this.getProductId(lot);
          const prod = pid ? this.productById().get(pid) : void 0;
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
          const lotNo = (lot.lotNumber ?? "").toLowerCase();
          const prodName = this.getProductName(lot).toLowerCase();
          const size = this.getSizeLabel(lot).toLowerCase();
          return lotNo.includes(term) || prodName.includes(term) || size.includes(term);
        });
      }
      return list;
    }, ...ngDevMode ? [{ debugName: "filteredLots" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = computed(() => this.filteredLots().length, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pagedRows = computed(() => {
      const start = (this.currentPage() - 1) * this.pageSize();
      return this.filteredLots().slice(start, start + this.pageSize());
    }, ...ngDevMode ? [{ debugName: "pagedRows" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalUnits = computed(() => this.filteredLots().reduce((sum, l) => sum + (Number(l.currentQty) || 0), 0), ...ngDevMode ? [{ debugName: "totalUnits" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalStockValue = computed(() => this.filteredLots().reduce((sum, l) => sum + this.getLotValue(l), 0), ...ngDevMode ? [{ debugName: "totalStockValue" }] : (
      /* istanbul ignore next */
      []
    ));
    this.filterSelects = computed(() => [
      {
        key: "product",
        label: "Product",
        placeholder: "All products",
        value: this.productFilter,
        options: [...this.products()].sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({ label: p.name, value: p._id }))
      },
      {
        key: "category",
        label: "Category",
        placeholder: "All categories",
        value: this.categoryFilter,
        options: [...this.categories()].sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({ label: c.name, value: c._id }))
      },
      {
        key: "warehouse",
        label: "Warehouse",
        placeholder: "All warehouses",
        value: this.warehouseFilter,
        options: [...this.warehouses()].sort((a, b) => a.name.localeCompare(b.name)).map((w) => ({ label: w.name, value: w._id }))
      },
      {
        key: "expiry",
        label: "Expiry",
        placeholder: "Any expiry",
        value: this.expiryFilter,
        options: [
          { label: "Expiring in 30 days", value: "30" },
          { label: "Expiring in 60 days", value: "60" },
          { label: "Expiring in 90 days", value: "90" },
          { label: "Expired with stock", value: "expired" }
        ]
      },
      {
        key: "stock",
        label: "Stock",
        placeholder: "All lots",
        value: this.stockFilter,
        options: [
          { label: "In stock only", value: "in_stock" },
          { label: "Low stock only", value: "low_stock" }
        ]
      }
    ], ...ngDevMode ? [{ debugName: "filterSelects" }] : (
      /* istanbul ignore next */
      []
    ));
    this.columns = [];
  }
  ngOnInit() {
    this.columns = this.buildColumns();
    this.route.queryParams.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.highlightedLotId = params["lot"] || "";
      this.productFilter = params["product"] || "";
      const qSearch = params["search"] || "";
      if (qSearch) {
        this.search = qSearch;
        this.initialSearch.set(qSearch);
      }
      this.currentPage.set(1);
      this.loadLots();
    });
    this.loadLookups();
  }
  buildColumns() {
    const base = [
      {
        key: "product",
        label: "Product",
        formatter: (row) => this.getProductName(row)
      },
      {
        key: "variant",
        label: "Size",
        formatter: (row) => this.getSizeLabel(row) || "\u2014"
      },
      {
        key: "lotNumber",
        label: "Lot",
        cellTemplate: this.lotTpl
      },
      {
        key: "currentQty",
        label: "Quantity",
        type: "number",
        align: "right"
      },
      {
        key: "expiry",
        label: "Expiry",
        cellTemplate: this.expiryTpl
      },
      {
        key: "warehouse",
        label: "Warehouse",
        hideOnMobile: true,
        formatter: (row) => this.getWarehouseName(row) || "\u2014"
      }
    ];
    if (this.canSeeCost()) {
      base.push({
        key: "unitCost",
        label: "Unit cost",
        type: "money",
        align: "right",
        hideOnMobile: true,
        formatter: (row) => formatTaka(this.getUnitCost(row))
      }, {
        key: "value",
        label: "Value",
        type: "money",
        align: "right",
        formatter: (row) => formatTaka(this.getLotValue(row))
      });
    }
    base.push({
      key: "actions",
      label: "",
      align: "right",
      width: "90px",
      cellTemplate: this.actionsTpl
    });
    return base;
  }
  loadLookups() {
    forkJoin({
      products: this.productService.getAllProducts({ pageSize: 200 }),
      categories: this.categoryService.getAllCategories({ pageSize: 200 }),
      warehouses: this.setupService.getWarehouses({ pageSize: 100 })
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ products, categories, warehouses }) => {
        this.products.set(products.data ?? []);
        this.categories.set(categories.data ?? []);
        this.warehouses.set(warehouses.data ?? []);
      }
    });
  }
  loadLots() {
    this.loading.set(true);
    const filter = {
      page: 1,
      pageSize: 200
    };
    if (this.productFilter) {
      filter.product = this.productFilter;
    }
    if (this.warehouseFilter) {
      filter.warehouse = this.warehouseFilter;
    }
    if (this.stockFilter === "in_stock") {
      filter.onlyInStock = true;
    }
    this.stockService.getAllLots(filter).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (res) => {
        this.allLots.set(res.data ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.uiService.error("Failed to load stock lots");
      }
    });
  }
  onFiltersChanged(state) {
    this.highlightedLotId = "";
    this.search = state.search.trim();
    const prevProduct = this.productFilter;
    const prevWarehouse = this.warehouseFilter;
    this.productFilter = state.selectValues["product"] ?? "";
    this.categoryFilter = state.selectValues["category"] ?? "";
    this.warehouseFilter = state.selectValues["warehouse"] ?? "";
    this.expiryFilter = state.selectValues["expiry"] ?? "";
    this.stockFilter = state.selectValues["stock"] ?? "";
    this.currentPage.set(1);
    if (prevProduct !== this.productFilter || prevWarehouse !== this.warehouseFilter) {
      this.loadLots();
    }
  }
  onPageChanged(event) {
    this.currentPage.set(event.currentPage);
    this.pageSize.set(event.pageSize);
  }
  openOpeningStock() {
    this.router.navigate(["/stock/opening"]);
  }
  openMovements(lot) {
    if (lot) {
      this.router.navigate(["/stock/movements"], {
        queryParams: { lot: lot._id, lotNumber: lot.lotNumber }
      });
      return;
    }
    this.router.navigate(["/stock/movements"]);
  }
  openAlerts() {
    this.router.navigate(["/stock/alerts"]);
  }
  getProductId(lot) {
    return typeof lot.product === "string" ? lot.product : lot.product?._id ?? "";
  }
  getProductName(lot) {
    if (typeof lot.product === "object" && lot.product) {
      return lot.product.name;
    }
    return (typeof lot.product === "string" ? this.productById().get(lot.product)?.name : void 0) ?? "\u2014";
  }
  getSizeLabel(lot) {
    if (typeof lot.variant === "object" && lot.variant) {
      const v = lot.variant;
      return v.sizeLabel || v.name || "";
    }
    return "";
  }
  getWarehouseName(lot) {
    if (typeof lot.warehouse === "object" && lot.warehouse) {
      return lot.warehouse.name;
    }
    return "";
  }
  getUnitCost(lot) {
    return Number(lot.landedUnitCost ?? lot.unitCost ?? 0);
  }
  getLotValue(lot) {
    return (Number(lot.currentQty) || 0) * this.getUnitCost(lot);
  }
  formatExpiry(lot) {
    return formatDateDMY(lot.lotFields?.expiryDate) || "\u2014";
  }
  getExpiryTone(lot) {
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
      return "danger";
    }
    if (days <= 30) {
      return "danger";
    }
    if (days <= 90) {
      return "warning";
    }
    return null;
  }
  getExpiryBadgeLabel(lot) {
    const expStr = lot.lotFields?.expiryDate;
    if (!expStr) {
      return "";
    }
    const days = Math.ceil((new Date(expStr).getTime() - Date.now()) / MS_PER_DAY);
    if (days < 0) {
      return "Expired";
    }
    if (days <= 90) {
      return `${days}d`;
    }
    return "";
  }
  static {
    this.\u0275fac = function LotListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LotListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LotListComponent, selectors: [["app-lot-list"]], viewQuery: function LotListComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 7)(_c1, 7)(_c2, 7);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.lotTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.expiryTpl = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.actionsTpl = _t.first);
      }
    }, decls: 32, vars: 16, consts: [["lotTpl", ""], ["expiryTpl", ""], ["actionsTpl", ""], [1, "stock-list-page"], ["title", "Lots and stock", "subtitle", "Current stock balances by product, size, lot, expiry, and warehouse"], ["variant", "secondary", 3, "clicked"], [3, "img", "size"], ["variant", "primary"], [1, "stock-totals-strip"], [1, "stock-totals-strip__item"], [1, "stock-totals-strip__label"], [1, "stock-totals-strip__value", "num"], ["searchPlaceholder", "Search lot number, product, size...", 3, "filterChange", "search", "selects"], ["emptyTitle", "No lots found", "emptyMessage", "Enter opening stock or receive a purchase receipt to see lot balances.", 3, "columns", "rows", "loading"], [3, "pageChange", "totalCount", "currentPage", "pageSize"], ["variant", "primary", 3, "clicked"], [1, "stock-totals-strip__value", "stock-totals-strip__value--accent", "num"], [1, "stock-lot-code", "num"], [1, "stock-expiry-cell"], [1, "num"], [3, "tone"], ["variant", "ghost", "size", "sm", "title", "View lot movements", 3, "clicked"]], template: function LotListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 3)(1, "app-page-header", 4)(2, "app-button", 5);
        \u0275\u0275listener("clicked", function LotListComponent_Template_app_button_clicked_2_listener() {
          return ctx.openMovements();
        });
        \u0275\u0275element(3, "lucide-icon", 6);
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Movements");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "app-button", 5);
        \u0275\u0275listener("clicked", function LotListComponent_Template_app_button_clicked_6_listener() {
          return ctx.openAlerts();
        });
        \u0275\u0275element(7, "lucide-icon", 6);
        \u0275\u0275elementStart(8, "span");
        \u0275\u0275text(9, "Alerts");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(10, LotListComponent_Conditional_10_Template, 4, 2, "app-button", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 8)(12, "div", 9)(13, "span", 10);
        \u0275\u0275text(14, "Matching lots");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span", 11);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 9)(18, "span", 10);
        \u0275\u0275text(19, "Total units");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "span", 11);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(22, LotListComponent_Conditional_22_Template, 6, 3, "div", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "app-filter-row", 12);
        \u0275\u0275listener("filterChange", function LotListComponent_Template_app_filter_row_filterChange_23_listener($event) {
          return ctx.onFiltersChanged($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275element(24, "app-data-table", 13);
        \u0275\u0275elementStart(25, "app-pagination", 14);
        \u0275\u0275listener("pageChange", function LotListComponent_Template_app_pagination_pageChange_25_listener($event) {
          return ctx.onPageChanged($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275template(26, LotListComponent_ng_template_26_Template, 2, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(28, LotListComponent_ng_template_28_Template, 4, 2, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(30, LotListComponent_ng_template_30_Template, 4, 2, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("img", ctx.HistoryIcon)("size", 16);
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.BellRingIcon)("size", 16);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.canCreateOpening() ? 10 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275textInterpolate(ctx.totalCount());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.totalUnits());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.canSeeCost() ? 22 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("search", ctx.initialSearch())("selects", ctx.filterSelects());
        \u0275\u0275advance();
        \u0275\u0275property("columns", ctx.columns)("rows", ctx.pagedRows())("loading", ctx.loading());
        \u0275\u0275advance();
        \u0275\u0275property("totalCount", ctx.totalCount())("currentPage", ctx.currentPage())("pageSize", ctx.pageSize());
      }
    }, dependencies: [
      CommonModule,
      LucideAngularModule,
      LucideAngularComponent,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent,
      TakaPipe
    ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.stock-list-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.stock-totals-strip[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.stock-totals-strip__item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.stock-totals-strip__label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.stock-totals-strip__value[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.stock-totals-strip__value--accent[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n}\n.stock-lot-code[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--color-accent);\n}\n.stock-expiry-cell[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=lot-list.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LotListComponent, [{
    type: Component,
    args: [{ selector: "app-lot-list", standalone: true, imports: [
      CommonModule,
      LucideAngularModule,
      PageHeaderComponent,
      ButtonComponent,
      FilterRowComponent,
      DataTableComponent,
      PaginationComponent,
      BadgeComponent,
      TakaPipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="stock-list-page">\n  <app-page-header\n    title="Lots and stock"\n    subtitle="Current stock balances by product, size, lot, expiry, and warehouse"\n  >\n    <app-button variant="secondary" (clicked)="openMovements()">\n      <lucide-icon [img]="HistoryIcon" [size]="16"></lucide-icon>\n      <span>Movements</span>\n    </app-button>\n    <app-button variant="secondary" (clicked)="openAlerts()">\n      <lucide-icon [img]="BellRingIcon" [size]="16"></lucide-icon>\n      <span>Alerts</span>\n    </app-button>\n    @if (canCreateOpening()) {\n      <app-button variant="primary" (clicked)="openOpeningStock()">\n        <lucide-icon [img]="PlusIcon" [size]="16"></lucide-icon>\n        <span>Opening stock</span>\n      </app-button>\n    }\n  </app-page-header>\n\n  <div class="stock-totals-strip">\n    <div class="stock-totals-strip__item">\n      <span class="stock-totals-strip__label">Matching lots</span>\n      <span class="stock-totals-strip__value num">{{ totalCount() }}</span>\n    </div>\n    <div class="stock-totals-strip__item">\n      <span class="stock-totals-strip__label">Total units</span>\n      <span class="stock-totals-strip__value num">{{ totalUnits() }}</span>\n    </div>\n    @if (canSeeCost()) {\n      <div class="stock-totals-strip__item">\n        <span class="stock-totals-strip__label">Total stock value</span>\n        <span class="stock-totals-strip__value stock-totals-strip__value--accent num">{{\n          totalStockValue() | taka\n        }}</span>\n      </div>\n    }\n  </div>\n\n  <app-filter-row\n    searchPlaceholder="Search lot number, product, size..."\n    [search]="initialSearch()"\n    [selects]="filterSelects()"\n    (filterChange)="onFiltersChanged($event)"\n  ></app-filter-row>\n\n  <app-data-table\n    [columns]="columns"\n    [rows]="pagedRows()"\n    [loading]="loading()"\n    emptyTitle="No lots found"\n    emptyMessage="Enter opening stock or receive a purchase receipt to see lot balances."\n  ></app-data-table>\n\n  <app-pagination\n    [totalCount]="totalCount()"\n    [currentPage]="currentPage()"\n    [pageSize]="pageSize()"\n    (pageChange)="onPageChanged($event)"\n  ></app-pagination>\n\n  <ng-template #lotTpl let-row>\n    <span class="stock-lot-code num">{{ row.lotNumber }}</span>\n  </ng-template>\n\n  <ng-template #expiryTpl let-row>\n    <div class="stock-expiry-cell">\n      <span class="num">{{ formatExpiry(row) }}</span>\n      @if (getExpiryTone(row); as tone) {\n        <app-badge [tone]="tone">{{ getExpiryBadgeLabel(row) }}</app-badge>\n      }\n    </div>\n  </ng-template>\n\n  <ng-template #actionsTpl let-row>\n    <app-button\n      variant="ghost"\n      size="sm"\n      title="View lot movements"\n      (clicked)="openMovements(row)"\n    >\n      <lucide-icon [img]="HistoryIcon" [size]="15"></lucide-icon>\n      <span>History</span>\n    </app-button>\n  </ng-template>\n</div>\n', styles: ["/* src/app/pages/stock/lot-list/lot-list.component.scss */\n:host {\n  display: block;\n}\n.stock-list-page {\n  display: flex;\n  flex-direction: column;\n  gap: var(--space-4);\n}\n.stock-totals-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: var(--space-5);\n  padding: var(--space-3) var(--space-4);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n}\n.stock-totals-strip__item {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.stock-totals-strip__label {\n  font-size: 11px;\n  color: var(--color-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.stock-totals-strip__value {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.stock-totals-strip__value--accent {\n  color: var(--color-accent);\n}\n.stock-lot-code {\n  font-weight: 600;\n  color: var(--color-accent);\n}\n.stock-expiry-cell {\n  display: inline-flex;\n  align-items: center;\n  gap: var(--space-2);\n}\n/*# sourceMappingURL=lot-list.component.css.map */\n"] }]
  }], null, { lotTpl: [{
    type: ViewChild,
    args: ["lotTpl", { static: true }]
  }], expiryTpl: [{
    type: ViewChild,
    args: ["expiryTpl", { static: true }]
  }], actionsTpl: [{
    type: ViewChild,
    args: ["actionsTpl", { static: true }]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LotListComponent, { className: "LotListComponent", filePath: "src/app/pages/stock/lot-list/lot-list.component.ts", lineNumber: 73 });
})();
export {
  LotListComponent
};
//# sourceMappingURL=chunk-X32GIFXB.js.map
