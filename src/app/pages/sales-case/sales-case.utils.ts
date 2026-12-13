import { SalesCaseItem } from '../../interfaces/common/sales-case.interface';
import { BadgeTone } from '../../shared/ui';

export function getCaseNo(item: SalesCaseItem): string {
  return item.caseNo || item.caseNumber || item._id.slice(-6).toUpperCase();
}

export function getCaseHospitalName(item: SalesCaseItem): string {
  if (!item.hospital) return '—';
  if (typeof item.hospital === 'string') return item.hospital;
  return item.hospital.shortName || item.hospital.name || '—';
}

export function getCaseDoctorName(item: SalesCaseItem): string {
  if (!item.doctor) return '—';
  if (typeof item.doctor === 'string') return item.doctor;
  return item.doctor.name || '—';
}

export function getCaseTechnicianNames(item: SalesCaseItem): string {
  if (!item.technicians?.length) return '—';
  const names = item.technicians
    .map((t) =>
      typeof t.technician === 'string' ? t.technician : t.technician?.name || '',
    )
    .filter(Boolean);
  return names.length ? names.join(', ') : '—';
}

export function getCaseLineProductName(
  line: SalesCaseItem['lines'][number],
): string {
  if (!line.product) return '—';
  return typeof line.product === 'string' ? line.product : line.product.name;
}

export function getCaseLineVariantLabel(
  line: SalesCaseItem['lines'][number],
): string {
  if (!line.variant) return '—';
  return typeof line.variant === 'string'
    ? line.variant
    : line.variant.sizeLabel || '—';
}

export function getCasePaymentStatus(item: SalesCaseItem): {
  label: string;
  tone: BadgeTone;
  collected: number;
  due: number;
} {
  const office = Number(item.officeAmount ?? 0);
  const collected = Number(item.collectedAmount ?? 0);
  const due = Math.max(0, office - collected);

  if (item.status === 'cancelled') {
    return { label: 'Cancelled', tone: 'neutral', collected, due: 0 };
  }
  if (office <= 0 || collected >= office) {
    return { label: 'Collected', tone: 'positive', collected, due: 0 };
  }
  if (collected > 0) {
    return { label: 'Partial', tone: 'warning', collected, due };
  }
  return { label: 'Due', tone: 'danger', collected, due };
}

export function getCaseCollectedByLabel(
  collectedBy: SalesCaseItem['collectedBy'],
): string {
  switch (collectedBy) {
    case 'company':
      return 'Company';
    case 'technician':
      return 'Technician';
    case 'doctor':
      return 'Doctor';
    case 'hospital':
      return 'Hospital';
    default:
      return collectedBy || '—';
  }
}

export function getCaseWarningLabel(item: SalesCaseItem): string {
  const warnings = item.warnings ?? [];
  if (!warnings.length) return '';
  const hasName = warnings.includes('missing-patient-name');
  const hasId = warnings.includes('missing-patient-id');
  if (hasName && hasId) return 'Missing patient name & ID';
  if (hasName) return 'Missing patient name';
  if (hasId) return 'Missing patient ID';
  return 'Warning';
}

export function canEditSalesCase(item: SalesCaseItem): boolean {
  return item.status === 'posted' && Number(item.collectedAmount ?? 0) === 0;
}

export function canCancelSalesCase(item: SalesCaseItem): boolean {
  return item.status === 'posted';
}
