// src/app/core/utils/money.util.ts
var inrNumberFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0
});
function formatTaka(value) {
  if (value === null || value === void 0 || Number.isNaN(value)) {
    return "\u09F3 0";
  }
  const rounded = Math.round(value);
  const formatted = inrNumberFormatter.format(Math.abs(rounded));
  return rounded < 0 ? `-\u09F3 ${formatted}` : `\u09F3 ${formatted}`;
}
function formatDateDMY(value) {
  if (value === null || value === void 0 || value === "") {
    return "";
  }
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

export {
  formatTaka,
  formatDateDMY
};
//# sourceMappingURL=chunk-W4OCWDZP.js.map
