export interface GlobalSearchResultItem {
  id: string;
  module: string;
  title: string;
  subtitle: string;
}

export interface GlobalSearchGroups {
  hospitals: GlobalSearchResultItem[];
  doctors: GlobalSearchResultItem[];
  technicians: GlobalSearchResultItem[];
  suppliers: GlobalSearchResultItem[];
  products: GlobalSearchResultItem[];
  lots: GlobalSearchResultItem[];
  cases: GlobalSearchResultItem[];
}

export interface GlobalSearchResponseData {
  query: string;
  totalCount: number;
  groups: GlobalSearchGroups;
}

export type NotificationType =
  | 'expiry'
  | 'low-stock'
  | 'receivable-due'
  | 'payable-due';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  severity: 'danger' | 'warning';
  title: string;
  description: string;
  module: string;
  link: string;
  count?: number;
  amount?: number;
  daysOverdue?: number;
}

export interface NotificationsCounts {
  expiringLots: number;
  lowStock: number;
  receivableOver30: number;
  payableOver30: number;
}

export interface NotificationsResponseData {
  asOfDate: string;
  totalCount: number;
  counts: NotificationsCounts;
  items: NotificationItem[];
}

export interface SavedFilterState {
  search?: string;
  fromDate?: string;
  toDate?: string;
  selectValues?: Record<string, string>;
  presetId?: string;
}

export interface SavedFilter {
  _id: string;
  user: string;
  module: string;
  name: string;
  filter: SavedFilterState;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateSavedFilterPayload {
  module: string;
  name: string;
  filter?: SavedFilterState;
}

export interface UpdateSavedFilterPayload {
  module?: string;
  name?: string;
  filter?: SavedFilterState;
}

export interface BackupExportUser {
  _id?: string;
  id?: string;
  name?: string;
  role?: string;
}

export interface BackupHistoryItem {
  id: string;
  documentNo?: string;
  exportedAt: string;
  exportedBy?: BackupExportUser | string;
  filename?: string | null;
  collectionsCount: number;
  totalDocuments: number;
  createdAt?: string;
}
