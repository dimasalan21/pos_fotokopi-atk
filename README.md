# TokoKu ATK & Fotokopi

Aplikasi web kasir (POS), manajemen inventaris, dan keuangan berbasis web untuk toko ATK dan layanan fotokopi, dilengkapi dengan fitur **Analisis ABC (Prinsip Pareto)** untuk optimalisasi persediaan barang.

Project ini dikembangkan sebagai karya tugas akhir/skripsi menggunakan arsitektur modern **React 19 + TypeScript + Vite + Tailwind CSS v4**.

---

## 🚀 Fitur Utama

1. **Dashboard Eksekutif**: Ringkasan omzet harian, laba, total nota transaksi, indikator status toko, grafik tren penjualan 7 hari, dan peringatan stok kritis.
2. **Point of Sale (Kasir)**: Input pesanan cepat, pencarian barcode, kalkulasi otomatis subtotal dan PPN 11%, pilihan pembayaran (Tunai, QRIS, Transfer), serta simulasi cetak struk nota.
3. **Manajemen Barang & Stok**: Monitoring 156 SKU barang, filter kategori (Kertas, ATK, Toner, Jasa), batas minimum pemesanan ulang (_reorder point_), dan tombol aksi restock.
4. **Pemakaian Bahan Baku**: Pelacakan konsumsi kertas HVS (rim), tinta mesin, toner laser, dan plastik laminating dengan indikator persentase sisa bahan.
5. **Analisis ABC (Pareto Inventory)**: Implementasi algoritma analisis ABC untuk mengelompokkan stok ke dalam:
   - **Kelas A** (70% omzet kumulatif — prioritas pengendalian ketat).
   - **Kelas B** (20% omzet kumulatif — prioritas pengendalian sedang).
   - **Kelas C** (10% omzet kumulatif — prioritas pengendalian longgar).
6. **Laporan & Keuangan**: Rekapitulasi arus kas masuk/keluar, estimasi laba bersih bulanan, serta pusat ekspor laporan dalam format PDF dan Excel (.xlsx).
7. **Manajemen Pengguna**: Pengaturan profil pemilik dan staf shift kasir serta operator fotokopi.

---

## 🛠️ Teknologi yang Digunakan

- **Runtime & Library**: React 19, React DOM 19
- **Bahasa Pemrograman**: TypeScript 5.7
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) & Google Fonts (Plus Jakarta Sans)
- **Format Code**: oxfmt

---

## 📂 Struktur Project

Arsitektur project menggunakan pola **Feature-Based Modular Architecture** yang rapi dan terisolasi:

```text
src/
├── app/                  # Root aplikasi dan routing modular
├── components/           # Komponen bersama (layout/ & ui/)
├── features/             # Modul fungsional (dashboard, pos, inventory, materials, abc, finance, reports, users)
│   ├── abc/              # Termasuk utils/abcCalculation.ts (Algoritma Pareto)
│   └── ...
├── styles/               # Styling global & Tailwind v4
├── types/                # Definisi TypeScript global
└── utils/                # Fungsi utilitas (formatRupiah, dll.)
```

Untuk penjelasan lengkap mengenai struktur folder, diagram alir, dan pemetaan file untuk keperluan sidang skripsi, silakan baca:
- [Dokumentasi Lengkap Struktur & Alur Sistem (System Flow)](docs/STRUKTUR_DAN_ALUR_SISTEM.md)
- [Dokumentasi Singkat Struktur Project & Panduan Sidang](docs/PROJECT_STRUCTURE.md)
- [Matriks Hak Akses Pengguna (Role Matrix)](docs/ROLE_MATRIX.md)

---

## 💻 Cara Menjalankan Project

### 1. Instalasi Dependencies

```bash
npm install
# atau
pnpm install
```

### 2. Menjalankan Server Pengembangan (Dev Server)

```bash
npm run dev
```

Aplikasi akan aktif di URL lokal (default: `http://localhost:8443` atau `http://localhost:5173`).

### 3. Membangun untuk Produksi (Production Build)

```bash
npm run build
```

### 4. Menjalankan Pemeriksaan Tipe TypeScript

```bash
npx tsc --noEmit
```

---

## 📄 Lisensi

Hak Cipta © 2024 TokoKu POS & Inventory ATK Fotokopi. Seluruh hak dilindungi undang-undang.
