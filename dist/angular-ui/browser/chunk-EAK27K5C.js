import {
  SetupService
} from "./chunk-WMLIQDBK.js";
import {
  AuthService
} from "./chunk-PTCTNOKO.js";
import {
  AttachmentService,
  BottomBarComponent,
  HOME_MENU_ITEM,
  MENU_GROUPS,
  SidebarComponent,
  TopbarComponent
} from "./chunk-65ST5QK6.js";
import {
  UiService,
  toSignal
} from "./chunk-2KSLMDII.js";
import "./chunk-YPDKENCC.js";
import {
  PermissionService
} from "./chunk-G4PC66XH.js";
import {
  ActivatedRoute,
  CommonModule,
  NavigationEnd,
  Router,
  RouterOutlet
} from "./chunk-KSXG423N.js";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  filter,
  inject,
  map,
  setClassMetadata,
  startWith,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty
} from "./chunk-3NNACKLW.js";

// src/app/auth-guard/permission.guard.ts
var permissionGuard = (route) => {
  const permissionService = inject(PermissionService);
  const router = inject(Router);
  const uiService = inject(UiService);
  const ownerOnly = Boolean(route.data?.["ownerOnly"]);
  if (ownerOnly && !permissionService.isOwner()) {
    uiService.error("You do not have permission to access this page.");
    return router.parseUrl("/dashboard");
  }
  const requiresProfit = Boolean(route.data?.["requiresProfit"]);
  if (requiresProfit && !permissionService.canSeeProfit()) {
    uiService.error("You do not have permission to view profit reports.");
    return router.parseUrl("/dashboard");
  }
  const requiresBank = Boolean(route.data?.["requiresBank"]);
  if (requiresBank && !permissionService.canSeeBank()) {
    uiService.error("You do not have permission to view cash and bank reports.");
    return router.parseUrl("/dashboard");
  }
  const module = route.data?.["module"];
  const action = route.data?.["action"] || "view";
  if (module && !permissionService.can(module, action)) {
    uiService.error("You do not have permission to access this page.");
    return router.parseUrl("/dashboard");
  }
  return true;
};

