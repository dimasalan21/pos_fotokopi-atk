import type { IconName } from "./icons";
import type { UserRole } from "./domain";

export type MenuLabel =
  | "Dashboard"
  | "Kasir"
  | "Barang & Stok"
  | "Pemakaian Bahan"
  | "Klasifikasi ABC"
  | "Keuangan"
  | "Laporan"
  | "Pengguna"
  | "Riwayat Transaksi";

export interface MenuItem {
  readonly label: MenuLabel;
  readonly icon: IconName;
}

export const OWNER_MENU: readonly MenuItem[] = [
  { label: "Dashboard", icon: "grid" },
  { label: "Kasir", icon: "cart" },
  { label: "Barang & Stok", icon: "box" },
  { label: "Pemakaian Bahan", icon: "layers" },
  { label: "Klasifikasi ABC", icon: "chart" },
  { label: "Keuangan", icon: "wallet" },
  { label: "Laporan", icon: "file" },
  { label: "Pengguna", icon: "users" },
] as const;

export const CASHIER_MENU: readonly MenuItem[] = [
  { label: "Kasir", icon: "cart" },
  { label: "Barang & Stok", icon: "box" },
  { label: "Riwayat Transaksi", icon: "history" },
] as const;

export function getMenuForRole(role: UserRole): readonly MenuItem[] {
  return role === "owner" ? OWNER_MENU : CASHIER_MENU;
}

export function getLandingPageForRole(role: UserRole): MenuLabel {
  return role === "owner" ? "Dashboard" : "Kasir";
}

export function isMenuAllowedForRole(label: MenuLabel, role: UserRole): boolean {
  if (role === "owner") {
    return (
      OWNER_MENU.some((item) => item.label === label) || label === "Riwayat Transaksi"
    );
  }
  return CASHIER_MENU.some((item) => item.label === label);
}
