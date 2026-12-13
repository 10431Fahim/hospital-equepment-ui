import {
  BidiModule,
  CdkScrollableModule,
  DOWN_ARROW,
  Directionality,
  DomPortalOutlet,
  ENTER,
  ESCAPE,
  FocusKeyManager,
  FocusMonitor,
  LEFT_ARROW,
  MatRipple,
  MatRippleModule,
  OverlayConfig,
  OverlayModule,
  RIGHT_ARROW,
  SPACE,
  ScrollDispatcher,
  TemplatePortal,
  UP_ARROW,
  ViewportRuler,
  _CdkPrivateStyleLoader,
  _IdGenerator,
  _StructuralStylesLoader,
  _animationsDisabled,
  _getEventTarget,
  _getShadowRoot,
  createFlexibleConnectedPositionStrategy,
  createOverlayRef,
  createRepositionScrollStrategy,
  hasModifierKey,
  isFakeMousedownFromScreenReader,
  isFakeTouchstartFromScreenReader,
  toSignal
} from "./chunk-2KSLMDII.js";
import {
  ArrowLeftRight,
  ArrowUpDown,
  Bell,
  BellRing,
  BookOpen,
  Boxes,
  Building2,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  Ellipsis,
  FileText,
  FolderTree,
  HardDrive,
  History,
  House,
  KeyRound,
  Landmark,
  LayoutDashboard,
  LogOut,
  LucideAngularComponent,
  LucideAngularModule,
  Package,
  PackageCheck,
  PackageMinus,
  QrCode,
  Receipt,
  RefreshCw,
  RotateCcw,
  Scale,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Trash2,
  Truck,
  Upload,
  User,
  UserRound,
  Wallet,
  Wrench,
  X
} from "./chunk-YPDKENCC.js";
import {
  PermissionService,
  environment
} from "./chunk-G4PC66XH.js";
import {
  CommonModule,
  HttpClient,
  HttpParams,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive
} from "./chunk-KSXG423N.js";
import {
  ApplicationRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  DOCUMENT,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Output,
  QueryList,
  Renderer2,
  Subject,
  Subscription,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
  __spreadProps,
  __spreadValues,
  afterNextRender,
  booleanAttribute,
  catchError,
  computed,
  debounceTime,
  distinctUntilChanged,
  filter,
  inject,
  map,
  merge,
  of,
  setClassMetadata,
  signal,
  skipWhile,
  startWith,
  switchMap,
  take,
  takeUntil,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontentQuery,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵdomProperty,
  ɵɵdomTemplate,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinterpolate1,
  ɵɵinvalidFactory,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵviewQuery
} from "./chunk-3NNACKLW.js";

// src/app/core/db/menu-data.ts
var HOME_MENU_ITEM = {
  id: "dashboard",
  label: "Dashboard",
  route: "/dashboard",
  icon: LayoutDashboard,
  module: "dashboard"
};
var BOTTOM_BAR_ITEMS = [
  {
    id: "home",
    label: "Home",
    route: "/dashboard",
    icon: House,
    module: "dashboard",
    matchPrefix: "/dashboard"
  },
  {
    id: "sales",
    label: "Sales",
    route: "/sales/cases",
    icon: Stethoscope,
    module: "cases",
    matchPrefix: "/sales"
  },
  {
    id: "stock",
    label: "Stock",
    route: "/stock/lots",
    icon: Boxes,
    module: "stock",
    matchPrefix: "/stock"
  },
  {
    id: "money",
    label: "Money",
    route: "/money/accounts",
    icon: Wallet,
    module: "accounts",
    matchPrefix: "/money"
  }
];
var MENU_GROUPS = [
  {
    id: "sales",
    label: "Sales",
    items: [
      {
        id: "cases",
        label: "Cases",
        route: "/sales/cases",
        icon: Stethoscope,
        module: "cases"
      },
      {
        id: "quotations",
        label: "Quotations",
        route: "/sales/quotations",
        icon: FileText,
        module: "quotations"
      },
      {
        id: "sales-returns",
        label: "Sales returns",
        route: "/sales/returns",
        icon: RotateCcw,
        module: "salesReturns"
      }
    ]
  },
  {
    id: "purchase",
    label: "Purchase",
    items: [
      {
        id: "purchase-orders",
        label: "Purchase orders",
        route: "/purchase/orders",
        icon: ClipboardList,
        module: "purchaseOrders"
      },
      {
        id: "purchase-receipts",
        label: "Purchase receipts",
        route: "/purchase/receipts",
        icon: PackageCheck,
        module: "purchaseReceipts"
      },
      {
        id: "purchase-returns",
        label: "Purchase returns",
        route: "/purchase/returns",
        icon: PackageMinus,
        module: "purchaseReturns"
      }
    ]
  },
  {
    id: "stock",
    label: "Stock",
    items: [
      {
        id: "lots-and-stock",
        label: "Lots and stock",
        route: "/stock/lots",
        icon: Boxes,
        module: "stock"
      },
      {
        id: "opening-stock",
        label: "Opening stock",
        route: "/stock/opening",
        icon: ArrowUpDown,
        module: "stock",
        ownerOnly: true
      },
      {
        id: "stock-movements",
        label: "Movements",
        route: "/stock/movements",
        icon: History,
        module: "stock"
      },
      {
        id: "write-off",
        label: "Write-off",
        route: "/stock/write-offs",
        icon: Trash2,
        module: "writeOffs"
      },
      {
        id: "transfer",
        label: "Transfer",
        route: "/stock/transfers",
        icon: ArrowLeftRight,
        module: "transfers"
      },
      {
        id: "stock-count",
        label: "Stock count",
        route: "/stock/counts",
        icon: ClipboardCheck,
        module: "stockCounts"
      },
      {
        id: "lot-labels",
        label: "Lot labels",
        route: "/stock/lot-labels",
        icon: QrCode,
        module: "stock"
      },
      {
        id: "alerts",
        label: "Alerts",
        route: "/stock/alerts",
        icon: BellRing,
        module: "stockAlerts"
      }
    ]
  },
  {
    id: "money",
    label: "Money",
    items: [
      {
        id: "accounts",
        label: "Accounts",
        route: "/money/accounts",
        icon: Landmark,
        module: "accounts"
      },
      {
        id: "transactions",
        label: "Transactions",
        route: "/money/transactions",
        icon: ArrowUpDown,
        module: "transactions"
      },
      {
        id: "cash-book",
        label: "Cash book",
        route: "/money/cash-book",
        icon: BookOpen,
        module: "cashBook"
      },
      {
        id: "statements",
        label: "Account statements",
        route: "/money/statements",
        icon: FileText,
        module: "accounts"
      },
      {
        id: "collections-payments",
        label: "Collections and payments",
        route: "/money/collections-payments",
        icon: Wallet,
        module: "collectionsPayments"
      },
      {
        id: "expenses",
        label: "Expenses",
        route: "/money/expenses",
        icon: Receipt,
        module: "expenses"
      },
      {
        id: "reconciliation",
        label: "Reconciliation",
        route: "/money/reconciliation",
        icon: Scale,
        module: "reconciliation"
      },
      {
        id: "ledgers",
        label: "Ledgers",
        route: "/money/ledgers",
        icon: BookOpen,
        module: "ledgers"
      },
      {
        id: "aging",
        label: "Aging",
        route: "/money/aging",
        icon: History,
        module: "ledgers"
      }
    ]
  },
  {
    id: "reports",
    label: "Reports",
    items: [
      {
        id: "hospital-sales-sheet",
        label: "Hospital sales sheet",
        route: "/reports/hospital-sales-sheet",
        icon: FileText,
        module: "reports"
      },
      {
        id: "hospital-supply",
        label: "Hospital supply",
        route: "/reports/hospital-supply",
        icon: Building2,
        module: "reports"
      },
      {
        id: "doctor-sales",
        label: "Doctor sales",
        route: "/reports/doctor-sales",
        icon: Stethoscope,
        module: "reports"
      },
      {
        id: "doctor-commission",
        label: "Doctor commission",
        route: "/reports/doctor-commission",
        icon: UserRound,
        module: "reports"
      },
      {
        id: "technician-summary",
        label: "Technician summary",
        route: "/reports/technician-summary",
        icon: Wrench,
        module: "reports"
      },
      {
        id: "profit-loss",
        label: "Profit and loss",
        route: "/reports/profit-loss",
        icon: Scale,
        module: "reports",
        requiresProfit: true
      },
      {
        id: "profit-by",
        label: "Profit by dimension",
        route: "/reports/profit-by",
        icon: ChartColumn,
        module: "reports",
        requiresProfit: true
      },
      {
        id: "cash-flow",
        label: "Cash flow",
        route: "/reports/cash-flow",
        icon: ArrowLeftRight,
        module: "reports",
        requiresBank: true
      },
      {
        id: "account-balances",
        label: "Account balances",
        route: "/reports/account-balances",
        icon: Landmark,
        module: "reports",
        requiresBank: true
      },
      {
        id: "business-position",
        label: "Business position",
        route: "/reports/business-position",
        icon: ClipboardCheck,
        module: "reports",
        requiresProfit: true
      },
      {
        id: "stock-report",
        label: "Stock valuation",
        route: "/reports/stock-report",
        icon: Boxes,
        module: "reports"
      },
      {
        id: "expiry-report",
        label: "Expiry report",
        route: "/reports/expiry-report",
        icon: BellRing,
        module: "reports"
      },
      {
        id: "low-stock",
        label: "Low stock",
        route: "/reports/low-stock",
        icon: PackageMinus,
        module: "reports"
      },
      {
        id: "stock-movements",
        label: "Movements & counts",
        route: "/reports/stock-movements",
        icon: History,
        module: "reports"
      },
      {
        id: "purchase-reports",
        label: "Purchase & prices",
        route: "/reports/purchase-reports",
        icon: Truck,
        module: "reports"
      },
      {
        id: "sales-analysis",
        label: "Sales & movers",
        route: "/reports/sales-analysis",
        icon: ChartColumn,
        module: "reports"
      },
      {
        id: "expense-report",
        label: "Expense report",
        route: "/reports/expense-report",
        icon: Receipt,
        module: "reports"
      },
      {
        id: "traceability",
        label: "Lot traceability",
        route: "/reports/traceability",
        icon: QrCode,
        module: "reports"
      },
      {
        id: "missing-data",
        label: "Missing data & audit",
        route: "/reports/missing-data",
        icon: ShieldCheck,
        module: "reports"
      }
    ]
  },
  {
    id: "setup",
    label: "Setup",
    items: [
      {
        id: "hospitals",
        label: "Hospitals",
        route: "/setup/hospitals",
        icon: Building2,
        module: "hospitals"
      },
      {
        id: "doctors",
        label: "Doctors",
        route: "/setup/doctors",
        icon: UserRound,
        module: "doctors"
      },
      {
        id: "technicians",
        label: "Technicians",
        route: "/setup/technicians",
        icon: Wrench,
        module: "technicians"
      },
      {
        id: "suppliers",
        label: "Suppliers",
        route: "/setup/suppliers",
        icon: Truck,
        module: "suppliers"
      },
      {
        id: "categories",
        label: "Categories",
        route: "/setup/categories",
        icon: FolderTree,
        module: "categories"
      },
      {
        id: "attributes",
        label: "Attributes",
        route: "/setup/attributes",
        icon: SlidersHorizontal,
        module: "attributes"
      },
      {
        id: "products",
        label: "Products",
        route: "/setup/products",
        icon: Package,
        module: "products"
      },
      {
        id: "settings",
        label: "Settings",
        route: "/setup/settings",
        icon: Settings,
        module: "settings",
        ownerOnly: true
      },
      {
        id: "users",
        label: "Users",
        route: "/setup/users",
        icon: UserRound,
        module: "users",
        ownerOnly: true
      },
      {
        id: "permissions",
        label: "Permission matrix",
        route: "/setup/permissions",
        icon: ShieldCheck,
        module: "permissions",
        ownerOnly: true
      },
      {
        id: "audit-log",
        label: "Audit log",
        route: "/setup/audit-log",
        icon: History,
        module: "auditLog",
        ownerOnly: true
      },
      {
        id: "import",
        label: "Import",
        route: "/setup/import",
        icon: Upload,
        module: "import",
        ownerOnly: true
      },
      {
        id: "backup",
        label: "Backup",
        route: "/setup/backup",
        icon: HardDrive,
        module: "backup",
        ownerOnly: true
      }
    ]
  }
];

