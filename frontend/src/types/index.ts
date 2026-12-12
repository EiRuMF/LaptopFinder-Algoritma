export type AlgorithmId = 'linear' | 'binary';
export type Scenario = 'best' | 'average' | 'worst';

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
  originalIndex: number;
}

export interface Meta {
  total: number;
  source: 'csv' | 'sample';
  companies: string[];
}

export interface CatalogPage {
  items: Laptop[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TraceStep {
  step: number;
  index: number;
  low?: number;
  high?: number;
  product: string;
  result: 'match' | 'skip' | 'left' | 'right';
}

export interface SearchResult {
  algorithm: AlgorithmId;
  algorithmLabel: string;
  keyword: string;
  found: boolean;
  laptop: Laptop | null;
  index: number;
  steps: number;
  timeMs: number;
  sortTimeMs: number | null;
  datasetSize: number;
  trace: TraceStep[];
  traceTruncated: boolean;
}

export interface BenchmarkRow {
  n: number;
  linear: { timeMs: number; steps: number };
  binary: { timeMs: number; steps: number; sortTimeMs: number };
}

export interface BenchmarkResult {
  scenario: Scenario;
  info: { title: string; description: string; linearCase: string; binaryCase: string };
  results: BenchmarkRow[];
}
