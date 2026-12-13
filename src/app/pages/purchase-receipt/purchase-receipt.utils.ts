import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  CostAllocationMethod,
  ExtraCostPaidTo,
  ExtraCostType,
  PurchaseReceiptExtraCostPayload,
  PurchaseReceiptItem,
  PurchaseReceiptLineItem,
  PurchaseReceiptStatus,
} from '../../interfaces/common/purchase-receipt.interface';
import { BadgeTone } from '../../shared/ui';

export interface CostAllocationLineInput {
  quantity: number;
  unitPrice: number;
}

export interface CostAllocationLineResult {
  lineAmount: number;
  lineExtraTotal: number;
  extraPerUnit: number;
  landedUnitCost: number;
}

export function getPurchaseReceiptStatusLabel(
  status: PurchaseReceiptStatus,
): string {
  switch (status) {
    case 'posted':
      return 'Posted';
    case 'cancelled':
      return 'Cancelled';
  }
}

export function getPurchaseReceiptStatusTone(
  status: PurchaseReceiptStatus,
): BadgeTone {
  switch (status) {
    case 'posted':
      return 'positive';
    case 'cancelled':
      return 'danger';
  }
}

export function getPurchaseReceiptPaymentStatus(receipt: PurchaseReceiptItem): {
  label: string;
  tone: BadgeTone;
  payable: number;
  paid: number;
  due: number;
} {
  const payable = Number(receipt.payableToSupplier ?? receipt.totalAmount ?? 0);
  const paid = Number(receipt.paidAmount ?? 0);
  const due = Math.max(0, payable - paid);

  if (receipt.status === 'cancelled') {
    return { label: 'Cancelled', tone: 'neutral', payable, paid, due: 0 };
  }
  if (payable <= 0 || paid >= payable) {
    return { label: 'Paid', tone: 'positive', payable, paid, due: 0 };
  }
  if (paid > 0) {
    return { label: 'Partial', tone: 'warning', payable, paid, due };
  }
  return { label: 'Due', tone: 'danger', payable, paid, due };
}

export function getExtraCostTypeLabel(type: ExtraCostType): string {
  switch (type) {
    case 'freight':
      return 'Freight';
    case 'customs':
      return 'Customs / duty';
    case 'clearing':
      return 'Clearing';
    case 'bank-charge':
      return 'Bank charge';
    case 'other':
      return 'Other';
  }
}

export function getExtraCostPaidToLabel(paidTo: ExtraCostPaidTo): string {
  return paidTo === 'supplier' ? 'Supplier' : 'Other party';
}

export function getPurchaseReceiptSupplierName(
  receipt: PurchaseReceiptItem,
): string {
  if (typeof receipt.supplier === 'object' && receipt.supplier !== null) {
    return receipt.supplier.name;
  }
  return '—';
}

export function getPurchaseReceiptWarehouseName(
  receipt: PurchaseReceiptItem,
): string {
  if (typeof receipt.warehouse === 'object' && receipt.warehouse !== null) {
    return receipt.warehouse.name;
  }
  return '—';
}

export function getPurchaseReceiptPoOrderNo(
  receipt: PurchaseReceiptItem,
): string {
  if (
    typeof receipt.purchaseOrder === 'object' &&
    receipt.purchaseOrder !== null
  ) {
    return receipt.purchaseOrder.orderNo;
  }
  return '';
}

export function getPurchaseReceiptTotalQty(
  receipt: PurchaseReceiptItem,
): number {
  return (receipt.lines || []).reduce(
    (sum, line) => sum + (Number(line.quantity) || 0),
    0,
  );
}

export function getReceiptLineProductName(
  line: PurchaseReceiptLineItem,
): string {
  if (typeof line.product === 'object' && line.product !== null) {
    return line.product.name;
  }
  return '—';
}

export function getReceiptLineProductCode(
  line: PurchaseReceiptLineItem,
): string {
  if (typeof line.product === 'object' && line.product !== null) {
    return line.product.code || '';
  }
  return '';
}

