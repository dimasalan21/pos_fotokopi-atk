export interface TransactionItem {
  id: string;
  desc: string;
  type: "in" | "out";
  amount: string;
  time: string;
}

export const transactions: readonly TransactionItem[] = [
  {
    id: "KAS-01",
    desc: "Pendapatan Kasir Shift Pagi",
    type: "in",
    amount: "Rp 850.000",
    time: "12:30",
  },
  {
    id: "KAS-02",
    desc: "Pembelian Kertas HVS Restock",
    type: "out",
    amount: "Rp 480.000",
    time: "10:15",
  },
  {
    id: "KAS-03",
    desc: "Jasa Cetak Banner & Skripsi",
    type: "in",
    amount: "Rp 400.000",
    time: "09:40",
  },
  {
    id: "KAS-04",
    desc: "Servis Rutin Mesin Fotokopi IR 2520",
    type: "out",
    amount: "Rp 250.000",
    time: "Kemarin",
  },
] as const;
