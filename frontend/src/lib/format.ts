export function formatEuro(value: number): string {
  return `€${value.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

/** Waktu dalam ms; sangat kecil ditampilkan lebih presisi. */
export function formatMs(value: number): string {
  if (value === 0) return '0 ms';
  if (value < 0.001) return `${value.toFixed(5)} ms`;
  if (value < 1) return `${value.toFixed(4)} ms`;
  return `${value.toFixed(2)} ms`;
}
