import { AlertTriangle, Lightbulb, Play } from 'lucide-react';
import { useState } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SegmentedControl from '../components/ui/SegmentedControl';
import { formatMs } from '../lib/format';
import { api } from '../services/api';
import type { BenchmarkResult, Scenario } from '../types';

const LINEAR = '#FF9E9E';
const BINARY = '#6FD6D6';

const scenarioOptions: { value: Scenario; label: string; title: string }[] = [
  { value: 'best', label: 'Best Case', title: 'Data langsung ketemu pada langkah pertama' },
  { value: 'average', label: 'Average Case', title: 'Rata-rata dari 20 target yang tersebar merata' },
  { value: 'worst', label: 'Worst Case', title: 'Data tidak ada di katalog' },
];

export default function BenchmarkPage() {
  const [scenario, setScenario] = useState<Scenario>('average');
  const [data, setData] = useState<BenchmarkResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async () => {
    setLoading(true);
    setError('');
    try {
      setData(await api.benchmark(scenario));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const chartData =
    data?.results.map((r) => ({
      n: r.n,
      Linear: r.linear.timeMs,
      Binary: r.binary.timeMs,
      'Langkah Linear': r.linear.steps,
      'Langkah Binary': r.binary.steps,
    })) ?? [];

  const last = data?.results[data.results.length - 1];
  const gain = last ? last.linear.timeMs - last.binary.timeMs : 0;
  const breakEven = last && gain > 0 ? Math.ceil(last.binary.sortTimeMs / gain) : null;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Pengujian algoritma</h1>
        <p className="muted mt-1 text-sm">Bandingkan performa Linear Search dan Binary Search pada berbagai ukuran data.</p>
      </div>

      <section className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SegmentedControl<Scenario>
            ariaLabel="Pilih skenario pengujian"
            value={scenario}
            onChange={setScenario}
            options={scenarioOptions}
          />
          <Button onClick={run} loading={loading} icon={<Play className="h-4 w-4" />}>
            Jalankan pengujian
          </Button>
        </div>
        <p className="muted mt-3 text-sm">
          {data && data.scenario === scenario ? data.info.description : scenarioOptions.find((o) => o.value === scenario)?.title}
        </p>
        {loading && (
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-primary-soft dark:bg-night-bg" role="progressbar" aria-label="Menjalankan pengujian">
            <div className="h-full w-1/3 animate-indeterminate rounded-full bg-gradient-to-r from-primary to-teal" />
          </div>
        )}
        {error && (
          <p role="alert" className="mt-4 flex items-center gap-2 rounded-xl bg-coral-soft p-3 text-sm text-coral-ink dark:bg-coral/15 dark:text-coral">
            <AlertTriangle className="h-4 w-4" /> {error}
          </p>
        )}
      </section>

      {!data && !loading && (
        <div className="card p-10 text-center">
          <p className="font-bold">Belum ada hasil pengujian</p>
          <p className="muted mt-1 text-sm">Pilih skenario lalu klik Jalankan pengujian (n = 100, 200, 400, 600, 800, 1000).</p>
        </div>
      )}

      {data && (
        <>
          <section className="card grid gap-4 p-6 md:grid-cols-2">
            <div className="rounded-2xl bg-coral-soft p-4 text-sm dark:bg-coral/10">
              <p className="font-bold text-coral-ink dark:text-coral">Linear Search · {data.info.title}</p>
              <p className="mt-1 text-ink/80 dark:text-slate-300">{data.info.linearCase}</p>
            </div>
            <div className="rounded-2xl bg-teal-soft p-4 text-sm dark:bg-teal/10">
              <p className="font-bold text-teal-ink dark:text-teal">Binary Search · {data.info.title}</p>
              <p className="mt-1 text-ink/80 dark:text-slate-300">{data.info.binaryCase}</p>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-base font-bold">Hasil pengujian · {data.info.title}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="muted text-xs">
                    {['n', 'Waktu Linear', 'Langkah Linear', 'Waktu Binary', 'Langkah Binary', 'Biaya sorting', 'Tercepat'].map((h) => (
                      <th key={h} className="px-3 py-2 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.results.map((r, i) => (
                    <tr key={r.n} className={i % 2 ? 'bg-[#FAFAFF] dark:bg-white/[0.02]' : ''}>
                      <td className="rounded-l-xl px-3 py-3 font-bold">{r.n}</td>
                      <td className="px-3 py-3">{formatMs(r.linear.timeMs)}</td>
                      <td className="px-3 py-3">{r.linear.steps.toLocaleString('id-ID', { maximumFractionDigits: 1 })}</td>
                      <td className="px-3 py-3">{formatMs(r.binary.timeMs)}</td>
                      <td className="px-3 py-3">{r.binary.steps.toLocaleString('id-ID', { maximumFractionDigits: 1 })}</td>
                      <td className="px-3 py-3 text-peach-ink dark:text-peach">{formatMs(r.binary.sortTimeMs)}</td>
                      <td className="rounded-r-xl px-3 py-3">
                        {r.binary.timeMs < r.linear.timeMs ? <Badge tone="teal">Binary</Badge> : <Badge tone="coral">Linear</Badge>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted mt-3 text-xs">
              Waktu = rata-rata per pencarian (median dari beberapa putaran). Biaya sorting adalah waktu Merge Sort untuk menyiapkan data Binary Search, dibayar sekali di depan.
            </p>
          </section>

          <div className="grid gap-6 xl:grid-cols-2">
            <ChartCard title="Waktu eksekusi vs ukuran data" yLabel="ms" keys={['Linear', 'Binary']} data={chartData} timeFormat />
            <ChartCard title="Jumlah langkah vs ukuran data" yLabel="langkah" keys={['Langkah Linear', 'Langkah Binary']} data={chartData} />
          </div>

          <section className="card flex gap-4 bg-gradient-to-r from-primary-soft to-[#FDF1F8] p-6 dark:from-night-card dark:to-night-card">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-primary dark:bg-night-bg">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div className="text-sm">
              <p className="font-bold">Insight</p>
              {breakEven !== null && last ? (
                <p className="mt-1 leading-relaxed">
                  Pada n = {last.n}, Binary Search sekitar {(last.linear.timeMs / last.binary.timeMs).toFixed(1)}× lebih cepat per pencarian, tetapi butuh
                  sorting {formatMs(last.binary.sortTimeMs)} di awal. Sorting baru terbayar setelah kira-kira {breakEven.toLocaleString('id-ID')} kali pencarian
                  pada data yang sama.
                </p>
              ) : (
                <p className="mt-1 leading-relaxed">
                  Pada skenario ini selisih waktu Linear dan Binary tidak signifikan, jadi biaya sorting di depan tidak sebanding. Bandingkan dengan Average dan Worst Case.
                </p>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

interface ChartProps {
  title: string;
  yLabel: string;
  keys: [string, string];
  data: Record<string, number>[];
  timeFormat?: boolean;
}

function ChartCard({ title, yLabel, keys, data, timeFormat }: ChartProps) {
  return (
    <section className="card p-6">
      <h2 className="text-base font-bold">{title}</h2>
      <div className="mt-4 h-72" role="img" aria-label={title}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, bottom: 16, left: 0 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="#8D8FA8" strokeOpacity={0.25} />
            <XAxis dataKey="n" stroke="#8D8FA8" fontSize={12} label={{ value: 'Ukuran data (n)', position: 'insideBottom', offset: -10, fill: '#8D8FA8', fontSize: 12 }} />
            <YAxis stroke="#8D8FA8" fontSize={12} width={64} tickFormatter={(v: number) => (timeFormat ? v.toFixed(4) : String(v))} label={{ value: yLabel, angle: -90, position: 'insideLeft', fill: '#8D8FA8', fontSize: 12 }} />
            <Tooltip
              contentStyle={{ borderRadius: 14, border: '1px solid #ECEEFF', boxShadow: '0 8px 30px rgba(124,131,253,0.15)' }}
              formatter={(v: number) => (timeFormat ? formatMs(v) : v.toLocaleString('id-ID', { maximumFractionDigits: 1 }))}
              labelFormatter={(n) => `n = ${n}`}
            />
            <Legend verticalAlign="top" height={32} />
            <Line type="monotone" dataKey={keys[0]} name="Linear Search" stroke={LINEAR} strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey={keys[1]} name="Binary Search" stroke={BINARY} strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
