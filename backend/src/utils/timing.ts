/** Rata-rata waktu eksekusi (ms) dari fn yang dijalankan `repeats` kali. */
export function averageTimeMs(fn: () => void, repeats: number): number {
  fn(); // warm-up
  const start = performance.now();
  for (let i = 0; i < repeats; i++) fn();
  return (performance.now() - start) / repeats;
}
