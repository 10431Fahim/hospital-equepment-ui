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

// src/app/services/common/settlement.service.ts
var SettlementService = class _SettlementService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = `${environment.apiBaseLink}/api/settlement`;
  }
  getOpenDocuments(partyType, partyId) {
    return this.http.get(`${this.apiBase}/open-documents/${partyType}/${partyId}`);
  }
  getAllSettlements(filter = {}) {
    return this.http.post(`${this.apiBase}/get-all`, filter);
  }
  getSettlementById(id) {
    return this.http.get(`${this.apiBase}/get-by-id/${id}`);
  }
  createSettlement(payload) {
    return this.http.post(`${this.apiBase}/add`, payload);
  }
  cancelSettlement(id, payload) {
    return this.http.put(`${this.apiBase}/cancel/${id}`, payload);
  }
  static {
    this.\u0275fac = function SettlementService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettlementService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SettlementService, factory: _SettlementService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SettlementService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/settlement/settlement.utils.ts
var SETTLEMENT_TYPE_TABS = [
  { id: "collect-hospital", label: "Collect from hospital" },
  { id: "pay-supplier", label: "Pay supplier" },
  { id: "pay-doctor", label: "Pay doctor" },
  { id: "pay-technician", label: "Pay technician" }
];
var SETTLEMENT_TYPE_LABELS = {
  "collect-hospital": "Collect from hospital",
  "pay-supplier": "Pay supplier",
  "pay-doctor": "Pay doctor",
  "pay-technician": "Pay technician"
};
var SETTLEMENT_PARTY_TYPE_LABELS = {
  hospital: "Hospital",
  supplier: "Supplier",
  doctor: "Doctor",
  technician: "Technician"
};
var SETTLEMENT_TYPE_OPTIONS = [
  { label: "Collect from hospital", value: "collect-hospital" },
  { label: "Pay supplier", value: "pay-supplier" },
  { label: "Pay doctor", value: "pay-doctor" },
  { label: "Pay technician", value: "pay-technician" }
];
var SETTLEMENT_STATUS_OPTIONS = [
  { label: "Posted", value: "posted" },
  { label: "Cancelled", value: "cancelled" }
];
function partyTypeForSettlementType(type) {
  switch (type) {
    case "collect-hospital":
      return "hospital";
    case "pay-supplier":
      return "supplier";
    case "pay-doctor":
      return "doctor";
    case "pay-technician":
      return "technician";
  }
}
function settlementTypeForPartyType(partyType) {
  switch (partyType) {
    case "hospital":
      return "collect-hospital";
    case "supplier":
      return "pay-supplier";
    case "doctor":
      return "pay-doctor";
    case "technician":
      return "pay-technician";
  }
}
function getSettlementType(item) {
  if (item.type) {
    return item.type;
  }
  return settlementTypeForPartyType(item.partyType);
}
function getSettlementTypeLabel(item) {
  const t = getSettlementType(item);
  return SETTLEMENT_TYPE_LABELS[t] ?? t;
}
function getSettlementPartyName(item) {
  if (item.partyName) {
    return item.partyName;
  }
  if (!item.party) {
    return "\u2014";
  }
  if (typeof item.party === "string") {
    return item.party;
  }
  return item.party.shortName || item.party.name || "\u2014";
}
function getSettlementAccountName(item) {
  if (!item.account) {
    return "\u2014";
  }
  if (typeof item.account === "string") {
    return item.account;
  }
  return item.account.name || "\u2014";
}
function getSettlementNo(item) {
  return item.settlementNo || item.voucherNo || item._id.slice(-6).toUpperCase();
}
function getSettlementStatusTone(status) {
  return status === "cancelled" ? "danger" : "positive";
}
function getSettlementStatusLabel(status) {
  return status === "cancelled" ? "Cancelled" : "Posted";
}
function getSettlementAllocatedTotal(item) {
  if (item.allocatedTotal !== void 0 && item.allocatedTotal !== null) {
    return Number(item.allocatedTotal) || 0;
  }
  return (item.allocations ?? []).reduce((sum, a) => sum + (Number(a.allocatedAmount) || 0), 0);
}
function getSettlementAdvanceAmount(item) {
  if (item.advanceAmount !== void 0 && item.advanceAmount !== null) {
    return Number(item.advanceAmount) || 0;
  }
  return Math.max(0, (Number(item.amount) || 0) - getSettlementAllocatedTotal(item));
}
function getOpenDocId(doc) {
  return doc.documentId || doc._id || doc.id || "";
}
function getOpenDocNo(doc) {
  return doc.documentNo || doc.no || doc.caseNo || doc.receiptNo || getOpenDocId(doc).slice(-6).toUpperCase();
}
function getOpenDocType(doc, partyType) {
  if (doc.documentType) {
    return doc.documentType;
  }
  if (doc.module) {
    return doc.module;
  }
  return partyType === "hospital" ? "salesCase" : partyType === "supplier" ? "purchaseReceipt" : "salesCase";
}
function getOpenDocTotal(doc) {
  return Number(doc.totalAmount ?? doc.total ?? 0);
}
function getOpenDocPaid(doc) {
  return Number(doc.paidAmount ?? doc.paid ?? 0);
}
function getOpenDocDue(doc) {
  return Math.max(0, Number(doc.dueAmount ?? doc.due ?? 0));
}

export {
  SettlementService,
  SETTLEMENT_TYPE_TABS,
  SETTLEMENT_TYPE_LABELS,
  SETTLEMENT_PARTY_TYPE_LABELS,
  SETTLEMENT_TYPE_OPTIONS,
  SETTLEMENT_STATUS_OPTIONS,
  partyTypeForSettlementType,
  getSettlementType,
  getSettlementTypeLabel,
  getSettlementPartyName,
  getSettlementAccountName,
  getSettlementNo,
  getSettlementStatusTone,
  getSettlementStatusLabel,
  getSettlementAllocatedTotal,
  getSettlementAdvanceAmount,
  getOpenDocId,
  getOpenDocNo,
  getOpenDocType,
  getOpenDocTotal,
  getOpenDocPaid,
  getOpenDocDue
};
//# sourceMappingURL=chunk-ZNE6U2PW.js.map
