import {
  Validators
} from "./chunk-XHAS3GEB.js";

// src/app/pages/purchase-receipt/purchase-receipt.utils.ts
function getPurchaseReceiptStatusLabel(status) {
  switch (status) {
    case "posted":
      return "Posted";
    case "cancelled":
      return "Cancelled";
  }
}
function getPurchaseReceiptStatusTone(status) {
  switch (status) {
    case "posted":
      return "positive";
    case "cancelled":
      return "danger";
  }
}
function getPurchaseReceiptPaymentStatus(receipt) {
  const payable = Number(receipt.payableToSupplier ?? receipt.totalAmount ?? 0);
  const paid = Number(receipt.paidAmount ?? 0);
  const due = Math.max(0, payable - paid);
  if (receipt.status === "cancelled") {
    return { label: "Cancelled", tone: "neutral", payable, paid, due: 0 };
  }
  if (payable <= 0 || paid >= payable) {
    return { label: "Paid", tone: "positive", payable, paid, due: 0 };
  }
  if (paid > 0) {
    return { label: "Partial", tone: "warning", payable, paid, due };
  }
  return { label: "Due", tone: "danger", payable, paid, due };
}
function getExtraCostTypeLabel(type) {
  switch (type) {
    case "freight":
      return "Freight";
    case "customs":
      return "Customs / duty";
    case "clearing":
      return "Clearing";
    case "bank-charge":
      return "Bank charge";
    case "other":
      return "Other";
  }
}
function getExtraCostPaidToLabel(paidTo) {
  return paidTo === "supplier" ? "Supplier" : "Other party";
}
function getPurchaseReceiptSupplierName(receipt) {
  if (typeof receipt.supplier === "object" && receipt.supplier !== null) {
    return receipt.supplier.name;
  }
  return "\u2014";
}
function getPurchaseReceiptWarehouseName(receipt) {
  if (typeof receipt.warehouse === "object" && receipt.warehouse !== null) {
    return receipt.warehouse.name;
  }
  return "\u2014";
}
function getPurchaseReceiptPoOrderNo(receipt) {
  if (typeof receipt.purchaseOrder === "object" && receipt.purchaseOrder !== null) {
    return receipt.purchaseOrder.orderNo;
  }
  return "";
}
function getPurchaseReceiptTotalQty(receipt) {
  return (receipt.lines || []).reduce((sum, line) => sum + (Number(line.quantity) || 0), 0);
}
function getReceiptLineProductName(line) {
  if (typeof line.product === "object" && line.product !== null) {
    return line.product.name;
  }
  return "\u2014";
}
function getReceiptLineProductCode(line) {
  if (typeof line.product === "object" && line.product !== null) {
    return line.product.code || "";
  }
  return "";
}
function getReceiptLineVariantLabel(line) {
  if (typeof line.variant === "object" && line.variant !== null) {
    return line.variant.sizeLabel || "\u2014";
  }
  return "\u2014";
}
function allocateExtraCostsPreview(lines, extraTotal, method = "value") {
  if (lines.length === 0) {
    return [];
  }
  const validExtraTotal = Math.max(0, Math.round(Number(extraTotal) || 0));
  const sanitized = lines.map((line) => ({
    quantity: Math.max(0, Math.round(Number(line.quantity) || 0)),
    unitPrice: Math.max(0, Math.round(Number(line.unitPrice) || 0))
  }));
  const lineAmounts = sanitized.map((line) => line.quantity * line.unitPrice);
  if (validExtraTotal === 0) {
    return sanitized.map((line, index) => ({
      lineAmount: lineAmounts[index],
      lineExtraTotal: 0,
      extraPerUnit: 0,
      landedUnitCost: line.unitPrice
    }));
  }
  let weights = method === "quantity" ? sanitized.map((line) => line.quantity) : lineAmounts;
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
      landedUnitCost: line.unitPrice
    }));
  }
  const floorShares = weights.map((w) => Math.floor(validExtraTotal * w / totalWeight));
  const remainders = weights.map((w, index) => ({
    index,
    remainder: validExtraTotal * w % totalWeight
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
        landedUnitCost: line.unitPrice
      };
    }
    return {
      lineAmount,
      lineExtraTotal,
      extraPerUnit: Math.round(lineExtraTotal / qty),
      landedUnitCost: Math.round((lineAmount + lineExtraTotal) / qty)
    };
  });
}
function createExtraCostFormGroup(fb, initial) {
  return fb.group({
    type: [initial?.type ?? "freight", [Validators.required]],
    label: [initial?.label ?? ""],
    amount: [
      initial?.amount ?? 0,
      [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]
    ],
    extraCostPaidTo: [initial?.extraCostPaidTo ?? "other"]
  });
}
function buildExtraCostsPayload(extraCostsArray) {
  return extraCostsArray.controls.map((row) => {
    const val = row.getRawValue();
    return {
      type: val.type,
      label: String(val.label || "").trim() || void 0,
      amount: Math.max(0, Math.round(Number(val.amount) || 0)),
      extraCostPaidTo: val.extraCostPaidTo || "other"
    };
  });
}

export {
  getPurchaseReceiptStatusLabel,
  getPurchaseReceiptStatusTone,
  getPurchaseReceiptPaymentStatus,
  getExtraCostTypeLabel,
  getExtraCostPaidToLabel,
  getPurchaseReceiptSupplierName,
  getPurchaseReceiptWarehouseName,
  getPurchaseReceiptPoOrderNo,
  getPurchaseReceiptTotalQty,
  getReceiptLineProductName,
  getReceiptLineProductCode,
  getReceiptLineVariantLabel,
  allocateExtraCostsPreview,
  createExtraCostFormGroup,
  buildExtraCostsPayload
};
//# sourceMappingURL=chunk-B2J5PBM5.js.map
