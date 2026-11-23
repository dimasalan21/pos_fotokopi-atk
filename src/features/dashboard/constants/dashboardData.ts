export interface SaleRecord {
  day: string;
  value: number;
  amount: string;
  count: number;
  isPeak?: boolean;
}

export interface TopProduct {
  name: string;
  category: string;
  sold: number;
  value: string;
  tone: "blue" | "violet" | "amber" | "emerald";
  stock: string;
}

export interface CriticalStockItem {
  name: string;
  stock: string;
  min: string;
  status: "Menipis" | "Habis";
  category: string;
}

export const sales: readonly SaleRecord[] = [
  { day: "Sen", value: 44, amount: "Rp 880.000", count: 32 },
  { day: "Sel", value: 59, amount: "Rp 1.180.000", count: 47 },
  { day: "Rab", value: 48, amount: "Rp 960.000", count: 39 },
  { day: "Kam", value: 75, amount: "Rp 1.500.000", count: 62 },
  { day: "Jum", value: 61, amount: "Rp 1.220.000", count: 54 },
  { day: "Sab", value: 92, amount: "Rp 1.840.000", count: 78, isPeak: true },
  { day: "Min", value: 70, amount: "Rp 1.400.000", count: 59 },
] as const;

export const topProducts: readonly TopProduct[] = [
  {
    name: "Kertas HVS A4 80gr",
    category: "ATK",
    sold: 128,
    value: "Rp 7.680.000",
    tone: "blue",
    stock: "24 rim",
  },
  {
    name: "Fotokopi A4",
    category: "Jasa",
    sold: 96,
    value: "Rp 4.800.000",
    tone: "violet",
    stock: "Siap Pakai",
  },
  {
    name: "Tinta Epson 003",
    category: "ATK",
    sold: 54,
    value: "Rp 3.780.000",
    tone: "amber",
    stock: "12 btl",
  },
  {
    name: "Print Warna",
    category: "Jasa",
    sold: 47,
    value: "Rp 2.350.000",
    tone: "emerald",
    stock: "Siap Pakai",
  },
] as const;

export const criticalStock: readonly CriticalStockItem[] = [
  {
    name: "Kertas HVS F4 70gr",
    stock: "3 rim",
    min: "10 rim",
    status: "Menipis",
    category: "Kertas",
  },
  { name: "Toner Canon 325", stock: "1 pcs", min: "4 pcs", status: "Menipis", category: "Toner" },
  { name: "Map Plastik Biru", stock: "0 pcs", min: "20 pcs", status: "Habis", category: "ATK" },
  { name: "Isi Staples No. 10", stock: "2 box", min: "8 box", status: "Menipis", category: "ATK" },
] as const;
