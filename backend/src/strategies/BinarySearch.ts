import { Laptop, SearchOptions, SearchOutcome, TraceStep } from '../types';
import { compareStrings } from '../utils/strings';
import { SearchStrategy } from './SearchStrategy';

interface Context {
  steps: number;
  trace: TraceStep[];
  collect: boolean;
}

/**
 * Binary Search (REKURSIF): setiap pemanggilan membuang separuh ruang pencarian.
 * Data WAJIB sudah terurut naik berdasarkan Product. O(log n).
 */
export class BinarySearch implements SearchStrategy {
  readonly id = 'binary' as const;
  readonly label = 'Binary Search (Rekursif)';
  readonly requiresSorted = true;

  search(items: Laptop[], key: string, options: SearchOptions = {}): SearchOutcome {
    const ctx: Context = { steps: 0, trace: [], collect: !!options.collectTrace };
    const index = this.searchRecursive(items, key, 0, items.length - 1, ctx);
    return { found: index !== -1, index, steps: ctx.steps, trace: ctx.trace, traceTruncated: false };
  }

  private searchRecursive(items: Laptop[], key: string, low: number, high: number, ctx: Context): number {
    // Basis rekursi: ruang pencarian habis -> tidak ditemukan
    if (low > high) return -1;

    const mid = low + Math.floor((high - low) / 2);
    ctx.steps++; // 1 langkah = 1 perbandingan Product
    const cmp = compareStrings(items[mid].productKey, key);

    if (ctx.collect) {
      ctx.trace.push({
        step: ctx.steps,
        index: mid,
        low,
        high,
        product: items[mid].product,
        result: cmp === 0 ? 'match' : cmp > 0 ? 'left' : 'right',
      });
    }

    if (cmp === 0) return mid; // basis rekursi: ketemu
    if (cmp > 0) return this.searchRecursive(items, key, low, mid - 1, ctx); // target di kiri
    return this.searchRecursive(items, key, mid + 1, high, ctx); // target di kanan
  }
}
