# Dokumentasi Struktur Project — TokoKu ATK & Fotokopi

Dokumentasi ini disusun untuk mempermudah pemahaman arsitektur perangkat lunak bagi pengembang, penguji sidang skripsi, serta pembimbing.

---

## 1. Arsitektur Folder (Feature-Based Architecture)

Project menggunakan pendekatan **Feature-Based Modular Architecture**. Setiap modul bisnis dikelompokkan ke dalam direktorinya masing-masing (`src/features/*`), sehingga memiliki tanggung jawab terisolasi (_Separation of Concerns_).

```text
src/
├── app/                  # Inisialisasi root aplikasi dan perutean modul
│   └── App.tsx           # Komponen root yang menghubungkan AppLayout & modul halaman
├── components/           # Komponen yang dapat digunakan lintas modul
│   ├── layout/           # Kerangka tampilan utama (Sidebar, Topbar, AppLayout)
│   └── ui/               # Komponen UI atomik/generik (Icon, KpiCard)
├── features/             # Modul-modul fitur utama TokoKu:
│   ├── abc/              # Modul Analisis ABC (Algoritma Pareto klasifikasi stok)
│   ├── dashboard/        # Modul ringkasan metrik, grafik penjualan, & stok kritis
│   ├── finance/          # Modul keuangan, arus kas harian, & ringkasan laba/rugi
│   ├── inventory/        # Modul inventaris barang, filter kategori, & status stok
│   ├── materials/        # Modul pemakaian bahan baku (kertas, tinta, toner, plastik)
│   ├── pos/              # Modul kasir (point of sale), keranjang, & cetak nota
│   ├── reports/          # Modul pusat laporan operasional & unduh (PDF/Excel)
│   └── users/            # Modul manajemen staf, kasir, & hak akses pengguna
├── styles/               # File CSS global, Tailwind CSS v4, dan font Plus Jakarta Sans
├── types/                # Definisi TypeScript global (ikon, navigasi, menu)
├── utils/                # Fungsi pembantu murni (helper format Rupiah, angka, dll.)
├── App.tsx               # Entrypoint kompatibilitas (re-export dari src/app/App)
├── main.tsx              # Titik masuk React DOM (mount ke #root)
└── vite-env.d.ts         # Deklarasi tipe Vite client
```

---

## 2. Tabel Panduan Cepat: "Di Mana Saya Menemukan X?"

Gunakan tabel ini saat sidang skripsi atau saat ingin meninjau bagian spesifik dari kode:

| Kebutuhan / Topik Pertanyaan             | Lokasi File                                          | Penjelasan Singkat                                                                                                                                                                                     |
| :--------------------------------------- | :--------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Algoritma Perhitungan Analisis ABC**   | `src/features/abc/utils/abcCalculation.ts`           | Fungsi murni `calculateAbcClassification()` yang mengurutkan nilai pemakaian (descending), menghitung persentase kumulatif, dan menetapkan Kelas A (s/d 70%), Kelas B (70-90%), dan Kelas C (90-100%). |
| **Tabel & Banner Analisis ABC**          | `src/features/abc/pages/AbcPage.tsx`                 | Menampilkan banner prinsip Pareto dan tabel rekomendasi pengendalian stok.                                                                                                                             |
| **Logika Kasir & Hitung Nota/PPN**       | `src/features/pos/components/PosCart.tsx`            | Perhitungan subtotal, PPN 11%, diskon, pemilihan metode bayar (Tunai/QRIS/Transfer), dan cetak struk.                                                                                                  |
| **Katalog Cepat Produk Kasir**           | `src/features/pos/components/PosProductGrid.tsx`     | Grid pemilihan cepat barang kasir dan pencarian barcode.                                                                                                                                               |
| **Inventaris & Manajemen Stok**          | `src/features/inventory/pages/InventoryPage.tsx`     | Tabel stok barang lengkap dengan filter SKU, kategori, dan tombol restock.                                                                                                                             |
| **Konsumsi Bahan Baku Fotokopi**         | `src/features/materials/pages/MaterialsPage.tsx`     | Progress bar pemakaian rim kertas HVS, tinta, toner laser, dan lembar laminating.                                                                                                                      |
| **Grafik Penjualan 7 Hari**              | `src/features/dashboard/components/SalesChart.tsx`   | Visualisasi bar chart mingguan dengan tooltip interaktif dan penanda peak day (Sabtu).                                                                                                                 |
| **Diagram Donut Kelas ABC di Dashboard** | `src/features/dashboard/components/AbcDonutCard.tsx` | Cincin SVG multi-segment yang menampilkan komposisi stok 156 item.                                                                                                                                     |
| **Arus Kas & Keuangan**                  | `src/features/finance/pages/FinancePage.tsx`         | Kartu ringkasan omzet, pengeluaran, laba bersih, dan riwayat mutasi kas.                                                                                                                               |
| **Unduh Laporan Operasional**            | `src/features/reports/pages/ReportsPage.tsx`         | Opsi unduh laporan penjualan harian, laba rugi, dan pemakaian bahan baku.                                                                                                                              |
| **Daftar Staf & Hak Akses**              | `src/features/users/pages/UsersPage.tsx`             | Daftar pengguna sistem beserta role (Pemilik Toko, Kasir Pagi/Sore, Operator).                                                                                                                         |
| **Navigasi Sidebar & Topbar**            | `src/components/layout/Sidebar.tsx` & `Topbar.tsx`   | Menu navigasi desktop, drawer mobile, search bar, dan notifikasi popover.                                                                                                                              |
| **Koleksi Ikon SVG**                     | `src/components/ui/Icon.tsx`                         | Komponen SVG vector seragam dengan 25 ikon kustom.                                                                                                                                                     |
| **Helper Format Rupiah**                 | `src/utils/format.ts`                                | Fungsi `formatRupiah(amount)` untuk standarisasi format mata uang.                                                                                                                                     |

---

## 3. Keunggulan Struktur untuk Sidang Skripsi

1. **Memenuhi Standar Separation of Concerns (SoC)**: Logika kalkulasi matematis (ABC) terpisah dari komponen tampilan visual (UI), sehingga algoritma dapat diuji secara independen.
2. **Keterbacaan Tinggi**: Setiap file rata-rata di bawah 150 baris kode, memiliki nama deskriptif berbahasa Inggris/Indonesia standar, dan bebas dari kode monolitik.
3. **Mudah Dikembangkan (Scalable)**: Jika di masa depan ingin menghubungkan API backend (misal: Express.js, Laravel, atau Supabase), pengembang cukup menambahkan folder `api/` di dalam masing-masing feature tanpa mengubah struktur komponen lain.
