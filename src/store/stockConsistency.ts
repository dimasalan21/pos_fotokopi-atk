import type { Item, StockMovement } from "@/types/domain";

export interface StockMismatch {
  itemId: string;
  itemName: string;
  itemStock: number;
  movementSum: number;
}

/**
 * Verifies that every item's derived stock equals the signed sum of all its StockMovements.
 * Returns an empty array when all items are consistent.
 */
export function verifyStockConsistency(
  items: readonly Item[],
  movements: readonly StockMovement[],
): StockMismatch[] {
  const sumByItem = new Map<string, number>();
  for (const m of movements) {
    sumByItem.set(m.itemId, (sumByItem.get(m.itemId) ?? 0) + m.qty);
  }

  const mismatches: StockMismatch[] = [];
  for (const item of items) {
    const movementSum = sumByItem.get(item.id) ?? 0;
    if (item.stock !== movementSum) {
      mismatches.push({
        itemId: item.id,
        itemName: item.name,
        itemStock: item.stock,
        movementSum,
      });
    }
  }
  return mismatches;
}
