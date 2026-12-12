import fs from 'node:fs';
import path from 'node:path';
import { Laptop } from '../types';
import { mergeSortByProduct } from '../strategies/mergeSort';
import { normalizeKey } from '../utils/strings';
import { parseCsv } from './csv';
import { SAMPLE_ROWS } from './sampleData';

export type DatasetSource = 'csv' | 'sample';

export class DatasetStore {
  raw: Laptop[] = [];
  sorted: Laptop[] = [];
  sortTimeMs = 0;
  source: DatasetSource = 'sample';
  companies: string[] = [];

  load(): void {
    const csvPath = process.env.LAPTOP_CSV ?? path.join(__dirname, '../../data/laptop_price.csv');

    if (fs.existsSync(csvPath)) {
      this.raw = loadFromCsv(csvPath);
      this.source = 'csv';
    } else {
      this.raw = SAMPLE_ROWS.map((line, i) => rowToLaptop(line.split('|'), i));
      this.source = 'sample';
      console.warn(`[dataset] ${csvPath} tidak ditemukan, memakai ${this.raw.length} data contoh.`);
    }

    // Data untuk Binary Search diurutkan sekali di awal (biaya sorting diukur di sini).
    const runs = 5;
    const start = performance.now();
    for (let i = 0; i < runs; i++) this.sorted = mergeSortByProduct(this.raw);
    this.sortTimeMs = (performance.now() - start) / runs;

    this.companies = uniqueSorted(this.raw.map((l) => l.company));
    console.log(`[dataset] ${this.raw.length} laptop dimuat (${this.source}), sorting ${this.sortTimeMs.toFixed(3)} ms`);
  }
}

function uniqueSorted(values: string[]): string[] {
  const seen = new Set<string>();
  for (const v of values) seen.add(v);
  return Array.from(seen).sort();
}

function loadFromCsv(file: string): Laptop[] {
  const buf = fs.readFileSync(file);
  let text = buf.toString('utf8');
  if (text.includes('\uFFFD')) text = buf.toString('latin1'); // dataset Kaggle ber-encoding ISO-8859-1
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);

  const rows = parseCsv(text);
  const header = rows[0].map((h) => h.trim().toLowerCase());
  const col = (name: string) => header.indexOf(name);
  const idx = {
    company: col('company'),
    product: col('product'),
    typeName: col('typename'),
    inches: col('inches'),
    res: col('screenresolution'),
    cpu: col('cpu'),
    ram: col('ram'),
    memory: col('memory'),
    gpu: col('gpu'),
    os: col('opsys'),
    weight: col('weight'),
    price: header.findIndex((h) => h.startsWith('price')),
  };
  if (idx.product < 0 || idx.company < 0) throw new Error('CSV tidak memiliki kolom Company/Product');

  const out: Laptop[] = [];
  for (let r = 1; r < rows.length; r++) {
    const c = rows[r];
    out.push(
      rowToLaptop(
        [
          c[idx.company], c[idx.product], c[idx.typeName], c[idx.inches], c[idx.res], c[idx.cpu],
          c[idx.ram], c[idx.memory], c[idx.gpu], c[idx.os], c[idx.weight], c[idx.price],
        ],
        out.length,
      ),
    );
  }
  return out;
}

function rowToLaptop(f: string[], index: number): Laptop {
  const product = (f[1] ?? '').trim();
  return {
    id: index + 1,
    company: (f[0] ?? '').trim(),
    product,
    typeName: (f[2] ?? '').trim(),
    inches: Number(f[3]) || 0,
    screenResolution: (f[4] ?? '').trim(),
    cpu: (f[5] ?? '').trim(),
    ram: (f[6] ?? '').trim(),
    memory: (f[7] ?? '').trim(),
    gpu: (f[8] ?? '').trim(),
    opSys: (f[9] ?? '').trim(),
    weight: (f[10] ?? '').trim(),
    priceEuros: Number(f[11]) || 0,
    originalIndex: index,
    productKey: normalizeKey(product),
  };
}

export const store = new DatasetStore();
