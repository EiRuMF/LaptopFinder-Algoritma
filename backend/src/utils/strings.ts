/** Rapikan keyword: trim, satukan spasi ganda, huruf kecil. */
export function normalizeKey(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * Perbandingan string buatan sendiri (per karakter, berdasarkan kode karakter).
 * Mengembalikan -1 jika a < b, 0 jika sama, 1 jika a > b.
 */
export function compareStrings(a: string, b: string): number {
  const limit = a.length < b.length ? a.length : b.length;
  for (let i = 0; i < limit; i++) {
    const ca = a.charCodeAt(i);
    const cb = b.charCodeAt(i);
    if (ca !== cb) return ca < cb ? -1 : 1;
  }
  if (a.length === b.length) return 0;
  return a.length < b.length ? -1 : 1;
}
