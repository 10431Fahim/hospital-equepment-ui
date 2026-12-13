import { formatDateDMY, formatTaka } from './money.util';

describe('money.util', () => {
  describe('formatTaka', () => {
    it('formats integers with Bangladeshi digit grouping', () => {
      expect(formatTaka(0)).toBe('৳ 0');
      expect(formatTaka(500)).toBe('৳ 500');
      expect(formatTaka(100000)).toBe('৳ 1,00,000');
      expect(formatTaka(1234567)).toBe('৳ 12,34,567');
    });

    it('formats negative values and rounds decimals', () => {
      expect(formatTaka(-25000)).toBe('-৳ 25,000');
      expect(formatTaka(1500.6)).toBe('৳ 1,501');
    });

    it('handles null, undefined, and NaN safely', () => {
      expect(formatTaka(null)).toBe('৳ 0');
      expect(formatTaka(undefined)).toBe('৳ 0');
      expect(formatTaka(Number.NaN)).toBe('৳ 0');
    });
  });

  describe('formatDateDMY', () => {
    it('formats a Date as DD-MM-YYYY', () => {
      expect(formatDateDMY(new Date(2026, 2, 5))).toBe('05-03-2026');
      expect(formatDateDMY(new Date(2026, 10, 29))).toBe('29-11-2026');
    });

    it('returns empty string for invalid or empty input', () => {
      expect(formatDateDMY(null)).toBe('');
      expect(formatDateDMY(undefined)).toBe('');
      expect(formatDateDMY('')).toBe('');
      expect(formatDateDMY('not-a-date')).toBe('');
    });
  });
});
