import {
  __spreadProps,
  __spreadValues
} from "./chunk-3NNACKLW.js";

// src/app/interfaces/common/transaction.interface.ts
var CASH_IN_KINDS = [
  "collection",
  "owner-investment",
  "loan-received",
  "other-income",
  "bank-interest"
];
var CASH_OUT_KINDS = [
  "supplier-payment",
  "doctor-pay",
  "technician-pay",
  "expense",
  "owner-withdrawal",
  "loan-repayment",
  "bank-charge"
];
var TRANSFER_KINDS = ["transfer-in", "transfer-out"];
var SINGLE_TRANSACTION_KINDS = [
  ...CASH_IN_KINDS,
  ...CASH_OUT_KINDS
];
var TRANSACTION_KINDS = [
  ...CASH_IN_KINDS,
  ...CASH_OUT_KINDS,
  ...TRANSFER_KINDS
];

// src/app/pages/transaction/transaction.utils.ts
var CASH_IN_KIND_LABELS = {
  collection: "Collection (hospital / patient)",
  "owner-investment": "Owner investment",
  "loan-received": "Loan received",
  "other-income": "Other income",
  "bank-interest": "Bank interest"
};
var CASH_OUT_KIND_LABELS = {
  "supplier-payment": "Supplier payment",
  "doctor-pay": "Doctor pay",
  "technician-pay": "Technician pay",
  expense: "Expense",
  "owner-withdrawal": "Owner withdrawal",
  "loan-repayment": "Loan repayment",
  "bank-charge": "Bank charge"
};
var ALL_KIND_LABELS = __spreadProps(__spreadValues(__spreadValues({}, CASH_IN_KIND_LABELS), CASH_OUT_KIND_LABELS), {
  "transfer-in": "Transfer in (not income)",
  "transfer-out": "Transfer out (not expense)"
});
var CASH_IN_KIND_OPTIONS = CASH_IN_KINDS.map((kind) => ({
  label: CASH_IN_KIND_LABELS[kind],
  value: kind
}));
var CASH_OUT_KIND_OPTIONS = CASH_OUT_KINDS.map((kind) => ({
  label: CASH_OUT_KIND_LABELS[kind],
  value: kind
}));
var PAYMENT_METHOD_OPTIONS = [
  { label: "Cash", value: "Cash" },
  { label: "Bank transfer", value: "Bank transfer" },
  { label: "Cheque", value: "Cheque" },
  { label: "bKash", value: "bKash" },
  { label: "Nagad", value: "Nagad" },
  { label: "Card", value: "Card" },
  { label: "Other", value: "Other" }
];
function isTransferKind(kind) {
  return kind === "transfer-in" || kind === "transfer-out";
}
function getTransactionKindLabel(kind) {
  return ALL_KIND_LABELS[kind] ?? kind;
}
function getTransactionStatusTone(status) {
  return status === "cancelled" ? "danger" : "positive";
}
function getTransactionStatusLabel(status) {
  return status === "cancelled" ? "Cancelled" : "Posted";
}
function getAccountNameFromRef(account) {
  if (!account) {
    return "\u2014";
  }
  if (typeof account === "string") {
    return account;
  }
  return account.name || "\u2014";
}
function todayIsoDate() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export {
  TRANSACTION_KINDS,
  CASH_IN_KIND_OPTIONS,
  CASH_OUT_KIND_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  isTransferKind,
  getTransactionKindLabel,
  getTransactionStatusTone,
  getTransactionStatusLabel,
  getAccountNameFromRef,
  todayIsoDate
};
//# sourceMappingURL=chunk-JKKEHDHC.js.map
