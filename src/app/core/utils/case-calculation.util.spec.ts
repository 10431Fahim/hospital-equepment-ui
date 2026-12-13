import {
  calculateCase,
  percentOfTaka,
  roundTakaHalfUp,
} from './case-calculation.util';

describe('case-calculation.util', () => {
  it('rounds half-up to whole Taka', () => {
    expect(roundTakaHalfUp(100.5)).toBe(101);
    expect(roundTakaHalfUp(100.49)).toBe(100);
    expect(roundTakaHalfUp(-0.5)).toBe(-1);
    expect(percentOfTaka(1005, 5)).toBe(50); // 50.25 -> 50
    expect(percentOfTaka(1010, 5)).toBe(51); // 50.5 -> 51
  });

  it('matches the Labaid example: 90,000 gross, 5% charge (4,500), 3% special (2,565)', () => {
    const result = calculateCase({
      lines: [{ quantity: 1, unitPrice: 90000, lotUnitCost: 40000 }],
      doctorDiscount: 0,
      patientPartyLess: 0,
      hospitalCharge: { mode: 'percent', value: 5 },
      specialDiscount: { enabled: true, percent: 3 },
      doctorPay: 15000,
      technicianPay: 3000,
    });

    expect(result.gross).toBe(90000);
    expect(result.hospitalChargeAmount).toBe(4500);
    expect(result.specialDiscountAmount).toBe(2565);
    expect(result.officeAmount).toBe(64935);
    expect(result.costOfItems).toBe(40000);
    expect(result.grossProfit).toBe(24935);
  });

  it('supports fixed and manual hospital charge modes and disabled special discount', () => {
    const result = calculateCase({
      lines: [
        { quantity: 2, unitPrice: 25000, lotUnitCost: 12000 },
        { quantity: 1, unitPrice: 5000, lotUnitCost: 2000 },
      ],
      doctorDiscount: 1000,
      patientPartyLess: 500,
      hospitalCharge: { mode: 'manual', value: 2000 },
      specialDiscount: { enabled: false, percent: 3 },
      doctorPay: 10000,
      technicianPay: 2500,
    });

    expect(result.gross).toBe(55000);
    expect(result.hospitalChargeAmount).toBe(2000);
    expect(result.specialDiscountAmount).toBe(0);
    expect(result.officeAmount).toBe(39000);
    expect(result.costOfItems).toBe(26000);
    expect(result.grossProfit).toBe(13000);
  });

  it('returns null costOfItems and grossProfit when any line has unknown lot cost', () => {
    const result = calculateCase({
      lines: [
        { quantity: 1, unitPrice: 50000, lotUnitCost: 20000 },
        { quantity: 1, unitPrice: 10000, lotUnitCost: null },
      ],
      doctorDiscount: 0,
      patientPartyLess: 0,
      hospitalCharge: { mode: 'fixed', value: 2000 },
      specialDiscount: { enabled: false },
      doctorPay: 5000,
      technicianPay: 1000,
    });

    expect(result.gross).toBe(60000);
    expect(result.officeAmount).toBe(52000);
    expect(result.costOfItems).toBeNull();
    expect(result.grossProfit).toBeNull();
  });
});
