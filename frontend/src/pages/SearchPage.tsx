import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import CatalogTable from '../components/search/CatalogTable';
import LaptopDetail from '../components/search/LaptopDetail';
import ResultStats from '../components/search/ResultStats';
import SearchForm from '../components/search/SearchForm';
import SearchTrace from '../components/search/SearchTrace';
import type { LayoutContext } from '../components/layout/Layout';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { EmptyIllustration, HeroIllustration, NotFoundIllustration } from '../components/ui/Illustrations';
import Skeleton from '../components/ui/Skeleton';
import { api } from '../services/api';
import type { AlgorithmId, CatalogPage, SearchResult } from '../types';

const PAGE_SIZE = 8;

export default function SearchPage() {
  const { meta } = useOutletContext<LayoutContext>();

  const [keyword, setKeyword] = useState('');
  const [algorithm, setAlgorithm] = useState<AlgorithmId>('linear');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState('');

  const [products, setProducts] = useState<string[]>([]);
  const [catalog, setCatalog] = useState<CatalogPage | null>(null);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [company, setCompany] = useState('');

  useEffect(() => {
    api.getProducts().then(setProducts).catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    let cancelled = false;
    setCatalogLoading(true);
    api
      .getLaptops(page, PAGE_SIZE, company)
      .then((data) => !cancelled && setCatalog(data))
      .catch((e: Error) => {
        if (!cancelled) {
          setError(e.message);
          setStatus((s) => (s === 'idle' ? 'error' : s));
        }
      })
      .finally(() => !cancelled && setCatalogLoading(false));
    return () => {
      cancelled = true;
    };
  }, [page, company]);

  const handleSearch = useCallback(async () => {
    if (!keyword.trim()) {
      setError('Isi nama Product terlebih dahulu.');
      setStatus('error');
      return;
    }
    setStatus('loading');
    setError('');
    try {
      const data = await api.search(keyword, algorithm);
      setResult(data);
      setStatus('done');
      if (data.found && data.laptop) {
        setCompany('');
        setPage(Math.floor(data.laptop.originalIndex / PAGE_SIZE) + 1); // lompat ke halaman katalog yang memuat hasil
      }
    } catch (e) {
      setError((e as Error).message);
      setStatus('error');
    }
  }, [keyword, algorithm]);

  const reset = () => {
    setKeyword('');
    setResult(null);
    setStatus('idle');
    setError('');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Hero */}
      <section className="card flex items-center justify-between gap-6 overflow-hidden bg-gradient-to-r from-lavender-soft via-[#F1EEFF] to-[#FBEFF7] p-8 dark:from-night-card dark:via-night-card dark:to-night-card">
        <div className="max-w-md">
          <h1 className="text-3xl font-extrabold tracking-tight">Cari laptop pelanggan</h1>
          <p className="muted mt-2 text-sm">
            Temukan model, spesifikasi, dan harga laptop dari {meta ? meta.total.toLocaleString('id-ID') : '…'} data dalam satu pencarian.
          </p>
        </div>
        <HeroIllustration className="hidden w-64 shrink-0 md:block" />
      </section>

      <SearchForm
        keyword={keyword}
        onKeywordChange={setKeyword}
        algorithm={algorithm}
        onAlgorithmChange={setAlgorithm}
        onSubmit={handleSearch}
        loading={status === 'loading'}
        products={products}
      />

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl bg-coral-soft p-4 text-sm text-coral-ink dark:bg-coral/15 dark:text-coral">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {status === 'idle' && (
        <EmptyState
          illustration={<EmptyIllustration />}
          title="Belum ada pencarian"
          description="Ketik nama Product, pilih algoritma, lalu klik Cari laptop. Jumlah langkah dan waktu eksekusi akan muncul di sini."
        />
      )}

      {status === 'loading' && (
        <div className="flex flex-col gap-4" aria-busy="true" aria-label="Memuat hasil pencarian">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-[92px]" />
            ))}
          </div>
          <Skeleton className="h-56" />
        </div>
      )}

      {status === 'done' && result && (
        <>
          <ResultStats result={result} />
          {result.found && result.laptop ? (
            <LaptopDetail laptop={result.laptop} />
          ) : (
            <EmptyState
              illustration={<NotFoundIllustration />}
              title="Laptop tidak ditemukan"
              description={`Tidak ada Product "${result.keyword}". Coba periksa ejaan, atau pilih nama dari saran yang muncul saat mengetik.`}
              action={
                <Button variant="secondary" onClick={reset} icon={<RotateCcw className="h-4 w-4" />}>
                  Reset pencarian
                </Button>
              }
            />
          )}
          <SearchTrace result={result} />
        </>
      )}

      <CatalogTable
        catalog={catalog}
        loading={catalogLoading}
        companies={meta?.companies ?? []}
        company={company}
        onCompanyChange={(c) => {
          setCompany(c);
          setPage(1);
        }}
        onPageChange={setPage}
        highlightId={status === 'done' && result?.found ? (result.laptop?.id ?? null) : null}
      />
    </div>
  );
}
