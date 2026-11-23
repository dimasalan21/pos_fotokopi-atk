# Dokumentasi Struktur Folder & Alur Sistem (System Flow)
## TokoKu ATK & Fotokopi
*Aplikasi Web Kasir (POS), Manajemen Inventaris, Pemakaian Bahan Baku, Keuangan, dan Analisis ABC*

Dokumen ini disusun sebagai panduan arsitektur perangkat lunak komprehensif untuk pengembang, dosen pembimbing, serta penguji sidang skripsi. Dokumen ini menjelaskan **struktur folder modular** dan **seluruh alur proses bisnis (system flow)** yang berjalan di dalam aplikasi.

---

## 1. Arsitektur & Filosofi Struktur Folder

Aplikasi TokoKu ATK dirancang menggunakan arsitektur **Feature-Based Modular Architecture** (Arsitektur Modular Berbasis Fitur). Berbeda dengan arsitektur tradisional berbasis tipe file (di mana semua komponen dicampur dalam satu folder `components/` dan semua halaman di `pages/`), pendekatan modular mengelompokkan kode berdasarkan domain bisnis/fitur.

### Keunggulan Arsitektur Ini:
1. **Separation of Concerns (Pemisahan Tanggung Jawab)**: Setiap modul fitur berdiri sendiri (*self-contained*), memiliki komponen, konstanta data, utilitas, dan halamannya masing-masing.
2. **Keterbacaan Tinggi untuk Sidang Skripsi**: Memudahkan pencarian kode sumber saat ditanya penguji (misal: algoritma ABC berada khusus di dalam folder `src/features/abc/utils/`).
3. **Skalabilitas**: Jika di kemudian hari sistem diintegrasikan dengan backend API (Node.js/Laravel) atau database (PostgreSQL/Supabase), pengembang cukup menambahkan subfolder `api/` atau `services/` di dalam masing-masing modul tanpa mengganggu modul lain.

---

## 2. Pohon Direktori Lengkap & Penjelasan Fungsi

