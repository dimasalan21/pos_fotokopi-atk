# Matriks Peran dan Hak Akses Pengguna (Role Matrix)

Dokumen ini menjelaskan matriks hak akses (_Access Control List_) pada sistem **TokoKu ATK & Fotokopi** berdasarkan implementasi antarmuka saat ini dan spesifikasi kebutuhan operasional toko.

---

## 1. Daftar Peran Pengguna (User Roles)

| Peran                          | Pengguna Contoh               | Tanggung Jawab Operasional                                                                                      |
| :----------------------------- | :---------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| **Pemilik Toko (Super Admin)** | Andi Setiawan                 | Pemilik usaha; memiliki akses penuh terhadap seluruh data keuangan, analisis bisnis, stok, dan pengaturan staf. |
| **Kasir Shift Pagi / Sore**    | Budi Pratama / Deni Kurniawan | Melayani transaksi penjualan ATK, input pesanan fotokopi/print, dan penerimaan pembayaran di meja kasir.        |
| **Operator Fotokopi & Desain** | Siti Rahma                    | Bertanggung jawab atas pengerjaan jasa cetak, penjilidan, laminating, serta pencatatan pemakaian bahan baku.    |

---

## 2. Matriks Akses Menu & Fitur

| Modul / Fitur                           | Lokasi Kode               |    Pemilik Toko (Owner)    |     Kasir (Cashier)      |     Operator Fotokopi     |
| :-------------------------------------- | :------------------------ | :------------------------: | :----------------------: | :-----------------------: |
| **Dashboard (Ringkasan Bisnis)**        | `src/features/dashboard/` |          ✅ Penuh          | 👁️ Terbatas (tanpa laba) |            ❌             |
| **Kasir (POS Transaksi & Cetak Struk)** | `src/features/pos/`       |          ✅ Penuh          |         ✅ Penuh         |    👁️ Lihat transaksi     |
| **Barang & Stok (Inventaris)**          | `src/features/inventory/` |  ✅ Penuh (Edit + Tambah)  |       👁️ Cek stok        |        👁️ Cek stok        |
| **Pemakaian Bahan Baku**                | `src/features/materials/` |          ✅ Penuh          |    👁️ Cek sisa bahan     | ✅ Input pemakaian harian |
| **Analisis ABC (Prioritas Stok)**       | `src/features/abc/`       |          ✅ Penuh          |            ❌            |            ❌             |
| **Keuangan & Arus Kas**                 | `src/features/finance/`   |          ✅ Penuh          |            ❌            |            ❌             |
| **Laporan & Rekapitulasi**              | `src/features/reports/`   | ✅ Penuh (Unduh Excel/PDF) | 👁️ Laporan shift harian  |            ❌             |
| **Pengguna & Staf**                     | `src/features/users/`     |   ✅ Kelola staf & akses   |            ❌            |            ❌             |

_Keterangan:_

- ✅ **Penuh**: Dapat melihat, menambah, mengubah, dan mengekspor data.
- 👁️ **Terbatas / Cek**: Hanya dapat membaca informasi terkait operasional yang relevan.
- ❌ **Tidak Ada Akses**: Menu disembunyikan / dibatasi untuk menjaga kerahasiaan data usaha.
