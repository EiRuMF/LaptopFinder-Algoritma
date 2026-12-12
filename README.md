# LaptopFinder — Fitur Pencarian Laptop

Tugas Besar: Linear Search (iteratif) vs Binary Search (rekursif) dengan Strategy Pattern.
Frontend dan backend adalah dua proyek terpisah yang berkomunikasi lewat REST API.

```
laptop-finder/
├── backend/    Node + Express + TypeScript  (port 4000)
└── frontend/   React + Vite + TSX + Tailwind (port 5173)
```

## Menjalankan

Butuh Node.js 18+. Buka dua terminal.

```bash
# Terminal 1 — backend
cd backend
npm install
npm run dev          # http://localhost:4000
npm test             # tes algoritma

# Terminal 2 — frontend
cd frontend
npm install
npm run dev          # http://localhost:5173
```

### Memakai dataset asli
1. Download `laptop_price.csv` dari https://www.kaggle.com/datasets/muhammetvarl/laptop-price
2. Taruh di `backend/data/laptop_price.csv`, lalu restart backend.

Tanpa file itu, backend memakai 31 data contoh (muncul peringatan di sidebar).
Kolom yang dipakai: Company, Product, TypeName, Inches, ScreenResolution, Cpu, Ram, Memory, Gpu, OpSys, Weight, Price_euros.

## Struktur penting

| File | Isi |
|---|---|
| `backend/src/strategies/SearchStrategy.ts` | Kontrak Strategy Pattern + `SearchContext` |
| `backend/src/strategies/LinearSearch.ts` | Linear Search **iteratif** |
| `backend/src/strategies/BinarySearch.ts` | Binary Search **rekursif** |
| `backend/src/strategies/mergeSort.ts` | Merge Sort buatan sendiri (data Binary Search diurutkan berdasarkan Product) |
| `backend/src/utils/strings.ts` | Perbandingan string buatan sendiri |
| `backend/src/services/benchmarkService.ts` | Pengujian best/average/worst, n = 100 … 1000 |
| `frontend/src/pages/` | Halaman Cari Laptop, Pengujian Algoritma, ADR |

Tidak ada `indexOf`, `find`, `includes`, `filter`, atau `sort` bawaan di dalam algoritma pencarian.
(`filter` hanya dipakai untuk filter Company pada tabel katalog, bukan untuk pencarian Product.)

## API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/meta` | Jumlah data, sumber data, daftar Company |
| GET | `/api/products` | Nama Product unik (saran input) |
| GET | `/api/laptops?page=&limit=&company=` | Katalog + paginasi |
| POST | `/api/search` | `{ keyword, algorithm: "linear" \| "binary" }` → hasil, langkah, waktu, jejak |
| POST | `/api/benchmark` | `{ scenario: "best" \| "average" \| "worst" }` → tabel n vs waktu/langkah |

## Catatan untuk laporan

**Definisi langkah:** 1 langkah = 1 perbandingan string Product.

**Skenario pengujian** (n = 100, 200, 400, 600, 800, 1000; data dari dataset, diacak dengan seed tetap supaya bisa diulang):

| Skenario | Linear Search | Binary Search | Alasan |
|---|---|---|---|
| Best | target di indeks 0 → 1 langkah | target di tengah data terurut → 1 langkah | Posisi paling menguntungkan bagi masing-masing algoritma |
| Average | 20 target tersebar merata, dirata-ratakan (≈ n/2 langkah) | 20 target yang sama (≈ log₂ n langkah) | Mewakili pencarian acak pada produk yang ada |
| Worst | target tidak ada → n langkah | target tidak ada → ⌊log₂ n⌋+1 langkah | Seluruh kemungkinan harus diperiksa |

**Pengukuran waktu:** waktu per pencarian diambil dari rata-rata ribuan pengulangan, lalu median dari 7 putaran (putaran pertama dibuang sebagai warm-up JIT), karena 1x pencarian terlalu singkat untuk diukur akurat. Biaya Merge Sort diukur terpisah dan ditampilkan di kolom "Biaya sorting".

**Catatan perilaku:** pencarian bersifat kecocokan persis (tidak peka huruf besar/kecil). Jika ada Product kembar, Linear mengembalikan yang pertama di urutan asli, Binary bisa mengembalikan salah satu baris kembar.

**ADR:** versi lengkap ada di halaman ADR pada aplikasi (titik impas biaya sorting ≈ n·log₂n / (n/2 − log₂n) pencarian).

## Hubungan dengan Figma
Desain mengikuti frame LaptopFinder (Desktop, Tablet, Mobile, Mode gelap, Tampilan tanpa hasil). Design token (warna, radius, shadow) ada di `frontend/tailwind.config.js`. Mode gelap lewat tombol bulan/matahari di header.