```text
d:\skripsi1/
├── .figma/                     # Konfigurasi runtime dan deployment platform Figma Make
├── docs/                       # Dokumentasi arsitektur dan sistem untuk skripsi
│   ├── PROJECT_STRUCTURE.md    # Penjelasan singkat struktur & tabel pencarian cepat
│   ├── ROLE_MATRIX.md          # Matriks pembagian hak akses (Owner vs Kasir vs Operator)
│   └── STRUKTUR_DAN_ALUR_SISTEM.md # Dokumen utama struktur & alur sistem (file ini)
├── public/                     # Aset statis publik
│   ├── .gitattributes          # Konfigurasi LFS packaging aset
│   └── favicon.png             # Ikon aplikasi TokoKu
├── src/                        # Kode sumber utama aplikasi (TypeScript + React)
│   ├── app/                    # Root inisialisasi aplikasi
│   │   └── App.tsx             # Pengatur navigasi/routing dinamis & pembungkus AppLayout
│   ├── components/             # Komponen bersama lintas fitur (Shared Components)
│   │   ├── layout/             # Komponen tata letak aplikasi
│   │   │   ├── AppLayout.tsx   # Shell utama (Sidebar, Topbar, Main Content, Footer)
│   │   │   ├── Sidebar.tsx     # Navigasi samping desktop & drawer mobile
│   │   │   └── Topbar.tsx      # Header atas, pencarian, notifikasi popover, profil
│   │   └── ui/                 # Komponen antarmuka atomik yang dapat digunakan ulang
│   │       ├── Icon.tsx        # Sistem 25 ikon vektor SVG mandiri
│   │       └── KpiCard.tsx     # Komponen kartu statistik metrik utama (KPI)
│   ├── features/               # Modul fungsional bisnis TokoKu:
│   │   ├── abc/                # MODUL ANALISIS ABC (Inti Algoritma Skripsi)
│   │   │   ├── components/     # AbcSummaryBanner.tsx, AbcTable.tsx
│   │   │   ├── constants/      # abcData.ts (dataset nilai pemakaian barang)
│   │   │   ├── pages/          # AbcPage.tsx (halaman tampilan analisis ABC)
│   │   │   └── utils/          # abcCalculation.ts (Fungsi murni algoritma Pareto)
│   │   ├── dashboard/          # MODUL DASHBOARD
│   │   │   ├── components/     # SalesChart.tsx, AbcDonutCard.tsx, TopProductsTable.tsx, CriticalStockTable.tsx
│   │   │   ├── constants/      # dashboardData.ts (sales mingguan, produk terlaris, stok kritis)
│   │   │   └── pages/          # DashboardPage.tsx
│   │   ├── finance/            # MODUL KEUANGAN
│   │   │   ├── components/     # FinanceSummaryCards.tsx, CashflowList.tsx
│   │   │   ├── constants/      # financeData.ts (data arus kas masuk & keluar)
│   │   │   └── pages/          # FinancePage.tsx
│   │   ├── inventory/          # MODUL BARANG & STOK (INVENTARIS)
│   │   │   ├── components/     # StockSummaryCards.tsx, StockTable.tsx
│   │   │   ├── constants/      # inventoryData.ts (katalog 156 SKU barang)
│   │   │   └── pages/          # InventoryPage.tsx
│   │   ├── materials/          # MODUL PEMAKAIAN BAHAN BAKU FOTOKOPI
│   │   │   ├── components/     # MaterialCard.tsx (kartu progress bar pemakaian)
│   │   │   ├── constants/      # materialData.ts (kertas HVS rim, tinta, toner, plastik)
│   │   │   └── pages/          # MaterialsPage.tsx
│   │   ├── pos/                # MODUL KASIR (POINT OF SALE)
│   │   │   ├── components/     # PosProductGrid.tsx, PosCart.tsx
│   │   │   ├── constants/      # posData.ts (barang cepat kasir)
│   │   │   └── pages/          # PosPage.tsx
│   │   ├── reports/            # MODUL PUSAT LAPORAN OPERASIONAL
│   │   │   ├── components/     # ReportCard.tsx (ekspor PDF/Excel)
│   │   │   ├── constants/      # reportData.ts (daftar jenis laporan)
│   │   │   └── pages/          # ReportsPage.tsx
│   │   └── users/              # MODUL PENGGUNA & HAK AKSES
│   │       ├── components/     # UserTable.tsx (tabel staf)
│   │       ├── constants/      # userData.ts (daftar peran staf)
│   │       └── pages/          # UsersPage.tsx
│   ├── styles/                 # Styling global
│   │   └── index.css           # Konfigurasi Tailwind CSS v4, Google Fonts, animasi status
│   ├── types/                  # Definisi TypeScript global
│   │   ├── icons.ts            # Tipe nama ikon (IconName)
│   │   └── navigation.ts       # Tipe label menu (MenuLabel) & konfigurasi menu
│   ├── utils/                  # Utilitas murni pembantu
│   │   └── format.ts           # Helper formatRupiah() dan formatNumber()
│   ├── App.tsx                 # Thin adapter re-export (menjaga kompatibilitas Figma Make)
│   ├── index.css               # Bridge forwarder ke styles/index.css
│   ├── main.tsx                # Entrypoint React DOM (render ke elemen #root)
│   └── vite-env.d.ts           # Definisi tipe client bundler Vite
├── .env.example                # Template konfigurasi variabel lingkungan
├── .gitignore                  # Berkas pengecualian Git
├── .mise.toml                  # Konfigurasi versi runtime Node 22 & pnpm 10
├── index.html                  # Berkas HTML shell Vite
├── package.json                # Metadata dependensi & script project
├── pnpm-lock.yaml              # Lockfile dependensi pnpm resmi
├── README.md                   # Dokumen utama petunjuk instalasi dan ringkasan project
├── tsconfig.json               # Konfigurasi TypeScript compiler & alias @
└── vite.config.ts              # Konfigurasi Vite 8 & Tailwind v4
```

---

## 3. Alur Kerja Aplikasi (Application Lifecycle & Routing Flow)

