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

// src/app/services/common/write-off.service.ts
var WriteOffService = class _WriteOffService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/write-off`;
  }
  getAllWriteOffs(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getWriteOffById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createWriteOff(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  cancelWriteOff(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  static {
    this.\u0275fac = function WriteOffService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WriteOffService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _WriteOffService, factory: _WriteOffService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WriteOffService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/write-off/write-off.utils.ts
function getWriteOffReasonLabel(reason) {
  switch (reason) {
    case "damaged":
      return "Damaged";
    case "expired":
      return "Expired";
    case "other":
      return "Other";
    default:
      return reason || "\u2014";
  }
}
function getWriteOffReasonTone(reason) {
  switch (reason) {
    case "damaged":
      return "warning";
    case "expired":
      return "danger";
    default:
      return "neutral";
  }
}
function getWriteOffStatusLabel(status) {
  return status === "cancelled" ? "Cancelled" : "Posted";
}
function getWriteOffStatusTone(status) {
  return status === "cancelled" ? "danger" : "positive";
}
function getWriteOffTotalQty(item) {
  return (item.lines || []).reduce((sum, line) => sum + (Number(line.quantity) || 0), 0);
}
function getWriteOffLineLot(line) {
  return typeof line.lot === "object" && line.lot !== null ? line.lot : null;
}
function getWriteOffLineProductName(line) {
  const lot = getWriteOffLineLot(line);
  if (!lot) {
    return "\u2014";
  }
  if (typeof lot.product === "object" && lot.product !== null) {
    return lot.product.name;
  }
  return "\u2014";
}
function getWriteOffLineProductCode(line) {
  const lot = getWriteOffLineLot(line);
  if (lot && typeof lot.product === "object" && lot.product !== null) {
    return lot.product.code || lot.product.sku || "";
  }
  return "";
}
function getWriteOffLineVariantLabel(line) {
  const lot = getWriteOffLineLot(line);
  if (lot && typeof lot.variant === "object" && lot.variant !== null) {
    return lot.variant.sizeLabel || lot.variant.name || "\u2014";
  }
  return "\u2014";
}
function getWriteOffLineWarehouseName(line) {
  const lot = getWriteOffLineLot(line);
  if (lot && typeof lot.warehouse === "object" && lot.warehouse !== null) {
    return lot.warehouse.name;
  }
  return "\u2014";
}
function getWriteOffLineLotNumber(line) {
  const lot = getWriteOffLineLot(line);
  return lot?.lotNumber || (typeof line.lot === "string" ? line.lot : "\u2014");
}
function formatWriteOffLotOptionLabel(lot) {
  const productName = typeof lot.product === "object" && lot.product !== null ? lot.product.name : "Product";
  const variantName = typeof lot.variant === "object" && lot.variant !== null ? lot.variant.sizeLabel || lot.variant.name : "";
  const warehouseName = typeof lot.warehouse === "object" && lot.warehouse !== null ? lot.warehouse.name : "";
  const parts = [productName];
  if (variantName) {
    parts.push(variantName);
  }
  parts.push(`Lot ${lot.lotNumber}`);
  if (warehouseName) {
    parts.push(warehouseName);
  }
  parts.push(`Avail: ${lot.currentQty}`);
  return parts.join(" \xB7 ");
}

export {
  WriteOffService,
  getWriteOffReasonLabel,
  getWriteOffReasonTone,
  getWriteOffStatusLabel,
  getWriteOffStatusTone,
  getWriteOffTotalQty,
  getWriteOffLineProductName,
  getWriteOffLineProductCode,
  getWriteOffLineVariantLabel,
  getWriteOffLineWarehouseName,
  getWriteOffLineLotNumber,
  formatWriteOffLotOptionLabel
};
//# sourceMappingURL=chunk-ORGC5EDR.js.map
