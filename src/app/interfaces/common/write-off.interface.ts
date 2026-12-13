export type WriteOffReason = 'damaged' | 'expired' | 'other';

export type WriteOffStatus = 'posted' | 'cancelled';

export interface WriteOffLotSummary {
  _id: string;
  lotNumber: string;
  product?:
    | string
    | {
        _id: string;
        name: string;
        code?: string;
        sku?: string;
      };
  variant?:
    | string
    | {
        _id: string;
        name?: string;
        sizeLabel?: string;
        sku?: string;
      }
    | null;
  warehouse?:
    | string
    | {
        _id: string;
        name: string;
        code?: string;
      }
    | null;
  lotFields?: Record<string, unknown>;
}

export interface WriteOffUserSummary {
  _id: string;
  name: string;
  email?: string;
  username?: string;
}

export interface WriteOffLineItem {
  lot: string | WriteOffLotSummary;
  quantity: number;
  unitCost?: number;
}

export interface WriteOffItem {
  _id: string;
  writeOffNo: string;
  date: string;
  lines: WriteOffLineItem[];
  reason: WriteOffReason;
  note?: string;
  totalLoss?: number;
  status: WriteOffStatus;
  cancelReason?: string | null;
  cancelledAt?: string | null;
  cancelledBy?: string | WriteOffUserSummary | null;
  createdBy?: string | WriteOffUserSummary | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface WriteOffLinePayload {
  lot: string;
  quantity: number;
}

export interface CreateWriteOffPayload {
  date?: string;
  lines: WriteOffLinePayload[];
  reason: WriteOffReason;
  note?: string;
}

export interface FilterWriteOffPayload {
  reason?: WriteOffReason;
  status?: WriteOffStatus;
  lot?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}

export interface CancelWriteOffPayload {
  reason: string;
}
