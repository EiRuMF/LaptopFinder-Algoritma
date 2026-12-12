import { store } from '../data/datasetStore';
import { BinarySearch } from '../strategies/BinarySearch';
import { LinearSearch } from '../strategies/LinearSearch';
import { SearchContext, SearchStrategy } from '../strategies/SearchStrategy';
import { AlgorithmId } from '../types';
import { normalizeKey } from '../utils/strings';
import { averageTimeMs } from '../utils/timing';

export const strategies: Record<AlgorithmId, SearchStrategy> = {
  linear: new LinearSearch(),
  binary: new BinarySearch(),
};

const TIMING_REPEATS = 200;

export function runSearch(keyword: string, algorithm: AlgorithmId) {
  const context = new SearchContext(strategies[algorithm]);
  const strategy = context.getStrategy();

  // Pemanggil tidak peduli algoritma apa yang dipakai; ia hanya mengikuti kontrak.
  const items = strategy.requiresSorted ? store.sorted : store.raw;
  const key = normalizeKey(keyword);

  const outcome = context.execute(items, key, { collectTrace: true });
  // Waktu dirata-ratakan dari banyak pengulangan karena 1x pencarian terlalu singkat untuk diukur akurat.
  const timeMs = averageTimeMs(() => context.execute(items, key), TIMING_REPEATS);

  return {
    algorithm: strategy.id,
    algorithmLabel: strategy.label,
    keyword,
    found: outcome.found,
    laptop: outcome.found ? items[outcome.index] : null,
    index: outcome.index,
    steps: outcome.steps,
    timeMs,
    sortTimeMs: strategy.requiresSorted ? store.sortTimeMs : null,
    datasetSize: items.length,
    trace: outcome.trace,
    traceTruncated: outcome.traceTruncated,
  };
}
