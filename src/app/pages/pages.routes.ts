import { Routes } from '@angular/router';
import { permissionGuard } from '../auth-guard/permission.guard';
import { MENU_GROUPS } from '../core/db/menu-data';
import { PagesComponent } from './pages.component';

const loadPlaceholder = () =>
  import('./shell-placeholder/shell-placeholder.component').then(
    (m) => m.ShellPlaceholderComponent,
  );

const IMPLEMENTED_ROUTES = new Set([
  'sales/cases',
  'sales/quotations',
  'sales/returns',
  'purchase/orders',
  'purchase/receipts',
  'purchase/returns',
  'stock/lots',
  'stock/opening',
  'stock/movements',
  'stock/write-offs',
  'stock/transfers',
  'stock/counts',
  'stock/lot-labels',
  'stock/alerts',
  'money/accounts',
  'money/transactions',
  'money/cash-book',
  'money/statements',
  'money/collections-payments',
  'money/expenses',
  'money/reconciliation',
  'money/ledgers',
  'money/aging',
  'reports/hospital-sales-sheet',
  'reports/hospital-supply',
  'reports/doctor-sales',
  'reports/doctor-commission',
  'reports/technician-summary',
  'reports/profit-loss',
  'reports/profit-by',
  'reports/cash-flow',
  'reports/account-balances',
  'reports/business-position',
  'reports/stock-report',
  'reports/expiry-report',
  'reports/low-stock',
  'reports/stock-movements',
  'reports/purchase-reports',
  'reports/sales-analysis',
  'reports/expense-report',
  'reports/traceability',
  'reports/missing-data',
  'setup/hospitals',
  'setup/doctors',
  'setup/technicians',
  'setup/suppliers',
  'setup/categories',
  'setup/attributes',
  'setup/products',
  'setup/settings',
  'setup/users',
  'setup/permissions',
  'setup/audit-log',
  'setup/import',
]);

