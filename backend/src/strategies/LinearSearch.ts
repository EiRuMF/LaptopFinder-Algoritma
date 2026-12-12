import { Laptop, SearchOptions, SearchOutcome, TraceStep } from '../types';
import { compareStrings } from '../utils/strings';
import { SearchStrategy } from './SearchStrategy';

const MAX_TRACE = 30;

/** Linear Search (ITERATIF): periksa data satu per satu dari indeks 0. O(n). */
export class LinearSearch implements SearchStrategy {
  readonly id = 'linear' as const;
  readonly label = 'Linear Search (Iteratif)';
  readonly requiresSorted = false;

  search(items: Laptop[], key: string, options: SearchOptions = {}): SearchOutcome {
    const trace: TraceStep[] = [];
    let steps = 0;
    let truncated = false;

    for (let i = 0; i < items.length; i++) {
      steps++; // 1 langkah = 1 perbandingan Product
      const isMatch = compareStrings(items[i].productKey, key) === 0;

      if (options.collectTrace) {
        const entry: TraceStep = {
          step: steps,
          index: i,
          product: items[i].product,
          result: isMatch ? 'match' : 'skip',
        };
        if (trace.length < MAX_TRACE) {
          trace.push(entry);
        } else {
          truncated = true;
          if (isMatch) trace[trace.length - 1] = entry; // selalu tampilkan langkah terakhir
        }
      }

      if (isMatch) return { found: true, index: i, steps, trace, traceTruncated: truncated };
    }

    return { found: false, index: -1, steps, trace, traceTruncated: truncated };
  }
}
