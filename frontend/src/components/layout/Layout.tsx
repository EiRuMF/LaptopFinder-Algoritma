import { BarChart3, FileText, Laptop, Moon, Search, Sun, Database } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { api } from '../../services/api';
import type { Meta } from '../../types';

export interface LayoutContext {
  meta: Meta | null;
}

const nav = [
  { to: '/', label: 'Cari Laptop', icon: Search },
  { to: '/pengujian', label: 'Pengujian Algoritma', icon: BarChart3 },
  { to: '/adr', label: 'ADR', icon: FileText },
];

export default function Layout() {
  const { dark, toggle } = useTheme();
  const [meta, setMeta] = useState<Meta | null>(null);

  useEffect(() => {
    api.getMeta().then(setMeta).catch(() => setMeta(null));
  }, []);

  return (
    <div className="mx-auto flex min-h-screen max-w-[1440px] gap-6 p-4 pb-24 lg:pb-4">
      {/* Sidebar (desktop & tablet) */}
      <aside className="card sticky top-4 hidden h-[calc(100vh-2rem)] w-[260px] shrink-0 flex-col p-5 lg:flex">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-primary to-[#9AA0FF] text-white">
            <Laptop className="h-5 w-5" />
          </div>
          <div>
            <p className="font-extrabold leading-tight">LaptopFinder</p>
            <p className="muted text-xs">Panel admin</p>
          </div>
        </div>

        <p className="muted mb-2 mt-8 px-3 text-xs font-semibold">Menu utama</p>
        <nav className="flex flex-col gap-1" aria-label="Navigasi utama">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition duration-200 ${
                  isActive
                    ? 'bg-lavender-soft text-primary-deep dark:bg-lavender/15 dark:text-lavender'
                    : 'text-ink-soft hover:bg-primary-soft dark:hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute -left-1 top-2 bottom-2 w-1 rounded-full bg-primary" />}
                  <Icon className="h-[18px] w-[18px]" />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl bg-primary-soft p-4 dark:bg-night-bg">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-white text-primary dark:bg-night-card">
              <Database className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold">Dataset: Laptop Price</p>
              <p className="muted text-xs">{meta ? `${meta.total.toLocaleString('id-ID')} data` : 'Memuat…'}</p>
            </div>
          </div>
          {meta?.source === 'sample' && (
            <p className="mt-3 rounded-lg bg-peach-soft px-2 py-1.5 text-[11px] leading-snug text-peach-ink dark:bg-peach/15 dark:text-peach">
              Memakai data contoh. Taruh laptop_price.csv di backend/data/.
            </p>
          )}
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Header */}
        <header className="card mb-6 flex items-center justify-between px-5 py-3 backdrop-blur">
          <div>
            <p className="muted text-[11px] font-semibold">Ruang kerja</p>
            <h2 className="text-base font-bold">Halo, Admin 👋</h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft text-primary-deep transition hover:bg-lavender-soft dark:bg-night-bg dark:text-lavender"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-peach to-lavender text-sm font-bold text-ink">
              A
            </div>
          </div>
        </header>

        <main>
          <Outlet context={{ meta } satisfies LayoutContext} />
        </main>
      </div>

      {/* Bottom navigation (mobile & tablet) */}
      <nav
        aria-label="Navigasi bawah"
        className="card fixed inset-x-3 bottom-3 z-20 flex justify-around rounded-2xl p-2 lg:hidden"
      >
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-semibold ${
                isActive ? 'bg-lavender-soft text-primary-deep dark:bg-lavender/15 dark:text-lavender' : 'text-ink-soft'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label.replace(' Algoritma', '')}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
