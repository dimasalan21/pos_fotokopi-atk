export interface AbcRawItem {
  id: string;
  name: string;
  annualValue: number;
}

export interface AbcClassifiedItem {
  rank: number;
  name: string;
  cls: "A" | "B" | "C";
  value: string;
  cumPct: string;
  rec: string;
}

export const rawAbcItems: readonly AbcRawItem[] = [
  { id: "1", name: "Kertas HVS A4 80gr", annualValue: 45600000 },
  { id: "2", name: "Toner Canon IR 2520", annualValue: 28500000 },
  { id: "3", name: "Kertas HVS F4 70gr", annualValue: 14200000 },
  { id: "4", name: "Tinta Epson 003 Color", annualValue: 9800000 },
  { id: "5", name: "Plastik Jilid & Kawat", annualValue: 6400000 },
  { id: "6", name: "Map & Amplop Coklat", annualValue: 3100000 },
  { id: "7", name: "Pen & Correction Tape", annualValue: 1800000 },
] as const;

export const defaultAbcItems: readonly AbcClassifiedItem[] = [
  {
    rank: 1,
    name: "Kertas HVS A4 80gr",
    cls: "A",
    value: "Rp 45.600.000",
    cumPct: "42%",
    rec: "Kontrol harian, safety stock ketat",
  },
  {
    rank: 2,
    name: "Toner Canon IR 2520",
    cls: "A",
    value: "Rp 28.500.000",
    cumPct: "68%",
    rec: "Supplier kontrak berkala",
  },
  {
    rank: 3,
    name: "Kertas HVS F4 70gr",
    cls: "A",
    value: "Rp 14.200.000",
    cumPct: "71%",
    rec: "Order mingguan otomatis",
  },
  {
    rank: 4,
    name: "Tinta Epson 003 Color",
    cls: "B",
    value: "Rp 9.800.000",
    cumPct: "80%",
    rec: "Review bulanan normal",
  },
  {
    rank: 5,
    name: "Plastik Jilid & Kawat",
    cls: "B",
    value: "Rp 6.400.000",
    cumPct: "86%",
    rec: "Pemesanan bi-weekly",
  },
  {
    rank: 6,
    name: "Map & Amplop Coklat",
    cls: "C",
    value: "Rp 3.100.000",
    cumPct: "94%",
    rec: "Pemesanan borongan 2 bulan",
  },
  {
    rank: 7,
    name: "Pen & Correction Tape",
    cls: "C",
    value: "Rp 1.800.000",
    cumPct: "100%",
    rec: "Pemesanan minimum berkala",
  },
] as const;