Aplikasi TokoKu berjalan sebagai **Single Page Application (SPA)** berbasis komponen React. Diagram di bawah mengilustrasikan siklus dari inisialisasi awal hingga navigasi modul:

```mermaid
flowchart TD
    A["Browser Mengakses index.html"] --> B["Vite Memuat src/main.tsx"]
    B --> C["Impor Styling: src/styles/index.css (Tailwind v4)"]
    B --> D["Mount Komponen Root: src/App.tsx -> src/app/App.tsx"]
    D --> E["Inisialisasi State: active = 'Dashboard' & searchQuery = ''"]
    E --> F["Render Layout Utama: src/components/layout/AppLayout.tsx"]
    F --> G["Sidebar Navigasi & Sticky Topbar"]
    F --> H{"Evaluasi State active"}
    H -->|"Dashboard"| I["features/dashboard/pages/DashboardPage.tsx"]
    H -->|"Kasir"| J["features/pos/pages/PosPage.tsx"]
    H -->|"Barang & Stok"| K["features/inventory/pages/InventoryPage.tsx"]
    H -->|"Pemakaian Bahan"| L["features/materials/pages/MaterialsPage.tsx"]
    H -->|"Analisis ABC"| M["features/abc/pages/AbcPage.tsx"]
    H -->|"Keuangan"| N["features/finance/pages/FinancePage.tsx"]
    H -->|"Laporan"| O["features/reports/pages/ReportsPage.tsx"]
    H -->|"Pengguna"| P["features/users/pages/UsersPage.tsx"]
    
    Q["Pengguna Mengklik Menu / Tombol Navigasi"] -->|"setActive(MenuLabel)"| H
```

---

## 4. Penjelasan Rinci Alur Sistem per Modul (Business Process Flow)

### 4.1. Alur Transaksi Kasir (POS - Point of Sale)
Modul Kasir dirancang untuk mempercepat proses pencatatan penjualan barang ATK dan layanan fotokopi harian.

```mermaid
sequenceDiagram
    autonumber
    actor Kasir
    participant POSGrid as PosProductGrid
    participant State as State Keranjang (Cart)
    participant POSCart as PosCart
    participant Printer as Cetak Struk

    Kasir->>POSGrid: Mencari barang via Search / Barcode Scanner
    Kasir->>POSGrid: Mengklik item produk (misal: Kertas HVS / Jasa Fotokopi)
    POSGrid->>State: onAddToCart(item) -> Tambah item / update qty (+1)
    State->>POSCart: Re-render daftar belanja
    POSCart->>POSCart: Hitung Subtotal = SUM(harga * qty)
    POSCart->>POSCart: Hitung PPN 11% = Subtotal * 0.11
    POSCart->>POSCart: Hitung Total Bayar = Subtotal + PPN
    Kasir->>POSCart: Menyesuaikan jumlah (+/- qty) jika diperlukan
    Kasir->>POSCart: Memilih metode pembayaran (Tunai / QRIS / Transfer)
    Kasir->>POSCart: Mengklik tombol "Selesaikan & Cetak Struk"
    POSCart->>Printer: Trigger status sukses & cetak nota transaksi #TRX-xxx
    POSCart->>State: Reset keranjang belanja ke kondisi awal
```

---

### 4.2. Alur Pengendalian Stok & Inventaris (Inventory Management)
Modul ini bertugas memastikan ketersediaan barang ATK dan bahan habis pakai fotokopi agar operasional toko tidak terhenti karena kehabisan barang.

```mermaid
flowchart TD
    A["Katalog Stok (156 SKU)"] --> B["Pemeriksaan Jumlah Sisa Stok vs Batas Minimum (min)"]
    B --> C{"Apakah Stok <= 0?"}
    C -->|"Ya"| D["Status: Habis (Badge Merah/Rose)"]
    C -->|"Tidak"| E{"Apakah Stok <= Batas Minimum (min)?"}
    E -->|"Ya"| F["Status: Menipis (Badge Kuning/Amber)"]
    E -->|"Tidak"| G["Status: Aman (Badge Hijau/Emerald)"]
    
    D --> H["Tampilkan di Widget Peringatan Stok Kritis di Dashboard"]
    F --> H
    H --> I["Aksi Kasir / Owner: Klik 'Restock Sekarang'"]
    I --> J["Pembuatan Purchase Order ke Supplier Langganan"]
```

