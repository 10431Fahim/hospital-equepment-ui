export type HospitalChargeMode = 'percent' | 'fixed' | 'manual';

export interface CaseCalculationLineInput {
  quantity: number;
  unitPrice: number;
  lotUnitCost?: number | null;
}

export interface HospitalChargeInput {
  mode: HospitalChargeMode;
  value: number;
}

export interface SpecialDiscountInput {
  enabled: boolean;
  percent?: number;
}

export interface CaseCalculationInput {
  lines: CaseCalculationLineInput[];
  doctorDiscount: number;
  patientPartyLess: number;
  hospitalCharge: HospitalChargeInput;
  specialDiscount: SpecialDiscountInput;
  doctorPay: number;
  technicianPay: number;
}

export interface CaseCalculationResult {
  gross: number;
  hospitalChargeAmount: number;
  specialDiscountAmount: number;
  officeAmount: number;
  costOfItems: number | null;
  grossProfit: number | null;
}

/**
 * Rounds a number half-up (away from zero on .5) to whole Taka.
 */
export function roundTakaHalfUp(value: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 0;
  }
  const rounded =
    value >= 0 ? Math.floor(value + 0.5) : -Math.floor(-value + 0.5);
  return rounded === 0 ? 0 : rounded;
}

/**
 * Computes `percent`% of an integer Taka `amount`, rounded half-up to whole Taka.
 */
export function percentOfTaka(amount: number, percent: number): number {
  if (
    typeof amount !== 'number' ||
    !Number.isFinite(amount) ||
    typeof percent !== 'number' ||
    !Number.isFinite(percent)
  ) {
    return 0;
  }
  return roundTakaHalfUp((Math.round(amount) * percent) / 100);
}

function toNonNegativeInt(value: number | null | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return roundTakaHalfUp(value);
}

function toNonNegativeFloat(value: number | null | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return value;
}

/**
 * Pure calculation engine for a single sales case in integer Taka (BDT).
 * Mirrors the API formula for live preview; the API calculation is the source of truth on save.
 */
export function calculateCase(
  input: CaseCalculationInput,
): CaseCalculationResult {
  const lines = Array.isArray(input?.lines) ? input.lines : [];

  let gross = 0;
  let costSum = 0;
  let hasUnknownLotCost = false;

  for (const line of lines) {
    const qty = toNonNegativeInt(line?.quantity);
    const unitPrice = toNonNegativeInt(line?.unitPrice);
    gross += qty * unitPrice;

    if (line?.lotUnitCost === undefined || line?.lotUnitCost === null) {
      hasUnknownLotCost = true;
    } else {
      const lotUnitCost = toNonNegativeInt(line.lotUnitCost);
      costSum += qty * lotUnitCost;
    }
  }

  const doctorDiscount = toNonNegativeInt(input?.doctorDiscount);
  const patientPartyLess = toNonNegativeInt(input?.patientPartyLess);
  const doctorPay = toNonNegativeInt(input?.doctorPay);
  const technicianPay = toNonNegativeInt(input?.technicianPay);

  const chargeMode = input?.hospitalCharge?.mode ?? 'percent';
  const chargeValue = toNonNegativeFloat(input?.hospitalCharge?.value);
  const hospitalChargeAmount =
    chargeMode === 'percent'
      ? percentOfTaka(gross, chargeValue)
      : toNonNegativeInt(chargeValue);

  const specialEnabled = Boolean(input?.specialDiscount?.enabled);
  const specialPercent = toNonNegativeFloat(input?.specialDiscount?.percent);
  const specialDiscountAmount = specialEnabled
    ? percentOfTaka(gross - hospitalChargeAmount, specialPercent)
    : 0;

  const officeAmount =
    gross -
    doctorDiscount -
    patientPartyLess -
    hospitalChargeAmount -
    specialDiscountAmount -
    doctorPay -
    technicianPay;

  const costOfItems = hasUnknownLotCost ? null : costSum;
  const grossProfit =
    costOfItems === null ? null : officeAmount - costOfItems;

  return {
    gross,
    hospitalChargeAmount,
    specialDiscountAmount,
    officeAmount,
    costOfItems,
    grossProfit,
  };
}
