import { store } from '../data/datasetStore';
import { mergeSortByProduct } from '../strategies/mergeSort';
import { SearchStrategy } from '../strategies/SearchStrategy';
import { Laptop } from '../types';
import { normalizeKey } from '../utils/strings';
import { strategies } from './searchService';

export type Scenario = 'best' | 'average' | 'worst';

export const SIZES = [100, 200, 400, 600, 800, 1000];
const REPEATS = 100;
const ROUNDS = 7;
const AVG_TARGETS = 20;
const MISSING_KEY = 'zzzz-produk-tidak-ada';

export const SCENARIO_INFO: Record<Scenario, { title: string; description: string; linearCase: string; binaryCase: string }> = {
  best: {
    title: 'Best Case',
    description: 'Data yang dicari langsung ketemu pada perbandingan pertama.',
    linearCase: 'Target berada di indeks pertama (indeks 0) → 1 langkah.',
    binaryCase: 'Target berada tepat di tengah data terurut → 1 langkah.',
  },
  average: {
    title: 'Average Case',
    description: 'Rata-rata dari 20 target yang tersebar merata di seluruh data.',
    linearCase: 'Target tersebar merata → rata-rata sekitar n/2 langkah.',
    binaryCase: 'Target tersebar merata → rata-rata mendekati log₂(n) langkah.',
  },
  worst: {
    title: 'Worst Case',
    description: 'Data yang dicari tidak ada, sehingga seluruh kemungkinan harus diperiksa.',
    linearCase: 'Target tidak ada → seluruh n data diperiksa.',
    binaryCase: 'Target tidak ada → ruang pencarian dibelah sampai habis (⌊log₂ n⌋ + 1 langkah).',
  },
};

/** Pseudo-random deterministik (mulberry32) supaya hasil pengujian bisa diulang. */
function seededRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ambil n data dari dataset (diduplikasi bila kurang), lalu diacak secara deterministik. */
function buildDataset(n: number): Laptop[] {
  const base = store.raw;
  const items: Laptop[] = [];
  for (let i = 0; i < n; i++) {
    const src = base[i % base.length];
    const cycle = Math.floor(i / base.length);
    const product = cycle === 0 ? src.product : `${src.product} (${cycle + 1})`;
    items.push({ ...src, id: i + 1, product, productKey: normalizeKey(product) });
  }
  const rand = seededRandom(n);
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  return items.map((it, idx) => ({ ...it, originalIndex: idx }));
}

function targetsFor(scenario: Scenario, unsorted: Laptop[], sorted: Laptop[]): { linear: string[]; binary: string[] } {
  const n = unsorted.length;
  if (scenario === 'best') {
    return { linear: [unsorted[0].productKey], binary: [sorted[Math.floor((n - 1) / 2)].productKey] };
  }
  if (scenario === 'worst') {
    return { linear: [MISSING_KEY], binary: [MISSING_KEY] };
  }
  const keys: string[] = [];
  for (let i = 0; i < AVG_TARGETS; i++) keys.push(unsorted[Math.floor(((i + 0.5) * n) / AVG_TARGETS)].productKey);
  return { linear: keys, binary: keys };
}

function measure(strategy: SearchStrategy, items: Laptop[], keys: string[]) {
  let totalSteps = 0;
  for (const k of keys) totalSteps += strategy.search(items, k).steps;

  // Beberapa putaran pengukuran lalu ambil median -> lebih stabil terhadap JIT warm-up dan noise OS.
  const rounds: number[] = [];
  for (let round = 0; round < ROUNDS + 1; round++) {
    const start = performance.now();
    for (let r = 0; r < REPEATS; r++) for (const k of keys) strategy.search(items, k);
    rounds.push((performance.now() - start) / (REPEATS * keys.length));
  }
  rounds.shift(); // putaran pertama = warm-up, dibuang
  rounds.sort((a, b) => a - b);
  return { timeMs: rounds[Math.floor(rounds.length / 2)], steps: totalSteps / keys.length };
}

function measureSort(items: Laptop[]): number {
  const runs = 20;
  for (let i = 0; i < 3; i++) mergeSortByProduct(items); // warm-up
  const start = performance.now();
  for (let i = 0; i < runs; i++) mergeSortByProduct(items);
  return (performance.now() - start) / runs;
}

export function runBenchmark(scenario: Scenario) {
  const results = SIZES.map((n) => {
    const unsorted = buildDataset(n);
    const sorted = mergeSortByProduct(unsorted);
    const keys = targetsFor(scenario, unsorted, sorted);

    const linear = measure(strategies.linear, unsorted, keys.linear);
    const binary = measure(strategies.binary, sorted, keys.binary);
    return { n, linear, binary: { ...binary, sortTimeMs: measureSort(unsorted) } };
  });

  return { scenario, info: SCENARIO_INFO[scenario], results };
}