// src/app/services/common/attachment.service.ts
var AttachmentService = class _AttachmentService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/attachment`;
  }
  upload(files, meta = {}) {
    const formData = new FormData();
    for (const file of files) {
      formData.append("files", file, file.name);
    }
    if (meta.linkedModule?.trim()) {
      formData.append("linkedModule", meta.linkedModule.trim());
    }
    if (meta.linkedId?.trim()) {
      formData.append("linkedId", meta.linkedId.trim());
    }
    return this.http.post(`${this.apiBase}/upload`, formData);
  }
  link(payload) {
    return this.http.post(`${this.apiBase}/link`, payload);
  }
  getByDocument(payload) {
    return this.http.post(`${this.apiBase}/get-by-document`, payload);
  }
  cancel(id, reason = "Removed by user") {
    return this.http.put(`${this.apiBase}/cancel/${id}`, { reason });
  }
  resolveUrl(url) {
    const raw = (url || "").trim();
    if (!raw) {
      return "";
    }
    if (raw.startsWith("http://") || raw.startsWith("https://") || raw.startsWith("data:") || raw.startsWith("blob:")) {
      return raw;
    }
    const base = environment.apiBaseLink.replace(/\/+$/, "");
    const path = raw.startsWith("/") ? raw : `/${raw}`;
    return `${base}${path}`;
  }
  static {
    this.\u0275fac = function AttachmentService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AttachmentService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AttachmentService, factory: _AttachmentService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AttachmentService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/shared/ui/bottom-bar/bottom-bar.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function BottomBarComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275listener("click", function BottomBarComponent_Conditional_0_Conditional_8_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.closeMore());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("more-sheet__item--active", ctx_r1.isRouteActive(ctx_r1.homeItem.route));
    \u0275\u0275property("routerLink", ctx_r1.homeItem.route);
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r1.homeItem.icon)("size", 18)("strokeWidth", 1.75);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.homeItem.label);
  }
}
function BottomBarComponent_Conditional_0_For_10_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275listener("click", function BottomBarComponent_Conditional_0_For_10_For_5_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.closeMore());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("more-sheet__item--active", ctx_r1.isRouteActive(item_r5.route));
    \u0275\u0275property("routerLink", item_r5.route);
    \u0275\u0275advance();
    \u0275\u0275property("img", item_r5.icon)("size", 18)("strokeWidth", 1.75);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r5.label);
  }
}
function BottomBarComponent_Conditional_0_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 15);
    \u0275\u0275repeaterCreate(4, BottomBarComponent_Conditional_0_For_10_For_5_Template, 4, 7, "a", 11, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(group_r6.label);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(group_r6.items);
  }
}
function BottomBarComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275listener("click", function BottomBarComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMore());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "section", 6)(2, "div", 7)(3, "h2", 8);
    \u0275\u0275text(4, "Menu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 9);
    \u0275\u0275listener("click", function BottomBarComponent_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMore());
    });
    \u0275\u0275element(6, "lucide-icon", 3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 10);
    \u0275\u0275conditionalCreate(8, BottomBarComponent_Conditional_0_Conditional_8_Template, 4, 7, "a", 11);
    \u0275\u0275repeaterCreate(9, BottomBarComponent_Conditional_0_For_10_Template, 6, 1, "div", 12, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("img", ctx_r1.closeIcon)("size", 20)("strokeWidth", 1.75);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.showHome() ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.visibleGroups());
  }
}
function BottomBarComponent_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 16);
    \u0275\u0275listener("click", function BottomBarComponent_For_3_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMore());
    });
    \u0275\u0275element(1, "lucide-icon", 3);
    \u0275\u0275elementStart(2, "span", 4);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bottom-bar__item--active", !ctx_r1.moreOpen() && ctx_r1.isPrefixActive(item_r8.matchPrefix));
    \u0275\u0275property("routerLink", item_r8.route);
    \u0275\u0275advance();
    \u0275\u0275property("img", item_r8.icon)("size", 20)("strokeWidth", 1.75);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r8.label);
  }
}
var BottomBarComponent = class _BottomBarComponent {
  constructor() {
    this.permissionService = inject(PermissionService);
    this.router = inject(Router);
    this.groups = MENU_GROUPS;
    this.items = BOTTOM_BAR_ITEMS;
    this.homeItem = HOME_MENU_ITEM;
    this.moreIcon = Ellipsis;
    this.closeIcon = X;
    this.moreOpen = signal(false, ...ngDevMode ? [{ debugName: "moreOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.currentUrl = toSignal(this.router.events.pipe(filter((event) => event instanceof NavigationEnd), map((event) => event.urlAfterRedirects), startWith(this.router.url)), { initialValue: this.router.url });
    this.showHome = computed(() => this.permissionService.can(this.homeItem.module, "view"), ...ngDevMode ? [{ debugName: "showHome" }] : (
      /* istanbul ignore next */
      []
    ));
    this.visibleBottomItems = computed(() => this.items.filter((item) => this.permissionService.can(item.module, "view")), ...ngDevMode ? [{ debugName: "visibleBottomItems" }] : (
      /* istanbul ignore next */
      []
    ));
    this.visibleGroups = computed(() => this.groups.map((group) => __spreadProps(__spreadValues({}, group), {
      items: group.items.filter((item) => {
        if (item.ownerOnly && !this.permissionService.isOwner()) {
          return false;
        }
        if (item.requiresProfit && !this.permissionService.canSeeProfit()) {
          return false;
        }
        if (item.requiresBank && !this.permissionService.canSeeBank()) {
          return false;
        }
        return this.permissionService.can(item.module, "view");
      })
    })).filter((group) => group.items.length > 0), ...ngDevMode ? [{ debugName: "visibleGroups" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  toggleMore() {
    this.moreOpen.update((open) => !open);
  }
  closeMore() {
    this.moreOpen.set(false);
  }
  isPrefixActive(prefix) {
    const url = this.currentUrl();
    return url === prefix || url.startsWith(`${prefix}/`);
  }
  isRouteActive(route) {
    const url = this.currentUrl();
    return url === route || url.startsWith(`${route}/`);
  }
  static {
    this.\u0275fac = function BottomBarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BottomBarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BottomBarComponent, selectors: [["app-bottom-bar"]], inputs: { groups: "groups", items: "items" }, decls: 8, vars: 7, consts: [["aria-label", "Mobile navigation", 1, "bottom-bar"], [1, "bottom-bar__item", 3, "routerLink", "bottom-bar__item--active"], ["type", "button", 1, "bottom-bar__item", "bottom-bar__button", 3, "click"], [3, "img", "size", "strokeWidth"], [1, "bottom-bar__label"], ["aria-hidden", "true", 1, "more-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-label", "All navigation", 1, "more-sheet"], [1, "more-sheet__header"], [1, "more-sheet__title"], ["type", "button", "aria-label", "Close menu", 1, "more-sheet__close", 3, "click"], [1, "more-sheet__body"], [1, "more-sheet__item", 3, "routerLink", "more-sheet__item--active"], [1, "more-sheet__group"], [1, "more-sheet__item", 3, "click", "routerLink"], [1, "more-sheet__group-label"], [1, "more-sheet__group-items"], [1, "bottom-bar__item", 3, "click", "routerLink"]], template: function BottomBarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, BottomBarComponent_Conditional_0_Template, 11, 4);
        \u0275\u0275elementStart(1, "nav", 0);
        \u0275\u0275repeaterCreate(2, BottomBarComponent_For_3_Template, 4, 7, "a", 1, _forTrack0);
        \u0275\u0275elementStart(4, "button", 2);
        \u0275\u0275listener("click", function BottomBarComponent_Template_button_click_4_listener() {
          return ctx.toggleMore();
        });
        \u0275\u0275element(5, "lucide-icon", 3);
        \u0275\u0275elementStart(6, "span", 4);
        \u0275\u0275text(7, "More");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.moreOpen() ? 0 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.visibleBottomItems());
        \u0275\u0275advance(2);
        \u0275\u0275classProp("bottom-bar__item--active", ctx.moreOpen());
        \u0275\u0275attribute("aria-expanded", ctx.moreOpen());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.moreIcon)("size", 20)("strokeWidth", 1.75);
      }
    }, dependencies: [CommonModule, RouterLink, LucideAngularModule, LucideAngularComponent], styles: ["\n.bottom-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: calc(60px + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background-color: var(--color-surface);\n  border-top: var(--border-width) solid var(--color-border);\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  z-index: 30;\n}\n.bottom-bar__item[_ngcontent-%COMP%] {\n  min-height: var(--touch-target-min);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  color: var(--color-muted);\n  text-decoration: none;\n  font-size: 11px;\n  font-weight: 500;\n  padding: var(--space-1) 2px;\n}\n.bottom-bar__item[_ngcontent-%COMP%]:hover {\n  color: var(--color-ink);\n}\n.bottom-bar__button[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  font-family: inherit;\n  cursor: pointer;\n}\n.bottom-bar__item--active[_ngcontent-%COMP%] {\n  color: var(--color-accent);\n  font-weight: 600;\n}\n.bottom-bar__label[_ngcontent-%COMP%] {\n  line-height: 1.1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.more-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background-color: rgba(30, 42, 50, 0.35);\n  z-index: 28;\n}\n.more-sheet[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: calc(60px + env(safe-area-inset-bottom, 0px));\n  max-height: 75vh;\n  background-color: var(--color-surface);\n  border-top: var(--border-width) solid var(--color-border);\n  border-top-left-radius: var(--radius);\n  border-top-right-radius: var(--radius);\n  box-shadow: var(--shadow-popover);\n  display: flex;\n  flex-direction: column;\n  z-index: 29;\n}\n.more-sheet__header[_ngcontent-%COMP%] {\n  height: 52px;\n  padding: 0 var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-shrink: 0;\n}\n.more-sheet__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.more-sheet__close[_ngcontent-%COMP%] {\n  min-width: var(--touch-target-min);\n  min-height: var(--touch-target-min);\n  border: 0;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-ink);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.more-sheet__body[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  padding: var(--space-3) var(--space-4) var(--space-6);\n}\n.more-sheet__group[_ngcontent-%COMP%] {\n  margin-top: var(--space-4);\n}\n.more-sheet__group-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  margin-bottom: var(--space-1);\n}\n.more-sheet__group-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.more-sheet__item[_ngcontent-%COMP%] {\n  min-height: var(--touch-target-min);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  color: var(--color-ink);\n  text-decoration: none;\n  font-size: 15px;\n}\n.more-sheet__item[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.more-sheet__item[_ngcontent-%COMP%]   lucide-icon[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.more-sheet__item--active[_ngcontent-%COMP%] {\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  font-weight: 500;\n}\n.more-sheet__item--active[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-accent-hover);\n  color: var(--color-accent-contrast);\n}\n.more-sheet__item--active[_ngcontent-%COMP%]   lucide-icon[_ngcontent-%COMP%] {\n  color: var(--color-accent-contrast);\n}\n/*# sourceMappingURL=bottom-bar.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BottomBarComponent, [{
    type: Component,
    args: [{ selector: "app-bottom-bar", standalone: true, imports: [CommonModule, RouterLink, LucideAngularModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    @if (moreOpen()) {
      <div
        class="more-backdrop"
        (click)="closeMore()"
        aria-hidden="true"
      ></div>
      <section
        class="more-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="All navigation"
      >
        <div class="more-sheet__header">
          <h2 class="more-sheet__title">Menu</h2>
          <button
            type="button"
            class="more-sheet__close"
            aria-label="Close menu"
            (click)="closeMore()"
          >
            <lucide-icon [img]="closeIcon" [size]="20" [strokeWidth]="1.75" />
          </button>
        </div>

        <div class="more-sheet__body">
          @if (showHome()) {
            <a
              [routerLink]="homeItem.route"
              class="more-sheet__item"
              [class.more-sheet__item--active]="isRouteActive(homeItem.route)"
              (click)="closeMore()"
            >
              <lucide-icon [img]="homeItem.icon" [size]="18" [strokeWidth]="1.75" />
              <span>{{ homeItem.label }}</span>
            </a>
          }

          @for (group of visibleGroups(); track group.id) {
            <div class="more-sheet__group">
              <div class="more-sheet__group-label">{{ group.label }}</div>
              <div class="more-sheet__group-items">
                @for (item of group.items; track item.id) {
                  <a
                    [routerLink]="item.route"
                    class="more-sheet__item"
                    [class.more-sheet__item--active]="isRouteActive(item.route)"
                    (click)="closeMore()"
                  >
                    <lucide-icon [img]="item.icon" [size]="18" [strokeWidth]="1.75" />
                    <span>{{ item.label }}</span>
                  </a>
                }
              </div>
            </div>
          }
        </div>
      </section>
    }

    <nav class="bottom-bar" aria-label="Mobile navigation">
      @for (item of visibleBottomItems(); track item.id) {
        <a
          [routerLink]="item.route"
          class="bottom-bar__item"
          [class.bottom-bar__item--active]="!moreOpen() && isPrefixActive(item.matchPrefix)"
          (click)="closeMore()"
        >
          <lucide-icon [img]="item.icon" [size]="20" [strokeWidth]="1.75" />
          <span class="bottom-bar__label">{{ item.label }}</span>
        </a>
      }

      <button
        type="button"
        class="bottom-bar__item bottom-bar__button"
        [class.bottom-bar__item--active]="moreOpen()"
        [attr.aria-expanded]="moreOpen()"
        (click)="toggleMore()"
      >
        <lucide-icon [img]="moreIcon" [size]="20" [strokeWidth]="1.75" />
        <span class="bottom-bar__label">More</span>
      </button>
    </nav>
  `, styles: ["/* angular:styles/component:scss;07d13f32cde87b83b0744958682c778ad88f28886407580bc7a4e35e03bb48ed;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/bottom-bar/bottom-bar.component.ts */\n.bottom-bar {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: calc(60px + env(safe-area-inset-bottom, 0px));\n  padding-bottom: env(safe-area-inset-bottom, 0px);\n  background-color: var(--color-surface);\n  border-top: var(--border-width) solid var(--color-border);\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  z-index: 30;\n}\n.bottom-bar__item {\n  min-height: var(--touch-target-min);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  color: var(--color-muted);\n  text-decoration: none;\n  font-size: 11px;\n  font-weight: 500;\n  padding: var(--space-1) 2px;\n}\n.bottom-bar__item:hover {\n  color: var(--color-ink);\n}\n.bottom-bar__button {\n  border: 0;\n  background: transparent;\n  font-family: inherit;\n  cursor: pointer;\n}\n.bottom-bar__item--active {\n  color: var(--color-accent);\n  font-weight: 600;\n}\n.bottom-bar__label {\n  line-height: 1.1;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 100%;\n}\n.more-backdrop {\n  position: fixed;\n  inset: 0;\n  background-color: rgba(30, 42, 50, 0.35);\n  z-index: 28;\n}\n.more-sheet {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: calc(60px + env(safe-area-inset-bottom, 0px));\n  max-height: 75vh;\n  background-color: var(--color-surface);\n  border-top: var(--border-width) solid var(--color-border);\n  border-top-left-radius: var(--radius);\n  border-top-right-radius: var(--radius);\n  box-shadow: var(--shadow-popover);\n  display: flex;\n  flex-direction: column;\n  z-index: 29;\n}\n.more-sheet__header {\n  height: 52px;\n  padding: 0 var(--space-4);\n  border-bottom: var(--border-width) solid var(--color-border);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-shrink: 0;\n}\n.more-sheet__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.more-sheet__close {\n  min-width: var(--touch-target-min);\n  min-height: var(--touch-target-min);\n  border: 0;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-ink);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.more-sheet__body {\n  overflow-y: auto;\n  padding: var(--space-3) var(--space-4) var(--space-6);\n}\n.more-sheet__group {\n  margin-top: var(--space-4);\n}\n.more-sheet__group-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  margin-bottom: var(--space-1);\n}\n.more-sheet__group-items {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.more-sheet__item {\n  min-height: var(--touch-target-min);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  color: var(--color-ink);\n  text-decoration: none;\n  font-size: 15px;\n}\n.more-sheet__item:hover {\n  background-color: var(--color-row-hover);\n}\n.more-sheet__item lucide-icon {\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.more-sheet__item--active {\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  font-weight: 500;\n}\n.more-sheet__item--active:hover {\n  background-color: var(--color-accent-hover);\n  color: var(--color-accent-contrast);\n}\n.more-sheet__item--active lucide-icon {\n  color: var(--color-accent-contrast);\n}\n/*# sourceMappingURL=bottom-bar.component.css.map */\n"] }]
  }], null, { groups: [{
    type: Input
  }], items: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BottomBarComponent, { className: "BottomBarComponent", filePath: "src/app/shared/ui/bottom-bar/bottom-bar.component.ts", lineNumber: 279 });
})();

