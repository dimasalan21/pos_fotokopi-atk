import type { IconName } from "./icons";

export interface MenuItem {
  readonly label: MenuLabel;
  readonly icon: IconName;
  readonly badge?: number;
}

export const menu: readonly MenuItem[] = [
  { label: "Dashboard", icon: "grid" },
  { label: "Kasir", icon: "cart" },
  { label: "Barang & Stok", icon: "box", badge: 5 },
  { label: "Pemakaian Bahan", icon: "layers" },
  { label: "Analisis ABC", icon: "chart" },
  { label: "Keuangan", icon: "wallet" },
  { label: "Laporan", icon: "file" },
  { label: "Pengguna", icon: "users" },
] as const;

export type MenuLabel =
  | "Dashboard"
  | "Kasir"
  | "Barang & Stok"
  | "Pemakaian Bahan"
  | "Analisis ABC"
  | "Keuangan"
  | "Laporan"
  | "Pengguna";
