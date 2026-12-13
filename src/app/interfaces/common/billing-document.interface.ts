export type BillingDocumentType = 'invoice' | 'challan';

export type QuotationStatus = 'open' | 'converted' | 'cancelled';

export interface CompanyProfileSnapshot {
  name: string;
  logoUrl: string;
  address: string;
  phone: string;
  email: string;
  billFooter: string;
}

export interface BillingPrintLine {
  product: {
    _id: string;
    name: string;
    code: string;
    unit: string;
    brand: string;
    model: string;
  } | null;
  variant: {
    _id: string;
    sizeLabel: string;
  } | null;
  sizeLabel: string;
  lotNumber: string;
  quantity: number;
  unitPrice?: number;
  lineTotal?: number;
}

export interface BillingPrintTotals {
  gross: number;
  doctorDiscount: number;
  patientPartyLess: number;
  specialDiscount: number;
  discounts: number;
  hospitalCharge: number;
  netPayable: number;
}

export interface BillingPrintSignatureLabels {
  preparedBy: string;
  authorizedBy: string;
  receivedBy: string;
}

export interface BillingPrintData {
  _id: string;
  type: BillingDocumentType;
  docNo: string;
  issueDate: string;
  showPrices: boolean;
  company: CompanyProfileSnapshot;
  case: {
    _id: string;
    caseNo: string;
    date: string;
    hospital: {
      _id?: string;
      name?: string;
      shortName?: string;
      address?: string;
      phone?: string;
    } | null;
    patientName: string;
    patientId: string;
    doctor: {
      _id?: string;
      name?: string;
      title?: string;
    } | null;
    technicians: Array<{
      _id: string;
      name: string;
      phone: string;
    }>;
    collectedBy: string;
    note: string;
  };
  lines: BillingPrintLine[];
  totals?: BillingPrintTotals;
  signatureLabels: BillingPrintSignatureLabels;
}

export interface BillingDocumentItem {
  _id: string;
  type: BillingDocumentType;
  docNo: string;
  case: string | { _id: string; caseNo?: string };
  hospital?: string | { _id: string; name: string };
  issueDate: string;
  createdAt?: string;
}

export interface FilterBillingDocumentPayload {
  page?: number;
  pageSize?: number;
  type?: BillingDocumentType;
  hospital?: string;
  caseId?: string;
  search?: string;
  fromDate?: string;
  toDate?: string;
}

export interface QuotationLineInput {
  product: string;
  variant?: string | null;
  sizeLabel?: string;
  quantity: number;
  unitPrice?: number;
}

export interface QuotationLineItem {
  product: string | { _id: string; name: string; code?: string };
  variant?: string | { _id: string; sizeLabel?: string } | null;
  sizeLabel?: string;
  quantity: number;
  unitPrice: number;
}

export interface QuotationItem {
  _id: string;
  quotationNo: string;
  date: string;
  validUntil?: string | null;
  hospital: string | { _id: string; name: string; shortName?: string | null };
  doctor?: string | { _id: string; name: string; title?: string } | null;
  patientName?: string;
  patientId?: string;
  note?: string;
  lines: QuotationLineItem[];
  status: QuotationStatus;
  cancelReason?: string;
  cancelledAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateQuotationPayload {
  date?: string;
  hospital: string;
  doctor?: string | null;
  patientName?: string;
  patientId?: string;
  note?: string;
  lines: QuotationLineInput[];
  validUntil?: string | null;
}

export type UpdateQuotationPayload = Partial<CreateQuotationPayload>;

export interface FilterQuotationPayload {
  page?: number;
  pageSize?: number;
  status?: QuotationStatus;
  hospital?: string;
  doctor?: string;
  search?: string;
  fromDate?: string;
  toDate?: string;
}

export interface CaseDraftFromQuotation {
  quotationId: string;
  quotationNo: string;
  date: string;
  hospital: string;
  patientName: string;
  patientId: string;
  doctor?: string;
  technicians: [];
  note: string;
  lines: Array<{
    product: string;
    variant: string | null;
    quantity: number;
    unitPrice: number;
  }>;
}

export interface QuotationPrintData {
  _id: string;
  quotationNo: string;
  date: string;
  validUntil?: string | null;
  status: QuotationStatus;
  company: CompanyProfileSnapshot;
  hospital: {
    _id?: string;
    name?: string;
    shortName?: string;
    address?: string;
    phone?: string;
  } | null;
  doctor?: {
    _id?: string;
    name?: string;
    title?: string;
  } | null;
  patientName: string;
  patientId: string;
  note: string;
  lines: Array<{
    product: {
      _id: string;
      name: string;
      code: string;
      unit: string;
      brand: string;
      model: string;
    } | null;
    variant: {
      _id: string;
      sizeLabel: string;
    } | null;
    sizeLabel: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  totalAmount: number;
  signatureLabels: BillingPrintSignatureLabels;
}
