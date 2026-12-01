import type { AppState, Item, PublicItem, Sale, User } from "@/types/domain";
import { getDateOnly, toLocalDateString } from "@/utils/date";

/**
 * Strips costPrice from Item so cashier components never receive cost data.
 */
export function toPublicItem(item: Item): PublicItem {
  const { costPrice: _costPrice, ...publicFields } = item;
  return publicFields;
}

/**
 * Role-safe item list for Cashier UI (contains no costPrice).
 */
export function selectPublicItemsForCashier(state: AppState): PublicItem[] {
  return state.items.map(toPublicItem);
}

/**
 * Role-safe sale list for Cashier UI: returns ONLY the logged-in cashier's own sales from today.
 */
export function selectCashierTodaySales(
  state: AppState,
  cashierId: string,
  referenceDate: Date = new Date(),
): Sale[] {
  const today = toLocalDateString(referenceDate);
  return state.sales.filter(
    (sale) => sale.cashierId === cashierId && getDateOnly(sale.date) === today,
  );
}

export function selectCurrentUser(state: AppState): User | null {
  if (!state.currentUserId) return null;
  return state.users.find((u) => u.id === state.currentUserId && u.active) ?? null;
}

export function selectCriticalItemCount(state: AppState): number {
  return state.items.filter((item) => item.stock <= item.minStock).length;
}
