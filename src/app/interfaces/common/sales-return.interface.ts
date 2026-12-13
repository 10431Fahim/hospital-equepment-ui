export type SalesReturnStatus = 'posted' | 'cancelled';

export interface SalesReturnLineInput {
  caseLine?: number;
  lot?: string;
  quantity: number;
  unitPrice?: number;
}

export interface SalesReturnLineItem {
  caseLine: number;
  lot: string | { _id: string; lotNumber: string };
  quantity: number;
  unitPrice: number;
  lotUnitCost?: number | null;
}

export interface SalesReturnCalcSnapshot {
  oldGross: number;
  newGross: number;
  grossDiff: number;
  oldHospitalChargeAmount: number;
  newHospitalChargeAmount: number;
  hospitalChargeDiff: number;
  oldSpecialDiscountAmount: number;
  newSpecialDiscountAmount: number;
  specialDiscountDiff: number;
  oldOfficeAmount: number;
  newOfficeAmount: number;
  officeDiff: number;
  oldCostOfItems: number | null;
  newCostOfItems: number | null;
  costDiff: number | null;
  oldGrossProfit: number | null;
  newGrossProfit: number | null;
  grossProfitDiff: number | null;
}

export interface SalesReturnItem {
  _id: string;
  creditNoteNo: string;
  date: string;
  case: string | { _id: string; caseNo?: string; date?: string; patientName?: string };
  hospital: string | { _id: string; name: string; shortName?: string | null };
  lines: SalesReturnLineItem[];
  creditAmount: number;
  reason?: string;
  status: SalesReturnStatus;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  calcSnapshot?: SalesReturnCalcSnapshot;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateSalesReturnPayload {
  date?: string;
  case: string;
  lines: SalesReturnLineInput[];
  reason?: string;
}

export interface FilterSalesReturnPayload {
  case?: string;
  hospital?: string;
  status?: SalesReturnStatus;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}
