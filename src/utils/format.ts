/**
 * Helper utility functions for formatting currency, numbers, and base-unit stock.
 */
import type { Item } from "@/types/domain";

export function formatRupiah(amount: number): string {
  const rounded = Math.round(amount);
  const abs = Math.abs(rounded).toLocaleString("id-ID");
  return rounded < 0 ? `-Rp ${abs}` : `Rp ${abs}`;
}

export function formatNumber(val: number): string {
  return val.toLocaleString("id-ID");
}

/**
 * Formats integer base-unit stock with optional pack breakdown (e.g. "32 rim 120 lembar").
 */
export function formatStock(
  stock: number,
  unit: string,
  packSize?: number,
  packUnit?: string,
): string {
  if (!packSize || !packUnit || packSize <= 1) {
    return `${formatNumber(stock)} ${unit}`;
  }
  const sign = stock < 0 ? "-" : "";
  const abs = Math.abs(stock);
  const packs = Math.floor(abs / packSize);
  const remainder = abs % packSize;

  if (packs === 0) {
    return `${sign}${formatNumber(remainder)} ${unit}`;
  }
  if (remainder === 0) {
    return `${sign}${formatNumber(packs)} ${packUnit}`;
  }
  return `${sign}${formatNumber(packs)} ${packUnit} ${formatNumber(remainder)} ${unit}`;
}

export function getStockStatus(item: Pick<Item, "stock" | "minStock">): "Aman" | "Menipis" | "Habis" {
  if (item.stock <= 0) return "Habis";
  if (item.stock <= item.minStock) return "Menipis";
  return "Aman";
}
