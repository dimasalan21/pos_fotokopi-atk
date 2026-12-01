/**
 * Core domain models for TokoKu ATK & Fotokopi interactive prototype.
 * All data lives in memory (React Context + useReducer) and resets on reload.
 */

export type UserRole = "owner" | "cashier";

export interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  active: boolean;
}

export type ItemType = "goods" | "material" | "both";

export interface Item {
  id: string;
  sku: string;
  name: string;
  category: string;
  type: ItemType;
  /** Smallest base stock unit (e.g., "lembar", "halaman setara", "pcs", "box"). */
  unit: string;
  /** Optional pack conversion in base units (e.g., 500 for 1 rim, or pageYield for toner). */
  packSize?: number;
  /** Label for pack unit (e.g., "rim", "cartridge", "btl", "pack"). */
  packUnit?: string;
  /** Weighted moving average cost per base unit (may be fractional). */
  costPrice: number;
  /** Cash selling price per base unit in integer rupiah. */
  sellPrice: number;
  /** Current stock in integer base units; derived from sum of StockMovement.qty. */
  stock: number;
  /** Minimum stock threshold in integer base units. */
  minStock: number;
}

/** Cashier-safe item projection that omits costPrice entirely. */
export type PublicItem = Omit<Item, "costPrice">;

export interface ServiceMaterial {
  itemId: string;
  /** Base units consumed per 1 unit of service (e.g., 1 sheet or 1 page-equivalent). */
  qtyPerUnit: number;
  /** Optional human-readable page yield or conversion note. */
  yieldNote?: string;
}

export interface Service {
  id: string;
  name: string;
  /** Selling price per service unit in integer rupiah. */
  price: number;
  unit: string;
  materials: ServiceMaterial[];
  /**
   * Waste allowance stored as a percentage (e.g., 2 means 2%).
   * Applied as multiplier (1 + wastePct / 100) when calculating material usage.
   */
  wastePct: number;
}

export type MovementReason =
  | "purchase"
  | "sale"
  | "service_usage"
  | "manual_usage"
  | "adjustment"
  | "void_reversal";

export interface StockMovement {
  id: string;
  itemId: string;
  /** ISO date-time string (local relative offset in seed data). */
  date: string;
  reason: MovementReason;
  /** Signed integer quantity in base units. */
  qty: number;
  /** Cost per base unit at the time of movement (may be fractional). */
  unitCost: number;
  /** Reference ID (saleId, purchaseId, opnameId, or manual usage id). */
  refId: string;
  note?: string;
  supplier?: string;
}

export interface SaleLine {
  kind: "goods" | "service";
  refId: string;
  name: string;
  unit: string;
  /** Quantity in the sold unit (or number of packs when unitMultiplier > 1). */
  qty: number;
  /** 1 for base unit/service, or Item.packSize when selling a pack. */
  unitMultiplier: number;
  /** Integer rupiah price per sold unit. */
  unitPrice: number;
  /** Integer rupiah line total = Math.round(qty * unitPrice). */
  lineTotal: number;
}

export interface Sale {
  id: string;
  date: string;
  cashierId: string;
  lines: SaleLine[];
  subtotal: number;
  discount: number;
  total: number;
  cashReceived: number;
  change: number;
  status: "paid" | "void";
  voidReason?: string;
  voidedAt?: string;
  voidedBy?: string;
}

export type ExpenseCategory = "Listrik" | "Sewa" | "Gaji" | "Servis Mesin" | "Lainnya";

export interface Expense {
  id: string;
  date: string;
  category: ExpenseCategory;
  amount: number;
  note: string;
}

export interface MachineCounter {
  id: string;
  date: string;
  machineName: string;
  value: number;
}

export interface KmeansResultRow {
  itemId: string;
  itemName: string;
  usageValue: number;
  frequency: number;
  normUsageValue: number;
  normFrequency: number;
  clusterIndex: number;
  cls: string;
  rank: number;
  recommendation: string;
}

export interface KmeansSnapshot {
  id: string;
  createdAt: string;
  startDate: string;
  endDate: string;
  k: number;
  features: string[];
  seed: number;
  silhouetteScore: number;
  inertiaByK: { k: number; inertia: number }[];
  results: KmeansResultRow[];
  singleItemClassANote: boolean;
}

export interface AppState {
  currentUserId: string | null;
  users: User[];
  items: Item[];
  services: Service[];
  movements: StockMovement[];
  sales: Sale[];
  expenses: Expense[];
  machineCounters: MachineCounter[];
  kmeansSnapshots: KmeansSnapshot[];
}
