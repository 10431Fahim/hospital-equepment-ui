# Hospital Inventory Manage Admin — Architecture Map

> Single source map for humans and AI agents. **Read this before searching the code.**
> Keep it accurate. Never put secret values here (names only). Client rules: `docs/CLIENT-SPEC.md`.

## 1. What this is

Admin web app (mobile-first, installable PWA) of the **Medical Equipment Inventory, Sales, Cash and Profit System**: Owner, Manager and Staff manage master data, purchases by lot, stock, sales cases, cash and bank, expenses, reports and the owner dashboard. Pure frontend: all data comes from `ikbalsazib/Hospital-Inventory-Manage-Api` (see its `docs/ARCHITECTURE.md`).

**Status:** Complete Angular 21 standalone PWA with design tokens, shared UI kit, shell (desktop sidebar, top bar, mobile bottom bar), all feature modules, role/permission gating, and unit/component tests.

## 2. Stack

Angular 21, TypeScript, standalone components with lazy routes (`pages.routes.ts`), Angular Material + CDK, RxJS, Lucide icons, custom SVG charts (`sales-profit-chart`, `cash-chart`), `xlsx` for Excel, Angular Service Worker (`@angular/service-worker`). Fonts: IBM Plex Sans (Latin) + Noto Sans Bengali. Design tokens from `docs/CLIENT-SPEC.md` section 12. CI: `.github/workflows/malware-scan.yml` provides the required `scan` check. Do not edit workflows.

## 3. Commands

```bash
npm ci
npm start        # ng serve
npm run build    # ng build
npm test         # ng test
```

## 4. Folder map

```
src/
  environments/        environment.ts / environment.prod.ts: apiBaseLink, enableServiceWorker
  styles/              tokens.scss (colours, type, spacing), typography.scss, material-theme.scss, print.scss
  styles.scss          global styles entry
  app/
    app.component.ts   root shell + SwUpdate version-ready reload handler
    app.config.ts      providers: router, HttpClient + authInterceptor, ErrorHandler, ServiceWorker
    app.routes.ts      login, change-password + protected shell routes (lazy)
    auth-guard/        user-auth.guard, user-auth-state.guard, permission.guard
    auth-interceptor/  adds Authorization Bearer header, handles 401 + single-flight refresh
    core/
      db/              menu-data.ts (sidebar groups: Sales, Purchase, Stock, Money, Reports, Setup)
      utils/           money.util.ts (BDT en-IN, DD-MM-YYYY), case-calculation.util.ts, global-error-handler.ts, storage-keys.ts
    interfaces/        common/ (41 domain interfaces), core/response-payload.interface.ts
    services/
      common/          41 domain HTTP services (auth, dashboard, sales-case, quotation, sales-return, billing-document, purchase-order, purchase-receipt, bulk-lot-upload, purchase-return, stock, stock-count, stock-insight, stock-transfer, write-off, account, transaction, settlement, ledger, reconciliation, expense, expense-budget, hospital, doctor, technician, supplier, product, category, attribute, lot-field-setting, report, export, import, user, permission, permission-admin, audit-log, setup, attachment, platform-tools)
      core/            permission.service.ts, storage.service.ts, ui.service.ts
    shared/
      controls/        quick-add-attribute-value
      dialogs/         quick-add-doctor, quick-add-technician
      directives/      can.directive.ts (*appCan)
      pipes/           taka.pipe.ts, date-dmy.pipe.ts
      ui/              badge, barcode-scanner, bottom-bar, button, data-table, date-input, dialog, empty-state, file-upload, filter-row, global-search, input, notification-bell, page-header, pagination, report-page, saved-filters, select, sidebar, tabs, topbar
    pages/
      pages.component.* / pages.routes.ts   authenticated shell + lazy route table
      login/, change-password/, dashboard/, shell-placeholder/
      sales-case/      sales-case-list, sales-case-entry, sales-case-detail, case-lot-picker, case-money-panel, sales-case-cancel-dialog
      quotation/       quotation-list, quotation-form, quotation-detail, quotation-print
      sales-return/    sales-return-list, sales-return-form
      billing/         invoice-print, challan-print
      purchase-order/  purchase-order-list, purchase-order-form, purchase-order-detail, purchase-order-cancel-dialog
      purchase-receipt/ purchase-receipt-list, purchase-receipt-form, purchase-receipt-detail, lot-line-editor, bulk-upload, purchase-receipt-cancel-dialog
      purchase-return/ purchase-return-list, purchase-return-form, purchase-return-cancel-dialog
      stock/           lot-list, opening-stock, movements, alerts, lot-labels
      stock-count/     stock-count-list, stock-count-detail, stock-count-start-dialog, stock-count-cancel-dialog
      stock-transfer/  stock-transfer-list, stock-transfer-form, stock-transfer-detail, stock-transfer-cancel-dialog
      write-off/       write-off-list, write-off-form, write-off-detail, write-off-cancel-dialog
      account/         account-list, account-form
      transaction/     transaction-list, transaction-form, cash-book, account-statement, transaction-cancel-dialog
      settlement/      settlement-list, settlement-form, settlement-detail
      ledger/          party-ledger, aging
      reconciliation/  reconciliation
      expense/         expense-list, expense-form, expense-category, expense-budget, recurring, expense-cancel-dialog, expense-nav
      reports/         sales-analysis, hospital-sales-sheet, hospital-supply, doctor-sales, doctor-commission, technician-summary, stock-report, expiry-report, low-stock, traceability, stock-movements, purchase-reports, expense-report, account-balances, cash-flow, profit-loss
      hospital/        hospital-list, hospital-form
      doctor/          doctor-list, doctor-form
      technician/      technician-list, technician-form
      supplier/        supplier-list, supplier-form
      product/         product-list, product-form, product-variants
      category/        category-list, category-form
      attribute/       attribute-list, attribute-type-form
      settings/        settings, company-profile, financial-year, document-numbering, simple-lists, alert-settings, lot-fields, backup
      user/            user-list, user-form, user-reset-password-dialog, user-login-history-dialog
      permission/      permission-matrix
      audit-log/       audit-log, audit-log-detail-dialog
      import/          import-hub, import-wizard
public/                manifest.webmanifest, icons/ (192x192, 512x512)
docs/                  ARCHITECTURE.md (this map), CLIENT-SPEC.md
```

## 5. Conventions

- All text English; labels easy to translate later. Money shown BDT with Bangladeshi grouping (1,00,000), tabular numbers, right-aligned.
- Sidebar menu is data in `core/db/menu-data.ts`; a new page = a lazy route + a menu entry.
- UI permission checks (`PermissionService`, `*appCan`, `permissionGuard`) only hide things; the API is the real enforcement. Never show cost, profit or bank figures when `canSeeCost()`, `canSeeProfit()`, or `canSeeBank()` is false.
- Case entry must survive a dropped connection: show a clear error and keep the form filled (plus sessionStorage draft backup).
- One reusable UI kit in `shared/ui/`; never restyle a screen separately or hard-code theme colours outside `src/styles/` and `shared/ui/`.

## 6. Keeping this map updated

Every AI must update this file in the same PR for any new page, route group, service, shared component or convention change. Keep it under ~150 lines. Never paste secrets.