export function getReceiptLineVariantLabel(
  line: PurchaseReceiptLineItem,
): string {
  if (typeof line.variant === 'object' && line.variant !== null) {
    return line.variant.sizeLabel || '—';
  }
  return '—';
}

/**
 * Mirrors the backend largest-remainder integer Taka extra cost allocation
 * so live previews match persisted landed unit costs.
 */
export function allocateExtraCostsPreview(
  lines: CostAllocationLineInput[],
  extraTotal: number,
  method: CostAllocationMethod = 'value',
): CostAllocationLineResult[] {
  if (lines.length === 0) {
    return [];
  }

  const validExtraTotal = Math.max(0, Math.round(Number(extraTotal) || 0));
  const sanitized = lines.map((line) => ({
    quantity: Math.max(0, Math.round(Number(line.quantity) || 0)),
    unitPrice: Math.max(0, Math.round(Number(line.unitPrice) || 0)),
  }));

  const lineAmounts = sanitized.map(
    (line) => line.quantity * line.unitPrice,
  );

  if (validExtraTotal === 0) {
    return sanitized.map((line, index) => ({
      lineAmount: lineAmounts[index],
      lineExtraTotal: 0,
      extraPerUnit: 0,
      landedUnitCost: line.unitPrice,
    }));
  }

  let weights =
    method === 'quantity'
      ? sanitized.map((line) => line.quantity)
      : lineAmounts;
  let totalWeight = weights.reduce((sum, w) => sum + w, 0);

  if (totalWeight === 0) {
    weights = sanitized.map((line) => line.quantity);
    totalWeight = weights.reduce((sum, w) => sum + w, 0);
  }

  if (totalWeight === 0) {
    return sanitized.map((line, index) => ({
      lineAmount: lineAmounts[index],
      lineExtraTotal: 0,
      extraPerUnit: 0,
      landedUnitCost: line.unitPrice,
    }));
  }

  const floorShares = weights.map((w) =>
    Math.floor((validExtraTotal * w) / totalWeight),
  );
  const remainders = weights.map((w, index) => ({
    index,
    remainder: (validExtraTotal * w) % totalWeight,
  }));

  const allocatedFloorSum = floorShares.reduce((sum, v) => sum + v, 0);
  const remaining = validExtraTotal - allocatedFloorSum;

  remainders.sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; i < remaining; i++) {
    floorShares[remainders[i].index] += 1;
  }

  return sanitized.map((line, index) => {
    const lineExtraTotal = floorShares[index];
    const qty = line.quantity;
    const lineAmount = lineAmounts[index];
    if (qty <= 0) {
      return {
        lineAmount,
        lineExtraTotal,
        extraPerUnit: 0,
        landedUnitCost: line.unitPrice,
      };
    }
    return {
      lineAmount,
      lineExtraTotal,
      extraPerUnit: Math.round(lineExtraTotal / qty),
      landedUnitCost: Math.round((lineAmount + lineExtraTotal) / qty),
    };
  });
}

export function createExtraCostFormGroup(
  fb: FormBuilder,
  initial?: {
    type?: ExtraCostType;
    label?: string;
    amount?: number;
    extraCostPaidTo?: ExtraCostPaidTo;
  },
): FormGroup {
  return fb.group({
    type: [initial?.type ?? 'freight', [Validators.required]],
    label: [initial?.label ?? ''],
    amount: [
      initial?.amount ?? 0,
      [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)],
    ],
    extraCostPaidTo: [initial?.extraCostPaidTo ?? 'other'],
  });
}

export function buildExtraCostsPayload(
  extraCostsArray: FormArray<FormGroup>,
): PurchaseReceiptExtraCostPayload[] {
  return extraCostsArray.controls.map((row) => {
    const val = row.getRawValue();
    return {
      type: val.type as ExtraCostType,
      label: String(val.label || '').trim() || undefined,
      amount: Math.max(0, Math.round(Number(val.amount) || 0)),
      extraCostPaidTo: (val.extraCostPaidTo as ExtraCostPaidTo) || 'other',
    };
  });
}
