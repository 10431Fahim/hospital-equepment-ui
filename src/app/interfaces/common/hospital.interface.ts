export type HospitalChargeRuleType = 'percent' | 'fixed';

export interface HospitalItem {
  _id: string;
  name: string;
  shortName?: string | null;
  address?: string | null;
  phone?: string | null;
  contactPerson?: string | null;
  defaultChargeType: HospitalChargeRuleType;
  defaultChargeValue: number;
  hasSpecialDiscount: boolean;
  specialDiscountPercent: number;
  defaultDoctorPay: number;
  defaultTechnicianPay: number;
  openingBalance: number;
  note?: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FilterHospitalPayload {
  page?: number;
  pageSize?: number;
  search?: string;
  isActive?: boolean;
}

export interface SaveHospitalPayload {
  name: string;
  shortName?: string;
  address?: string;
  phone?: string;
  contactPerson?: string;
  defaultChargeType: HospitalChargeRuleType;
  defaultChargeValue: number;
  hasSpecialDiscount: boolean;
  specialDiscountPercent?: number;
  defaultDoctorPay?: number;
  defaultTechnicianPay?: number;
  openingBalance?: number;
  note?: string;
  isActive?: boolean;
}
