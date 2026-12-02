# Dokumentasi Aplikasi Dashboard Warung Babi Guling

Dokumen ini mencatat seluruh endpoint API, komponen antarmuka, dan fungsi utilitas maupun query yang tersedia pada proyek ini agar tidak terjadi duplikasi fungsi.

## 1. API Endpoints

| Metode | Path | Query / Body | Fungsi | File Sumber |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | — | Memeriksa status server dan koneksi database PostgreSQL | `src/app/api/health/route.ts` |
| `GET` | `/api/konten` | `q` | Mengambil daftar dokumentasi konten dengan pencarian teks | `src/app/api/konten/route.ts` |
| `POST` | `/api/konten` | JSON body (`createKontenSchema`) | Validasi dan penyimpanan data konten baru | `src/app/api/konten/route.ts` |
| `GET` | `/api/konten/[id]` | Path `id` | Mengambil detail 1 data konten berdasarkan ID | `src/app/api/konten/[id]/route.ts` |
| `GET` | `/api/resep` | `q`, `kategori` | Mengambil daftar resep beserta pencarian dan filter kategori | `src/app/api/resep/route.ts` |
| `POST` | `/api/resep` | JSON body (`createResepSchema`) | Validasi dan penyimpanan data resep baru | `src/app/api/resep/route.ts` |
| `GET` | `/api/resep/[id]` | Path `id` | Mengambil detail 1 resep berdasarkan ID | `src/app/api/resep/[id]/route.ts` |
| `GET` | `/api/complain` | `q`, `kategori`, `status` | Mengambil daftar complain pelanggan dengan filter | `src/app/api/complain/route.ts` |
| `POST` | `/api/complain` | JSON body (`createComplainSchema`) | Validasi dan pencatatan complain pelanggan baru | `src/app/api/complain/route.ts` |
| `GET` | `/api/complain/[id]` | Path `id` | Mengambil detail 1 complain berdasarkan ID | `src/app/api/complain/[id]/route.ts` |
| `GET` | `/api/complain/chart` | — | Mengembalikan data grafik dummy jumlah complain (bulanan & kategori) | `src/app/api/complain/chart/route.ts` |
| `GET` | `/api/purchasing` | `q`, `kategori` | Mengambil daftar pengadaan barang dengan pencarian dan filter kategori | `src/app/api/purchasing/route.ts` |
| `POST` | `/api/purchasing` | JSON body (`createPurchasingSchema`) | Validasi dan pencatatan transaksi pembelian baru | `src/app/api/purchasing/route.ts` |
| `GET` | `/api/purchasing/[id]` | Path `id` | Mengambil detail 1 transaksi purchasing berdasarkan ID | `src/app/api/purchasing/[id]/route.ts` |

## 2. Komponen UI & Fitur

### Komponen Tata Letak & UI Bersama (`src/components/`)

| Komponen | Lokasi | Peran & Deskripsi |
| :--- | :--- | :--- |
| `DashboardShell` | `src/components/layout/dashboard-shell.tsx` | Kerangka utama dashboard (sidebar desktop, header & drawer mobile, penanda rute aktif) |
| `SearchInput` | `src/components/ui/search-input.tsx` | Input pencarian berbasis URL `searchParams` dengan debounce 280ms dan `useTransition` |
| `FilterSelect` | `src/components/ui/filter-select.tsx` | Dropdown filter berbasis URL `searchParams` untuk menyaring daftar data |
| `SummaryCard` | `src/components/ui/summary-card.tsx` | Kartu ringkasan metrik modul yang dapat diklik menuju halaman modul terkait |
| `Modal` | `src/components/ui/modal.tsx` | Dialog reusable (tutup via Escape/backdrop) untuk tampilan detail dan form tambah data |
| `FormField` | `src/components/ui/form-field.tsx` | Pembungkus label form standar beserta konstanta kelas input `FIELD_INPUT_CLASS` |
| `EmptyState` | `src/components/ui/empty-state.tsx` | Tampilan kosong yang bersih saat hasil pencarian atau data belum tersedia |
| `PageHeader` | `src/components/ui/empty-state.tsx` | Header standar halaman dengan judul, deskripsi 1 baris, dan slot tombol aksi |

### Komponen Modul Fitur (`src/features/`)

| Komponen | Lokasi | Peran & Deskripsi |
| :--- | :--- | :--- |
| `ComplainCharts` | `src/features/complain/components/complain-charts.tsx` | Komponen Client Recharts untuk AreaChart tren bulanan dan BarChart per kategori (data dummy) |
| `KontenView` | `src/features/konten/components/konten-view.tsx` | Daftar kartu dokumentasi konten, pencarian URL, modal detail, dan form tambah konten |
| `ResepView` | `src/features/resep/components/resep-view.tsx` | Daftar kartu resep, search/filter, modal detail bahan & langkah, dan form tambah resep |
| `ComplainView` | `src/features/complain/components/complain-view.tsx` | Menampilkan `ComplainCharts`, daftar complain, search/filter, modal detail, dan form tambah complain |
| `PurchasingView` | `src/features/purchasing/components/purchasing-view.tsx` | Daftar transaksi pembelian berformat Rupiah, search & filter kategori, modal detail, dan form tambah pembelian |

## 3. Daftar Fungsi & Utilitas

### Utilitas Bersama (`src/lib/`)