const placeholderRoutes: Routes = MENU_GROUPS.flatMap((group) =>
  group.items
    .filter((item) => !IMPLEMENTED_ROUTES.has(item.route.replace(/^\//, '')))
    .map((item) => ({
      path: item.route.replace(/^\//, ''),
      canActivate: [permissionGuard],
      loadComponent: loadPlaceholder,
      data: {
        title: item.label,
        module: item.module,
        ownerOnly: Boolean(item.ownerOnly),
      },
    })),
);

export const routes: Routes = [
  {
    path: '',
    component: PagesComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./dashboard/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
        data: { title: 'Dashboard', module: 'dashboard' },
      },
      {
        path: 'sales/cases',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./sales-case/sales-case-list/sales-case-list.component').then(
            (m) => m.SalesCaseListComponent,
          ),
        data: { title: 'Sales cases', module: 'cases' },
      },
      {
        path: 'sales/cases/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./sales-case/sales-case-entry/sales-case-entry.component').then(
            (m) => m.SalesCaseEntryComponent,
          ),
        data: { title: 'New sales case', module: 'cases' },
      },
      {
        path: 'sales/cases/:id/edit',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./sales-case/sales-case-entry/sales-case-entry.component').then(
            (m) => m.SalesCaseEntryComponent,
          ),
        data: { title: 'Edit sales case', module: 'cases' },
      },
      {
        path: 'sales/cases/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./sales-case/sales-case-detail/sales-case-detail.component').then(
            (m) => m.SalesCaseDetailComponent,
          ),
        data: { title: 'Sales case', module: 'cases' },
      },
      {
        path: 'sales/returns',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './sales-return/sales-return-list/sales-return-list.component'
          ).then((m) => m.SalesReturnListComponent),
        data: { title: 'Sales returns', module: 'salesReturns' },
      },
      {
        path: 'sales/returns/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './sales-return/sales-return-form/sales-return-form.component'
          ).then((m) => m.SalesReturnFormComponent),
        data: { title: 'New sales return', module: 'cases' },
      },
      {
        path: 'sales/quotations',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./quotation/quotation-list/quotation-list.component').then(
            (m) => m.QuotationListComponent,
          ),
        data: { title: 'Quotations', module: 'quotations' },
      },
      {
        path: 'sales/quotations/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./quotation/quotation-form/quotation-form.component').then(
            (m) => m.QuotationFormComponent,
          ),
        data: { title: 'New quotation', module: 'cases' },
      },
      {
        path: 'sales/quotations/:id/edit',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./quotation/quotation-form/quotation-form.component').then(
            (m) => m.QuotationFormComponent,
          ),
        data: { title: 'Edit quotation', module: 'cases' },
      },
      {
        path: 'sales/quotations/:id/print',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./quotation/quotation-print/quotation-print.component').then(
            (m) => m.QuotationPrintComponent,
          ),
        data: { title: 'Print quotation', module: 'cases' },
      },
      {
        path: 'billing/invoice/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./billing/invoice-print/invoice-print.component').then(
            (m) => m.InvoicePrintComponent,
          ),
        data: { title: 'Print invoice', module: 'cases' },
      },
      {
        path: 'billing/challan/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./billing/challan-print/challan-print.component').then(
            (m) => m.ChallanPrintComponent,
          ),
        data: { title: 'Print delivery challan', module: 'cases' },
      },
      {
        path: 'purchase/orders',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-order/purchase-order-list/purchase-order-list.component'
          ).then((m) => m.PurchaseOrderListComponent),
        data: { title: 'Purchase orders', module: 'purchaseOrders' },
      },
      {
        path: 'purchase/orders/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-order/purchase-order-form/purchase-order-form.component'
          ).then((m) => m.PurchaseOrderFormComponent),
        data: { title: 'New purchase order', module: 'purchaseOrders' },
      },
      {
        path: 'purchase/orders/:id/edit',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-order/purchase-order-form/purchase-order-form.component'
          ).then((m) => m.PurchaseOrderFormComponent),
        data: { title: 'Edit purchase order', module: 'purchaseOrders' },
      },
      {
        path: 'purchase/orders/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-order/purchase-order-detail/purchase-order-detail.component'
          ).then((m) => m.PurchaseOrderDetailComponent),
        data: { title: 'Purchase order', module: 'purchaseOrders' },
      },
      {
        path: 'purchase/receipts',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-receipt/purchase-receipt-list/purchase-receipt-list.component'
          ).then((m) => m.PurchaseReceiptListComponent),
        data: { title: 'Purchase receipts', module: 'purchaseReceipts' },
      },
      {
        path: 'purchase/receipts/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-receipt/purchase-receipt-form/purchase-receipt-form.component'
          ).then((m) => m.PurchaseReceiptFormComponent),
        data: { title: 'New purchase receipt', module: 'purchaseReceipts' },
      },
      {
        path: 'purchase/receipts/bulk-upload',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./purchase-receipt/bulk-upload/bulk-upload.component').then(
            (m) => m.BulkUploadComponent,
          ),
        data: { title: 'Bulk lot upload', module: 'purchaseReceipts' },
      },
      {
        path: 'purchase/receipts/:id/edit',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-receipt/purchase-receipt-form/purchase-receipt-form.component'
          ).then((m) => m.PurchaseReceiptFormComponent),
        data: { title: 'Edit purchase receipt', module: 'purchaseReceipts' },
      },
      {
        path: 'purchase/receipts/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-receipt/purchase-receipt-detail/purchase-receipt-detail.component'
          ).then((m) => m.PurchaseReceiptDetailComponent),
        data: { title: 'Purchase receipt', module: 'purchaseReceipts' },
      },
      {
        path: 'purchase/returns',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-return/purchase-return-list/purchase-return-list.component'
          ).then((m) => m.PurchaseReturnListComponent),
        data: { title: 'Purchase returns', module: 'purchaseReturns' },
      },
      {
        path: 'purchase/returns/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './purchase-return/purchase-return-form/purchase-return-form.component'
          ).then((m) => m.PurchaseReturnFormComponent),
        data: { title: 'New purchase return', module: 'purchaseReturns' },
      },
      {
        path: 'stock/lots',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./stock/lot-list/lot-list.component').then(
            (m) => m.LotListComponent,
          ),
        data: { title: 'Lots and stock', module: 'stock' },
      },
      {
        path: 'stock/opening',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./stock/opening-stock/opening-stock.component').then(
            (m) => m.OpeningStockComponent,
          ),
        data: { title: 'Opening stock', module: 'stock', ownerOnly: true },
      },
      {
        path: 'stock/movements',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./stock/movements/movements.component').then(
            (m) => m.MovementsComponent,
          ),
        data: { title: 'Stock movements', module: 'stock' },
      },
      {
        path: 'stock/write-offs',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./write-off/write-off-list/write-off-list.component').then(
            (m) => m.WriteOffListComponent,
          ),
        data: { title: 'Write-offs', module: 'stock' },
      },
      {
        path: 'stock/write-offs/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./write-off/write-off-form/write-off-form.component').then(
            (m) => m.WriteOffFormComponent,
          ),
        data: { title: 'New write-off', module: 'stock' },
      },
      {
        path: 'stock/write-offs/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './write-off/write-off-detail/write-off-detail.component'
          ).then((m) => m.WriteOffDetailComponent),
        data: { title: 'Write-off', module: 'stock' },
      },
      {
        path: 'stock/transfers',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './stock-transfer/stock-transfer-list/stock-transfer-list.component'
          ).then((m) => m.StockTransferListComponent),
        data: { title: 'Stock transfers', module: 'stock' },
      },
      {
        path: 'stock/transfers/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './stock-transfer/stock-transfer-form/stock-transfer-form.component'
          ).then((m) => m.StockTransferFormComponent),
        data: { title: 'New stock transfer', module: 'stock' },
      },
      {
        path: 'stock/transfers/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './stock-transfer/stock-transfer-detail/stock-transfer-detail.component'
          ).then((m) => m.StockTransferDetailComponent),
        data: { title: 'Stock transfer', module: 'stock' },
      },
      {
        path: 'stock/counts',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './stock-count/stock-count-list/stock-count-list.component'
          ).then((m) => m.StockCountListComponent),
        data: { title: 'Stock count', module: 'stock' },
      },
      {
        path: 'stock/counts/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './stock-count/stock-count-detail/stock-count-detail.component'
          ).then((m) => m.StockCountDetailComponent),
        data: { title: 'Stock count', module: 'stock' },
      },
      {
        path: 'stock/lot-labels',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./stock/lot-labels/lot-labels.component').then(
            (m) => m.LotLabelsComponent,
          ),
        data: { title: 'Lot labels', module: 'stock' },
      },
      {
        path: 'stock/alerts',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./stock/alerts/alerts.component').then(
            (m) => m.AlertsComponent,
          ),
        data: { title: 'Stock alerts', module: 'stockAlerts' },
      },
      {
        path: 'money/accounts',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./account/account-list/account-list.component').then(
            (m) => m.AccountListComponent,
          ),
        data: { title: 'Accounts', module: 'accounts' },
      },
      {
        path: 'money/transactions',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './transaction/transaction-list/transaction-list.component'
          ).then((m) => m.TransactionListComponent),
        data: { title: 'Transactions', module: 'transactions' },
      },
      {
        path: 'money/cash-book',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./transaction/cash-book/cash-book.component').then(
            (m) => m.CashBookComponent,
          ),
        data: { title: 'Daily cash book', module: 'cashBook' },
      },
      {
        path: 'money/statements',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './transaction/account-statement/account-statement.component'
          ).then((m) => m.AccountStatementComponent),
        data: { title: 'Account statement', module: 'accounts' },
      },
      {
        path: 'money/collections-payments',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './settlement/settlement-list/settlement-list.component'
          ).then((m) => m.SettlementListComponent),
        data: {
          title: 'Collections and payments',
          module: 'collectionsPayments',
        },
      },
      {
        path: 'money/collections-payments/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './settlement/settlement-form/settlement-form.component'
          ).then((m) => m.SettlementFormComponent),
        data: {
          title: 'New collection / payment',
          module: 'collectionsPayments',
        },
      },
      {
        path: 'money/collections-payments/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './settlement/settlement-detail/settlement-detail.component'
          ).then((m) => m.SettlementDetailComponent),
        data: {
          title: 'Collection / payment',
          module: 'collectionsPayments',
        },
      },
      {
        path: 'money/expenses',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./expense/expense-list/expense-list.component').then(
            (m) => m.ExpenseListComponent,
          ),
        data: { title: 'Expenses', module: 'expenses' },
      },
      {
        path: 'money/expenses/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./expense/expense-form/expense-form.component').then(
            (m) => m.ExpenseFormComponent,
          ),
        data: { title: 'New expense', module: 'expenses' },
      },
      {
        path: 'money/expenses/categories',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './expense/expense-category/expense-category.component'
          ).then((m) => m.ExpenseCategoryComponent),
        data: { title: 'Expense categories', module: 'expenses' },
      },
      {
        path: 'money/expenses/budgets',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./expense/expense-budget/expense-budget.component').then(
            (m) => m.ExpenseBudgetComponent,
          ),
        data: { title: 'Monthly expense budgets', module: 'expenses' },
      },
      {
        path: 'money/expenses/recurring',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./expense/recurring/recurring.component').then(
            (m) => m.RecurringComponent,
          ),
        data: { title: 'Recurring expenses & reminders', module: 'expenses' },
      },
      {
        path: 'money/reconciliation',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './reconciliation/reconciliation/reconciliation.component'
          ).then((m) => m.ReconciliationComponent),
        data: {
          title: 'Reconciliation',
          module: 'reconciliation',
        },
      },
      {
        path: 'money/ledgers',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./ledger/party-ledger/party-ledger.component').then(
            (m) => m.PartyLedgerComponent,
          ),
        data: {
          title: 'Ledgers',
          module: 'ledgers',
        },
      },
      {
        path: 'money/aging',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./ledger/aging/aging.component').then(
            (m) => m.AgingComponent,
          ),
        data: {
          title: 'Receivable & payable aging',
          module: 'ledgers',
        },
      },
      {
        path: 'reports',
        pathMatch: 'full',
        redirectTo: 'reports/hospital-sales-sheet',
      },
      {
        path: 'reports/hospital-sales-sheet',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './reports/hospital-sales-sheet/hospital-sales-sheet.component'
          ).then((m) => m.HospitalSalesSheetComponent),
        data: { title: 'Hospital sales sheet', module: 'reports' },
      },
      {
        path: 'reports/hospital-supply',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/hospital-supply/hospital-supply.component').then(
            (m) => m.HospitalSupplyComponent,
          ),
        data: { title: 'Hospital supply & sales summary', module: 'reports' },
      },
      {
        path: 'reports/doctor-sales',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/doctor-sales/doctor-sales.component').then(
            (m) => m.DoctorSalesComponent,
          ),
        data: { title: 'Doctor-wise sales', module: 'reports' },
      },
      {
        path: 'reports/doctor-commission',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './reports/doctor-commission/doctor-commission.component'
          ).then((m) => m.DoctorCommissionComponent),
        data: { title: 'Doctor commission', module: 'reports' },
      },
      {
        path: 'reports/technician-summary',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './reports/technician-summary/technician-summary.component'
          ).then((m) => m.TechnicianSummaryComponent),
        data: { title: 'Technician summary', module: 'reports' },
      },
      {
        path: 'reports/profit-loss',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/profit-loss/profit-loss.component').then(
            (m) => m.ProfitLossComponent,
          ),
        data: {
          title: 'Profit and loss',
          module: 'reports',
          requiresProfit: true,
        },
      },
      {
        path: 'reports/profit-by',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/profit-by/profit-by.component').then(
            (m) => m.ProfitByComponent,
          ),
        data: {
          title: 'Profit by dimension',
          module: 'reports',
          requiresProfit: true,
        },
      },
      {
        path: 'reports/cash-flow',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/cash-flow/cash-flow.component').then(
            (m) => m.CashFlowComponent,
          ),
        data: {
          title: 'Cash flow',
          module: 'reports',
          requiresBank: true,
        },
      },
      {
        path: 'reports/account-balances',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/account-balances/account-balances.component').then(
            (m) => m.AccountBalancesComponent,
          ),
        data: {
          title: 'Account balances',
          module: 'reports',
          requiresBank: true,
        },
      },
      {
        path: 'reports/business-position',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import(
            './reports/business-position/business-position.component'
          ).then((m) => m.BusinessPositionComponent),
        data: {
          title: 'Business position',
          module: 'reports',
          requiresProfit: true,
        },
      },
      {
        path: 'reports/stock-report',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/stock-report/stock-report.component').then(
            (m) => m.StockReportComponent,
          ),
        data: {
          title: 'Stock & valuation report',
          module: 'reports',
        },
      },
      {
        path: 'reports/expiry-report',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/expiry-report/expiry-report.component').then(
            (m) => m.ExpiryReportComponent,
          ),
        data: {
          title: 'Expiry report',
          module: 'reports',
        },
      },
      {
        path: 'reports/low-stock',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/low-stock/low-stock.component').then(
            (m) => m.LowStockComponent,
          ),
        data: {
          title: 'Low stock report',
          module: 'reports',
        },
      },
      {
        path: 'reports/stock-movements',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/stock-movements/stock-movements.component').then(
            (m) => m.StockMovementsComponent,
          ),
        data: {
          title: 'Stock movements, counts & write-offs',
          module: 'reports',
        },
      },
      {
        path: 'reports/purchase-reports',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/purchase-reports/purchase-reports.component').then(
            (m) => m.PurchaseReportsComponent,
          ),
        data: {
          title: 'Purchase & price comparison',
          module: 'reports',
        },
      },
      {
        path: 'reports/sales-analysis',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/sales-analysis/sales-analysis.component').then(
            (m) => m.SalesAnalysisComponent,
          ),
        data: {
          title: 'Sales analysis & movers',
          module: 'reports',
        },
      },
      {
        path: 'reports/expense-report',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/expense-report/expense-report.component').then(
            (m) => m.ExpenseReportComponent,
          ),
        data: {
          title: 'Expense report',
          module: 'reports',
        },
      },
      {
        path: 'reports/traceability',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/traceability/traceability.component').then(
            (m) => m.TraceabilityComponent,
          ),
        data: {
          title: 'Lot & patient traceability',
          module: 'reports',
        },
      },
      {
        path: 'reports/missing-data',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./reports/missing-data/missing-data.component').then(
            (m) => m.MissingDataComponent,
          ),
        data: {
          title: 'Data quality & audit report',
          module: 'reports',
        },
      },
      {
        path: 'setup/hospitals',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./hospital/hospital-list/hospital-list.component').then(
            (m) => m.HospitalListComponent,
          ),
        data: { title: 'Hospitals', module: 'hospitals' },
      },
      {
        path: 'setup/doctors',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./doctor/doctor-list/doctor-list.component').then(
            (m) => m.DoctorListComponent,
          ),
        data: { title: 'Doctors', module: 'doctors' },
      },
      {
        path: 'setup/technicians',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./technician/technician-list/technician-list.component').then(
            (m) => m.TechnicianListComponent,
          ),
        data: { title: 'Technicians', module: 'technicians' },
      },
      {
        path: 'setup/suppliers',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./supplier/supplier-list/supplier-list.component').then(
            (m) => m.SupplierListComponent,
          ),
        data: { title: 'Suppliers', module: 'suppliers' },
      },
      {
        path: 'setup/categories',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./category/category-list/category-list.component').then(
            (m) => m.CategoryListComponent,
          ),
        data: { title: 'Categories', module: 'categories' },
      },
      {
        path: 'setup/attributes',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./attribute/attribute-list/attribute-list.component').then(
            (m) => m.AttributeListComponent,
          ),
        data: { title: 'Attributes', module: 'attributes' },
      },
      {
        path: 'setup/products',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./product/product-list/product-list.component').then(
            (m) => m.ProductListComponent,
          ),
        data: { title: 'Products', module: 'products' },
      },
      {
        path: 'setup/products/new',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./product/product-form/product-form.component').then(
            (m) => m.ProductFormComponent,
          ),
        data: { title: 'New product', module: 'products' },
      },
      {
        path: 'setup/products/:id',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./product/product-form/product-form.component').then(
            (m) => m.ProductFormComponent,
          ),
        data: { title: 'Edit product', module: 'products' },
      },
      {
        path: 'setup/settings',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./settings/settings.component').then(
            (m) => m.SettingsComponent,
          ),
        data: { title: 'Settings', module: 'settings', ownerOnly: true },
      },
      {
        path: 'setup/settings/lot-fields',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./settings/lot-fields/lot-fields.component').then(
            (m) => m.LotFieldsComponent,
          ),
        data: { title: 'Lot fields', module: 'settings', ownerOnly: true },
      },
      {
        path: 'setup/users',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./user/user-list/user-list.component').then(
            (m) => m.UserListComponent,
          ),
        data: { title: 'Users', module: 'users', ownerOnly: true },
      },
      {
        path: 'setup/permissions',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./permission/permission-matrix/permission-matrix.component').then(
            (m) => m.PermissionMatrixComponent,
          ),
        data: {
          title: 'Permission matrix',
          module: 'permissions',
          ownerOnly: true,
        },
      },
      {
        path: 'setup/audit-log',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./audit-log/audit-log.component').then(
            (m) => m.AuditLogComponent,
          ),
        data: { title: 'Audit log', module: 'auditLog', ownerOnly: true },
      },
      {
        path: 'setup/import',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./import/import-hub/import-hub.component').then(
            (m) => m.ImportHubComponent,
          ),
        data: { title: 'Import', module: 'import', ownerOnly: true },
      },
      {
        path: 'setup/import/:type',
        canActivate: [permissionGuard],
        loadComponent: () =>
          import('./import/import-wizard/import-wizard.component').then(
            (m) => m.ImportWizardComponent,
          ),
        data: { title: 'Import wizard', module: 'import', ownerOnly: true },
      },
      ...placeholderRoutes,
    ],
  },
];
