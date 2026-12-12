import { Route } from 'lucide-react';
import type { SearchResult, TraceStep } from '../../types';

const cellStyle: Record<TraceStep['result'], string> = {
  match: 'border-mint bg-mint-soft text-mint-ink dark:bg-mint/15 dark:text-mint',
  skip: 'border-lavender bg-primary-soft text-ink-soft dark:bg-night-bg',
  left: 'border-teal bg-teal-soft text-teal-ink dark:bg-teal/15 dark:text-teal',
  right: 'border-teal bg-teal-soft text-teal-ink dark:bg-teal/15 dark:text-teal',
};

const resultText: Record<TraceStep['result'], string> = {
  match: 'cocok',
  skip: 'tidak cocok',
  left: 'target di kiri ←',
  right: 'target di kanan →',
};

export default function SearchTrace({ result }: { result: SearchResult }) {
  const isBinary = result.algorithm === 'binary';
  return (
    <section className="card p-6" aria-label="Jejak pencarian">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-lavender-soft text-primary-deep dark:bg-lavender/15 dark:text-lavender">
          <Route className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold">Jejak pencarian</h3>
          <p className="muted text-xs">
            {isBinary
              ? 'Setiap rekursi membuang separuh data: low, mid, high.'
              : 'Data diperiksa satu per satu dari indeks pertama.'}
          </p>
        </div>
      </div>

      <ol className="mt-5 flex gap-3 overflow-x-auto pb-2">
        {result.trace.map((t, i) => (
          <li key={t.step} className="flex shrink-0 items-center gap-3">
            <div className={`w-40 rounded-2xl border-2 p-3 ${cellStyle[t.result]}`}>
              <p className="text-xs font-bold">Langkah {t.step}</p>
              <p className="mt-1 truncate text-sm font-semibold" title={t.product}>
                {t.product}
              </p>
              <p className="mt-1 text-[11px] opacity-80">
                {isBinary ? `low ${t.low} · mid ${t.index} · high ${t.high}` : `indeks ${t.index}`}
              </p>
              <p className="mt-1 text-[11px] font-semibold">{resultText[t.result]}</p>
            </div>
            {i < result.trace.length - 1 && <span className="text-ink-soft">{result.traceTruncated && i === result.trace.length - 2 ? '…' : '›'}</span>}
          </li>
        ))}
      </ol>
      {result.traceTruncated && (
        <p className="muted mt-2 text-xs">
          Hanya {result.trace.length - 1} langkah pertama dan langkah terakhir yang ditampilkan. Total {result.steps} langkah.
        </p>
      )}
    </section>
  );
}
