// src/app/pages/expense/expense.utils.ts
var EXPENSE_STATUS_OPTIONS = [
  { label: "Posted", value: "posted" },
  { label: "Cancelled", value: "cancelled" }
];
function getExpenseStatusTone(status) {
  return status === "cancelled" ? "danger" : "positive";
}
function getExpenseStatusLabel(status) {
  return status === "cancelled" ? "Cancelled" : "Posted";
}
function getRefId(ref) {
  if (!ref) {
    return "";
  }
  return typeof ref === "string" ? ref : ref._id || "";
}
function getCategoryName(ref) {
  if (!ref) {
    return "\u2014";
  }
  return typeof ref === "string" ? ref : ref.name || "\u2014";
}
function getAccountName(ref) {
  if (!ref) {
    return "\u2014";
  }
  return typeof ref === "string" ? ref : ref.name || "\u2014";
}
function currentMonthKey() {
  const now = /* @__PURE__ */ new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

export {
  EXPENSE_STATUS_OPTIONS,
  getExpenseStatusTone,
  getExpenseStatusLabel,
  getRefId,
  getCategoryName,
  getAccountName,
  currentMonthKey
};
//# sourceMappingURL=chunk-FLNT5QYW.js.map