// src/app/services/common/platform-tools.service.ts
var PlatformToolsService = class _PlatformToolsService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/platform-tools`;
  }
  search(q) {
    return this.http.post(`${this.apiBase}/search`, { q });
  }
  getNotifications(asOfDate) {
    let params = new HttpParams();
    if (asOfDate) {
      params = params.set("asOfDate", asOfDate);
    }
    return this.http.get(`${this.apiBase}/notifications`, { params });
  }
  getSavedFilters(module) {
    return this.http.post(`${this.apiBase}/saved-filters/get-all`, module ? { module } : {});
  }
  addSavedFilter(payload) {
    return this.http.post(`${this.apiBase}/saved-filters/add`, payload);
  }
  updateSavedFilter(id, payload) {
    return this.http.put(`${this.apiBase}/saved-filters/update/${id}`, payload);
  }
  deleteSavedFilter(id) {
    return this.http.delete(`${this.apiBase}/saved-filters/delete/${id}`);
  }
  exportBackup() {
    return this.http.post(`${this.apiBase}/backup/export`, {}, {
      responseType: "blob",
      observe: "response"
    });
  }
  getBackupHistory() {
    return this.http.get(`${this.apiBase}/backup/history`);
  }
  static {
    this.\u0275fac = function PlatformToolsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PlatformToolsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PlatformToolsService, factory: _PlatformToolsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PlatformToolsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/shared/ui/global-search/global-search.component.ts
var _c0 = ["searchInput"];
var _forTrack02 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.id;
function GlobalSearchComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "kbd", 5);
    \u0275\u0275text(1, "/");
    \u0275\u0275elementEnd();
  }
}
function GlobalSearchComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1, "Searching...");
    \u0275\u0275elementEnd();
  }
}
function GlobalSearchComponent_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.error(), " ");
  }
}
function GlobalSearchComponent_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(' No matching records for "', ctx_r0.query().trim(), '". ');
  }
}
function GlobalSearchComponent_Conditional_6_Conditional_4_For_6_For_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r3.subtitle, " ");
  }
}
function GlobalSearchComponent_Conditional_6_Conditional_4_For_6_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 14);
    \u0275\u0275listener("click", function GlobalSearchComponent_Conditional_6_Conditional_4_For_6_For_4_Template_button_click_0_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r0.openItem(item_r3));
    });
    \u0275\u0275elementStart(1, "span", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, GlobalSearchComponent_Conditional_6_Conditional_4_For_6_For_4_Conditional_3_Template, 2, 1, "span", 16);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r3.subtitle ? 3 : -1);
  }
}
function GlobalSearchComponent_Conditional_6_Conditional_4_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "div", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, GlobalSearchComponent_Conditional_6_Conditional_4_For_6_For_4_Template, 4, 2, "button", 13, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(group_r4.label);
    \u0275\u0275advance();
    \u0275\u0275repeater(group_r4.items);
  }
}
function GlobalSearchComponent_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 10);
    \u0275\u0275text(4, "Esc to close");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(5, GlobalSearchComponent_Conditional_6_Conditional_4_For_6_Template, 5, 1, "div", 11, _forTrack02);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.totalCount(), " result", ctx_r0.totalCount() === 1 ? "" : "s");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.visibleGroups());
  }
}
function GlobalSearchComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275conditionalCreate(1, GlobalSearchComponent_Conditional_6_Conditional_1_Template, 2, 0, "div", 7)(2, GlobalSearchComponent_Conditional_6_Conditional_2_Template, 2, 1, "div", 8)(3, GlobalSearchComponent_Conditional_6_Conditional_3_Template, 2, 1, "div", 7)(4, GlobalSearchComponent_Conditional_6_Conditional_4_Template, 7, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.loading() ? 1 : ctx_r0.error() ? 2 : ctx_r0.visibleGroups().length === 0 ? 3 : 4);
  }
}
var GROUP_LABELS = [
  { key: "cases", label: "Sales cases" },
  { key: "lots", label: "Purchase lots" },
  { key: "products", label: "Products" },
  { key: "hospitals", label: "Hospitals" },
  { key: "doctors", label: "Doctors" },
  { key: "technicians", label: "Technicians" },
  { key: "suppliers", label: "Suppliers" }
];
var GlobalSearchComponent = class _GlobalSearchComponent {
  constructor() {
    this.elementRef = inject(ElementRef);
    this.router = inject(Router, { optional: true });
    this.platformToolsService = inject(PlatformToolsService, {
      optional: true
    });
    this.searchIcon = Search;
    this.query = signal("", ...ngDevMode ? [{ debugName: "query" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isFocused = signal(false, ...ngDevMode ? [{ debugName: "isFocused" }] : (
      /* istanbul ignore next */
      []
    ));
    this.isOpen = signal(false, ...ngDevMode ? [{ debugName: "isOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = signal(0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.groups = signal(null, ...ngDevMode ? [{ debugName: "groups" }] : (
      /* istanbul ignore next */
      []
    ));
    this.visibleGroups = computed(() => {
      const current = this.groups();
      if (!current) {
        return [];
      }
      return GROUP_LABELS.map((entry) => ({
        key: entry.key,
        label: entry.label,
        items: current[entry.key] ?? []
      })).filter((entry) => entry.items.length > 0);
    }, ...ngDevMode ? [{ debugName: "visibleGroups" }] : (
      /* istanbul ignore next */
      []
    ));
    this.query$ = new Subject();
    this.destroy$ = new Subject();
    this.query$.pipe(debounceTime(250), distinctUntilChanged(), switchMap((term) => {
      const trimmed = term.trim();
      if (!trimmed) {
        this.loading.set(false);
        this.error.set("");
        this.groups.set(null);
        this.totalCount.set(0);
        this.isOpen.set(false);
        return of(null);
      }
      if (!this.platformToolsService) {
        return of(null);
      }
      this.loading.set(true);
      this.error.set("");
      this.isOpen.set(true);
      return this.platformToolsService.search(trimmed).pipe(catchError(() => {
        this.error.set("Could not search right now.");
        this.loading.set(false);
        return of(null);
      }));
    }), takeUntil(this.destroy$)).subscribe((res) => {
      if (!res) {
        return;
      }
      this.loading.set(false);
      if (!res.success || !res.data) {
        this.error.set(res.message || "Search failed.");
        this.groups.set(null);
        this.totalCount.set(0);
        return;
      }
      this.groups.set(res.data.groups);
      this.totalCount.set(res.data.totalCount);
    });
  }
  onDocumentKeydown(event) {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const target = event.target;
      const tag = target?.tagName?.toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) {
        return;
      }
      if (this.searchInput?.nativeElement) {
        event.preventDefault();
        this.searchInput.nativeElement.focus();
        this.searchInput.nativeElement.select();
      }
    }
  }
  onDocumentClick(event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
  onQueryInput(value) {
    this.query.set(value);
    if (!value.trim()) {
      this.isOpen.set(false);
      this.groups.set(null);
      this.totalCount.set(0);
    }
    this.query$.next(value);
  }
  onFocus() {
    this.isFocused.set(true);
    if (this.query().trim() && (this.groups() || this.loading() || this.error())) {
      this.isOpen.set(true);
    }
  }
  onInputKeydown(event) {
    if (event.key === "Escape") {
      this.isOpen.set(false);
      this.isFocused.set(false);
      this.searchInput?.nativeElement.blur();
    }
  }
  openItem(item) {
    this.isOpen.set(false);
    if (!this.router) {
      return;
    }
    switch (item.module) {
      case "cases":
        void this.router.navigate(["/sales/cases", item.id]);
        break;
      case "products":
        void this.router.navigate(["/setup/products", item.id]);
        break;
      case "lots":
        void this.router.navigate(["/stock/lots"], {
          queryParams: { search: item.title }
        });
        break;
      case "hospitals":
        void this.router.navigate(["/setup/hospitals"], {
          queryParams: { search: item.title }
        });
        break;
      case "doctors":
        void this.router.navigate(["/setup/doctors"], {
          queryParams: { search: item.title }
        });
        break;
      case "technicians":
        void this.router.navigate(["/setup/technicians"], {
          queryParams: { search: item.title }
        });
        break;
      case "suppliers":
        void this.router.navigate(["/setup/suppliers"], {
          queryParams: { search: item.title }
        });
        break;
      default:
        void this.router.navigate(["/dashboard"]);
        break;
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  static {
    this.\u0275fac = function GlobalSearchComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _GlobalSearchComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlobalSearchComponent, selectors: [["app-global-search"]], viewQuery: function GlobalSearchComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.searchInput = _t.first);
      }
    }, hostBindings: function GlobalSearchComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function GlobalSearchComponent_keydown_HostBindingHandler($event) {
          return ctx.onDocumentKeydown($event);
        }, \u0275\u0275resolveDocument)("click", function GlobalSearchComponent_click_HostBindingHandler($event) {
          return ctx.onDocumentClick($event);
        }, \u0275\u0275resolveDocument);
      }
    }, decls: 7, vars: 8, consts: [["searchInput", ""], [1, "global-search"], ["aria-label", "Global search", 1, "global-search__field"], [1, "global-search__icon", 3, "img", "size", "strokeWidth"], ["type", "search", "placeholder", "Search cases, lots, hospitals...", "aria-label", "Global search", 1, "global-search__input", 3, "input", "focus", "keydown", "value"], ["aria-hidden", "true", 1, "global-search__shortcut"], ["role", "listbox", "aria-label", "Global search results", 1, "global-search__dropdown"], [1, "global-search__status"], [1, "global-search__status", "global-search__status--error"], [1, "global-search__header"], [1, "global-search__hint"], [1, "global-search__group"], [1, "global-search__group-label"], ["type", "button", "role", "option", 1, "global-search__item"], ["type", "button", "role", "option", 1, "global-search__item", 3, "click"], [1, "global-search__item-title"], [1, "global-search__item-subtitle"]], template: function GlobalSearchComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "label", 2);
        \u0275\u0275element(2, "lucide-icon", 3);
        \u0275\u0275elementStart(3, "input", 4, 0);
        \u0275\u0275listener("input", function GlobalSearchComponent_Template_input_input_3_listener($event) {
          return ctx.onQueryInput($event.target.value);
        })("focus", function GlobalSearchComponent_Template_input_focus_3_listener() {
          return ctx.onFocus();
        })("keydown", function GlobalSearchComponent_Template_input_keydown_3_listener($event) {
          return ctx.onInputKeydown($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, GlobalSearchComponent_Conditional_5_Template, 2, 0, "kbd", 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, GlobalSearchComponent_Conditional_6_Template, 5, 1, "div", 6);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("global-search--open", ctx.isOpen());
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.searchIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance();
        \u0275\u0275property("value", ctx.query());
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.query() && !ctx.isFocused() ? 5 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isOpen() ? 6 : -1);
      }
    }, dependencies: [CommonModule, LucideAngularModule, LucideAngularComponent], styles: ["\n.global-search[_ngcontent-%COMP%] {\n  position: relative;\n  width: 260px;\n}\n.global-search__field[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.global-search__icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: var(--space-3);\n  color: var(--color-muted);\n  pointer-events: none;\n  display: inline-flex;\n}\n.global-search__input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 36px;\n  padding: 0 34px 0 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  outline: none;\n}\n.global-search__input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-muted);\n}\n.global-search__input[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.global-search__shortcut[_ngcontent-%COMP%] {\n  position: absolute;\n  right: var(--space-2);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 20px;\n  height: 20px;\n  padding: 0 5px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-muted);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 500;\n  pointer-events: none;\n}\n.global-search__dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 4px);\n  right: 0;\n  width: 360px;\n  max-width: calc(100vw - 24px);\n  max-height: 420px;\n  overflow-y: auto;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);\n  z-index: 50;\n}\n.global-search__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.global-search__hint[_ngcontent-%COMP%] {\n  font-size: 11px;\n}\n.global-search__status[_ngcontent-%COMP%] {\n  padding: var(--space-4) var(--space-3);\n  font-size: 13px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.global-search__status--error[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n.global-search__group[_ngcontent-%COMP%] {\n  padding: var(--space-1) 0;\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.global-search__group[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.global-search__group-label[_ngcontent-%COMP%] {\n  padding: var(--space-1) var(--space-3);\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--color-muted);\n  letter-spacing: 0.02em;\n}\n.global-search__item[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  background: transparent;\n  text-align: left;\n  font-family: inherit;\n  cursor: pointer;\n}\n.global-search__item[_ngcontent-%COMP%]:hover, \n.global-search__item[_ngcontent-%COMP%]:focus-visible {\n  background-color: var(--color-row-hover);\n  outline: none;\n}\n.global-search__item-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.global-search__item-subtitle[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.3;\n}\n@media (max-width: 767px) {\n  .global-search[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=global-search.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlobalSearchComponent, [{
    type: Component,
    args: [{ selector: "app-global-search", standalone: true, imports: [CommonModule, LucideAngularModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="global-search" [class.global-search--open]="isOpen()">
  <label class="global-search__field" aria-label="Global search">
    <lucide-icon
      [img]="searchIcon"
      [size]="16"
      [strokeWidth]="1.75"
      class="global-search__icon"
    />
    <input
      #searchInput
      type="search"
      class="global-search__input"
      placeholder="Search cases, lots, hospitals..."
      aria-label="Global search"
      [value]="query()"
      (input)="onQueryInput($any($event.target).value)"
      (focus)="onFocus()"
      (keydown)="onInputKeydown($event)"
    />
    @if (!query() && !isFocused()) {
      <kbd class="global-search__shortcut" aria-hidden="true">/</kbd>
    }
  </label>

  @if (isOpen()) {
    <div
      class="global-search__dropdown"
      role="listbox"
      aria-label="Global search results"
    >
      @if (loading()) {
        <div class="global-search__status">Searching...</div>
      } @else if (error()) {
        <div class="global-search__status global-search__status--error">
          {{ error() }}
        </div>
      } @else if (visibleGroups().length === 0) {
        <div class="global-search__status">
          No matching records for "{{ query().trim() }}".
        </div>
      } @else {
        <div class="global-search__header">
          <span>{{ totalCount() }} result{{ totalCount() === 1 ? '' : 's' }}</span>
          <span class="global-search__hint">Esc to close</span>
        </div>

        @for (group of visibleGroups(); track group.key) {
          <div class="global-search__group">
            <div class="global-search__group-label">{{ group.label }}</div>
            @for (item of group.items; track item.id) {
              <button
                type="button"
                class="global-search__item"
                role="option"
                (click)="openItem(item)"
              >
                <span class="global-search__item-title">{{ item.title }}</span>
                @if (item.subtitle) {
                  <span class="global-search__item-subtitle">
                    {{ item.subtitle }}
                  </span>
                }
              </button>
            }
          </div>
        }
      }
    </div>
  }
</div>
`, styles: ["/* angular:styles/component:scss;c6f349b0e7fc6b8a295aade01d65be2b92dff14b78513cfe66b5a1c2848c1901;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/global-search/global-search.component.ts */\n.global-search {\n  position: relative;\n  width: 260px;\n}\n.global-search__field {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 100%;\n}\n.global-search__icon {\n  position: absolute;\n  left: var(--space-3);\n  color: var(--color-muted);\n  pointer-events: none;\n  display: inline-flex;\n}\n.global-search__input {\n  width: 100%;\n  height: 36px;\n  padding: 0 34px 0 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  outline: none;\n}\n.global-search__input::placeholder {\n  color: var(--color-muted);\n}\n.global-search__input:focus {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.global-search__shortcut {\n  position: absolute;\n  right: var(--space-2);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 20px;\n  height: 20px;\n  padding: 0 5px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  color: var(--color-muted);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 500;\n  pointer-events: none;\n}\n.global-search__dropdown {\n  position: absolute;\n  top: calc(100% + 4px);\n  right: 0;\n  width: 360px;\n  max-width: calc(100vw - 24px);\n  max-height: 420px;\n  overflow-y: auto;\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);\n  z-index: 50;\n}\n.global-search__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--space-2) var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.global-search__hint {\n  font-size: 11px;\n}\n.global-search__status {\n  padding: var(--space-4) var(--space-3);\n  font-size: 13px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.global-search__status--error {\n  color: var(--color-danger);\n}\n.global-search__group {\n  padding: var(--space-1) 0;\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.global-search__group:last-child {\n  border-bottom: none;\n}\n.global-search__group-label {\n  padding: var(--space-1) var(--space-3);\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--color-muted);\n  letter-spacing: 0.02em;\n}\n.global-search__item {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  padding: var(--space-2) var(--space-3);\n  border: none;\n  background: transparent;\n  text-align: left;\n  font-family: inherit;\n  cursor: pointer;\n}\n.global-search__item:hover,\n.global-search__item:focus-visible {\n  background-color: var(--color-row-hover);\n  outline: none;\n}\n.global-search__item-title {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.global-search__item-subtitle {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.3;\n}\n@media (max-width: 767px) {\n  .global-search {\n    display: none;\n  }\n}\n/*# sourceMappingURL=global-search.component.css.map */\n"] }]
  }], () => [], { searchInput: [{
    type: ViewChild,
    args: ["searchInput"]
  }], onDocumentKeydown: [{
    type: HostListener,
    args: ["document:keydown", ["$event"]]
  }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlobalSearchComponent, { className: "GlobalSearchComponent", filePath: "src/app/shared/ui/global-search/global-search.component.ts", lineNumber: 214 });
})();

