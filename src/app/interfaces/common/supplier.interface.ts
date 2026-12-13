export interface SupplierItem {
  _id: string;
  name: string;
  address?: string | null;
  phone?: string | null;
  contactPerson?: string | null;
  country?: string | null;
  openingBalance: number;
  note?: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterSupplierPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  isActive?: boolean;
}

export interface SaveSupplierPayload {
  name: string;
  address?: string;
  phone?: string;
  contactPerson?: string;
  country?: string;
  openingBalance?: number;
  note?: string;
  isActive?: boolean;
}