---

### 4.3. Alur Pemakaian Bahan Baku (Materials Usage)
Toko fotokopi memiliki karakteristik khusus, yaitu mengonsumsi bahan baku mentah (kertas rim, tinta liter/ml, toner cartridge, dan lembar laminating) untuk menghasilkan produk jasa cetak.

1. **Pencatatan Stok Awal**: Setiap jenis bahan dicatat dalam satuan bakunya (misal: Kertas HVS A4 70gr: 50 rim).
2. **Kalkulasi Pemakaian Harian**: Operator mencatat jumlah bahan yang terpakai untuk pesanan cetak dan fotokopi harian.
3. **Penghitungan Persentase Terpakai**:
   $$\text{Persentase Terpakai (\%)} = \left(\frac{\text{Bahan Terpakai}}{\text{Stok Awal}}\right) \times 100$$
4. **Indikator Visual**:
   - Jika $\text{Persentase} \le 70\%$, progress bar berwarna **biru/aman**.
   - Jika $\text{Persentase} > 70\%$, progress bar otomatis berubah menjadi **merah/waspada**, menandakan bahan harus segera diisi ulang sebelum habis di tengah shift kerja.

---

### 4.4. Alur Algoritma Analisis ABC (Inti Penelitian Skripsi)
Modul Analisis ABC mengimplementasikan **Prinsip Pareto (Aturan 80/20)** untuk mengklasifikasikan persediaan berdasarkan nilai investasi tahunan (*Annual Monetary Value*).

File implementasi: `src/features/abc/utils/abcCalculation.ts`

```mermaid
flowchart TD
    Start["Mulai Perhitungan ABC"] --> Input["Input Data Mentah: Nama Barang & Nilai Pemakaian Tahunan (Volume x Harga Beli)"]
    Input --> Sort["Langkah 1: Urutkan Barang Secara Descending (Nilai Terbesar ke Terkecil)"]
    Sort --> SumTotal["Langkah 2: Hitung Total Nilai Investasi Keseluruhan (Total Value)"]
    SumTotal --> Loop["Langkah 3: Iterasi Setiap Barang & Hitung Akumulasi Nilai (Cumulative Value)"]
    Loop --> CalcCumPct["Hitung Persentase Kumulatif: (Cumulative Value / Total Value) * 100"]
    CalcCumPct --> Classify{"Evaluasi % Kumulatif"}
    
    Classify -->|"<= 70%"| ClassA["KELAS A (Prioritas Tinggi / High Value)<br>• Menghasilkan ~70% total omzet<br>• Jumlah item ~20% dari katalog<br>• Tindakan: Pengendalian ketat, review mingguan, safety stock teratur"]
    
    Classify -->|"> 70% dan <= 90%"| ClassB["KELAS B (Prioritas Sedang / Moderate Value)<br>• Menghasilkan ~20% total omzet<br>• Jumlah item ~30% dari katalog<br>• Tindakan: Pengendalian sedang, review bulanan, order berkala"]
    
    Classify -->|"> 90%"| ClassC["KELAS C (Prioritas Rendah / Low Value)<br>• Menghasilkan sisa ~10% total omzet<br>• Jumlah item ~50% dari katalog<br>• Tindakan: Pengendalian sederhana, pemesanan borongan 2-3 bulan sekali"]
    
    ClassA --> ResultTable["Tampilkan Hasil di Tabel Peringkat ABC & Diagram Donut Dashboard"]
    ClassB --> ResultTable
    ClassC --> ResultTable
```

---

