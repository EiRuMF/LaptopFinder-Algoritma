import type { AlgorithmId, BenchmarkResult, CatalogPage, Meta, Scenario, SearchResult } from '../types';

const BASE = import.meta.env.VITE_API_URL ?? '/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    });
  } catch {
    throw new Error('Tidak bisa terhubung ke backend. Pastikan backend berjalan di port 4000.');
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Permintaan gagal (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getMeta: () => request<Meta>('/meta'),
  getProducts: () => request<string[]>('/products'),
  getLaptops: (page: number, limit: number, company: string) =>
    request<CatalogPage>(`/laptops?page=${page}&limit=${limit}&company=${encodeURIComponent(company)}`),
  search: (keyword: string, algorithm: AlgorithmId) =>
    request<SearchResult>('/search', { method: 'POST', body: JSON.stringify({ keyword, algorithm }) }),
  benchmark: (scenario: Scenario) =>
    request<BenchmarkResult>('/benchmark', { method: 'POST', body: JSON.stringify({ scenario }) }),
};
