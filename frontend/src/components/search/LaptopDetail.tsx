import { Cpu, HardDrive, Laptop as LaptopIcon, Monitor, Scale } from 'lucide-react';
import { formatEuro } from '../../lib/format';
import type { Laptop } from '../../types';
import Badge from '../ui/Badge';

export default function LaptopDetail({ laptop }: { laptop: Laptop }) {
  const rows: [string, string][] = [
    ['Company', laptop.company],
    ['Product', laptop.product],
    ['TypeName', laptop.typeName],
    ['Inches', `${laptop.inches}"`],
    ['Ram', laptop.ram],
    ['OS', laptop.opSys],
    ['Weight', laptop.weight],
    ['Price', formatEuro(laptop.priceEuros)],
  ];
  return (
    <section className="card grid gap-6 p-6 md:grid-cols-[220px_1fr]" aria-label="Detail laptop">
      <div className="relative grid place-items-center rounded-2xl bg-gradient-to-br from-lavender-soft to-peach-soft p-6 dark:from-night-bg dark:to-night-bg">
        <div className="absolute left-3 top-3">
          <Badge tone="lavender">{laptop.company}</Badge>
        </div>
        <LaptopIcon className="h-24 w-24 text-primary" strokeWidth={1.2} />
        <div className="mt-2 flex gap-3 text-ink-soft">
          <Cpu className="h-4 w-4" />
          <Monitor className="h-4 w-4" />
          <HardDrive className="h-4 w-4" />
          <Scale className="h-4 w-4" />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold">Detail laptop</h3>
        <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="muted text-xs font-medium">{k}</dt>
              <dd className="text-sm font-semibold">{v || '-'}</dd>
            </div>
          ))}
        </dl>
        <p className="muted mt-4 text-xs">
          {laptop.cpu} · {laptop.memory} · {laptop.gpu}
        </p>
      </div>
    </section>
  );
}
