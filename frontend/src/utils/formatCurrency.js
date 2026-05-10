export function formatCurrency(value) {
  if (value === null || value === undefined || value === '' || Number(value) === 0) {
    return '—';
  }
  const number = Number(value);
  if (number >= 1_000_000_000) {
    return `$${(number / 1_000_000_000).toFixed(1)}B`;
  }
  if (number >= 1_000_000) {
    return `$${(number / 1_000_000).toFixed(0)}M`;
  }
  return `$${number.toLocaleString()}`;
}