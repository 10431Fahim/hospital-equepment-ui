export interface TechnicianItem {
  _id: string;
  name: string;
  phone?: string | null;
  defaultPay: number;
  openingBalance: number;
  note?: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterTechnicianPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  isActive?: boolean;
}

export interface SaveTechnicianPayload {
  name: string;
  phone?: string;
  defaultPay?: number;
  openingBalance?: number;
  note?: string;
  isActive?: boolean;
}

export interface QuickAddTechnicianPayload {
  name: string;
  phone?: string;
}