// src/app/shared/ui/notification-bell/notification-bell.component.ts
var _forTrack03 = ($index, $item) => $item.id;
function NotificationBellComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275ariaProperty("aria-label", \u0275\u0275interpolate1("", ctx_r0.totalCount(), " notifications"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.totalCount() > 99 ? "99+" : ctx_r0.totalCount(), " ");
  }
}
function NotificationBellComponent_Conditional_4_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, "Loading notifications...");
    \u0275\u0275elementEnd();
  }
}
function NotificationBellComponent_Conditional_4_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.error(), " ");
  }
}
function NotificationBellComponent_Conditional_4_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12);
    \u0275\u0275text(1, " No active alerts. Everything is up to date. ");
    \u0275\u0275elementEnd();
  }
}
function NotificationBellComponent_Conditional_4_Conditional_30_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_4_Conditional_30_For_2_Template_button_click_0_listener() {
      const item_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.openItem(item_r4));
    });
    \u0275\u0275element(1, "span", 17);
    \u0275\u0275elementStart(2, "div", 18)(3, "div", 19);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 20);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("notif-bell__dot--danger", item_r4.severity === "danger")("notif-bell__dot--warning", item_r4.severity === "warning");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r4.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r4.description);
  }
}
function NotificationBellComponent_Conditional_4_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, NotificationBellComponent_Conditional_4_Conditional_30_For_2_Template, 7, 6, "button", 15, _forTrack03);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.items());
  }
}
function NotificationBellComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "span", 6);
    \u0275\u0275text(3, "Notifications");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_4_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadNotifications());
    });
    \u0275\u0275element(5, "lucide-icon", 2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 8)(7, "button", 9);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_4_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.navigateTo("/stock/alerts"));
    });
    \u0275\u0275elementStart(8, "span", 10);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 11);
    \u0275\u0275text(11, "Expiring lots");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 9);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_4_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.navigateTo("/reports/low-stock"));
    });
    \u0275\u0275elementStart(13, "span", 10);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 11);
    \u0275\u0275text(16, "Low stock");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "button", 9);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_4_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.navigateTo("/money/aging"));
    });
    \u0275\u0275elementStart(18, "span", 10);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 11);
    \u0275\u0275text(21, "Due receivables");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "button", 9);
    \u0275\u0275listener("click", function NotificationBellComponent_Conditional_4_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.navigateTo("/money/aging"));
    });
    \u0275\u0275elementStart(23, "span", 10);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 11);
    \u0275\u0275text(26, "Due payables");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(27, NotificationBellComponent_Conditional_4_Conditional_27_Template, 2, 0, "div", 12)(28, NotificationBellComponent_Conditional_4_Conditional_28_Template, 2, 1, "div", 13)(29, NotificationBellComponent_Conditional_4_Conditional_29_Template, 2, 0, "div", 12)(30, NotificationBellComponent_Conditional_4_Conditional_30_Template, 3, 0, "div", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.loading());
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.refreshIcon)("size", 14)("strokeWidth", 1.75);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.counts().expiringLots);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.counts().lowStock);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.counts().receivableOver30);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.counts().payableOver30);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.loading() ? 27 : ctx_r0.error() ? 28 : ctx_r0.items().length === 0 ? 29 : 30);
  }
}
var NotificationBellComponent = class _NotificationBellComponent {
  constructor() {
    this.elementRef = inject(ElementRef);
    this.router = inject(Router, { optional: true });
    this.platformToolsService = inject(PlatformToolsService, {
      optional: true
    });
    this.bellIcon = Bell;
    this.refreshIcon = RefreshCw;
    this.isOpen = signal(false, ...ngDevMode ? [{ debugName: "isOpen" }] : (
      /* istanbul ignore next */
      []
    ));
    this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    ));
    this.error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
      /* istanbul ignore next */
      []
    ));
    this.data = signal(null, ...ngDevMode ? [{ debugName: "data" }] : (
      /* istanbul ignore next */
      []
    ));
    this.totalCount = computed(() => this.data()?.totalCount ?? 0, ...ngDevMode ? [{ debugName: "totalCount" }] : (
      /* istanbul ignore next */
      []
    ));
    this.items = computed(() => this.data()?.items ?? [], ...ngDevMode ? [{ debugName: "items" }] : (
      /* istanbul ignore next */
      []
    ));
    this.counts = computed(() => this.data()?.counts ?? {
      expiringLots: 0,
      lowStock: 0,
      receivableOver30: 0,
      payableOver30: 0
    }, ...ngDevMode ? [{ debugName: "counts" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  ngOnInit() {
    if (this.platformToolsService) {
      this.loadNotifications();
    }
  }
  onDocumentClick(event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }
  toggle(event) {
    event.stopPropagation();
    const next = !this.isOpen();
    this.isOpen.set(next);
    if (next && !this.data() && !this.loading()) {
      this.loadNotifications();
    }
  }
  loadNotifications() {
    if (!this.platformToolsService) {
      return;
    }
    this.loading.set(true);
    this.error.set("");
    this.platformToolsService.getNotifications().subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success && res.data) {
          this.data.set(res.data);
        } else {
          this.error.set(res.message || "Could not load notifications.");
        }
      },
      error: () => {
        this.loading.set(false);
        this.error.set("Could not load notifications.");
      }
    });
  }
  openItem(item) {
    this.navigateTo(item.link || "/dashboard");
  }
  navigateTo(link) {
    this.isOpen.set(false);
    if (this.router) {
      void this.router.navigateByUrl(link);
    }
  }
  static {
    this.\u0275fac = function NotificationBellComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NotificationBellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotificationBellComponent, selectors: [["app-notification-bell"]], hostBindings: function NotificationBellComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function NotificationBellComponent_click_HostBindingHandler($event) {
          return ctx.onDocumentClick($event);
        }, \u0275\u0275resolveDocument);
      }
    }, decls: 5, vars: 6, consts: [[1, "notif-bell"], ["type", "button", "aria-label", "Notifications", "title", "Notifications", 1, "notif-bell__btn", 3, "click"], [3, "img", "size", "strokeWidth"], [1, "notif-bell__badge", 3, "aria-label"], ["role", "dialog", "aria-label", "Notifications", 1, "notif-bell__panel"], [1, "notif-bell__header"], [1, "notif-bell__title"], ["type", "button", "aria-label", "Refresh notifications", "title", "Refresh", 1, "notif-bell__refresh", 3, "click", "disabled"], [1, "notif-bell__counts"], ["type", "button", 1, "notif-bell__count-chip", 3, "click"], [1, "notif-bell__count-num"], [1, "notif-bell__count-label"], [1, "notif-bell__empty"], [1, "notif-bell__empty", "notif-bell__empty--error"], [1, "notif-bell__list"], ["type", "button", 1, "notif-bell__item"], ["type", "button", 1, "notif-bell__item", 3, "click"], [1, "notif-bell__dot"], [1, "notif-bell__item-body"], [1, "notif-bell__item-title"], [1, "notif-bell__item-desc"]], template: function NotificationBellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "button", 1);
        \u0275\u0275listener("click", function NotificationBellComponent_Template_button_click_1_listener($event) {
          return ctx.toggle($event);
        });
        \u0275\u0275element(2, "lucide-icon", 2);
        \u0275\u0275conditionalCreate(3, NotificationBellComponent_Conditional_3_Template, 2, 3, "span", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(4, NotificationBellComponent_Conditional_4_Template, 31, 9, "div", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275attribute("aria-expanded", ctx.isOpen());
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.bellIcon)("size", 18)("strokeWidth", 1.75);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.totalCount() > 0 ? 3 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.isOpen() ? 4 : -1);
      }
    }, dependencies: [CommonModule, LucideAngularModule, LucideAngularComponent], styles: ["\n.notif-bell[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n}\n.notif-bell__btn[_ngcontent-%COMP%] {\n  position: relative;\n  height: 36px;\n  min-width: 36px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid transparent;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-ink);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.notif-bell__btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.notif-bell__badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background-color: var(--color-danger);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 16px;\n  text-align: center;\n  font-variant-numeric: tabular-nums;\n}\n.notif-bell__panel[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 6px);\n  right: 0;\n  width: 360px;\n  max-width: calc(100vw - 24px);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);\n  z-index: 50;\n  overflow: hidden;\n}\n.notif-bell__header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.notif-bell__title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.notif-bell__refresh[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: pointer;\n}\n.notif-bell__refresh[_ngcontent-%COMP%]:hover:not(:disabled) {\n  color: var(--color-ink);\n}\n.notif-bell__refresh[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.notif-bell__counts[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-page);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.notif-bell__count-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.notif-bell__count-chip[_ngcontent-%COMP%]:hover {\n  border-color: var(--color-accent);\n}\n.notif-bell__count-num[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.notif-bell__count-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.notif-bell__list[_ngcontent-%COMP%] {\n  max-height: 300px;\n  overflow-y: auto;\n}\n.notif-bell__item[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: flex-start;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: none;\n  border-bottom: var(--border-width) solid var(--color-border);\n  background: transparent;\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.notif-bell__item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.notif-bell__item[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.notif-bell__dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  margin-top: 5px;\n  flex-shrink: 0;\n  background-color: var(--color-muted);\n}\n.notif-bell__dot--danger[_ngcontent-%COMP%] {\n  background-color: var(--color-danger);\n}\n.notif-bell__dot--warning[_ngcontent-%COMP%] {\n  background-color: var(--color-warning);\n}\n.notif-bell__item-body[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.notif-bell__item-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.notif-bell__item-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n  margin-top: 2px;\n}\n.notif-bell__empty[_ngcontent-%COMP%] {\n  padding: var(--space-4) var(--space-3);\n  font-size: 13px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.notif-bell__empty--error[_ngcontent-%COMP%] {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .notif-bell__btn[_ngcontent-%COMP%] {\n    min-width: var(--touch-target-min);\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=notification-bell.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationBellComponent, [{
    type: Component,
    args: [{ selector: "app-notification-bell", standalone: true, imports: [CommonModule, LucideAngularModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <div class="notif-bell">
      <button
        type="button"
        class="notif-bell__btn"
        aria-label="Notifications"
        title="Notifications"
        [attr.aria-expanded]="isOpen()"
        (click)="toggle($event)"
      >
        <lucide-icon [img]="bellIcon" [size]="18" [strokeWidth]="1.75" />
        @if (totalCount() > 0) {
          <span class="notif-bell__badge" aria-label="{{ totalCount() }} notifications">
            {{ totalCount() > 99 ? '99+' : totalCount() }}
          </span>
        }
      </button>

      @if (isOpen()) {
        <div
          class="notif-bell__panel"
          role="dialog"
          aria-label="Notifications"
        >
          <div class="notif-bell__header">
            <span class="notif-bell__title">Notifications</span>
            <button
              type="button"
              class="notif-bell__refresh"
              aria-label="Refresh notifications"
              title="Refresh"
              [disabled]="loading()"
              (click)="loadNotifications()"
            >
              <lucide-icon [img]="refreshIcon" [size]="14" [strokeWidth]="1.75" />
            </button>
          </div>

          <div class="notif-bell__counts">
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/stock/alerts')"
            >
              <span class="notif-bell__count-num">{{ counts().expiringLots }}</span>
              <span class="notif-bell__count-label">Expiring lots</span>
            </button>
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/reports/low-stock')"
            >
              <span class="notif-bell__count-num">{{ counts().lowStock }}</span>
              <span class="notif-bell__count-label">Low stock</span>
            </button>
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/money/aging')"
            >
              <span class="notif-bell__count-num">{{ counts().receivableOver30 }}</span>
              <span class="notif-bell__count-label">Due receivables</span>
            </button>
            <button
              type="button"
              class="notif-bell__count-chip"
              (click)="navigateTo('/money/aging')"
            >
              <span class="notif-bell__count-num">{{ counts().payableOver30 }}</span>
              <span class="notif-bell__count-label">Due payables</span>
            </button>
          </div>

          @if (loading()) {
            <div class="notif-bell__empty">Loading notifications...</div>
          } @else if (error()) {
            <div class="notif-bell__empty notif-bell__empty--error">
              {{ error() }}
            </div>
          } @else if (items().length === 0) {
            <div class="notif-bell__empty">
              No active alerts. Everything is up to date.
            </div>
          } @else {
            <div class="notif-bell__list">
              @for (item of items(); track item.id) {
                <button
                  type="button"
                  class="notif-bell__item"
                  (click)="openItem(item)"
                >
                  <span
                    class="notif-bell__dot"
                    [class.notif-bell__dot--danger]="item.severity === 'danger'"
                    [class.notif-bell__dot--warning]="item.severity === 'warning'"
                  ></span>
                  <div class="notif-bell__item-body">
                    <div class="notif-bell__item-title">{{ item.title }}</div>
                    <div class="notif-bell__item-desc">{{ item.description }}</div>
                  </div>
                </button>
              }
            </div>
          }
        </div>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;512e4b618d5028c4e5e15e30f65e7cba9d3cf796f8b98068bfc64322c5025c10;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/notification-bell/notification-bell.component.ts */\n.notif-bell {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n}\n.notif-bell__btn {\n  position: relative;\n  height: 36px;\n  min-width: 36px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid transparent;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-ink);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.notif-bell__btn:hover {\n  background-color: var(--color-row-hover);\n}\n.notif-bell__badge {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  min-width: 16px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background-color: var(--color-danger);\n  color: #fff;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 16px;\n  text-align: center;\n  font-variant-numeric: tabular-nums;\n}\n.notif-bell__panel {\n  position: absolute;\n  top: calc(100% + 6px);\n  right: 0;\n  width: 360px;\n  max-width: calc(100vw - 24px);\n  background-color: var(--color-surface);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  box-shadow: 0 4px 16px rgba(30, 42, 50, 0.12);\n  z-index: 50;\n  overflow: hidden;\n}\n.notif-bell__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: var(--space-3);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.notif-bell__title {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.notif-bell__refresh {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-muted);\n  cursor: pointer;\n}\n.notif-bell__refresh:hover:not(:disabled) {\n  color: var(--color-ink);\n}\n.notif-bell__refresh:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.notif-bell__counts {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  background-color: var(--color-page);\n  border-bottom: var(--border-width) solid var(--color-border);\n}\n.notif-bell__count-chip {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2);\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-surface);\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.notif-bell__count-chip:hover {\n  border-color: var(--color-accent);\n}\n.notif-bell__count-num {\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--color-ink);\n  font-variant-numeric: tabular-nums;\n}\n.notif-bell__count-label {\n  font-size: 12px;\n  color: var(--color-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.notif-bell__list {\n  max-height: 300px;\n  overflow-y: auto;\n}\n.notif-bell__item {\n  width: 100%;\n  display: flex;\n  align-items: flex-start;\n  gap: var(--space-2);\n  padding: var(--space-3);\n  border: none;\n  border-bottom: var(--border-width) solid var(--color-border);\n  background: transparent;\n  font-family: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.notif-bell__item:last-child {\n  border-bottom: none;\n}\n.notif-bell__item:hover {\n  background-color: var(--color-row-hover);\n}\n.notif-bell__dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  margin-top: 5px;\n  flex-shrink: 0;\n  background-color: var(--color-muted);\n}\n.notif-bell__dot--danger {\n  background-color: var(--color-danger);\n}\n.notif-bell__dot--warning {\n  background-color: var(--color-warning);\n}\n.notif-bell__item-body {\n  min-width: 0;\n}\n.notif-bell__item-title {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--color-ink);\n  line-height: 1.3;\n}\n.notif-bell__item-desc {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.35;\n  margin-top: 2px;\n}\n.notif-bell__empty {\n  padding: var(--space-4) var(--space-3);\n  font-size: 13px;\n  color: var(--color-muted);\n  text-align: center;\n}\n.notif-bell__empty--error {\n  color: var(--color-danger);\n}\n@media (max-width: 767px) {\n  .notif-bell__btn {\n    min-width: var(--touch-target-min);\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=notification-bell.component.css.map */\n"] }]
  }], null, { onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotificationBellComponent, { className: "NotificationBellComponent", filePath: "src/app/shared/ui/notification-bell/notification-bell.component.ts", lineNumber: 349 });
})();

// src/app/shared/ui/sidebar/sidebar.component.ts
var _c02 = () => ({ exact: true });
var _forTrack04 = ($index, $item) => $item.id;
function SidebarComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "a", 10);
    \u0275\u0275element(2, "lucide-icon", 11);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r0.homeItem.route)("routerLinkActiveOptions", \u0275\u0275pureFunction0(6, _c02));
    \u0275\u0275advance();
    \u0275\u0275property("img", ctx_r0.homeItem.icon)("size", 18)("strokeWidth", 1.75);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.homeItem.label);
  }
}
function SidebarComponent_For_13_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 14);
    \u0275\u0275element(2, "lucide-icon", 11);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", item_r2.route);
    \u0275\u0275advance();
    \u0275\u0275property("img", item_r2.icon)("size", 18)("strokeWidth", 1.75);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.label);
  }
}
function SidebarComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 9)(1, "h2", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 13);
    \u0275\u0275repeaterCreate(4, SidebarComponent_For_13_For_5_Template, 5, 5, "li", null, _forTrack04);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r3 = ctx.$implicit;
    \u0275\u0275attribute("aria-labelledby", "nav-group-" + group_r3.id);
    \u0275\u0275advance();
    \u0275\u0275property("id", "nav-group-" + group_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", group_r3.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(group_r3.items);
  }
}
var SidebarComponent = class _SidebarComponent {
  constructor() {
    this.permissionService = inject(PermissionService);
    this.groups = MENU_GROUPS;
    this.homeItem = HOME_MENU_ITEM;
    this.showHome = computed(() => this.permissionService.can(this.homeItem.module, "view"), ...ngDevMode ? [{ debugName: "showHome" }] : (
      /* istanbul ignore next */
      []
    ));
    this.visibleGroups = computed(() => this.groups.map((group) => __spreadProps(__spreadValues({}, group), {
      items: group.items.filter((item) => this.isItemVisible(item))
    })).filter((group) => group.items.length > 0), ...ngDevMode ? [{ debugName: "visibleGroups" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  isItemVisible(item) {
    if (item.ownerOnly && !this.permissionService.isOwner()) {
      return false;
    }
    if (item.requiresProfit && !this.permissionService.canSeeProfit()) {
      return false;
    }
    if (item.requiresBank && !this.permissionService.canSeeBank()) {
      return false;
    }
    return this.permissionService.can(item.module, "view");
  }
  static {
    this.\u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SidebarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["app-sidebar"]], inputs: { groups: "groups" }, decls: 14, vars: 1, consts: [["aria-label", "Primary navigation", 1, "sidebar"], [1, "sidebar__brand"], ["routerLink", "/dashboard", 1, "sidebar__brand-link"], ["aria-hidden", "true", 1, "sidebar__brand-mark"], [1, "sidebar__brand-text"], [1, "sidebar__brand-name"], [1, "sidebar__brand-sub"], [1, "sidebar__nav"], [1, "sidebar__home"], [1, "sidebar__group"], ["routerLinkActive", "sidebar__link--active", 1, "sidebar__link", 3, "routerLink", "routerLinkActiveOptions"], [3, "img", "size", "strokeWidth"], [1, "sidebar__group-label", 3, "id"], [1, "sidebar__list"], ["routerLinkActive", "sidebar__link--active", 1, "sidebar__link", 3, "routerLink"]], template: function SidebarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "aside", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
        \u0275\u0275text(4, "H");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 4)(6, "span", 5);
        \u0275\u0275text(7, "Hospital Inventory");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span", 6);
        \u0275\u0275text(9, "Management");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(10, "nav", 7);
        \u0275\u0275conditionalCreate(11, SidebarComponent_Conditional_11_Template, 5, 7, "div", 8);
        \u0275\u0275repeaterCreate(12, SidebarComponent_For_13_Template, 6, 3, "section", 9, _forTrack04);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(11);
        \u0275\u0275conditional(ctx.showHome() ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.visibleGroups());
      }
    }, dependencies: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule, LucideAngularComponent], styles: ["\n.sidebar[_ngcontent-%COMP%] {\n  width: 240px;\n  height: 100vh;\n  position: fixed;\n  top: 0;\n  left: 0;\n  display: flex;\n  flex-direction: column;\n  background-color: var(--color-surface);\n  border-right: var(--border-width) solid var(--color-border);\n  z-index: 20;\n}\n.sidebar__brand[_ngcontent-%COMP%] {\n  height: 56px;\n  padding: 0 var(--space-4);\n  display: flex;\n  align-items: center;\n  border-bottom: var(--border-width) solid var(--color-border);\n  flex-shrink: 0;\n}\n.sidebar__brand-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  color: var(--color-ink);\n  text-decoration: none;\n}\n.sidebar__brand-link[_ngcontent-%COMP%]:hover {\n  color: var(--color-ink);\n}\n.sidebar__brand-mark[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: var(--radius);\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.sidebar__brand-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.2;\n}\n.sidebar__brand-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.sidebar__brand-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.sidebar__nav[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: var(--space-3) var(--space-2) var(--space-6);\n}\n.sidebar__home[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-3);\n}\n.sidebar__group[_ngcontent-%COMP%] {\n  margin-bottom: var(--space-4);\n}\n.sidebar__group-label[_ngcontent-%COMP%] {\n  margin: 0 0 var(--space-1) 0;\n  padding: 0 var(--space-3);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  line-height: 1.4;\n}\n.sidebar__list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sidebar__link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius);\n  font-size: 14px;\n  color: var(--color-ink);\n  text-decoration: none;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.sidebar__link[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n  color: var(--color-ink);\n}\n.sidebar__link[_ngcontent-%COMP%]   lucide-icon[_ngcontent-%COMP%] {\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.sidebar__link--active[_ngcontent-%COMP%] {\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  font-weight: 500;\n}\n.sidebar__link--active[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-accent-hover);\n  color: var(--color-accent-contrast);\n}\n.sidebar__link--active[_ngcontent-%COMP%]   lucide-icon[_ngcontent-%COMP%] {\n  color: var(--color-accent-contrast);\n}\n/*# sourceMappingURL=sidebar.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarComponent, [{
    type: Component,
    args: [{ selector: "app-sidebar", standalone: true, imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="sidebar__brand">
        <a routerLink="/dashboard" class="sidebar__brand-link">
          <span class="sidebar__brand-mark" aria-hidden="true">H</span>
          <span class="sidebar__brand-text">
            <span class="sidebar__brand-name">Hospital Inventory</span>
            <span class="sidebar__brand-sub">Management</span>
          </span>
        </a>
      </div>

      <nav class="sidebar__nav">
        @if (showHome()) {
          <div class="sidebar__home">
            <a
              [routerLink]="homeItem.route"
              routerLinkActive="sidebar__link--active"
              [routerLinkActiveOptions]="{ exact: true }"
              class="sidebar__link"
            >
              <lucide-icon [img]="homeItem.icon" [size]="18" [strokeWidth]="1.75" />
              <span>{{ homeItem.label }}</span>
            </a>
          </div>
        }

        @for (group of visibleGroups(); track group.id) {
          <section class="sidebar__group" [attr.aria-labelledby]="'nav-group-' + group.id">
            <h2 class="sidebar__group-label" [id]="'nav-group-' + group.id">
              {{ group.label }}
            </h2>
            <ul class="sidebar__list">
              @for (item of group.items; track item.id) {
                <li>
                  <a
                    [routerLink]="item.route"
                    routerLinkActive="sidebar__link--active"
                    class="sidebar__link"
                  >
                    <lucide-icon [img]="item.icon" [size]="18" [strokeWidth]="1.75" />
                    <span>{{ item.label }}</span>
                  </a>
                </li>
              }
            </ul>
          </section>
        }
      </nav>
    </aside>
  `, styles: ["/* angular:styles/component:scss;f748a030c27fc6a213dc6a2fd9f530346796b7e50e154519a738ccb0c71f3290;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/sidebar/sidebar.component.ts */\n.sidebar {\n  width: 240px;\n  height: 100vh;\n  position: fixed;\n  top: 0;\n  left: 0;\n  display: flex;\n  flex-direction: column;\n  background-color: var(--color-surface);\n  border-right: var(--border-width) solid var(--color-border);\n  z-index: 20;\n}\n.sidebar__brand {\n  height: 56px;\n  padding: 0 var(--space-4);\n  display: flex;\n  align-items: center;\n  border-bottom: var(--border-width) solid var(--color-border);\n  flex-shrink: 0;\n}\n.sidebar__brand-link {\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n  color: var(--color-ink);\n  text-decoration: none;\n}\n.sidebar__brand-link:hover {\n  color: var(--color-ink);\n}\n.sidebar__brand-mark {\n  width: 28px;\n  height: 28px;\n  border-radius: var(--radius);\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-weight: 600;\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.sidebar__brand-text {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.2;\n}\n.sidebar__brand-name {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n}\n.sidebar__brand-sub {\n  font-size: 12px;\n  color: var(--color-muted);\n}\n.sidebar__nav {\n  flex: 1;\n  overflow-y: auto;\n  padding: var(--space-3) var(--space-2) var(--space-6);\n}\n.sidebar__home {\n  margin-bottom: var(--space-3);\n}\n.sidebar__group {\n  margin-bottom: var(--space-4);\n}\n.sidebar__group-label {\n  margin: 0 0 var(--space-1) 0;\n  padding: 0 var(--space-3);\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--color-muted);\n  line-height: 1.4;\n}\n.sidebar__list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.sidebar__link {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  padding: var(--space-2) var(--space-3);\n  border-radius: var(--radius);\n  font-size: 14px;\n  color: var(--color-ink);\n  text-decoration: none;\n  transition: background-color 120ms ease, color 120ms ease;\n}\n.sidebar__link:hover {\n  background-color: var(--color-row-hover);\n  color: var(--color-ink);\n}\n.sidebar__link lucide-icon {\n  color: var(--color-muted);\n  flex-shrink: 0;\n}\n.sidebar__link--active {\n  background-color: var(--color-accent);\n  color: var(--color-accent-contrast);\n  font-weight: 500;\n}\n.sidebar__link--active:hover {\n  background-color: var(--color-accent-hover);\n  color: var(--color-accent-contrast);\n}\n.sidebar__link--active lucide-icon {\n  color: var(--color-accent-contrast);\n}\n/*# sourceMappingURL=sidebar.component.css.map */\n"] }]
  }], null, { groups: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "src/app/shared/ui/sidebar/sidebar.component.ts", lineNumber: 205 });
})();

// node_modules/@angular/material/fesm2022/menu.mjs
var _c03 = ["mat-menu-item", ""];
var _c1 = [[["mat-icon"], ["", "matMenuItemIcon", ""]], "*"];
var _c2 = ["mat-icon, [matMenuItemIcon]", "*"];
function MatMenuItem_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 2);
    \u0275\u0275element(1, "polygon", 3);
    \u0275\u0275elementEnd();
  }
}
var _c3 = ["*"];
function MatMenu_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275domListener("click", function MatMenu_ng_template_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closed.emit("click"));
    })("animationstart", function MatMenu_ng_template_0_Template_div_animationstart_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1._onAnimationStart($event.animationName));
    })("animationend", function MatMenu_ng_template_0_Template_div_animationend_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1._onAnimationDone($event.animationName));
    })("animationcancel", function MatMenu_ng_template_0_Template_div_animationcancel_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1._onAnimationDone($event.animationName));
    });
    \u0275\u0275domElementStart(1, "div", 1);
    \u0275\u0275projection(2);
    \u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1._classList);
    \u0275\u0275classProp("mat-menu-panel-animations-disabled", ctx_r1._animationsDisabled)("mat-menu-panel-exit-animation", ctx_r1._panelAnimationState === "void")("mat-menu-panel-animating", ctx_r1._isAnimating());
    \u0275\u0275domProperty("id", ctx_r1.panelId);
    \u0275\u0275attribute("aria-label", ctx_r1.ariaLabel || null)("aria-labelledby", ctx_r1.ariaLabelledby || null)("aria-describedby", ctx_r1.ariaDescribedby || null);
  }
}
var MAT_MENU_PANEL = new InjectionToken("MAT_MENU_PANEL");
var MatMenuItem = class _MatMenuItem {
  _elementRef = inject(ElementRef);
  _document = inject(DOCUMENT);
  _focusMonitor = inject(FocusMonitor);
  _parentMenu = inject(MAT_MENU_PANEL, {
    optional: true
  });
  _changeDetectorRef = inject(ChangeDetectorRef);
  role = "menuitem";
  disabled = false;
  disableRipple = false;
  _hovered = new Subject();
  _focused = new Subject();
  _highlighted = false;
  _triggersSubmenu = false;
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    this._parentMenu?.addItem?.(this);
  }
  focus(origin, options) {
    if (this._focusMonitor && origin) {
      this._focusMonitor.focusVia(this._getHostElement(), origin, options);
    } else {
      this._getHostElement().focus(options);
    }
    this._focused.next(this);
  }
  ngAfterViewInit() {
    if (this._focusMonitor) {
      this._focusMonitor.monitor(this._elementRef, false);
    }
  }
  ngOnDestroy() {
    if (this._focusMonitor) {
      this._focusMonitor.stopMonitoring(this._elementRef);
    }
    if (this._parentMenu && this._parentMenu.removeItem) {
      this._parentMenu.removeItem(this);
    }
    this._hovered.complete();
    this._focused.complete();
  }
  _getTabIndex() {
    return this.disabled ? "-1" : "0";
  }
  _getHostElement() {
    return this._elementRef.nativeElement;
  }
  _checkDisabled(event) {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
    }
  }
  _handleMouseEnter() {
    this._hovered.next(this);
  }
  getLabel() {
    const clone = this._elementRef.nativeElement.cloneNode(true);
    const icons = clone.querySelectorAll("mat-icon, .material-icons");
    for (let i = 0; i < icons.length; i++) {
      icons[i].remove();
    }
    return clone.textContent?.trim() || "";
  }
  _setHighlighted(isHighlighted) {
    this._highlighted = isHighlighted;
    this._changeDetectorRef.markForCheck();
  }
  _setTriggersSubmenu(triggersSubmenu) {
    this._triggersSubmenu = triggersSubmenu;
    this._changeDetectorRef.markForCheck();
  }
  _hasFocus() {
    return this._document && this._document.activeElement === this._getHostElement();
  }
  static \u0275fac = function MatMenuItem_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatMenuItem)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatMenuItem,
    selectors: [["", "mat-menu-item", ""]],
    hostAttrs: [1, "mat-mdc-menu-item", "mat-focus-indicator"],
    hostVars: 8,
    hostBindings: function MatMenuItem_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function MatMenuItem_click_HostBindingHandler($event) {
          return ctx._checkDisabled($event);
        })("mouseenter", function MatMenuItem_mouseenter_HostBindingHandler() {
          return ctx._handleMouseEnter();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("role", ctx.role)("tabindex", ctx._getTabIndex())("aria-disabled", ctx.disabled)("disabled", ctx.disabled || null);
        \u0275\u0275classProp("mat-mdc-menu-item-highlighted", ctx._highlighted)("mat-mdc-menu-item-submenu-trigger", ctx._triggersSubmenu);
      }
    },
    inputs: {
      role: "role",
      disabled: [2, "disabled", "disabled", booleanAttribute],
      disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute]
    },
    exportAs: ["matMenuItem"],
    attrs: _c03,
    ngContentSelectors: _c2,
    decls: 5,
    vars: 3,
    consts: [[1, "mat-mdc-menu-item-text"], ["matRipple", "", 1, "mat-mdc-menu-ripple", 3, "matRippleDisabled", "matRippleTrigger"], ["viewBox", "0 0 5 10", "focusable", "false", "aria-hidden", "true", 1, "mat-mdc-menu-submenu-icon"], ["points", "0,0 5,5 0,10"]],
    template: function MatMenuItem_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c1);
        \u0275\u0275projection(0);
        \u0275\u0275elementStart(1, "span", 0);
        \u0275\u0275projection(2, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275element(3, "div", 1);
        \u0275\u0275conditionalCreate(4, MatMenuItem_Conditional_4_Template, 2, 0, ":svg:svg", 2);
      }
      if (rf & 2) {
        \u0275\u0275advance(3);
        \u0275\u0275property("matRippleDisabled", ctx.disableRipple || ctx.disabled)("matRippleTrigger", ctx._getHostElement());
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx._triggersSubmenu ? 4 : -1);
      }
    },
    dependencies: [MatRipple],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatMenuItem, [{
    type: Component,
    args: [{
      selector: "[mat-menu-item]",
      exportAs: "matMenuItem",
      host: {
        "[attr.role]": "role",
        "class": "mat-mdc-menu-item mat-focus-indicator",
        "[class.mat-mdc-menu-item-highlighted]": "_highlighted",
        "[class.mat-mdc-menu-item-submenu-trigger]": "_triggersSubmenu",
        "[attr.tabindex]": "_getTabIndex()",
        "[attr.aria-disabled]": "disabled",
        "[attr.disabled]": "disabled || null",
        "(click)": "_checkDisabled($event)",
        "(mouseenter)": "_handleMouseEnter()"
      },
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      imports: [MatRipple],
      template: '<ng-content select="mat-icon, [matMenuItemIcon]"></ng-content>\n<span class="mat-mdc-menu-item-text"><ng-content></ng-content></span>\n<div class="mat-mdc-menu-ripple" matRipple\n     [matRippleDisabled]="disableRipple || disabled"\n     [matRippleTrigger]="_getHostElement()">\n</div>\n\n@if (_triggersSubmenu) {\n     <svg\n       class="mat-mdc-menu-submenu-icon"\n       viewBox="0 0 5 10"\n       focusable="false"\n       aria-hidden="true"><polygon points="0,0 5,5 0,10"/></svg>\n}\n'
    }]
  }], () => [], {
    role: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
function throwMatMenuInvalidPositionX() {
  throw Error(`xPosition value must be either 'before' or after'.
      Example: <mat-menu xPosition="before" #menu="matMenu"></mat-menu>`);
}
function throwMatMenuInvalidPositionY() {
  throw Error(`yPosition value must be either 'above' or below'.
      Example: <mat-menu yPosition="above" #menu="matMenu"></mat-menu>`);
}
function throwMatMenuRecursiveError() {
  throw Error(`matMenuTriggerFor: menu cannot contain its own trigger. Assign a menu that is not a parent of the trigger or move the trigger outside of the menu.`);
}
var MAT_MENU_CONTENT = new InjectionToken("MatMenuContent");
var MatMenuContent = class _MatMenuContent {
  _template = inject(TemplateRef);
  _appRef = inject(ApplicationRef);
  _injector = inject(Injector);
  _viewContainerRef = inject(ViewContainerRef);
  _document = inject(DOCUMENT);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _portal;
  _outlet;
  _attached = new Subject();
  constructor() {
  }
  attach(context = {}) {
    if (!this._portal) {
      this._portal = new TemplatePortal(this._template, this._viewContainerRef);
    }
    this.detach();
    if (!this._outlet) {
      this._outlet = new DomPortalOutlet(this._document.createElement("div"), this._appRef, this._injector);
    }
    const element = this._template.elementRef.nativeElement;
    element.parentNode.insertBefore(this._outlet.outletElement, element);
    this._changeDetectorRef.markForCheck();
    this._portal.attach(this._outlet, context);
    this._attached.next();
  }
  detach() {
    if (this._portal?.isAttached) {
      this._portal.detach();
    }
  }
  ngOnDestroy() {
    this.detach();
    this._outlet?.dispose();
  }
  static \u0275fac = function MatMenuContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatMenuContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatMenuContent,
    selectors: [["ng-template", "matMenuContent", ""]],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MAT_MENU_CONTENT,
      useExisting: _MatMenuContent
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatMenuContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[matMenuContent]",
      providers: [{
        provide: MAT_MENU_CONTENT,
        useExisting: MatMenuContent
      }]
    }]
  }], () => [], null);
})();
var MAT_MENU_DEFAULT_OPTIONS = new InjectionToken("mat-menu-default-options", {
  providedIn: "root",
  factory: () => ({
    overlapTrigger: false,
    xPosition: "after",
    yPosition: "below",
    backdropClass: "cdk-overlay-transparent-backdrop"
  })
});
var ENTER_ANIMATION = "_mat-menu-enter";
var EXIT_ANIMATION = "_mat-menu-exit";
var MatMenu = class _MatMenu {
  _elementRef = inject(ElementRef);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _injector = inject(Injector);
  _keyManager;
  _xPosition;
  _yPosition;
  _firstItemFocusRef;
  _exitFallbackTimeout;
  _animationsDisabled = _animationsDisabled();
  _allItems;
  _directDescendantItems = new QueryList();
  _classList = {};
  _panelAnimationState = "void";
  _animationDone = new Subject();
  _isAnimating = signal(false, ...ngDevMode ? [{
    debugName: "_isAnimating"
  }] : []);
  parentMenu;
  direction;
  overlayPanelClass;
  backdropClass;
  ariaLabel;
  ariaLabelledby;
  ariaDescribedby;
  get xPosition() {
    return this._xPosition;
  }
  set xPosition(value) {
    if (value !== "before" && value !== "after" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwMatMenuInvalidPositionX();
    }
    this._xPosition = value;
    this.setPositionClasses();
  }
  get yPosition() {
    return this._yPosition;
  }
  set yPosition(value) {
    if (value !== "above" && value !== "below" && (typeof ngDevMode === "undefined" || ngDevMode)) {
      throwMatMenuInvalidPositionY();
    }
    this._yPosition = value;
    this.setPositionClasses();
  }
  templateRef;
  items;
  lazyContent;
  overlapTrigger = false;
  hasBackdrop;
  set panelClass(classes) {
    const previousPanelClass = this._previousPanelClass;
    const newClassList = __spreadValues({}, this._classList);
    if (previousPanelClass && previousPanelClass.length) {
      previousPanelClass.split(" ").forEach((className) => {
        newClassList[className] = false;
      });
    }
    this._previousPanelClass = classes;
    if (classes && classes.length) {
      classes.split(" ").forEach((className) => {
        newClassList[className] = true;
      });
      this._elementRef.nativeElement.className = "";
    }
    this._classList = newClassList;
  }
  _previousPanelClass;
  get classList() {
    return this.panelClass;
  }
  set classList(classes) {
    this.panelClass = classes;
  }
  closed = new EventEmitter();
  close = this.closed;
  panelId = inject(_IdGenerator).getId("mat-menu-panel-");
  constructor() {
    const defaultOptions = inject(MAT_MENU_DEFAULT_OPTIONS);
    this.overlayPanelClass = defaultOptions.overlayPanelClass || "";
    this._xPosition = defaultOptions.xPosition;
    this._yPosition = defaultOptions.yPosition;
    this.backdropClass = defaultOptions.backdropClass;
    this.overlapTrigger = defaultOptions.overlapTrigger;
    this.hasBackdrop = defaultOptions.hasBackdrop;
  }
  ngOnInit() {
    this.setPositionClasses();
  }
  ngAfterContentInit() {
    this._updateDirectDescendants();
    this._keyManager = new FocusKeyManager(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd();
    this._keyManager.tabOut.subscribe(() => this.closed.emit("tab"));
    this._directDescendantItems.changes.pipe(startWith(this._directDescendantItems), switchMap((items) => merge(...items.map((item) => item._focused)))).subscribe((focusedItem) => this._keyManager.updateActiveItem(focusedItem));
    this._directDescendantItems.changes.subscribe((itemsList) => {
      const manager = this._keyManager;
      if (this._panelAnimationState === "enter" && manager.activeItem?._hasFocus()) {
        const items = itemsList.toArray();
        const index = Math.max(0, Math.min(items.length - 1, manager.activeItemIndex || 0));
        if (items[index] && !items[index].disabled) {
          manager.setActiveItem(index);
        } else {
          manager.setNextItemActive();
        }
      }
    });
  }
  ngOnDestroy() {
    this._keyManager?.destroy();
    this._directDescendantItems.destroy();
    this.closed.complete();
    this._firstItemFocusRef?.destroy();
    clearTimeout(this._exitFallbackTimeout);
  }
  _hovered() {
    const itemChanges = this._directDescendantItems.changes;
    return itemChanges.pipe(startWith(this._directDescendantItems), switchMap((items) => merge(...items.map((item) => item._hovered))));
  }
  addItem(_item) {
  }
  removeItem(_item) {
  }
  _handleKeydown(event) {
    const keyCode = event.keyCode;
    const manager = this._keyManager;
    switch (keyCode) {
      case ESCAPE:
        if (!hasModifierKey(event)) {
          event.preventDefault();
          this.closed.emit("keydown");
        }
        break;
      case LEFT_ARROW:
        if (this.parentMenu && this.direction === "ltr") {
          this.closed.emit("keydown");
        }
        break;
      case RIGHT_ARROW:
        if (this.parentMenu && this.direction === "rtl") {
          this.closed.emit("keydown");
        }
        break;
      default:
        if (keyCode === UP_ARROW || keyCode === DOWN_ARROW) {
          manager.setFocusOrigin("keyboard");
        }
        manager.onKeydown(event);
        return;
    }
  }
  focusFirstItem(origin = "program") {
    this._firstItemFocusRef?.destroy();
    this._firstItemFocusRef = afterNextRender(() => {
      const menuPanel = this._resolvePanel();
      if (!menuPanel || !menuPanel.contains(document.activeElement)) {
        const manager = this._keyManager;
        manager.setFocusOrigin(origin).setFirstItemActive();
        if (!manager.activeItem && menuPanel) {
          menuPanel.focus();
        }
      }
    }, {
      injector: this._injector
    });
  }
  resetActiveItem() {
    this._keyManager.setActiveItem(-1);
  }
  setElevation(_depth) {
  }
  setPositionClasses(posX = this.xPosition, posY = this.yPosition) {
    this._classList = __spreadProps(__spreadValues({}, this._classList), {
      ["mat-menu-before"]: posX === "before",
      ["mat-menu-after"]: posX === "after",
      ["mat-menu-above"]: posY === "above",
      ["mat-menu-below"]: posY === "below"
    });
    this._changeDetectorRef.markForCheck();
  }
  _onAnimationDone(state) {
    const isExit = state === EXIT_ANIMATION;
    if (isExit || state === ENTER_ANIMATION) {
      if (isExit) {
        clearTimeout(this._exitFallbackTimeout);
        this._exitFallbackTimeout = void 0;
      }
      this._animationDone.next(isExit ? "void" : "enter");
      this._isAnimating.set(false);
    }
  }
  _onAnimationStart(state) {
    if (state === ENTER_ANIMATION || state === EXIT_ANIMATION) {
      this._isAnimating.set(true);
    }
  }
  _setIsOpen(isOpen) {
    this._panelAnimationState = isOpen ? "enter" : "void";
    if (isOpen) {
      if (this._keyManager.activeItemIndex === 0) {
        const menuPanel = this._resolvePanel();
        if (menuPanel) {
          menuPanel.scrollTop = 0;
        }
      }
    } else if (!this._animationsDisabled) {
      this._exitFallbackTimeout = setTimeout(() => this._onAnimationDone(EXIT_ANIMATION), 200);
    }
    if (this._animationsDisabled) {
      setTimeout(() => {
        this._onAnimationDone(isOpen ? ENTER_ANIMATION : EXIT_ANIMATION);
      });
    }
    this._changeDetectorRef.markForCheck();
  }
  _updateDirectDescendants() {
    this._allItems.changes.pipe(startWith(this._allItems)).subscribe((items) => {
      this._directDescendantItems.reset(items.filter((item) => item._parentMenu === this));
      this._directDescendantItems.notifyOnChanges();
    });
  }
  _resolvePanel() {
    let menuPanel = null;
    if (this._directDescendantItems.length) {
      menuPanel = this._directDescendantItems.first._getHostElement().closest('[role="menu"]');
    }
    return menuPanel;
  }
  static \u0275fac = function MatMenu_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatMenu)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatMenu,
    selectors: [["mat-menu"]],
    contentQueries: function MatMenu_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuery(dirIndex, MAT_MENU_CONTENT, 5)(dirIndex, MatMenuItem, 5)(dirIndex, MatMenuItem, 4);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.lazyContent = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._allItems = _t);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.items = _t);
      }
    },
    viewQuery: function MatMenu_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(TemplateRef, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.templateRef = _t.first);
      }
    },
    hostVars: 3,
    hostBindings: function MatMenu_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("aria-label", null)("aria-labelledby", null)("aria-describedby", null);
      }
    },
    inputs: {
      backdropClass: "backdropClass",
      ariaLabel: [0, "aria-label", "ariaLabel"],
      ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
      ariaDescribedby: [0, "aria-describedby", "ariaDescribedby"],
      xPosition: "xPosition",
      yPosition: "yPosition",
      overlapTrigger: [2, "overlapTrigger", "overlapTrigger", booleanAttribute],
      hasBackdrop: [2, "hasBackdrop", "hasBackdrop", (value) => value == null ? null : booleanAttribute(value)],
      panelClass: [0, "class", "panelClass"],
      classList: "classList"
    },
    outputs: {
      closed: "closed",
      close: "close"
    },
    exportAs: ["matMenu"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: MAT_MENU_PANEL,
      useExisting: _MatMenu
    }])],
    ngContentSelectors: _c3,
    decls: 1,
    vars: 0,
    consts: [["tabindex", "-1", "role", "menu", 1, "mat-mdc-menu-panel", 3, "click", "animationstart", "animationend", "animationcancel", "id"], [1, "mat-mdc-menu-content"]],
    template: function MatMenu_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275domTemplate(0, MatMenu_ng_template_0_Template, 3, 12, "ng-template");
      }
    },
    styles: ['mat-menu {\n  display: none;\n}\n\n.mat-mdc-menu-content {\n  margin: 0;\n  padding: 8px 0;\n  outline: 0;\n}\n.mat-mdc-menu-content,\n.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {\n  -moz-osx-font-smoothing: grayscale;\n  -webkit-font-smoothing: antialiased;\n  flex: 1;\n  white-space: normal;\n  font-family: var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));\n  line-height: var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));\n  font-size: var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));\n  letter-spacing: var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));\n  font-weight: var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight));\n}\n\n@keyframes _mat-menu-enter {\n  from {\n    opacity: 0;\n    transform: scale(0.8);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@keyframes _mat-menu-exit {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n.mat-mdc-menu-panel {\n  min-width: 112px;\n  max-width: 280px;\n  overflow: auto;\n  box-sizing: border-box;\n  outline: 0;\n  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);\n  border-radius: var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));\n  background-color: var(--mat-menu-container-color, var(--mat-sys-surface-container));\n  box-shadow: var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));\n  will-change: transform, opacity;\n}\n.mat-mdc-menu-panel.mat-menu-panel-exit-animation {\n  animation: _mat-menu-exit 100ms 25ms linear forwards;\n}\n.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {\n  animation: none;\n}\n.mat-mdc-menu-panel.mat-menu-panel-animating {\n  pointer-events: none;\n}\n.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {\n  display: none;\n}\n@media (forced-colors: active) {\n  .mat-mdc-menu-panel {\n    outline: solid 1px;\n  }\n}\n.mat-mdc-menu-panel .mat-divider {\n  border-top-color: var(--mat-menu-divider-color, var(--mat-sys-surface-variant));\n  margin-bottom: var(--mat-menu-divider-bottom-spacing, 8px);\n  margin-top: var(--mat-menu-divider-top-spacing, 8px);\n}\n\n.mat-mdc-menu-item {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: flex-start;\n  overflow: hidden;\n  padding: 0;\n  cursor: pointer;\n  width: 100%;\n  text-align: left;\n  box-sizing: border-box;\n  color: inherit;\n  font-size: inherit;\n  background: none;\n  text-decoration: none;\n  margin: 0;\n  min-height: 48px;\n  padding-left: var(--mat-menu-item-leading-spacing, 12px);\n  padding-right: var(--mat-menu-item-trailing-spacing, 12px);\n  -webkit-user-select: none;\n  user-select: none;\n  cursor: pointer;\n  outline: none;\n  border: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.mat-mdc-menu-item::-moz-focus-inner {\n  border: 0;\n}\n[dir=rtl] .mat-mdc-menu-item {\n  padding-left: var(--mat-menu-item-trailing-spacing, 12px);\n  padding-right: var(--mat-menu-item-leading-spacing, 12px);\n}\n.mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {\n  padding-left: var(--mat-menu-item-with-icon-leading-spacing, 12px);\n  padding-right: var(--mat-menu-item-with-icon-trailing-spacing, 12px);\n}\n[dir=rtl] .mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {\n  padding-left: var(--mat-menu-item-with-icon-trailing-spacing, 12px);\n  padding-right: var(--mat-menu-item-with-icon-leading-spacing, 12px);\n}\n.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {\n  color: var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-menu-item .mat-icon-no-color,\n.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {\n  color: var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant));\n}\n.mat-mdc-menu-item[disabled] {\n  cursor: default;\n  opacity: 0.38;\n}\n.mat-mdc-menu-item[disabled]::after {\n  display: block;\n  position: absolute;\n  content: "";\n  top: 0;\n  left: 0;\n  bottom: 0;\n  right: 0;\n}\n.mat-mdc-menu-item:focus {\n  outline: 0;\n}\n.mat-mdc-menu-item .mat-icon {\n  flex-shrink: 0;\n  margin-right: var(--mat-menu-item-spacing, 12px);\n  height: var(--mat-menu-item-icon-size, 24px);\n  width: var(--mat-menu-item-icon-size, 24px);\n}\n[dir=rtl] .mat-mdc-menu-item {\n  text-align: right;\n}\n[dir=rtl] .mat-mdc-menu-item .mat-icon {\n  margin-right: 0;\n  margin-left: var(--mat-menu-item-spacing, 12px);\n}\n.mat-mdc-menu-item:not([disabled]):hover {\n  background-color: var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));\n}\n.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {\n  background-color: var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));\n}\n@media (forced-colors: active) {\n  .mat-mdc-menu-item {\n    margin-top: 1px;\n  }\n}\n\n.mat-mdc-menu-submenu-icon {\n  width: var(--mat-menu-item-icon-size, 24px);\n  height: 10px;\n  fill: currentColor;\n  padding-left: var(--mat-menu-item-spacing, 12px);\n}\n[dir=rtl] .mat-mdc-menu-submenu-icon {\n  padding-right: var(--mat-menu-item-spacing, 12px);\n  padding-left: 0;\n}\n[dir=rtl] .mat-mdc-menu-submenu-icon polygon {\n  transform: scaleX(-1);\n  transform-origin: center;\n}\n@media (forced-colors: active) {\n  .mat-mdc-menu-submenu-icon {\n    fill: CanvasText;\n  }\n}\n\n.mat-mdc-menu-item .mat-mdc-menu-ripple {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  pointer-events: none;\n}\n'],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatMenu, [{
    type: Component,
    args: [{
      selector: "mat-menu",
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      exportAs: "matMenu",
      host: {
        "[attr.aria-label]": "null",
        "[attr.aria-labelledby]": "null",
        "[attr.aria-describedby]": "null"
      },
      providers: [{
        provide: MAT_MENU_PANEL,
        useExisting: MatMenu
      }],
      template: `<ng-template>
  <div
    class="mat-mdc-menu-panel"
    [id]="panelId"
    [class]="_classList"
    [class.mat-menu-panel-animations-disabled]="_animationsDisabled"
    [class.mat-menu-panel-exit-animation]="_panelAnimationState === 'void'"
    [class.mat-menu-panel-animating]="_isAnimating()"
    (click)="closed.emit('click')"
    tabindex="-1"
    role="menu"
    (animationstart)="_onAnimationStart($event.animationName)"
    (animationend)="_onAnimationDone($event.animationName)"
    (animationcancel)="_onAnimationDone($event.animationName)"
    [attr.aria-label]="ariaLabel || null"
    [attr.aria-labelledby]="ariaLabelledby || null"
    [attr.aria-describedby]="ariaDescribedby || null">
    <div class="mat-mdc-menu-content">
      <ng-content></ng-content>
    </div>
  </div>
</ng-template>
`,
      styles: ['mat-menu {\n  display: none;\n}\n\n.mat-mdc-menu-content {\n  margin: 0;\n  padding: 8px 0;\n  outline: 0;\n}\n.mat-mdc-menu-content,\n.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {\n  -moz-osx-font-smoothing: grayscale;\n  -webkit-font-smoothing: antialiased;\n  flex: 1;\n  white-space: normal;\n  font-family: var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));\n  line-height: var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));\n  font-size: var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));\n  letter-spacing: var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));\n  font-weight: var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight));\n}\n\n@keyframes _mat-menu-enter {\n  from {\n    opacity: 0;\n    transform: scale(0.8);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n@keyframes _mat-menu-exit {\n  from {\n    opacity: 1;\n  }\n  to {\n    opacity: 0;\n  }\n}\n.mat-mdc-menu-panel {\n  min-width: 112px;\n  max-width: 280px;\n  overflow: auto;\n  box-sizing: border-box;\n  outline: 0;\n  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);\n  border-radius: var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));\n  background-color: var(--mat-menu-container-color, var(--mat-sys-surface-container));\n  box-shadow: var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));\n  will-change: transform, opacity;\n}\n.mat-mdc-menu-panel.mat-menu-panel-exit-animation {\n  animation: _mat-menu-exit 100ms 25ms linear forwards;\n}\n.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {\n  animation: none;\n}\n.mat-mdc-menu-panel.mat-menu-panel-animating {\n  pointer-events: none;\n}\n.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {\n  display: none;\n}\n@media (forced-colors: active) {\n  .mat-mdc-menu-panel {\n    outline: solid 1px;\n  }\n}\n.mat-mdc-menu-panel .mat-divider {\n  border-top-color: var(--mat-menu-divider-color, var(--mat-sys-surface-variant));\n  margin-bottom: var(--mat-menu-divider-bottom-spacing, 8px);\n  margin-top: var(--mat-menu-divider-top-spacing, 8px);\n}\n\n.mat-mdc-menu-item {\n  display: flex;\n  position: relative;\n  align-items: center;\n  justify-content: flex-start;\n  overflow: hidden;\n  padding: 0;\n  cursor: pointer;\n  width: 100%;\n  text-align: left;\n  box-sizing: border-box;\n  color: inherit;\n  font-size: inherit;\n  background: none;\n  text-decoration: none;\n  margin: 0;\n  min-height: 48px;\n  padding-left: var(--mat-menu-item-leading-spacing, 12px);\n  padding-right: var(--mat-menu-item-trailing-spacing, 12px);\n  -webkit-user-select: none;\n  user-select: none;\n  cursor: pointer;\n  outline: none;\n  border: none;\n  -webkit-tap-highlight-color: transparent;\n}\n.mat-mdc-menu-item::-moz-focus-inner {\n  border: 0;\n}\n[dir=rtl] .mat-mdc-menu-item {\n  padding-left: var(--mat-menu-item-trailing-spacing, 12px);\n  padding-right: var(--mat-menu-item-leading-spacing, 12px);\n}\n.mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {\n  padding-left: var(--mat-menu-item-with-icon-leading-spacing, 12px);\n  padding-right: var(--mat-menu-item-with-icon-trailing-spacing, 12px);\n}\n[dir=rtl] .mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {\n  padding-left: var(--mat-menu-item-with-icon-trailing-spacing, 12px);\n  padding-right: var(--mat-menu-item-with-icon-leading-spacing, 12px);\n}\n.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {\n  color: var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface));\n}\n.mat-mdc-menu-item .mat-icon-no-color,\n.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {\n  color: var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant));\n}\n.mat-mdc-menu-item[disabled] {\n  cursor: default;\n  opacity: 0.38;\n}\n.mat-mdc-menu-item[disabled]::after {\n  display: block;\n  position: absolute;\n  content: "";\n  top: 0;\n  left: 0;\n  bottom: 0;\n  right: 0;\n}\n.mat-mdc-menu-item:focus {\n  outline: 0;\n}\n.mat-mdc-menu-item .mat-icon {\n  flex-shrink: 0;\n  margin-right: var(--mat-menu-item-spacing, 12px);\n  height: var(--mat-menu-item-icon-size, 24px);\n  width: var(--mat-menu-item-icon-size, 24px);\n}\n[dir=rtl] .mat-mdc-menu-item {\n  text-align: right;\n}\n[dir=rtl] .mat-mdc-menu-item .mat-icon {\n  margin-right: 0;\n  margin-left: var(--mat-menu-item-spacing, 12px);\n}\n.mat-mdc-menu-item:not([disabled]):hover {\n  background-color: var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));\n}\n.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {\n  background-color: var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));\n}\n@media (forced-colors: active) {\n  .mat-mdc-menu-item {\n    margin-top: 1px;\n  }\n}\n\n.mat-mdc-menu-submenu-icon {\n  width: var(--mat-menu-item-icon-size, 24px);\n  height: 10px;\n  fill: currentColor;\n  padding-left: var(--mat-menu-item-spacing, 12px);\n}\n[dir=rtl] .mat-mdc-menu-submenu-icon {\n  padding-right: var(--mat-menu-item-spacing, 12px);\n  padding-left: 0;\n}\n[dir=rtl] .mat-mdc-menu-submenu-icon polygon {\n  transform: scaleX(-1);\n  transform-origin: center;\n}\n@media (forced-colors: active) {\n  .mat-mdc-menu-submenu-icon {\n    fill: CanvasText;\n  }\n}\n\n.mat-mdc-menu-item .mat-mdc-menu-ripple {\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  position: absolute;\n  pointer-events: none;\n}\n']
    }]
  }], () => [], {
    _allItems: [{
      type: ContentChildren,
      args: [MatMenuItem, {
        descendants: true
      }]
    }],
    backdropClass: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    ariaDescribedby: [{
      type: Input,
      args: ["aria-describedby"]
    }],
    xPosition: [{
      type: Input
    }],
    yPosition: [{
      type: Input
    }],
    templateRef: [{
      type: ViewChild,
      args: [TemplateRef]
    }],
    items: [{
      type: ContentChildren,
      args: [MatMenuItem, {
        descendants: false
      }]
    }],
    lazyContent: [{
      type: ContentChild,
      args: [MAT_MENU_CONTENT]
    }],
    overlapTrigger: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    hasBackdrop: [{
      type: Input,
      args: [{
        transform: (value) => value == null ? null : booleanAttribute(value)
      }]
    }],
    panelClass: [{
      type: Input,
      args: ["class"]
    }],
    classList: [{
      type: Input
    }],
    closed: [{
      type: Output
    }],
    close: [{
      type: Output
    }]
  });
})();
var MAT_MENU_SCROLL_STRATEGY = new InjectionToken("mat-menu-scroll-strategy", {
  providedIn: "root",
  factory: () => {
    const injector = inject(Injector);
    return () => createRepositionScrollStrategy(injector);
  }
});
var PANELS_TO_TRIGGERS = /* @__PURE__ */ new WeakMap();
var MatMenuTriggerBase = class _MatMenuTriggerBase {
  _canHaveBackdrop;
  _element = inject(ElementRef);
  _viewContainerRef = inject(ViewContainerRef);
  _menuItemInstance = inject(MatMenuItem, {
    optional: true,
    self: true
  });
  _dir = inject(Directionality, {
    optional: true
  });
  _focusMonitor = inject(FocusMonitor);
  _ngZone = inject(NgZone);
  _injector = inject(Injector);
  _scrollStrategy = inject(MAT_MENU_SCROLL_STRATEGY);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _animationsDisabled = _animationsDisabled();
  _portal;
  _overlayRef = null;
  _menuOpen = false;
  _closingActionsSubscription = Subscription.EMPTY;
  _menuCloseSubscription = Subscription.EMPTY;
  _pendingRemoval;
  _parentMaterialMenu;
  _parentInnerPadding;
  _openedBy = void 0;
  get _menu() {
    return this._menuInternal;
  }
  set _menu(menu) {
    if (menu === this._menuInternal) {
      return;
    }
    this._menuInternal = menu;
    this._menuCloseSubscription.unsubscribe();
    if (menu) {
      if (menu === this._parentMaterialMenu && (typeof ngDevMode === "undefined" || ngDevMode)) {
        throwMatMenuRecursiveError();
      }
      this._menuCloseSubscription = menu.close.subscribe((reason) => {
        this._destroyMenu(reason);
        if ((reason === "click" || reason === "tab") && this._parentMaterialMenu) {
          this._parentMaterialMenu.closed.emit(reason);
        }
      });
    }
    this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu());
  }
  _menuInternal = null;
  constructor(_canHaveBackdrop) {
    this._canHaveBackdrop = _canHaveBackdrop;
    const parentMenu = inject(MAT_MENU_PANEL, {
      optional: true
    });
    this._parentMaterialMenu = parentMenu instanceof MatMenu ? parentMenu : void 0;
  }
  ngOnDestroy() {
    if (this._menu && this._ownsMenu(this._menu)) {
      PANELS_TO_TRIGGERS.delete(this._menu);
    }
    this._pendingRemoval?.unsubscribe();
    this._menuCloseSubscription.unsubscribe();
    this._closingActionsSubscription.unsubscribe();
    if (this._overlayRef) {
      this._overlayRef.dispose();
      this._overlayRef = null;
    }
  }
  get menuOpen() {
    return this._menuOpen;
  }
  get dir() {
    return this._dir && this._dir.value === "rtl" ? "rtl" : "ltr";
  }
  _triggersSubmenu() {
    return !!(this._menuItemInstance && this._parentMaterialMenu && this._menu);
  }
  _closeMenu() {
    this._menu?.close.emit();
  }
  _openMenu(autoFocus) {
    if (this._triggerIsAriaDisabled()) {
      return;
    }
    const menu = this._menu;
    if (this._menuOpen || !menu) {
      return;
    }
    this._pendingRemoval?.unsubscribe();
    const previousTrigger = PANELS_TO_TRIGGERS.get(menu);
    PANELS_TO_TRIGGERS.set(menu, this);
    if (previousTrigger && previousTrigger !== this) {
      previousTrigger._closeMenu();
    }
    const overlayRef = this._createOverlay(menu);
    const overlayConfig = overlayRef.getConfig();
    const positionStrategy = overlayConfig.positionStrategy;
    this._setPosition(menu, positionStrategy);
    if (this._canHaveBackdrop) {
      overlayConfig.hasBackdrop = menu.hasBackdrop == null ? !this._triggersSubmenu() : menu.hasBackdrop;
    } else {
      overlayConfig.hasBackdrop = menu.hasBackdrop ?? false;
    }
    if (!overlayRef.hasAttached()) {
      overlayRef.attach(this._getPortal(menu));
      menu.lazyContent?.attach(this.menuData);
    }
    this._closingActionsSubscription = this._menuClosingActions().subscribe(() => this._closeMenu());
    menu.parentMenu = this._triggersSubmenu() ? this._parentMaterialMenu : void 0;
    menu.direction = this.dir;
    if (autoFocus) {
      menu.focusFirstItem(this._openedBy || "program");
    }
    this._setIsMenuOpen(true);
    if (menu instanceof MatMenu) {
      menu._setIsOpen(true);
      menu._directDescendantItems.changes.pipe(takeUntil(menu.close)).subscribe(() => {
        positionStrategy.withLockedPosition(false).reapplyLastPosition();
        positionStrategy.withLockedPosition(true);
      });
    }
  }
  focus(origin, options) {
    if (this._focusMonitor && origin) {
      this._focusMonitor.focusVia(this._element, origin, options);
    } else {
      this._element.nativeElement.focus(options);
    }
  }
  _destroyMenu(reason) {
    const overlayRef = this._overlayRef;
    const menu = this._menu;
    if (!overlayRef || !this.menuOpen) {
      return;
    }
    this._closingActionsSubscription.unsubscribe();
    this._pendingRemoval?.unsubscribe();
    if (menu instanceof MatMenu && this._ownsMenu(menu)) {
      this._pendingRemoval = menu._animationDone.pipe(take(1)).subscribe(() => {
        overlayRef.detach();
        if (!PANELS_TO_TRIGGERS.has(menu)) {
          menu.lazyContent?.detach();
        }
      });
      menu._setIsOpen(false);
    } else {
      overlayRef.detach();
      menu?.lazyContent?.detach();
    }
    if (menu && this._ownsMenu(menu)) {
      PANELS_TO_TRIGGERS.delete(menu);
    }
    if (this.restoreFocus && (reason === "keydown" || !this._openedBy || !this._triggersSubmenu())) {
      this.focus(this._openedBy);
    }
    this._openedBy = void 0;
    this._setIsMenuOpen(false);
  }
  _setIsMenuOpen(isOpen) {
    if (isOpen !== this._menuOpen) {
      this._menuOpen = isOpen;
      this._menuOpen ? this.menuOpened.emit() : this.menuClosed.emit();
      if (this._triggersSubmenu()) {
        this._menuItemInstance._setHighlighted(isOpen);
      }
      this._changeDetectorRef.markForCheck();
    }
  }
  _createOverlay(menu) {
    if (!this._overlayRef) {
      const config = this._getOverlayConfig(menu);
      this._subscribeToPositions(menu, config.positionStrategy);
      this._overlayRef = createOverlayRef(this._injector, config);
      this._overlayRef.keydownEvents().subscribe((event) => {
        if (this._menu instanceof MatMenu) {
          this._menu._handleKeydown(event);
        }
      });
    }
    return this._overlayRef;
  }
  _getOverlayConfig(menu) {
    return new OverlayConfig({
      positionStrategy: createFlexibleConnectedPositionStrategy(this._injector, this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),
      backdropClass: menu.backdropClass || "cdk-overlay-transparent-backdrop",
      panelClass: menu.overlayPanelClass,
      scrollStrategy: this._scrollStrategy(),
      direction: this._dir || "ltr",
      disableAnimations: this._animationsDisabled
    });
  }
  _subscribeToPositions(menu, position) {
    if (menu.setPositionClasses) {
      position.positionChanges.subscribe((change) => {
        this._ngZone.run(() => {
          const posX = change.connectionPair.overlayX === "start" ? "after" : "before";
          const posY = change.connectionPair.overlayY === "top" ? "below" : "above";
          menu.setPositionClasses(posX, posY);
        });
      });
    }
  }
  _setPosition(menu, positionStrategy) {
    let [originX, originFallbackX] = menu.xPosition === "before" ? ["end", "start"] : ["start", "end"];
    let [overlayY, overlayFallbackY] = menu.yPosition === "above" ? ["bottom", "top"] : ["top", "bottom"];
    let [originY, originFallbackY] = [overlayY, overlayFallbackY];
    let [overlayX, overlayFallbackX] = [originX, originFallbackX];
    let offsetY = 0;
    if (this._triggersSubmenu()) {
      overlayFallbackX = originX = menu.xPosition === "before" ? "start" : "end";
      originFallbackX = overlayX = originX === "end" ? "start" : "end";
      if (this._parentMaterialMenu) {
        if (this._parentInnerPadding == null) {
          const firstItem = this._parentMaterialMenu.items.first;
          this._parentInnerPadding = firstItem ? firstItem._getHostElement().offsetTop : 0;
        }
        offsetY = overlayY === "bottom" ? this._parentInnerPadding : -this._parentInnerPadding;
      }
    } else if (!menu.overlapTrigger) {
      originY = overlayY === "top" ? "bottom" : "top";
      originFallbackY = overlayFallbackY === "top" ? "bottom" : "top";
    }
    positionStrategy.withPositions([{
      originX,
      originY,
      overlayX,
      overlayY,
      offsetY
    }, {
      originX: originFallbackX,
      originY,
      overlayX: overlayFallbackX,
      overlayY,
      offsetY
    }, {
      originX,
      originY: originFallbackY,
      overlayX,
      overlayY: overlayFallbackY,
      offsetY: -offsetY
    }, {
      originX: originFallbackX,
      originY: originFallbackY,
      overlayX: overlayFallbackX,
      overlayY: overlayFallbackY,
      offsetY: -offsetY
    }]);
  }
  _menuClosingActions() {
    const outsideClicks = this._getOutsideClickStream(this._overlayRef);
    const detachments = this._overlayRef.detachments();
    const parentClose = this._parentMaterialMenu ? this._parentMaterialMenu.closed : of();
    const hover = this._parentMaterialMenu ? this._parentMaterialMenu._hovered().pipe(filter((active) => this._menuOpen && active !== this._menuItemInstance)) : of();
    return merge(outsideClicks, parentClose, hover, detachments);
  }
  _getPortal(menu) {
    if (!this._portal || this._portal.templateRef !== menu.templateRef) {
      this._portal = new TemplatePortal(menu.templateRef, this._viewContainerRef);
    }
    return this._portal;
  }
  _ownsMenu(menu) {
    return PANELS_TO_TRIGGERS.get(menu) === this;
  }
  _triggerIsAriaDisabled() {
    return booleanAttribute(this._element.nativeElement.getAttribute("aria-disabled"));
  }
  static \u0275fac = function MatMenuTriggerBase_Factory(__ngFactoryType__) {
    \u0275\u0275invalidFactory();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatMenuTriggerBase
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatMenuTriggerBase, [{
    type: Directive
  }], () => [{
    type: void 0
  }], null);
})();
var MatMenuTrigger = class _MatMenuTrigger extends MatMenuTriggerBase {
  _cleanupTouchstart;
  _hoverSubscription = Subscription.EMPTY;
  get _deprecatedMatMenuTriggerFor() {
    return this.menu;
  }
  set _deprecatedMatMenuTriggerFor(v) {
    this.menu = v;
  }
  get menu() {
    return this._menu;
  }
  set menu(menu) {
    this._menu = menu;
  }
  menuData;
  restoreFocus = true;
  menuOpened = new EventEmitter();
  onMenuOpen = this.menuOpened;
  menuClosed = new EventEmitter();
  onMenuClose = this.menuClosed;
  constructor() {
    super(true);
    const renderer = inject(Renderer2);
    this._cleanupTouchstart = renderer.listen(this._element.nativeElement, "touchstart", (event) => {
      if (!isFakeTouchstartFromScreenReader(event)) {
        this._openedBy = "touch";
      }
    }, {
      passive: true
    });
  }
  triggersSubmenu() {
    return super._triggersSubmenu();
  }
  toggleMenu() {
    return this.menuOpen ? this.closeMenu() : this.openMenu();
  }
  openMenu() {
    this._openMenu(true);
  }
  closeMenu() {
    this._closeMenu();
  }
  updatePosition() {
    this._overlayRef?.updatePosition();
  }
  ngAfterContentInit() {
    this._handleHover();
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._cleanupTouchstart();
    this._hoverSubscription.unsubscribe();
  }
  _getOverlayOrigin() {
    return this._element;
  }
  _getOutsideClickStream(overlayRef) {
    return overlayRef.backdropClick();
  }
  _handleMousedown(event) {
    if (!isFakeMousedownFromScreenReader(event)) {
      this._openedBy = event.button === 0 ? "mouse" : void 0;
      if (this.triggersSubmenu()) {
        event.preventDefault();
      }
    }
  }
  _handleKeydown(event) {
    const keyCode = event.keyCode;
    if (keyCode === ENTER || keyCode === SPACE) {
      this._openedBy = "keyboard";
    }
    if (this.triggersSubmenu() && (keyCode === RIGHT_ARROW && this.dir === "ltr" || keyCode === LEFT_ARROW && this.dir === "rtl")) {
      this._openedBy = "keyboard";
      this.openMenu();
    }
  }
  _handleClick(event) {
    if (this.triggersSubmenu()) {
      event.stopPropagation();
      this.openMenu();
    } else {
      this.toggleMenu();
    }
  }
  _handleHover() {
    if (this.triggersSubmenu() && this._parentMaterialMenu) {
      this._hoverSubscription = this._parentMaterialMenu._hovered().subscribe((active) => {
        if (active === this._menuItemInstance && !active.disabled && this._parentMaterialMenu?._panelAnimationState !== "void") {
          this._openedBy = "mouse";
          this._openMenu(false);
        }
      });
    }
  }
  static \u0275fac = function MatMenuTrigger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatMenuTrigger)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatMenuTrigger,
    selectors: [["", "mat-menu-trigger-for", ""], ["", "matMenuTriggerFor", ""]],
    hostAttrs: [1, "mat-mdc-menu-trigger"],
    hostVars: 3,
    hostBindings: function MatMenuTrigger_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("click", function MatMenuTrigger_click_HostBindingHandler($event) {
          return ctx._handleClick($event);
        })("mousedown", function MatMenuTrigger_mousedown_HostBindingHandler($event) {
          return ctx._handleMousedown($event);
        })("keydown", function MatMenuTrigger_keydown_HostBindingHandler($event) {
          return ctx._handleKeydown($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("aria-haspopup", ctx.menu ? "menu" : null)("aria-expanded", ctx.menuOpen)("aria-controls", ctx.menuOpen ? ctx.menu == null ? null : ctx.menu.panelId : null);
      }
    },
    inputs: {
      _deprecatedMatMenuTriggerFor: [0, "mat-menu-trigger-for", "_deprecatedMatMenuTriggerFor"],
      menu: [0, "matMenuTriggerFor", "menu"],
      menuData: [0, "matMenuTriggerData", "menuData"],
      restoreFocus: [0, "matMenuTriggerRestoreFocus", "restoreFocus"]
    },
    outputs: {
      menuOpened: "menuOpened",
      onMenuOpen: "onMenuOpen",
      menuClosed: "menuClosed",
      onMenuClose: "onMenuClose"
    },
    exportAs: ["matMenuTrigger"],
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatMenuTrigger, [{
    type: Directive,
    args: [{
      selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
      host: {
        "class": "mat-mdc-menu-trigger",
        "[attr.aria-haspopup]": 'menu ? "menu" : null',
        "[attr.aria-expanded]": "menuOpen",
        "[attr.aria-controls]": "menuOpen ? menu?.panelId : null",
        "(click)": "_handleClick($event)",
        "(mousedown)": "_handleMousedown($event)",
        "(keydown)": "_handleKeydown($event)"
      },
      exportAs: "matMenuTrigger"
    }]
  }], () => [], {
    _deprecatedMatMenuTriggerFor: [{
      type: Input,
      args: ["mat-menu-trigger-for"]
    }],
    menu: [{
      type: Input,
      args: ["matMenuTriggerFor"]
    }],
    menuData: [{
      type: Input,
      args: ["matMenuTriggerData"]
    }],
    restoreFocus: [{
      type: Input,
      args: ["matMenuTriggerRestoreFocus"]
    }],
    menuOpened: [{
      type: Output
    }],
    onMenuOpen: [{
      type: Output
    }],
    menuClosed: [{
      type: Output
    }],
    onMenuClose: [{
      type: Output
    }]
  });
})();
var MatContextMenuTrigger = class _MatContextMenuTrigger extends MatMenuTriggerBase {
  _point = {
    x: 0,
    y: 0,
    initialX: 0,
    initialY: 0,
    initialScrollX: 0,
    initialScrollY: 0
  };
  _triggerPressedControl = false;
  _rootNode;
  _document = inject(DOCUMENT);
  _viewportRuler = inject(ViewportRuler);
  _scrollDispatcher = inject(ScrollDispatcher);
  _scrollSubscription;
  get menu() {
    return this._menu;
  }
  set menu(menu) {
    this._menu = menu;
  }
  menuData;
  restoreFocus = true;
  disabled = false;
  menuOpened = new EventEmitter();
  menuClosed = new EventEmitter();
  constructor() {
    super(false);
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._scrollSubscription?.unsubscribe();
  }
  _handleContextMenuEvent(event) {
    if (!this.disabled) {
      event.preventDefault();
      if (this.menuOpen) {
        this._initializePoint(event.clientX, event.clientY);
        this._updatePosition();
      } else {
        this._openContextMenu(event);
      }
    }
  }
  _destroyMenu(reason) {
    super._destroyMenu(reason);
    this._scrollSubscription?.unsubscribe();
  }
  _getOverlayOrigin() {
    return this._point;
  }
  _getOutsideClickStream(overlayRef) {
    return overlayRef.outsidePointerEvents().pipe(skipWhile((event, index) => {
      if (event.type === "contextmenu") {
        return this._isWithinMenuOrTrigger(_getEventTarget(event));
      } else if (event.type === "auxclick") {
        if (index === 0) {
          return true;
        }
        this._rootNode ??= _getShadowRoot(this._element.nativeElement) || this._document;
        return this._isWithinMenuOrTrigger(this._rootNode.elementFromPoint(event.clientX, event.clientY));
      }
      return this._triggerPressedControl && index === 0 && event.ctrlKey;
    }));
  }
  _isWithinMenuOrTrigger(target) {
    if (!target) {
      return false;
    }
    const element = this._element.nativeElement;
    if (target === element || element.contains(target)) {
      return true;
    }
    const overlay = this._overlayRef?.hostElement;
    return overlay === target || !!overlay?.contains(target);
  }
  _openContextMenu(event) {
    if (event.button === 2) {
      this._openedBy = "mouse";
    } else {
      this._openedBy = event.button === 0 ? "keyboard" : void 0;
    }
    this._initializePoint(event.clientX, event.clientY);
    this._triggerPressedControl = event.ctrlKey;
    super._openMenu(true);
    this._scrollSubscription?.unsubscribe();
    this._scrollSubscription = this._scrollDispatcher.scrolled(0).subscribe(() => {
      const position = this._viewportRuler.getViewportScrollPosition();
      const point = this._point;
      point.y = point.initialY + (point.initialScrollY - position.top);
      point.x = point.initialX + (point.initialScrollX - position.left);
      this._updatePosition();
    });
  }
  _initializePoint(x, y) {
    const scrollPosition = this._viewportRuler.getViewportScrollPosition();
    const point = this._point;
    point.x = point.initialX = x;
    point.y = point.initialY = y;
    point.initialScrollX = scrollPosition.left;
    point.initialScrollY = scrollPosition.top;
  }
  _updatePosition() {
    const overlayRef = this._overlayRef;
    if (overlayRef) {
      const positionStrategy = overlayRef.getConfig().positionStrategy;
      positionStrategy.setOrigin(this._point);
      overlayRef.updatePosition();
    }
  }
  static \u0275fac = function MatContextMenuTrigger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatContextMenuTrigger)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _MatContextMenuTrigger,
    selectors: [["", "matContextMenuTriggerFor", ""]],
    hostAttrs: [1, "mat-context-menu-trigger"],
    hostVars: 3,
    hostBindings: function MatContextMenuTrigger_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("contextmenu", function MatContextMenuTrigger_contextmenu_HostBindingHandler($event) {
          return ctx._handleContextMenuEvent($event);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("aria-controls", ctx.menuOpen ? ctx.menu == null ? null : ctx.menu.panelId : null);
        \u0275\u0275classProp("mat-context-menu-trigger-disabled", ctx.disabled);
      }
    },
    inputs: {
      menu: [0, "matContextMenuTriggerFor", "menu"],
      menuData: [0, "matContextMenuTriggerData", "menuData"],
      restoreFocus: [0, "matContextMenuTriggerRestoreFocus", "restoreFocus"],
      disabled: [2, "matContextMenuTriggerDisabled", "disabled", booleanAttribute]
    },
    outputs: {
      menuOpened: "menuOpened",
      menuClosed: "menuClosed"
    },
    exportAs: ["matContextMenuTrigger"],
    features: [\u0275\u0275InheritDefinitionFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatContextMenuTrigger, [{
    type: Directive,
    args: [{
      selector: "[matContextMenuTriggerFor]",
      host: {
        "class": "mat-context-menu-trigger",
        "[class.mat-context-menu-trigger-disabled]": "disabled",
        "[attr.aria-controls]": "menuOpen ? menu?.panelId : null",
        "(contextmenu)": "_handleContextMenuEvent($event)"
      },
      exportAs: "matContextMenuTrigger"
    }]
  }], () => [], {
    menu: [{
      type: Input,
      args: [{
        alias: "matContextMenuTriggerFor",
        required: true
      }]
    }],
    menuData: [{
      type: Input,
      args: ["matContextMenuTriggerData"]
    }],
    restoreFocus: [{
      type: Input,
      args: ["matContextMenuTriggerRestoreFocus"]
    }],
    disabled: [{
      type: Input,
      args: [{
        alias: "matContextMenuTriggerDisabled",
        transform: booleanAttribute
      }]
    }],
    menuOpened: [{
      type: Output
    }],
    menuClosed: [{
      type: Output
    }]
  });
})();
var MatMenuModule = class _MatMenuModule {
  static \u0275fac = function MatMenuModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatMenuModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatMenuModule,
    imports: [MatRippleModule, OverlayModule, MatMenu, MatMenuItem, MatMenuContent, MatMenuTrigger, MatContextMenuTrigger],
    exports: [BidiModule, CdkScrollableModule, MatMenu, MatMenuItem, MatMenuContent, MatMenuTrigger, MatContextMenuTrigger]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatRippleModule, OverlayModule, BidiModule, CdkScrollableModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatMenuModule, [{
    type: NgModule,
    args: [{
      imports: [MatRippleModule, OverlayModule, MatMenu, MatMenuItem, MatMenuContent, MatMenuTrigger, MatContextMenuTrigger],
      exports: [BidiModule, CdkScrollableModule, MatMenu, MatMenuItem, MatMenuContent, MatMenuTrigger, MatContextMenuTrigger]
    }]
  }], null, null);
})();

