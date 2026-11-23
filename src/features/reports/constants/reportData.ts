import type { IconName } from "@/types/icons";

export interface ReportTypeItem {
  title: string;
  desc: string;
  icon: IconName;
}

export const reportTypes: readonly ReportTypeItem[] = [
  {
    title: "Laporan Penjualan Harian",
    desc: "Rincian transaksi nota kasir per kasir dan produk",
    icon: "file",
  },
  {
    title: "Laporan Laba Rugi Komprehensif",
    desc: "Margin keuntungan kotor dan bersih bulanan",
    icon: "chart",
  },
  {
    title: "Laporan Perputaran Stok & ABC",
    desc: "Daftar stok masuk, keluar, dan klasifikasi ABC",
    icon: "box",
  },
  {
    title: "Laporan Pemakaian Bahan Fotokopi",
    desc: "Kalkulasi pemakaian rim kertas dan volume tinta",
    icon: "layers",
  },
] as const;
