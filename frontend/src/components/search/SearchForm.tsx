import { Info, Repeat, Search, Split, X } from 'lucide-react';
import type { FormEvent } from 'react';
import type { AlgorithmId } from '../../types';
import Button from '../ui/Button';
import SegmentedControl from '../ui/SegmentedControl';

interface Props {
  keyword: string;
  onKeywordChange: (v: string) => void;
  algorithm: AlgorithmId;
  onAlgorithmChange: (v: AlgorithmId) => void;
  onSubmit: () => void;
  loading: boolean;
  products: string[];
}

export default function SearchForm({ keyword, onKeywordChange, algorithm, onAlgorithmChange, onSubmit, loading, products }: Props) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-lavender-soft text-primary-deep dark:bg-lavender/15 dark:text-lavender">
          <Search className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-base font-bold">Pencarian katalog</h2>
          <p className="muted text-xs">Cari berdasarkan nama Product, sesuai penulisan di katalog.</p>
        </div>
      </div>

      <label htmlFor="keyword" className="mt-5 block text-sm font-semibold">
        Nama Product
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <input
            id="keyword"
            className="input pl-11 pr-10"
            placeholder="Contoh: MacBook Pro"
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            list="product-suggestions"
            autoComplete="off"
          />
          {keyword && (
            <button
              type="button"
              aria-label="Hapus kata kunci"
              onClick={() => onKeywordChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-soft hover:bg-primary-soft"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          {/* Saran bawaan browser; bukan bagian dari algoritma pencarian tugas ini */}
          <datalist id="product-suggestions">
            {products.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
        </div>
        <Button type="submit" loading={loading} icon={<Search className="h-4 w-4" />} className="sm:w-48">
          Cari laptop
        </Button>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-[#ECEEFF] pt-5 dark:border-white/5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold">Algoritma</span>
          <SegmentedControl<AlgorithmId>
            ariaLabel="Pilih algoritma pencarian"
            value={algorithm}
            onChange={onAlgorithmChange}
            options={[
              { value: 'linear', label: 'Linear Search (Iteratif)', icon: <Repeat className="h-4 w-4" /> },
              { value: 'binary', label: 'Binary Search (Rekursif)', icon: <Split className="h-4 w-4" /> },
            ]}
          />
        </div>
        {algorithm === 'binary' && (
          <p className="flex items-center gap-2 rounded-xl bg-peach-soft px-3 py-2 text-xs text-peach-ink dark:bg-peach/15 dark:text-peach">
            <Info className="h-4 w-4 shrink-0" />
            Binary Search membutuhkan data terurut berdasarkan Product. Data diurutkan otomatis.
          </p>
        )}
      </div>
    </form>
  );
}
