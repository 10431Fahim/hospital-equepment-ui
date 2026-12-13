import {
  ArrowLeftRight,
  ArrowUpDown,
  BellRing,
  BookOpen,
  Boxes,
  Building2,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  FileText,
  FolderTree,
  HardDrive,
  History,
  House,
  Landmark,
  LayoutDashboard,
  LucideIconData,
  Package,
  PackageCheck,
  PackageMinus,
  QrCode,
  Receipt,
  RotateCcw,
  Scale,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Trash2,
  Truck,
  Upload,
  UserRound,
  Wallet,
  Wrench,
} from 'lucide-angular';

export interface MenuItem {
  id: string;
  label: string;
  route: string;
  icon: LucideIconData;
  module: string;
  ownerOnly?: boolean;
  requiresProfit?: boolean;
  requiresBank?: boolean;
}

export interface MenuGroup {
  id: string;
  label: string;
  items: MenuItem[];
}

export const HOME_MENU_ITEM: MenuItem = {
  id: 'dashboard',
  label: 'Dashboard',
  route: '/dashboard',
  icon: LayoutDashboard,
  module: 'dashboard',
};

export interface BottomBarItem {
  id: string;
  label: string;
  route: string;
  icon: LucideIconData;
  module: string;
  matchPrefix: string;
}

export const BOTTOM_BAR_ITEMS: BottomBarItem[] = [
  {
    id: 'home',
    label: 'Home',
    route: '/dashboard',
    icon: House,
    module: 'dashboard',
    matchPrefix: '/dashboard',
  },
  {
    id: 'sales',
    label: 'Sales',
    route: '/sales/cases',
    icon: Stethoscope,
    module: 'cases',
    matchPrefix: '/sales',
  },
  {
    id: 'stock',
    label: 'Stock',
    route: '/stock/lots',
    icon: Boxes,
    module: 'stock',
    matchPrefix: '/stock',
  },
  {
    id: 'money',
    label: 'Money',
    route: '/money/accounts',
    icon: Wallet,
    module: 'accounts',
    matchPrefix: '/money',
  },
];