// src/app/shared/ui/topbar/topbar.component.ts
function TopbarComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 3);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.companyLogoUrl, \u0275\u0275sanitizeUrl)("alt", ctx_r0.companyName || "Company logo");
  }
}
function TopbarComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-notification-bell");
  }
}
var TopbarComponent = class _TopbarComponent {
  constructor() {
    this.title = "Dashboard";
    this.userName = "Account";
    this.userRole = "Owner";
    this.companyLogoUrl = "";
    this.companyName = "";
    this.showNotifications = false;
    this.logout = new EventEmitter();
    this.changePassword = new EventEmitter();
    this.notificationsClick = new EventEmitter();
    this.userIcon = User;
    this.passwordIcon = KeyRound;
    this.logoutIcon = LogOut;
  }
  static {
    this.\u0275fac = function TopbarComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TopbarComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TopbarComponent, selectors: [["app-topbar"]], inputs: { title: "title", userName: "userName", userRole: "userRole", companyLogoUrl: "companyLogoUrl", companyName: "companyName", showNotifications: "showNotifications" }, outputs: { logout: "logout", changePassword: "changePassword", notificationsClick: "notificationsClick" }, decls: 27, vars: 16, consts: [["userMenu", "matMenu"], [1, "topbar"], [1, "topbar__left"], [1, "topbar__logo", 3, "src", "alt"], [1, "topbar__title"], [1, "topbar__right"], ["type", "button", "aria-label", "User menu", 1, "topbar__user-btn", 3, "matMenuTriggerFor"], [3, "img", "size", "strokeWidth"], [1, "topbar__user-name"], ["xPosition", "before"], ["mat-menu-item", "", "disabled", "", 1, "topbar__menu-header"], [1, "topbar__menu-name"], [1, "topbar__menu-role"], ["mat-menu-item", "", "type", "button", 3, "click"], [1, "topbar__menu-icon", 3, "img", "size", "strokeWidth"]], template: function TopbarComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 1)(1, "div", 2);
        \u0275\u0275conditionalCreate(2, TopbarComponent_Conditional_2_Template, 1, 2, "img", 3);
        \u0275\u0275elementStart(3, "h1", 4);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 5);
        \u0275\u0275element(6, "app-global-search");
        \u0275\u0275conditionalCreate(7, TopbarComponent_Conditional_7_Template, 1, 0, "app-notification-bell");
        \u0275\u0275elementStart(8, "button", 6);
        \u0275\u0275element(9, "lucide-icon", 7);
        \u0275\u0275elementStart(10, "span", 8);
        \u0275\u0275text(11);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "mat-menu", 9, 0)(14, "div", 10)(15, "div", 11);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 12);
        \u0275\u0275text(18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "button", 13);
        \u0275\u0275listener("click", function TopbarComponent_Template_button_click_19_listener() {
          return ctx.changePassword.emit();
        });
        \u0275\u0275element(20, "lucide-icon", 14);
        \u0275\u0275elementStart(21, "span");
        \u0275\u0275text(22, "Change password");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "button", 13);
        \u0275\u0275listener("click", function TopbarComponent_Template_button_click_23_listener() {
          return ctx.logout.emit();
        });
        \u0275\u0275element(24, "lucide-icon", 14);
        \u0275\u0275elementStart(25, "span");
        \u0275\u0275text(26, "Log out");
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        const userMenu_r2 = \u0275\u0275reference(13);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.companyLogoUrl ? 2 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.title);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.showNotifications ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("matMenuTriggerFor", userMenu_r2);
        \u0275\u0275advance();
        \u0275\u0275property("img", ctx.userIcon)("size", 18)("strokeWidth", 1.75);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.userName);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.userName);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.userRole);
        \u0275\u0275advance(2);
        \u0275\u0275property("img", ctx.passwordIcon)("size", 16)("strokeWidth", 1.75);
        \u0275\u0275advance(4);
        \u0275\u0275property("img", ctx.logoutIcon)("size", 16)("strokeWidth", 1.75);
      }
    }, dependencies: [
      CommonModule,
      MatMenuModule,
      MatMenu,
      MatMenuItem,
      MatMenuTrigger,
      LucideAngularModule,
      LucideAngularComponent,
      GlobalSearchComponent,
      NotificationBellComponent
    ], styles: ["\n.topbar[_ngcontent-%COMP%] {\n  height: 56px;\n  background-color: var(--color-surface);\n  border-bottom: var(--border-width) solid var(--color-border);\n  padding: 0 var(--space-6);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  position: sticky;\n  top: 0;\n  z-index: 15;\n}\n.topbar__left[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.topbar__logo[_ngcontent-%COMP%] {\n  height: 28px;\n  max-width: 112px;\n  object-fit: contain;\n  border-radius: var(--radius);\n  flex-shrink: 0;\n}\n.topbar__title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.topbar__right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-shrink: 0;\n}\n.topbar__search[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 240px;\n}\n.topbar__search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: var(--space-3);\n  color: var(--color-muted);\n  pointer-events: none;\n  display: inline-flex;\n}\n.topbar__search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 36px;\n  padding: 0 var(--space-3) 0 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  outline: none;\n}\n.topbar__search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--color-muted);\n}\n.topbar__search-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.topbar__icon-btn[_ngcontent-%COMP%], \n.topbar__user-btn[_ngcontent-%COMP%] {\n  height: 36px;\n  min-width: 36px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid transparent;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 14px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  cursor: pointer;\n}\n.topbar__icon-btn[_ngcontent-%COMP%]:hover, \n.topbar__user-btn[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-row-hover);\n}\n.topbar__user-name[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n}\n.topbar__menu-header[_ngcontent-%COMP%] {\n  opacity: 1 !important;\n  cursor: default;\n}\n.topbar__menu-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.2;\n}\n.topbar__menu-role[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.3;\n}\n.topbar__menu-icon[_ngcontent-%COMP%] {\n  margin-right: var(--space-2);\n  vertical-align: middle;\n  display: inline-flex;\n}\n@media (max-width: 767px) {\n  .topbar[_ngcontent-%COMP%] {\n    padding: 0 var(--space-4);\n  }\n  .topbar__search[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .topbar__user-name[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .topbar__icon-btn[_ngcontent-%COMP%], \n   .topbar__user-btn[_ngcontent-%COMP%] {\n    min-width: var(--touch-target-min);\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=topbar.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TopbarComponent, [{
    type: Component,
    args: [{ selector: "app-topbar", standalone: true, imports: [
      CommonModule,
      MatMenuModule,
      LucideAngularModule,
      GlobalSearchComponent,
      NotificationBellComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `
    <header class="topbar">
      <div class="topbar__left">
        @if (companyLogoUrl) {
          <img
            class="topbar__logo"
            [src]="companyLogoUrl"
            [alt]="companyName || 'Company logo'"
          />
        }
        <h1 class="topbar__title">{{ title }}</h1>
      </div>

      <div class="topbar__right">
        <app-global-search />

        @if (showNotifications) {
          <app-notification-bell />
        }

        <button
          type="button"
          class="topbar__user-btn"
          [matMenuTriggerFor]="userMenu"
          aria-label="User menu"
        >
          <lucide-icon [img]="userIcon" [size]="18" [strokeWidth]="1.75" />
          <span class="topbar__user-name">{{ userName }}</span>
        </button>

        <mat-menu #userMenu="matMenu" xPosition="before">
          <div class="topbar__menu-header" mat-menu-item disabled>
            <div class="topbar__menu-name">{{ userName }}</div>
            <div class="topbar__menu-role">{{ userRole }}</div>
          </div>
          <button mat-menu-item type="button" (click)="changePassword.emit()">
            <lucide-icon [img]="passwordIcon" [size]="16" [strokeWidth]="1.75" class="topbar__menu-icon" />
            <span>Change password</span>
          </button>
          <button mat-menu-item type="button" (click)="logout.emit()">
            <lucide-icon [img]="logoutIcon" [size]="16" [strokeWidth]="1.75" class="topbar__menu-icon" />
            <span>Log out</span>
          </button>
        </mat-menu>
      </div>
    </header>
  `, styles: ["/* angular:styles/component:scss;1f8eaab18a4c58fdf48cab0811de9319390d2f7a917d8d2a753d6c84a25c671e;/Users/softlabit/Documents/SoftLab-Projects/Hospital-Inventory-Manage-Admin/src/app/shared/ui/topbar/topbar.component.ts */\n.topbar {\n  height: 56px;\n  background-color: var(--color-surface);\n  border-bottom: var(--border-width) solid var(--color-border);\n  padding: 0 var(--space-6);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: var(--space-4);\n  position: sticky;\n  top: 0;\n  z-index: 15;\n}\n.topbar__left {\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: var(--space-3);\n}\n.topbar__logo {\n  height: 28px;\n  max-width: 112px;\n  object-fit: contain;\n  border-radius: var(--radius);\n  flex-shrink: 0;\n}\n.topbar__title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--color-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.topbar__right {\n  display: flex;\n  align-items: center;\n  gap: var(--space-2);\n  flex-shrink: 0;\n}\n.topbar__search {\n  position: relative;\n  display: flex;\n  align-items: center;\n  width: 240px;\n}\n.topbar__search-icon {\n  position: absolute;\n  left: var(--space-3);\n  color: var(--color-muted);\n  pointer-events: none;\n  display: inline-flex;\n}\n.topbar__search-input {\n  width: 100%;\n  height: 36px;\n  padding: 0 var(--space-3) 0 34px;\n  border: var(--border-width) solid var(--color-border);\n  border-radius: var(--radius);\n  background-color: var(--color-page);\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 13px;\n  outline: none;\n}\n.topbar__search-input::placeholder {\n  color: var(--color-muted);\n}\n.topbar__search-input:focus {\n  border-color: var(--color-accent);\n  background-color: var(--color-surface);\n}\n.topbar__icon-btn,\n.topbar__user-btn {\n  height: 36px;\n  min-width: 36px;\n  padding: 0 var(--space-2);\n  border: var(--border-width) solid transparent;\n  border-radius: var(--radius);\n  background: transparent;\n  color: var(--color-ink);\n  font-family: inherit;\n  font-size: 14px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: var(--space-2);\n  cursor: pointer;\n}\n.topbar__icon-btn:hover,\n.topbar__user-btn:hover {\n  background-color: var(--color-row-hover);\n}\n.topbar__user-name {\n  font-size: 13px;\n  font-weight: 500;\n}\n.topbar__menu-header {\n  opacity: 1 !important;\n  cursor: default;\n}\n.topbar__menu-name {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--color-ink);\n  line-height: 1.2;\n}\n.topbar__menu-role {\n  font-size: 12px;\n  color: var(--color-muted);\n  line-height: 1.3;\n}\n.topbar__menu-icon {\n  margin-right: var(--space-2);\n  vertical-align: middle;\n  display: inline-flex;\n}\n@media (max-width: 767px) {\n  .topbar {\n    padding: 0 var(--space-4);\n  }\n  .topbar__search {\n    display: none;\n  }\n  .topbar__user-name {\n    display: none;\n  }\n  .topbar__icon-btn,\n  .topbar__user-btn {\n    min-width: var(--touch-target-min);\n    min-height: var(--touch-target-min);\n  }\n}\n/*# sourceMappingURL=topbar.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input
  }], userName: [{
    type: Input
  }], userRole: [{
    type: Input
  }], companyLogoUrl: [{
    type: Input
  }], companyName: [{
    type: Input
  }], showNotifications: [{
    type: Input
  }], logout: [{
    type: Output
  }], changePassword: [{
    type: Output
  }], notificationsClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TopbarComponent, { className: "TopbarComponent", filePath: "src/app/shared/ui/topbar/topbar.component.ts", lineNumber: 222 });
})();

export {
  HOME_MENU_ITEM,
  MENU_GROUPS,
  BottomBarComponent,
  AttachmentService,
  PlatformToolsService,
  SidebarComponent,
  TopbarComponent
};
//# sourceMappingURL=chunk-65ST5QK6.js.map
