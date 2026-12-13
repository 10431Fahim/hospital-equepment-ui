// src/app/pages/sales-case/sales-case.utils.ts
function getCaseNo(item) {
  return item.caseNo || item.caseNumber || item._id.slice(-6).toUpperCase();
}
function getCaseHospitalName(item) {
  if (!item.hospital)
    return "\u2014";
  if (typeof item.hospital === "string")
    return item.hospital;
  return item.hospital.shortName || item.hospital.name || "\u2014";
}
function getCaseDoctorName(item) {
  if (!item.doctor)
    return "\u2014";
  if (typeof item.doctor === "string")
    return item.doctor;
  return item.doctor.name || "\u2014";
}
function getCaseTechnicianNames(item) {
  if (!item.technicians?.length)
    return "\u2014";
  const names = item.technicians.map((t) => typeof t.technician === "string" ? t.technician : t.technician?.name || "").filter(Boolean);
  return names.length ? names.join(", ") : "\u2014";
}
function getCaseLineProductName(line) {
  if (!line.product)
    return "\u2014";
  return typeof line.product === "string" ? line.product : line.product.name;
}
function getCaseLineVariantLabel(line) {
  if (!line.variant)
    return "\u2014";
  return typeof line.variant === "string" ? line.variant : line.variant.sizeLabel || "\u2014";
}
function getCasePaymentStatus(item) {
  const office = Number(item.officeAmount ?? 0);
  const collected = Number(item.collectedAmount ?? 0);
  const due = Math.max(0, office - collected);
  if (item.status === "cancelled") {
    return { label: "Cancelled", tone: "neutral", collected, due: 0 };
  }
  if (office <= 0 || collected >= office) {
    return { label: "Collected", tone: "positive", collected, due: 0 };
  }
  if (collected > 0) {
    return { label: "Partial", tone: "warning", collected, due };
  }
  return { label: "Due", tone: "danger", collected, due };
}
function getCaseCollectedByLabel(collectedBy) {
  switch (collectedBy) {
    case "company":
      return "Company";
    case "technician":
      return "Technician";
    case "doctor":
      return "Doctor";
    case "hospital":
      return "Hospital";
    default:
      return collectedBy || "\u2014";
  }
}
function getCaseWarningLabel(item) {
  const warnings = item.warnings ?? [];
  if (!warnings.length)
    return "";
  const hasName = warnings.includes("missing-patient-name");
  const hasId = warnings.includes("missing-patient-id");
  if (hasName && hasId)
    return "Missing patient name & ID";
  if (hasName)
    return "Missing patient name";
  if (hasId)
    return "Missing patient ID";
  return "Warning";
}
function canEditSalesCase(item) {
  return item.status === "posted" && Number(item.collectedAmount ?? 0) === 0;
}
function canCancelSalesCase(item) {
  return item.status === "posted";
}

export {
  getCaseNo,
  getCaseHospitalName,
  getCaseDoctorName,
  getCaseTechnicianNames,
  getCaseLineProductName,
  getCaseLineVariantLabel,
  getCasePaymentStatus,
  getCaseCollectedByLabel,
  getCaseWarningLabel,
  canEditSalesCase,
  canCancelSalesCase
};
//# sourceMappingURL=chunk-KNBVO7HU.js.map
