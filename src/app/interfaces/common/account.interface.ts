export type AccountKind = 'cash' | 'bank' | 'mobile';

export interface AccountItem {
  _id: string;
  name: string;
  kind: AccountKind;
  bankName?: string;
  branch?: string;
  accountName?: string;
  lastDigits?: string;
  openingBalance?: number;
  openingDate?: string | Date;
  balance?: number;
  isActive: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface SaveAccountPayload {
  name: string;
  kind: AccountKind;
  bankName?: string;
  branch?: string;
  accountName?: string;
  lastDigits?: string;
  openingBalance?: number;
  openingDate?: string;
}

export interface FilterAccountPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  kind?: AccountKind;
  isActive?: boolean;
}

export interface AccountBalanceItem {
  accountId: string;
  name: string;
  kind: AccountKind;
  isActive: boolean;
  openingBalance: number;
  balance: number;
}

export interface AccountBalancesSummary {
  accounts: AccountBalanceItem[];
  totalBalance: number;
  asOfDate: string | null;
}