export const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'sales',
    label: 'Sales',
    items: [
      {
        id: 'cases',
        label: 'Cases',
        route: '/sales/cases',
        icon: Stethoscope,
        module: 'cases',
      },
      {
        id: 'quotations',
        label: 'Quotations',
        route: '/sales/quotations',
        icon: FileText,
        module: 'quotations',
      },
      {
        id: 'sales-returns',
        label: 'Sales returns',
        route: '/sales/returns',
        icon: RotateCcw,
        module: 'salesReturns',
      },
    ],
  },
  {
    id: 'purchase',
    label: 'Purchase',
    items: [
      {
        id: 'purchase-orders',
        label: 'Purchase orders',
        route: '/purchase/orders',
        icon: ClipboardList,
        module: 'purchaseOrders',
      },
      {
        id: 'purchase-receipts',
        label: 'Purchase receipts',
        route: '/purchase/receipts',
        icon: PackageCheck,
        module: 'purchaseReceipts',
      },
      {
        id: 'purchase-returns',
        label: 'Purchase returns',
        route: '/purchase/returns',
        icon: PackageMinus,
        module: 'purchaseReturns',
      },
    ],
  },
  {
    id: 'stock',
    label: 'Stock',
    items: [
      {
        id: 'lots-and-stock',
        label: 'Lots and stock',
        route: '/stock/lots',
        icon: Boxes,
        module: 'stock',
      },
      {
        id: 'opening-stock',
        label: 'Opening stock',
        route: '/stock/opening',
        icon: ArrowUpDown,
        module: 'stock',
        ownerOnly: true,
      },
      {
        id: 'stock-movements',
        label: 'Movements',
        route: '/stock/movements',
        icon: History,
        module: 'stock',
      },
      {
        id: 'write-off',
        label: 'Write-off',
        route: '/stock/write-offs',
        icon: Trash2,
        module: 'writeOffs',
      },
      {
        id: 'transfer',
        label: 'Transfer',
        route: '/stock/transfers',
        icon: ArrowLeftRight,
        module: 'transfers',
      },
      {
        id: 'stock-count',
        label: 'Stock count',
        route: '/stock/counts',
        icon: ClipboardCheck,
        module: 'stockCounts',
      },
      {
        id: 'lot-labels',
        label: 'Lot labels',
        route: '/stock/lot-labels',
        icon: QrCode,
        module: 'stock',
      },
      {
        id: 'alerts',
        label: 'Alerts',
        route: '/stock/alerts',
        icon: BellRing,
        module: 'stockAlerts',
      },
    ],
  },
  {
    id: 'money',
    label: 'Money',
    items: [
      {
        id: 'accounts',
        label: 'Accounts',
        route: '/money/accounts',
        icon: Landmark,
        module: 'accounts',
      },
      {
        id: 'transactions',
        label: 'Transactions',
        route: '/money/transactions',
        icon: ArrowUpDown,
        module: 'transactions',
      },
      {
        id: 'cash-book',
        label: 'Cash book',
        route: '/money/cash-book',
        icon: BookOpen,
        module: 'cashBook',
      },
      {
        id: 'statements',
        label: 'Account statements',
        route: '/money/statements',
        icon: FileText,
        module: 'accounts',
      },
      {
        id: 'collections-payments',
        label: 'Collections and payments',
        route: '/money/collections-payments',
        icon: Wallet,
        module: 'collectionsPayments',
      },
      {
        id: 'expenses',
        label: 'Expenses',
        route: '/money/expenses',
        icon: Receipt,
        module: 'expenses',
      },
      {
        id: 'reconciliation',
        label: 'Reconciliation',
        route: '/money/reconciliation',
        icon: Scale,
        module: 'reconciliation',
      },
      {
        id: 'ledgers',
        label: 'Ledgers',
        route: '/money/ledgers',
        icon: BookOpen,
        module: 'ledgers',
      },
      {
        id: 'aging',
        label: 'Aging',
        route: '/money/aging',
        icon: History,
        module: 'ledgers',
      },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    items: [
      {
        id: 'hospital-sales-sheet',
        label: 'Hospital sales sheet',
        route: '/reports/hospital-sales-sheet',
        icon: FileText,
        module: 'reports',
      },
      {
        id: 'hospital-supply',
        label: 'Hospital supply',
        route: '/reports/hospital-supply',
        icon: Building2,
        module: 'reports',
      },
      {
        id: 'doctor-sales',
        label: 'Doctor sales',
        route: '/reports/doctor-sales',
        icon: Stethoscope,
        module: 'reports',
      },
      {
        id: 'doctor-commission',
        label: 'Doctor commission',
        route: '/reports/doctor-commission',
        icon: UserRound,
        module: 'reports',
      },
      {
        id: 'technician-summary',
        label: 'Technician summary',
        route: '/reports/technician-summary',
        icon: Wrench,
        module: 'reports',
      },
      {
        id: 'profit-loss',
        label: 'Profit and loss',
        route: '/reports/profit-loss',
        icon: Scale,
        module: 'reports',
        requiresProfit: true,
      },
      {
        id: 'profit-by',
        label: 'Profit by dimension',
        route: '/reports/profit-by',
        icon: ChartColumn,
        module: 'reports',
        requiresProfit: true,
      },
      {
        id: 'cash-flow',
        label: 'Cash flow',
        route: '/reports/cash-flow',
        icon: ArrowLeftRight,
        module: 'reports',
        requiresBank: true,
      },
      {
        id: 'account-balances',
        label: 'Account balances',
        route: '/reports/account-balances',
        icon: Landmark,
        module: 'reports',
        requiresBank: true,
      },
      {
        id: 'business-position',
        label: 'Business position',
        route: '/reports/business-position',
        icon: ClipboardCheck,
        module: 'reports',
        requiresProfit: true,
      },
      {
        id: 'stock-report',
        label: 'Stock valuation',
        route: '/reports/stock-report',
        icon: Boxes,
        module: 'reports',
      },
      {
        id: 'expiry-report',
        label: 'Expiry report',
        route: '/reports/expiry-report',
        icon: BellRing,
        module: 'reports',
      },
      {
        id: 'low-stock',
        label: 'Low stock',
        route: '/reports/low-stock',
        icon: PackageMinus,
        module: 'reports',
      },
      {
        id: 'stock-movements',
        label: 'Movements & counts',
        route: '/reports/stock-movements',
        icon: History,
        module: 'reports',
      },
      {
        id: 'purchase-reports',
        label: 'Purchase & prices',
        route: '/reports/purchase-reports',
        icon: Truck,
        module: 'reports',
      },
      {
        id: 'sales-analysis',
        label: 'Sales & movers',
        route: '/reports/sales-analysis',
        icon: ChartColumn,
        module: 'reports',
      },
      {
        id: 'expense-report',
        label: 'Expense report',
        route: '/reports/expense-report',
        icon: Receipt,
        module: 'reports',
      },
      {
        id: 'traceability',
        label: 'Lot traceability',
        route: '/reports/traceability',
        icon: QrCode,
        module: 'reports',
      },
      {
        id: 'missing-data',
        label: 'Missing data & audit',
        route: '/reports/missing-data',
        icon: ShieldCheck,
        module: 'reports',
      },
    ],
  },
  {
    id: 'setup',
    label: 'Setup',
    items: [
      {
        id: 'hospitals',
        label: 'Hospitals',
        route: '/setup/hospitals',
        icon: Building2,
        module: 'hospitals',
      },
      {
        id: 'doctors',
        label: 'Doctors',
        route: '/setup/doctors',
        icon: UserRound,
        module: 'doctors',
      },
      {
        id: 'technicians',
        label: 'Technicians',
        route: '/setup/technicians',
        icon: Wrench,
        module: 'technicians',
      },
      {
        id: 'suppliers',
        label: 'Suppliers',
        route: '/setup/suppliers',
        icon: Truck,
        module: 'suppliers',
      },
      {
        id: 'categories',
        label: 'Categories',
        route: '/setup/categories',
        icon: FolderTree,
        module: 'categories',
      },
      {
        id: 'attributes',
        label: 'Attributes',
        route: '/setup/attributes',
        icon: SlidersHorizontal,
        module: 'attributes',
      },
      {
        id: 'products',
        label: 'Products',
        route: '/setup/products',
        icon: Package,
        module: 'products',
      },
      {
        id: 'settings',
        label: 'Settings',
        route: '/setup/settings',
        icon: Settings,
        module: 'settings',
        ownerOnly: true,
      },
      {
        id: 'users',
        label: 'Users',
        route: '/setup/users',
        icon: UserRound,
        module: 'users',
        ownerOnly: true,
      },
      {
        id: 'permissions',
        label: 'Permission matrix',
        route: '/setup/permissions',
        icon: ShieldCheck,
        module: 'permissions',
        ownerOnly: true,
      },
      {
        id: 'audit-log',
        label: 'Audit log',
        route: '/setup/audit-log',
        icon: History,
        module: 'auditLog',
        ownerOnly: true,
      },
      {
        id: 'import',
        label: 'Import',
        route: '/setup/import',
        icon: Upload,
        module: 'import',
        ownerOnly: true,
      },
      {
        id: 'backup',
        label: 'Backup',
        route: '/setup/backup',
        icon: HardDrive,
        module: 'backup',
        ownerOnly: true,
      },
    ],
  },
];
