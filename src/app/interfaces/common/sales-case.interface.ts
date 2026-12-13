import { HospitalChargeMode } from '../../core/utils/case-calculation.util';

export type SalesCaseStatus = 'posted' | 'cancelled';

export type SalesCaseCollectedBy =
  | 'company'
  | 'technician'
  | 'doctor'
  | 'hospital';

export type SalesCaseWarning =
  | 'missing-patient-name'
  | 'missing-patient-id';

export interface SalesCaseTechnicianInput {
  technician: string;
  pay?: number;
}

export interface SalesCaseTechnicianItem {
  technician: string | { _id: string; name: string; phone?: string | null };
  pay: number;
}

export interface SalesCaseLineInput {
  product: string;
  variant?: string | null;
  lot: string;
  quantity: number;
  unitPrice?: number;
}

export interface SalesCaseLineItem {
  product: string | { _id: string; name: string; code?: string };
  variant?: string | { _id: string; sizeLabel?: string } | null;
  lot: string | { _id: string; lotNumber: string };
  lotNumber: string;
  quantity: number;
  unitPrice: number;
  lotUnitCost?: number | null;
}

export interface SalesCaseHospitalCharge {
  mode: HospitalChargeMode;
  value: number;
}

export interface SalesCaseSpecialDiscount {
  enabled: boolean;
  percent: number;
}

export interface SalesCaseCalcSnapshot {
  gross: number;
  hospitalChargeAmount: number;
  specialDiscountAmount: number;
  officeAmount: number;
  costOfItems?: number | null;
  grossProfit?: number | null;
}

export interface SalesCaseItem {
  _id: string;
  caseNo?: string;
  caseNumber?: string;
  date: string;
  hospital: string | { _id: string; name: string; shortName?: string | null };
  patientName?: string;
  patientId?: string;
  doctor: string | { _id: string; name: string; title?: string };
  technicians: SalesCaseTechnicianItem[];
  collectedBy: SalesCaseCollectedBy;
  note?: string;
  lines: SalesCaseLineItem[];
  doctorDiscount: number;
  patientPartyLess: number;
  hospitalCharge: SalesCaseHospitalCharge;
  specialDiscount: SalesCaseSpecialDiscount;
  doctorPay: number;
  technicianPay: number;
  gross: number;
  hospitalChargeAmount: number;
  specialDiscountAmount: number;
  officeAmount: number;
  costOfItems?: number | null;
  grossProfit?: number | null;
  warnings?: SalesCaseWarning[];
  status: SalesCaseStatus;
  collectedAmount?: number;
  cancelReason?: string;
  cancelledAt?: string | null;
  allowExpiredOverride?: boolean;
  overrideReason?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateSalesCasePayload {
  date?: string;
  hospital: string;
  patientName?: string;
  patientId?: string;
  doctor: string;
  technicians?: SalesCaseTechnicianInput[];
  collectedBy?: SalesCaseCollectedBy;
  note?: string;
  lines: SalesCaseLineInput[];
  doctorDiscount?: number;
  patientPartyLess?: number;
  hospitalCharge?: SalesCaseHospitalCharge;
  specialDiscount?: {
    enabled: boolean;
    percent?: number;
  };
  doctorPay?: number;
  technicianPay?: number;
  allowExpiredOverride?: boolean;
  overrideReason?: string;
}

export type UpdateSalesCasePayload = Partial<CreateSalesCasePayload>;

export interface FilterSalesCasePayload {
  page?: number;
  pageSize?: number;
  search?: string;
  hospital?: string;
  doctor?: string;
  technician?: string;
  product?: string;
  lotNumber?: string;
  patientName?: string;
  patientId?: string;
  status?: SalesCaseStatus;
  hasWarning?: boolean;
  startDate?: string;
  endDate?: string;
}