// src/app/pages/pages.component.ts
var PagesComponent = class _PagesComponent {
  constructor() {
    this.router = inject(Router);
    this.activatedRoute = inject(ActivatedRoute);
    this.authService = inject(AuthService);
    this.setupService = inject(SetupService);
    this.attachmentService = inject(AttachmentService);
    this.uiService = inject(UiService);
    this.companyLogoUrl = computed(() => this.attachmentService.resolveUrl(this.setupService.companyProfile()?.logoUrl), ...ngDevMode ? [{ debugName: "companyLogoUrl" }] : (
      /* istanbul ignore next */
      []
    ));
    this.companyName = computed(() => this.setupService.companyProfile()?.name || "", ...ngDevMode ? [{ debugName: "companyName" }] : (
      /* istanbul ignore next */
      []
    ));
    this.userName = computed(() => this.authService.currentUser()?.name || "Account", ...ngDevMode ? [{ debugName: "userName" }] : (
      /* istanbul ignore next */
      []
    ));
    this.userRole = computed(() => {
      const role = this.authService.currentUser()?.role;
      return role ? role.charAt(0).toUpperCase() + role.slice(1) : "Staff";
    }, ...ngDevMode ? [{ debugName: "userRole" }] : (
      /* istanbul ignore next */
      []
    ));
    this.pageTitle = toSignal(this.router.events.pipe(filter((event) => event instanceof NavigationEnd), startWith(null), map(() => this.resolveTitle())), { initialValue: this.resolveTitle() });
  }
  ngOnInit() {
    if (!this.setupService.companyProfile()) {
      this.setupService.loadActiveCompanyProfile();
    }
  }
  onLogout() {
    this.authService.logout(true);
  }
  onChangePassword() {
    void this.router.navigate(["/change-password"]);
  }
  onNotificationsClick() {
    this.uiService.info("No new notifications");
  }
  resolveTitle() {
    let route = this.activatedRoute;
    while (route?.firstChild) {
      route = route.firstChild;
    }
    const routeTitle = route?.snapshot.data?.["title"];
    if (typeof routeTitle === "string" && routeTitle.length > 0) {
      return routeTitle;
    }
    const url = this.router.url.split("?")[0];
    if (url === "/" || url === HOME_MENU_ITEM.route) {
      return HOME_MENU_ITEM.label;
    }
    for (const group of MENU_GROUPS) {
      const match = group.items.find((item) => item.route === url);
      if (match) {
        return match.label;
      }
    }
    return "Dashboard";
  }
  static {
    this.\u0275fac = function PagesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PagesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PagesComponent, selectors: [["app-pages"]], decls: 9, vars: 6, consts: [[1, "app-shell"], [1, "app-shell__sidebar"], [1, "app-shell__main"], [3, "changePassword", "logout", "notificationsClick", "title", "userName", "userRole", "companyLogoUrl", "companyName", "showNotifications"], [1, "app-shell__content"], [1, "app-shell__bottom-bar"]], template: function PagesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        \u0275\u0275element(2, "app-sidebar");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "div", 2)(4, "app-topbar", 3);
        \u0275\u0275listener("changePassword", function PagesComponent_Template_app_topbar_changePassword_4_listener() {
          return ctx.onChangePassword();
        })("logout", function PagesComponent_Template_app_topbar_logout_4_listener() {
          return ctx.onLogout();
        })("notificationsClick", function PagesComponent_Template_app_topbar_notificationsClick_4_listener() {
          return ctx.onNotificationsClick();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "main", 4);
        \u0275\u0275element(6, "router-outlet");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 5);
        \u0275\u0275element(8, "app-bottom-bar");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275property("title", ctx.pageTitle())("userName", ctx.userName())("userRole", ctx.userRole())("companyLogoUrl", ctx.companyLogoUrl())("companyName", ctx.companyName())("showNotifications", true);
      }
    }, dependencies: [
      CommonModule,
      RouterOutlet,
      SidebarComponent,
      TopbarComponent,
      BottomBarComponent
    ], styles: ["\n.app-shell[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background-color: var(--color-page);\n  color: var(--color-ink);\n}\n.app-shell__main[_ngcontent-%COMP%] {\n  margin-left: 240px;\n  min-height: 100vh;\n  max-width: 100%;\n  overflow-x: clip;\n  display: flex;\n  flex-direction: column;\n}\n.app-shell__content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: var(--space-6);\n  max-width: 1440px;\n  width: 100%;\n}\n.app-shell__bottom-bar[_ngcontent-%COMP%] {\n  display: none;\n}\n@media (max-width: 767px) {\n  .app-shell__sidebar[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .app-shell__main[_ngcontent-%COMP%] {\n    margin-left: 0;\n  }\n  .app-shell__content[_ngcontent-%COMP%] {\n    padding: var(--space-4);\n    padding-bottom: calc(60px + var(--space-6) + env(safe-area-inset-bottom, 0px));\n  }\n  .app-shell__bottom-bar[_ngcontent-%COMP%] {\n    display: block;\n  }\n}\n/*# sourceMappingURL=pages.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PagesComponent, [{
    type: Component,
    args: [{ selector: "app-pages", standalone: true, imports: [
      CommonModule,
      RouterOutlet,
      SidebarComponent,
      TopbarComponent,
      BottomBarComponent
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: '<div class="app-shell">\n  <div class="app-shell__sidebar">\n    <app-sidebar />\n  </div>\n\n  <div class="app-shell__main">\n    <app-topbar\n      [title]="pageTitle()"\n      [userName]="userName()"\n      [userRole]="userRole()"\n      [companyLogoUrl]="companyLogoUrl()"\n      [companyName]="companyName()"\n      [showNotifications]="true"\n      (changePassword)="onChangePassword()"\n      (logout)="onLogout()"\n      (notificationsClick)="onNotificationsClick()"\n    />\n\n    <main class="app-shell__content">\n      <router-outlet />\n    </main>\n  </div>\n\n  <div class="app-shell__bottom-bar">\n    <app-bottom-bar />\n  </div>\n</div>\n', styles: ["/* src/app/pages/pages.component.scss */\n.app-shell {\n  min-height: 100vh;\n  background-color: var(--color-page);\n  color: var(--color-ink);\n}\n.app-shell__main {\n  margin-left: 240px;\n  min-height: 100vh;\n  max-width: 100%;\n  overflow-x: clip;\n  display: flex;\n  flex-direction: column;\n}\n.app-shell__content {\n  flex: 1;\n  padding: var(--space-6);\n  max-width: 1440px;\n  width: 100%;\n}\n.app-shell__bottom-bar {\n  display: none;\n}\n@media (max-width: 767px) {\n  .app-shell__sidebar {\n    display: none;\n  }\n  .app-shell__main {\n    margin-left: 0;\n  }\n  .app-shell__content {\n    padding: var(--space-4);\n    padding-bottom: calc(60px + var(--space-6) + env(safe-area-inset-bottom, 0px));\n  }\n  .app-shell__bottom-bar {\n    display: block;\n  }\n}\n/*# sourceMappingURL=pages.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PagesComponent, { className: "PagesComponent", filePath: "src/app/pages/pages.component.ts", lineNumber: 29 });
})();

// src/app/pages/pages.routes.ts
var loadPlaceholder = () => import("./chunk-CERY4ABR.js").then((m) => m.ShellPlaceholderComponent);
var IMPLEMENTED_ROUTES = /* @__PURE__ */ new Set([
  "sales/cases",
  "sales/quotations",
  "sales/returns",
  "purchase/orders",
  "purchase/receipts",
  "purchase/returns",
  "stock/lots",
  "stock/opening",
  "stock/movements",
  "stock/write-offs",
  "stock/transfers",
  "stock/counts",
  "stock/lot-labels",
  "stock/alerts",
  "money/accounts",
  "money/transactions",
  "money/cash-book",
  "money/statements",
  "money/collections-payments",
  "money/expenses",
  "money/reconciliation",
  "money/ledgers",
  "money/aging",
  "reports/hospital-sales-sheet",
  "reports/hospital-supply",
  "reports/doctor-sales",
  "reports/doctor-commission",
  "reports/technician-summary",
  "reports/profit-loss",
  "reports/profit-by",
  "reports/cash-flow",
  "reports/account-balances",
  "reports/business-position",
  "reports/stock-report",
  "reports/expiry-report",
  "reports/low-stock",
  "reports/stock-movements",
  "reports/purchase-reports",
  "reports/sales-analysis",
  "reports/expense-report",
  "reports/traceability",
  "reports/missing-data",
  "setup/hospitals",
  "setup/doctors",
  "setup/technicians",
  "setup/suppliers",
  "setup/categories",
  "setup/attributes",
  "setup/products",
  "setup/settings",
  "setup/users",
  "setup/permissions",
  "setup/audit-log",
  "setup/import"
]);
var placeholderRoutes = MENU_GROUPS.flatMap((group) => group.items.filter((item) => !IMPLEMENTED_ROUTES.has(item.route.replace(/^\//, ""))).map((item) => ({
  path: item.route.replace(/^\//, ""),
  canActivate: [permissionGuard],
  loadComponent: loadPlaceholder,
  data: {
    title: item.label,
    module: item.module,
    ownerOnly: Boolean(item.ownerOnly)
  }
})));
var routes = [
  {
    path: "",
    component: PagesComponent,
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "dashboard"
      },
      {
        path: "dashboard",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-YYE6JELP.js").then((m) => m.DashboardComponent),
        data: { title: "Dashboard", module: "dashboard" }
      },
      {
        path: "sales/cases",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-YMU4WAXL.js").then((m) => m.SalesCaseListComponent),
        data: { title: "Sales cases", module: "cases" }
      },
      {
        path: "sales/cases/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ESIENWG7.js").then((m) => m.SalesCaseEntryComponent),
        data: { title: "New sales case", module: "cases" }
      },
      {
        path: "sales/cases/:id/edit",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ESIENWG7.js").then((m) => m.SalesCaseEntryComponent),
        data: { title: "Edit sales case", module: "cases" }
      },
      {
        path: "sales/cases/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-DHDMC2NZ.js").then((m) => m.SalesCaseDetailComponent),
        data: { title: "Sales case", module: "cases" }
      },
      {
        path: "sales/returns",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-QSPSAKMM.js").then((m) => m.SalesReturnListComponent),
        data: { title: "Sales returns", module: "salesReturns" }
      },
      {
        path: "sales/returns/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-NXNN7FMB.js").then((m) => m.SalesReturnFormComponent),
        data: { title: "New sales return", module: "cases" }
      },
      {
        path: "sales/quotations",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-6SPGT2SJ.js").then((m) => m.QuotationListComponent),
        data: { title: "Quotations", module: "quotations" }
      },
      {
        path: "sales/quotations/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-OT6544R5.js").then((m) => m.QuotationFormComponent),
        data: { title: "New quotation", module: "cases" }
      },
      {
        path: "sales/quotations/:id/edit",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-OT6544R5.js").then((m) => m.QuotationFormComponent),
        data: { title: "Edit quotation", module: "cases" }
      },
      {
        path: "sales/quotations/:id/print",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ADOCQD7K.js").then((m) => m.QuotationPrintComponent),
        data: { title: "Print quotation", module: "cases" }
      },
      {
        path: "billing/invoice/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-6ZYK7UVY.js").then((m) => m.InvoicePrintComponent),
        data: { title: "Print invoice", module: "cases" }
      },
      {
        path: "billing/challan/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-OVZDKI72.js").then((m) => m.ChallanPrintComponent),
        data: { title: "Print delivery challan", module: "cases" }
      },
      {
        path: "purchase/orders",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-WJNOUNWU.js").then((m) => m.PurchaseOrderListComponent),
        data: { title: "Purchase orders", module: "purchaseOrders" }
      },
      {
        path: "purchase/orders/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-PD3ZXFW3.js").then((m) => m.PurchaseOrderFormComponent),
        data: { title: "New purchase order", module: "purchaseOrders" }
      },
      {
        path: "purchase/orders/:id/edit",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-PD3ZXFW3.js").then((m) => m.PurchaseOrderFormComponent),
        data: { title: "Edit purchase order", module: "purchaseOrders" }
      },
      {
        path: "purchase/orders/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-CWBD6YTK.js").then((m) => m.PurchaseOrderDetailComponent),
        data: { title: "Purchase order", module: "purchaseOrders" }
      },
      {
        path: "purchase/receipts",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-4MS3BVPI.js").then((m) => m.PurchaseReceiptListComponent),
        data: { title: "Purchase receipts", module: "purchaseReceipts" }
      },
      {
        path: "purchase/receipts/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-NGIFVDQC.js").then((m) => m.PurchaseReceiptFormComponent),
        data: { title: "New purchase receipt", module: "purchaseReceipts" }
      },
      {
        path: "purchase/receipts/bulk-upload",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-3VKYHOSZ.js").then((m) => m.BulkUploadComponent),
        data: { title: "Bulk lot upload", module: "purchaseReceipts" }
      },
      {
        path: "purchase/receipts/:id/edit",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-NGIFVDQC.js").then((m) => m.PurchaseReceiptFormComponent),
        data: { title: "Edit purchase receipt", module: "purchaseReceipts" }
      },
      {
        path: "purchase/receipts/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-JSGYN552.js").then((m) => m.PurchaseReceiptDetailComponent),
        data: { title: "Purchase receipt", module: "purchaseReceipts" }
      },
      {
        path: "purchase/returns",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-AI3VXRE4.js").then((m) => m.PurchaseReturnListComponent),
        data: { title: "Purchase returns", module: "purchaseReturns" }
      },
      {
        path: "purchase/returns/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-MAIKK7H3.js").then((m) => m.PurchaseReturnFormComponent),
        data: { title: "New purchase return", module: "purchaseReturns" }
      },
      {
        path: "stock/lots",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-X32GIFXB.js").then((m) => m.LotListComponent),
        data: { title: "Lots and stock", module: "stock" }
      },
      {
        path: "stock/opening",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-CO6SIJ4E.js").then((m) => m.OpeningStockComponent),
        data: { title: "Opening stock", module: "stock", ownerOnly: true }
      },
      {
        path: "stock/movements",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-EZL3CBMQ.js").then((m) => m.MovementsComponent),
        data: { title: "Stock movements", module: "stock" }
      },
      {
        path: "stock/write-offs",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ZFDUVUIY.js").then((m) => m.WriteOffListComponent),
        data: { title: "Write-offs", module: "stock" }
      },
      {
        path: "stock/write-offs/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ZIWZH4NC.js").then((m) => m.WriteOffFormComponent),
        data: { title: "New write-off", module: "stock" }
      },
      {
        path: "stock/write-offs/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-NC64MEPK.js").then((m) => m.WriteOffDetailComponent),
        data: { title: "Write-off", module: "stock" }
      },
      {
        path: "stock/transfers",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-S3CHWTQF.js").then((m) => m.StockTransferListComponent),
        data: { title: "Stock transfers", module: "stock" }
      },
      {
        path: "stock/transfers/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-XXPJLKMF.js").then((m) => m.StockTransferFormComponent),
        data: { title: "New stock transfer", module: "stock" }
      },
      {
        path: "stock/transfers/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ZGGS5W7I.js").then((m) => m.StockTransferDetailComponent),
        data: { title: "Stock transfer", module: "stock" }
      },
      {
        path: "stock/counts",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-4ZC4OKZN.js").then((m) => m.StockCountListComponent),
        data: { title: "Stock count", module: "stock" }
      },
      {
        path: "stock/counts/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-5I74TYSC.js").then((m) => m.StockCountDetailComponent),
        data: { title: "Stock count", module: "stock" }
      },
      {
        path: "stock/lot-labels",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-4K37CKXC.js").then((m) => m.LotLabelsComponent),
        data: { title: "Lot labels", module: "stock" }
      },
      {
        path: "stock/alerts",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-7HLBLH4T.js").then((m) => m.AlertsComponent),
        data: { title: "Stock alerts", module: "stockAlerts" }
      },
      {
        path: "money/accounts",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-NTSFY6K7.js").then((m) => m.AccountListComponent),
        data: { title: "Accounts", module: "accounts" }
      },
      {
        path: "money/transactions",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ZJXI7XZ5.js").then((m) => m.TransactionListComponent),
        data: { title: "Transactions", module: "transactions" }
      },
      {
        path: "money/cash-book",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-DPSWVEWT.js").then((m) => m.CashBookComponent),
        data: { title: "Daily cash book", module: "cashBook" }
      },
      {
        path: "money/statements",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-MX5SKWDY.js").then((m) => m.AccountStatementComponent),
        data: { title: "Account statement", module: "accounts" }
      },
      {
        path: "money/collections-payments",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-C5EAABAC.js").then((m) => m.SettlementListComponent),
        data: {
          title: "Collections and payments",
          module: "collectionsPayments"
        }
      },
      {
        path: "money/collections-payments/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-DMCC6L6U.js").then((m) => m.SettlementFormComponent),
        data: {
          title: "New collection / payment",
          module: "collectionsPayments"
        }
      },
      {
        path: "money/collections-payments/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-U7UVJWO2.js").then((m) => m.SettlementDetailComponent),
        data: {
          title: "Collection / payment",
          module: "collectionsPayments"
        }
      },
      {
        path: "money/expenses",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-VDOBQXRP.js").then((m) => m.ExpenseListComponent),
        data: { title: "Expenses", module: "expenses" }
      },
      {
        path: "money/expenses/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-PNM26ZGS.js").then((m) => m.ExpenseFormComponent),
        data: { title: "New expense", module: "expenses" }
      },
      {
        path: "money/expenses/categories",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ZVBMHO72.js").then((m) => m.ExpenseCategoryComponent),
        data: { title: "Expense categories", module: "expenses" }
      },
      {
        path: "money/expenses/budgets",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-XFBWEJQ2.js").then((m) => m.ExpenseBudgetComponent),
        data: { title: "Monthly expense budgets", module: "expenses" }
      },
      {
        path: "money/expenses/recurring",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-64LX2OYN.js").then((m) => m.RecurringComponent),
        data: { title: "Recurring expenses & reminders", module: "expenses" }
      },
      {
        path: "money/reconciliation",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-4C7DWKE6.js").then((m) => m.ReconciliationComponent),
        data: {
          title: "Reconciliation",
          module: "reconciliation"
        }
      },
      {
        path: "money/ledgers",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-WJLGWCK6.js").then((m) => m.PartyLedgerComponent),
        data: {
          title: "Ledgers",
          module: "ledgers"
        }
      },
      {
        path: "money/aging",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-YB4FCLJT.js").then((m) => m.AgingComponent),
        data: {
          title: "Receivable & payable aging",
          module: "ledgers"
        }
      },
      {
        path: "reports",
        pathMatch: "full",
        redirectTo: "reports/hospital-sales-sheet"
      },
      {
        path: "reports/hospital-sales-sheet",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-NWFVCHX2.js").then((m) => m.HospitalSalesSheetComponent),
        data: { title: "Hospital sales sheet", module: "reports" }
      },
      {
        path: "reports/hospital-supply",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-JOJPMT4Z.js").then((m) => m.HospitalSupplyComponent),
        data: { title: "Hospital supply & sales summary", module: "reports" }
      },
      {
        path: "reports/doctor-sales",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-AFKVS73S.js").then((m) => m.DoctorSalesComponent),
        data: { title: "Doctor-wise sales", module: "reports" }
      },
      {
        path: "reports/doctor-commission",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ON73SWG2.js").then((m) => m.DoctorCommissionComponent),
        data: { title: "Doctor commission", module: "reports" }
      },
      {
        path: "reports/technician-summary",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-3XVP6E5D.js").then((m) => m.TechnicianSummaryComponent),
        data: { title: "Technician summary", module: "reports" }
      },
      {
        path: "reports/profit-loss",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-V77UDE53.js").then((m) => m.ProfitLossComponent),
        data: {
          title: "Profit and loss",
          module: "reports",
          requiresProfit: true
        }
      },
      {
        path: "reports/profit-by",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-M4DVD2X4.js").then((m) => m.ProfitByComponent),
        data: {
          title: "Profit by dimension",
          module: "reports",
          requiresProfit: true
        }
      },
      {
        path: "reports/cash-flow",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-JQOYNZPX.js").then((m) => m.CashFlowComponent),
        data: {
          title: "Cash flow",
          module: "reports",
          requiresBank: true
        }
      },
      {
        path: "reports/account-balances",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-PKWGFLR6.js").then((m) => m.AccountBalancesComponent),
        data: {
          title: "Account balances",
          module: "reports",
          requiresBank: true
        }
      },
      {
        path: "reports/business-position",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-4PFCDM2U.js").then((m) => m.BusinessPositionComponent),
        data: {
          title: "Business position",
          module: "reports",
          requiresProfit: true
        }
      },
      {
        path: "reports/stock-report",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-MSWIKVJS.js").then((m) => m.StockReportComponent),
        data: {
          title: "Stock & valuation report",
          module: "reports"
        }
      },
      {
        path: "reports/expiry-report",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-HMJ4YKK6.js").then((m) => m.ExpiryReportComponent),
        data: {
          title: "Expiry report",
          module: "reports"
        }
      },
      {
        path: "reports/low-stock",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-Y4AJXWQF.js").then((m) => m.LowStockComponent),
        data: {
          title: "Low stock report",
          module: "reports"
        }
      },
      {
        path: "reports/stock-movements",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-6QFETC56.js").then((m) => m.StockMovementsComponent),
        data: {
          title: "Stock movements, counts & write-offs",
          module: "reports"
        }
      },
      {
        path: "reports/purchase-reports",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-RNRTDSKP.js").then((m) => m.PurchaseReportsComponent),
        data: {
          title: "Purchase & price comparison",
          module: "reports"
        }
      },
      {
        path: "reports/sales-analysis",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-KNAY2CJO.js").then((m) => m.SalesAnalysisComponent),
        data: {
          title: "Sales analysis & movers",
          module: "reports"
        }
      },
      {
        path: "reports/expense-report",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-PQLX7FBL.js").then((m) => m.ExpenseReportComponent),
        data: {
          title: "Expense report",
          module: "reports"
        }
      },
      {
        path: "reports/traceability",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-S7OUHMDC.js").then((m) => m.TraceabilityComponent),
        data: {
          title: "Lot & patient traceability",
          module: "reports"
        }
      },
      {
        path: "reports/missing-data",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-FEKBXBDC.js").then((m) => m.MissingDataComponent),
        data: {
          title: "Data quality & audit report",
          module: "reports"
        }
      },
      {
        path: "setup/hospitals",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-Q2P27Z7Z.js").then((m) => m.HospitalListComponent),
        data: { title: "Hospitals", module: "hospitals" }
      },
      {
        path: "setup/doctors",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-5IKWJXPL.js").then((m) => m.DoctorListComponent),
        data: { title: "Doctors", module: "doctors" }
      },
      {
        path: "setup/technicians",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-KENPV4YU.js").then((m) => m.TechnicianListComponent),
        data: { title: "Technicians", module: "technicians" }
      },
      {
        path: "setup/suppliers",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-ZIGIO2LX.js").then((m) => m.SupplierListComponent),
        data: { title: "Suppliers", module: "suppliers" }
      },
      {
        path: "setup/categories",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-YFR6SRJK.js").then((m) => m.CategoryListComponent),
        data: { title: "Categories", module: "categories" }
      },
      {
        path: "setup/attributes",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-FYRFHBRU.js").then((m) => m.AttributeListComponent),
        data: { title: "Attributes", module: "attributes" }
      },
      {
        path: "setup/products",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-YOOMDPQY.js").then((m) => m.ProductListComponent),
        data: { title: "Products", module: "products" }
      },
      {
        path: "setup/products/new",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-WVMPLHSJ.js").then((m) => m.ProductFormComponent),
        data: { title: "New product", module: "products" }
      },
      {
        path: "setup/products/:id",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-WVMPLHSJ.js").then((m) => m.ProductFormComponent),
        data: { title: "Edit product", module: "products" }
      },
      {
        path: "setup/settings",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-K6RC5M6P.js").then((m) => m.SettingsComponent),
        data: { title: "Settings", module: "settings", ownerOnly: true }
      },
      {
        path: "setup/settings/lot-fields",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-GD6UPXC5.js").then((m) => m.LotFieldsComponent),
        data: { title: "Lot fields", module: "settings", ownerOnly: true }
      },
      {
        path: "setup/users",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-T56PE4C4.js").then((m) => m.UserListComponent),
        data: { title: "Users", module: "users", ownerOnly: true }
      },
      {
        path: "setup/permissions",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-BUERYJLK.js").then((m) => m.PermissionMatrixComponent),
        data: {
          title: "Permission matrix",
          module: "permissions",
          ownerOnly: true
        }
      },
      {
        path: "setup/audit-log",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-LPVUTR6Q.js").then((m) => m.AuditLogComponent),
        data: { title: "Audit log", module: "auditLog", ownerOnly: true }
      },
      {
        path: "setup/import",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-HTUAS46T.js").then((m) => m.ImportHubComponent),
        data: { title: "Import", module: "import", ownerOnly: true }
      },
      {
        path: "setup/import/:type",
        canActivate: [permissionGuard],
        loadComponent: () => import("./chunk-M6V4ICZD.js").then((m) => m.ImportWizardComponent),
        data: { title: "Import wizard", module: "import", ownerOnly: true }
      },
      ...placeholderRoutes
    ]
  }
];
export {
  routes
};
//# sourceMappingURL=chunk-EAK27K5C.js.map