### 4.5. Alur Keuangan & Arus Kas (Finance & Cash Flow)
Modul Keuangan menyajikan visibilitas kesehatan finansial operasional toko:
1. **Pemasukan (Cash Inflow)**: Berasal dari pendapatan kasir harian shift pagi/sore dan transaksi jasa percetakan banner/skripsi.
2. **Pengeluaran (Cash Outflow)**: Meliputi pembelian restock kertas HVS ke distributor, pembelian toner, serta biaya servis rutin mesin fotokopi.
3. **Agregasi Finansial**:
   $$\text{Estimasi Laba Bersih} = \text{Total Pemasukan} - \text{Total Pengeluaran}$$
   $$\text{Margin Operasional (\%)} = \left(\frac{\text{Laba Bersih}}{\text{Total Pemasukan}}\right) \times 100$$
4. Setiap mutasi kas dicatat dengan kode transaksi (`KAS-xx`), keterangan, nominal, serta stempel waktu.

---

### 4.6. Alur Pelaporan & Ekspor Data (Reports & Export)
1. Modul Laporan mengelompokkan 4 jenis rekapitulasi utama:
   - *Laporan Penjualan Harian*: Rincian nota transaksi per kasir.
   - *Laporan Laba Rugi Komprehensif*: Margin laba kotor dan laba bersih bulanan.
   - *Laporan Perputaran Stok & ABC*: Klasifikasi stok masuk, keluar, dan peringkat Pareto.
   - *Laporan Pemakaian Bahan Fotokopi*: Log konsumsi rim kertas dan botol tinta.
2. Setiap laporan dapat diunduh langsung dalam 2 format standar industri:
   - **PDF**: Siap dicetak untuk arsip fisik dan rapat operasional.
   - **Excel (.xlsx)**: Untuk pengolahan data lanjutan atau audit akuntansi.

---

### 4.7. Alur Manajemen Pengguna & Pembagian Peran (Role-Based Access)
Sistem TokoKu membagi hak akses ke dalam 3 hierarki peran (*Role Matrix*):

```mermaid
flowchart LR
    Owner["Pemilik Toko (Super Admin)"] -->|Akses Penuh| All["Seluruh Modul: Dashboard, Kasir, Stok, Bahan, ABC, Keuangan, Laporan, Pengguna"]
    Cashier["Kasir Shift Pagi/Sore"] -->|Akses Terbatas| CashierScope["Kasir POS, Cek Ketersediaan Stok, Laporan Shift Harian"]
    Operator["Operator Fotokopi"] -->|Akses Teknis| OperatorScope["Input Pemakaian Bahan Baku, Cek Sisa Kertas/Toner, Antrean Cetak"]
```

---

## 5. Ringkasan Poin Kunci untuk Presentasi Sidang Skripsi

Jika ditanya oleh Dosen Penguji saat sidang skripsi:

| Pertanyaan Umum Penguji | Jawaban Berdasarkan Arsitektur Project |
| :--- | :--- |
| **"Mengapa tidak menyatukan semua kode seperti file template awal?"** | Menggunakan arsitektur monolitik (1 file ribuan baris) melanggar prinsip *Clean Code* dan *Separation of Concerns*. Dengan memisahkan ke dalam `src/features/*`, kode menjadi modular, mudah di-*maintenance*, mudah diuji (*testable*), dan siap disambungkan ke backend API di masa depan. |
| **"Di mana saya bisa melihat implementasi rumus Analisis ABC?"** | Buka file `src/features/abc/utils/abcCalculation.ts`. Di sana terdapat fungsi murni `calculateAbcClassification()` yang menerima input nilai tahunan, mengurutkan secara descending, menghitung persentase kumulatif, dan menetapkan kelas A (<=70%), B (70-90%), dan C (>90%). |
| **"Bagaimana sistem menjaga konsistensi format mata uang?"** | Menggunakan fungsi terpusat `formatRupiah()` di `src/utils/format.ts`. Semua tabel di POS, stok, dan ABC memanggil fungsi yang sama, sehingga tidak ada duplikasi kode `toLocaleString()`. |
| **"Apakah pembagian peran sudah diatur?"** | Sudah dirancang di `src/features/users/` dan didokumentasikan secara rinci pada `docs/ROLE_MATRIX.md`. |
