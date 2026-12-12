export interface Laptop {
  id: number;
  company: string;
  product: string;
  typeName: string;
  inches: number;
  screenResolution: string;
  cpu: string;
  ram: string;
  memory: string;
  gpu: string;
  opSys: string;
  weight: string;
  priceEuros: number;
  /** Posisi data pada urutan asli dataset (sebelum diurutkan). */
  originalIndex: number;
  /** Product yang sudah dinormalisasi (huruf kecil, spasi dirapikan). Dipakai untuk perbandingan. */
  productKey: string;
}

export type AlgorithmId = 'linear' | 'binary';

export interface TraceStep {
  step: number;
  index: number;
  low?: number;
  high?: number;
  product: string;
  /** match = cocok, skip = tidak cocok (linear), left/right = target ada di sisi kiri/kanan (binary) */
  result: 'match' | 'skip' | 'left' | 'right';
}

export interface SearchOptions {
  collectTrace?: boolean;
}

export interface SearchOutcome {
  found: boolean;
  index: number;
  steps: number;
  trace: TraceStep[];
  traceTruncated: boolean;
}
