const inrNumberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

/**
 * Formats an integer amount in Bangladeshi Taka with en-IN digit grouping (e.g. `৳ 1,00,000`).
 */
export function formatTaka(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '৳ 0';
  }
  const rounded = Math.round(value);
  const formatted = inrNumberFormatter.format(Math.abs(rounded));
  return rounded < 0 ? `-৳ ${formatted}` : `৳ ${formatted}`;
}

/**
 * Formats a Date, timestamp, or ISO string as `DD-MM-YYYY`.
 */
export function formatDateDMY(value: Date | string | number | null | undefined): string {
  if (value === null || value === undefined || value === '') {
    return '';
  }
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}
