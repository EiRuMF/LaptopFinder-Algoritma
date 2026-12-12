import cors from 'cors';
import express from 'express';
import { store } from './data/datasetStore';
import { runBenchmark, Scenario } from './services/benchmarkService';
import { runSearch, strategies } from './services/searchService';
import { AlgorithmId } from './types';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.get('/api/meta', (_req, res) => {
    res.json({
      total: store.raw.length,
      source: store.source,
      companies: store.companies,
      algorithms: Object.values(strategies).map((s) => ({ id: s.id, label: s.label, requiresSorted: s.requiresSorted })),
    });
  });

  // Daftar nama Product unik (untuk saran input di browser)
  app.get('/api/products', (_req, res) => {
    const seen = new Set<string>();
    const names: string[] = [];
    for (const l of store.raw) {
      if (!seen.has(l.product)) {
        seen.add(l.product);
        names.push(l.product);
      }
    }
    res.json(names);
  });

  // Katalog (urutan asli dataset) + paginasi + filter Company
  app.get('/api/laptops', (req, res) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 8));
    const company = typeof req.query.company === 'string' ? req.query.company : '';

    const list = company ? store.raw.filter((l) => l.company === company) : store.raw;
    const totalPages = Math.max(1, Math.ceil(list.length / limit));
    const start = (Math.min(page, totalPages) - 1) * limit;

    res.json({
      items: list.slice(start, start + limit),
      page: Math.min(page, totalPages),
      limit,
      total: list.length,
      totalPages,
    });
  });

  app.post('/api/search', (req, res) => {
    const { keyword, algorithm } = req.body ?? {};
    if (typeof keyword !== 'string' || keyword.trim() === '') {
      return res.status(400).json({ error: 'Keyword Product wajib diisi.' });
    }
    if (algorithm !== 'linear' && algorithm !== 'binary') {
      return res.status(400).json({ error: "Algoritma harus 'linear' atau 'binary'." });
    }
    return res.json(runSearch(keyword, algorithm as AlgorithmId));
  });

  app.post('/api/benchmark', (req, res) => {
    const scenario = req.body?.scenario;
    if (scenario !== 'best' && scenario !== 'average' && scenario !== 'worst') {
      return res.status(400).json({ error: "Skenario harus 'best', 'average', atau 'worst'." });
    }
    return res.json(runBenchmark(scenario as Scenario));
  });

  return app;
}
