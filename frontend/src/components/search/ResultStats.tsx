import { CheckCircle2, Footprints, Layers, Timer, XCircle } from 'lucide-react';
import { formatMs } from '../../lib/format';
import type { SearchResult } from '../../types';
import Badge from '../ui/Badge';
import StatCard from '../ui/StatCard';

export default function ResultStats({ result }: { result: SearchResult }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard icon={<Layers className="h-5 w-5" />} label="Algoritma">
        <span className="text-base">{result.algorithmLabel}</span>
      </StatCard>
      <StatCard icon={<Footprints className="h-5 w-5" />} label="Jumlah langkah / perbandingan" tone="teal">
        {result.steps.toLocaleString('id-ID')}
        <span className="muted ml-1.5 text-xs font-medium">dari {result.datasetSize.toLocaleString('id-ID')} data</span>
      </StatCard>
      <StatCard icon={<Timer className="h-5 w-5" />} label="Waktu eksekusi (rata-rata)" tone="peach">
        {formatMs(result.timeMs)}
        {result.sortTimeMs !== null && (
          <span className="muted block text-xs font-medium">+ sorting awal {formatMs(result.sortTimeMs)}</span>
        )}
      </StatCard>
      <StatCard
        icon={result.found ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
        label="Status"
        tone={result.found ? 'mint' : 'coral'}
      >
        <Badge tone={result.found ? 'mint' : 'coral'}>{result.found ? 'Ditemukan' : 'Tidak ditemukan'}</Badge>
      </StatCard>
    </div>
  );
}
