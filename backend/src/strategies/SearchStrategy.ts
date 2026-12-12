import { AlgorithmId, Laptop, SearchOptions, SearchOutcome } from '../types';

/**
 * Kontrak (interface) Strategy Pattern.
 * Semua algoritma pencarian harus mengikuti kontrak ini sehingga
 * bisa ditukar tanpa mengubah kode pemanggil.
 */
export interface SearchStrategy {
  readonly id: AlgorithmId;
  readonly label: string;
  /** true jika algoritma mensyaratkan data terurut berdasarkan Product. */
  readonly requiresSorted: boolean;
  search(items: Laptop[], key: string, options?: SearchOptions): SearchOutcome;
}

/** Context: pemanggil hanya bergantung pada SearchStrategy, bukan algoritma konkret. */
export class SearchContext {
  constructor(private strategy: SearchStrategy) {}

  setStrategy(strategy: SearchStrategy): void {
    this.strategy = strategy;
  }

  getStrategy(): SearchStrategy {
    return this.strategy;
  }

  execute(items: Laptop[], key: string, options?: SearchOptions): SearchOutcome {
    return this.strategy.search(items, key, options);
  }
}
