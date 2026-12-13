import {
  environment
} from "./chunk-G4PC66XH.js";
import {
  HttpClient
} from "./chunk-KSXG423N.js";
import {
  Injectable,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-3NNACKLW.js";

// src/app/services/common/purchase-return.service.ts
var PurchaseReturnService = class _PurchaseReturnService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/purchase-return`;
    this.stockApiBase = `${environment.apiBaseLink}/api/stock`;
  }
  getAllPurchaseReturns(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getPurchaseReturnById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createPurchaseReturn(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  cancelPurchaseReturn(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  getAvailableLots(filter = {}) {
    return this.http.post(`${this.stockApiBase}/lot/get-all`, filter);
  }
  static {
    this.\u0275fac = function PurchaseReturnService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PurchaseReturnService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PurchaseReturnService, factory: _PurchaseReturnService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PurchaseReturnService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/purchase-return/purchase-return.utils.ts
function getPurchaseReturnSupplierName(row) {
  if (!row.supplier) {
    return "\u2014";
  }
  return typeof row.supplier === "string" ? row.supplier : row.supplier.name || "\u2014";
}
function getPurchaseReturnReceiptLabel(row) {
  if (!row.receipt) {
    return "\u2014";
  }
  if (typeof row.receipt === "string") {
    return row.receipt;
  }
  return row.receipt.supplierInvoiceNo ? `${row.receipt.receiptNo} (${row.receipt.supplierInvoiceNo})` : row.receipt.receiptNo || "\u2014";
}
function getPurchaseReturnTotalQty(row) {
  return (row.lines ?? []).reduce((sum, line) => sum + (Number(line.quantity) || 0), 0);
}
function getPurchaseReturnStatusLabel(status) {
  switch (status) {
    case "posted":
      return "Posted";
    case "cancelled":
      return "Cancelled";
    default:
      return status;
  }
}
function getPurchaseReturnStatusTone(status) {
  switch (status) {
    case "posted":
      return "positive";
    case "cancelled":
      return "danger";
    default:
      return "neutral";
  }
}
function formatAvailableLotLabel(lot) {
  const productName = typeof lot.product === "object" && lot.product ? lot.product.name : "Product";
  const variantObj = typeof lot.variant === "object" ? lot.variant : null;
  const sizeLabel = variantObj?.sizeLabel || variantObj?.name || "";
  const productPart = sizeLabel ? `${productName} (${sizeLabel})` : productName;
  const expiry = lot.lotFields && typeof lot.lotFields["expiryDate"] === "string" ? ` \xB7 Exp ${lot.lotFields["expiryDate"].slice(0, 10)}` : "";
  return `${lot.lotNumber} \u2014 ${productPart} \xB7 Avail: ${lot.currentQty}${expiry}`;
}

export {
  PurchaseReturnService,
  getPurchaseReturnSupplierName,
  getPurchaseReturnReceiptLabel,
  getPurchaseReturnTotalQty,
  getPurchaseReturnStatusLabel,
  getPurchaseReturnStatusTone,
  formatAvailableLotLabel
};
//# sourceMappingURL=chunk-YYSENK7S.js.map
