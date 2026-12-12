import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { formatEuro } from '../../lib/format';
import type { CatalogPage } from '../../types';
import Badge from '../ui/Badge';
import Skeleton from '../ui/Skeleton';

interface Props {
  catalog: CatalogPage | null;
  loading: boolean;
  companies: string[];
  company: string;
  onCompanyChange: (c: string) => void;
  onPageChange: (p: number) => void;
  highlightId: number | null;
}

export default function CatalogTable({ catalog, loading, companies, company, onCompanyChange, onPageChange, highlightId }: Props) {
  return (
    <section className="card p-6" aria-label="Katalog laptop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold">Katalog laptop</h3>
          <p className="muted text-xs">Urutan asli dataset (belum diurutkan).</p>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <Filter className="h-4 w-4 text-ink-soft" />
          <span className="sr-only">Filter Company</span>
          <select
            value={company}
            onChange={(e) => onCompanyChange(e.target.value)}
            className="h-10 rounded-xl bg-[#F4F5FF] px-3 text-sm font-medium outline-none focus:ring-4 focus:ring-primary/15 dark:bg-night-bg"
          >
            <option value="">Semua Company</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="muted text-xs">
              {['No', 'Company', 'Product', 'TypeName', 'Ram', 'Price (€)'].map((h) => (
                <th key={h} className="px-3 py-2 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading || !catalog
              ? Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-3 py-2">
                      <Skeleton className="h-8 w-full" />
                    </td>
                  </tr>
                ))
              : catalog.items.map((l, i) => {
                  const hit = l.id === highlightId;
                  return (
                    <tr
                      key={l.id}
                      className={`transition-colors ${
                        hit
                          ? 'bg-peach-soft dark:bg-peach/15'
                          : i % 2
                            ? 'bg-[#FAFAFF] hover:bg-lavender-soft dark:bg-white/[0.02] dark:hover:bg-white/5'
                            : 'hover:bg-lavender-soft dark:hover:bg-white/5'
                      }`}
                    >
                      <td className="rounded-l-xl px-3 py-3 muted">{l.originalIndex + 1}</td>
                      <td className="px-3 py-3 font-medium">{l.company}</td>
                      <td className="px-3 py-3 font-semibold">
                        {l.product} {hit && <Badge tone="peach">Hasil</Badge>}
                      </td>
                      <td className="px-3 py-3">{l.typeName}</td>
                      <td className="px-3 py-3">{l.ram}</td>
                      <td className="rounded-r-xl px-3 py-3 font-semibold">{formatEuro(l.priceEuros)}</td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      {catalog && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="muted text-xs">
            Halaman {catalog.page} dari {catalog.totalPages} · {catalog.total.toLocaleString('id-ID')} laptop
          </p>
          <div className="flex items-center gap-1">
            <button
              aria-label="Halaman sebelumnya"
              disabled={catalog.page <= 1}
              onClick={() => onPageChange(catalog.page - 1)}
              className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-primary-deep transition hover:bg-lavender-soft disabled:opacity-40 dark:bg-night-bg dark:text-lavender"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-white">{catalog.page}</span>
            <button
              aria-label="Halaman berikutnya"
              disabled={catalog.page >= catalog.totalPages}
              onClick={() => onPageChange(catalog.page + 1)}
              className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-primary-deep transition hover:bg-lavender-soft disabled:opacity-40 dark:bg-night-bg dark:text-lavender"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