| Fungsi | Lokasi | Kegunaan |
| :--- | :--- | :--- |
| `formatRupiah(amount)` | `src/lib/format.ts` | Memformat angka integer ke format mata uang IDR (`Rp`) |
| `formatTanggal(dateStr)` | `src/lib/format.ts` | Memformat string tanggal ISO ke format lokal Indonesia (`24 Nov 2026`) |
| `splitLines(value)` | `src/lib/format.ts` | Memecah teks multi-baris menjadi array string bersih untuk bahan dan langkah resep |
| `todayIsoDate()` | `src/lib/format.ts` | Mengembalikan tanggal hari ini dalam format `YYYY-MM-DD` |
| `jsonOk(data, status)` | `src/lib/api.ts` | Membungkus response JSON sukses terstandar |
| `jsonError(message, status, details)` | `src/lib/api.ts` | Membungkus response error JSON terstandar |
| `parsePositiveId(rawId)` | `src/lib/api.ts` | Memvalidasi parameter ID route agar berupa integer positif |
| `parseRequestBody(request, schema)` | `src/lib/api.ts` | Mem-parsing body JSON dan memvalidasinya dengan skema Zod |
| `handleGetById(rawId, fetcher, notFoundMessage)` | `src/lib/api.ts` | Handler bersama untuk seluruh endpoint detail `[id]` |
| `handlePostResource(request, schema, creator)` | `src/lib/api.ts` | Handler bersama untuk seluruh endpoint `POST` pembuatan data |
| `buildSearchFilter(query, columns)` | `src/lib/db-filters.ts` | Membangun klausa Drizzle `ILIKE` OR di beberapa kolom teks |
| `buildExactFilter(value, column)` | `src/lib/db-filters.ts` | Membangun klausa Drizzle `eq` dengan pengabaian nilai `"all"` |
| `combineFilters(conditions)` | `src/lib/db-filters.ts` | Menggabungkan array kondisi Drizzle yang aktif dengan `AND` |
| `pickParam(params, key)` | `src/lib/search-params.ts` | Mengekstrak query parameter string secara aman dari Next.js `searchParams` |
| `submitJsonPost(endpoint, payload)` | `src/lib/client-submit.ts` | Utilitas client untuk mengirim `POST` JSON dan mengekstrak pesan error API |

### Fungsi Query & Analitik per Fitur (`src/features/*/`)

| Fungsi | Lokasi | Kegunaan |
| :--- | :--- | :--- |
| `listKonten(filters)` | `src/features/konten/queries.ts` | Query daftar dokumentasi konten dengan pencarian teks |
| `getKontenById(id)` | `src/features/konten/queries.ts` | Mengambil satu baris konten berdasarkan ID |
| `createKonten(input)` | `src/features/konten/queries.ts` | Menyimpan baris konten baru ke PostgreSQL |
| `countKonten()` | `src/features/konten/queries.ts` | Menghitung total seluruh konten |
| `listResep(filters)` | `src/features/resep/queries.ts` | Query daftar resep dengan pencarian dan filter kategori |
| `getResepById(id)` | `src/features/resep/queries.ts` | Mengambil satu baris resep berdasarkan ID |
| `createResep(input)` | `src/features/resep/queries.ts` | Menyimpan baris resep baru ke PostgreSQL |
| `countResep()` | `src/features/resep/queries.ts` | Menghitung total seluruh resep |
| `listComplain(filters)` | `src/features/complain/queries.ts` | Query daftar complain dengan pencarian dan filter kategori/status |
| `getComplainById(id)` | `src/features/complain/queries.ts` | Mengambil satu baris complain berdasarkan ID |
| `createComplain(input)` | `src/features/complain/queries.ts` | Menyimpan baris complain baru ke PostgreSQL |
| `countComplain()` | `src/features/complain/queries.ts` | Menghitung total seluruh complain |
| `getDummyComplainAnalytics()` | `src/features/complain/dummy-chart-data.ts` | Mengembalikan data dummy grafik bulanan, per kategori, total, dan rata-rata |
| `listPurchasing(filters)` | `src/features/purchasing/queries.ts` | Query daftar purchasing dengan pencarian dan filter kategori |
| `getPurchasingById(id)` | `src/features/purchasing/queries.ts` | Mengambil satu baris purchasing berdasarkan ID |
| `createPurchasing(input)` | `src/features/purchasing/queries.ts` | Menyimpan transaksi purchasing baru ke PostgreSQL |
| `getPurchasingSummary()` | `src/features/purchasing/queries.ts` | Menghitung total transaksi dan akumulasi pengeluaran purchasing |

### Skema Database & Seeding (`src/db/`)

| Simbol / Script | Lokasi | Kegunaan |
| :--- | :--- | :--- |
| `konten`, `resep`, `complain`, `purchasing` | `src/db/schema.ts` | Definisi 4 tabel PostgreSQL pada Drizzle ORM beserta tipe inferensinya |
| `db`, `pool` | `src/db/index.ts` | Koneksi singleton `pg.Pool` dan instance Drizzle ORM |
| `seedAll()` | `src/db/seed-runner.ts` | Fungsi idempotent pengisi data awal keempat tabel |
| `main()` (`npm run db:seed`) | `src/db/seed.ts` | Entrypoint CLI untuk menjalankan `seedAll()` |
| `bootstrapDatabase()` | `src/db/bootstrap.ts` | Entrypoint container Docker untuk menjalankan migrasi Drizzle (`drizzle/`) dan `seedAll()` otomatis sebelum server berjalan |
