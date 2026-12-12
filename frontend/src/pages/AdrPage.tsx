import type { ReactNode } from 'react';
import Badge from '../components/ui/Badge';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="mt-2 space-y-2 text-sm leading-relaxed">{children}</div>
    </section>
  );
}

function StrategyDiagram() {
  const box = 'rounded-xl border-2 px-4 py-3 text-center text-sm font-bold';
  return (
    <figure className="mt-4 rounded-2xl bg-primary-soft p-5 dark:bg-night-bg">
      <div className="mx-auto flex max-w-lg flex-col items-center gap-2">
        <div className={`${box} border-primary bg-white text-primary-deep dark:bg-night-card dark:text-lavender`}>
          «interface» SearchStrategy
          <p className="muted mt-1 text-xs font-medium">search(items, key) → {'{ index, steps }'}</p>
        </div>
        <div className="h-5 w-px bg-primary" aria-hidden />
        <div className="grid w-full grid-cols-2 gap-4">
          <div className={`${box} border-coral bg-coral-soft text-coral-ink dark:bg-coral/10 dark:text-coral`}>
            LinearSearch
            <p className="mt-1 text-xs font-medium opacity-80">iteratif · O(n)</p>
          </div>
          <div className={`${box} border-teal bg-teal-soft text-teal-ink dark:bg-teal/10 dark:text-teal`}>
            BinarySearch
            <p className="mt-1 text-xs font-medium opacity-80">rekursif · O(log n)</p>
          </div>
        </div>
      </div>
      <figcaption className="muted mt-3 text-center text-xs">
        SearchContext memanggil strategi mana pun lewat kontrak yang sama, jadi algoritma bisa ditukar tanpa mengubah kode pemanggil.
      </figcaption>
    </figure>
  );
}

export default function AdrPage() {
  return (
    <article className="card mx-auto max-w-[800px] p-8 md:p-10">
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone="mint">Accepted</Badge>
        <span className="muted text-xs">12 Desember 2026</span>
      </div>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight">ADR-001: Pemilihan algoritma pencarian</h1>

      <Section title="Konteks">
        <p>
          Admin toko perlu mencari laptop berdasarkan Product dari katalog (±1.300 data) untuk menjawab pelanggan dengan cepat. Ada dua kandidat
          algoritma: Linear Search yang bekerja pada data apa adanya, dan Binary Search yang jauh lebih sedikit perbandingannya tetapi mensyaratkan
          data terurut berdasarkan Product.
        </p>
      </Section>

      <Section title="Keputusan">
        <p>
          Kedua algoritma disediakan dan dapat dipilih pengguna. Keduanya mengikuti satu kontrak <code>SearchStrategy</code> (Strategy Pattern).
          Linear Search ditulis iteratif, Binary Search ditulis rekursif, dan data untuk Binary Search diurutkan satu kali dengan Merge Sort buatan sendiri.
          Tidak ada fungsi pencarian bawaan bahasa yang dipakai.
        </p>
        <StrategyDiagram />
      </Section>

      <Section title="Alternatif">
        <ul className="list-disc space-y-1 pl-5">
          <li>Hanya Linear Search: sederhana, tetapi langkahnya tumbuh seiring jumlah data.</li>
          <li>Hanya Binary Search: cepat, tetapi sia-sia untuk pencarian yang jarang jika harus mengurutkan dulu.</li>
          <li>Hash map atau indeks database: lebih cepat lagi, tetapi di luar lingkup tugas (algoritma harus dibuat sendiri).</li>
        </ul>
      </Section>

      <Section title="Kapan memakai yang mana">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-hidden rounded-2xl text-left text-sm">
            <thead>
              <tr>
                <th className="bg-coral-soft px-4 py-3 text-coral-ink dark:bg-coral/15 dark:text-coral">Linear Search cukup</th>
                <th className="bg-teal-soft px-4 py-3 text-teal-ink dark:bg-teal/15 dark:text-teal">Binary Search unggul</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {[
                ['Data kecil (puluhan sampai ratusan); selisih waktunya tidak terasa.', 'Data besar; langkah log₂ n jauh lebih sedikit dari n.'],
                ['Pencarian jarang atau sekali jalan: sorting O(n log n) di depan tidak terbayar.', 'Pencarian berulang pada data yang sama: sorting dibayar sekali, hasilnya dipakai berkali-kali.'],
                ['Data sering berubah; menjaga data tetap terurut mahal.', 'Data relatif statis atau memang sudah tersimpan terurut.'],
                ['Tidak ada syarat urutan; mudah dibuat dan diuji.', 'Butuh perbandingan yang konsisten (urutan Product) dan data terurut.'],
                ['Kompleksitas O(n).', 'Kompleksitas O(log n) setelah sorting O(n log n).'],
              ].map(([l, b], i) => (
                <tr key={i}>
                  <td className="border-t border-[#ECEEFF] px-4 py-3 dark:border-white/5">{l}</td>
                  <td className="border-t border-[#ECEEFF] px-4 py-3 dark:border-white/5">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="pt-2">
          Titik impas biaya sorting: untuk k kali pencarian, Linear membutuhkan sekitar k·n/2 perbandingan (rata-rata), sedangkan Binary
          membutuhkan n·log₂ n + k·log₂ n. Binary mulai lebih murah saat k &gt; n·log₂ n / (n/2 − log₂ n). Untuk n = 1000 itu sekitar 20 pencarian
          (sekitar 10 pada worst case). Di bawah itu, Linear Search lebih hemat. Angka sebenarnya di halaman Pengujian bisa berbeda karena
          overhead sorting (alokasi memori dan penyalinan).
        </p>
      </Section>

      <Section title="Konsekuensi">
        <ul className="list-disc space-y-1 pl-5">
          <li>Menambah algoritma baru cukup membuat kelas baru yang memenuhi <code>SearchStrategy</code>.</li>
          <li>Pencarian dilakukan pada kecocokan persis (tidak peka huruf besar/kecil), sehingga pengguna perlu mengetik nama Product sesuai katalog. Saran otomatis membantu hal ini.</li>
          <li>Bila data berubah, data terurut untuk Binary Search harus dibangun ulang.</li>
          <li>Jika Product kembar, Binary Search bisa mengembalikan baris kembar yang berbeda dari Linear Search (Linear selalu yang pertama).</li>
        </ul>
      </Section>
    </article>
  );
}
