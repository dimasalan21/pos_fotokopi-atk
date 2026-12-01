import type {
  AppState,
  ExpenseCategory,
  Item,
  KmeansSnapshot,
  Sale,
  SaleLine,
  ServiceMaterial,
  StockMovement,
  UserRole,
} from "@/types/domain";

export type AppAction =
  | { type: "AUTH_LOGIN"; payload: { userId: string } }
  | { type: "AUTH_LOGOUT" }
  | {
      type: "POS_COMPLETE_SALE";
      payload: {
        saleId: string;
        date: string;
        cashierId: string;
        lines: SaleLine[];
        discount: number;
        cashReceived: number;
      };
    }
  | {
      type: "SALE_VOID";
      payload: {
        saleId: string;
        reason: string;
        actorId: string;
        actorRole: UserRole;
        voidedAt: string;
        todayDate: string;
      };
    }
  | {
      type: "ITEM_ADD";
      payload: {
        item: Omit<Item, "stock">;
        initialStock: number;
        date: string;
        movementId: string;
        purchaseRefId: string;
      };
    }
  | {
      type: "ITEM_UPDATE";
      payload: {
        id: string;
        patch: Partial<
          Pick<Item, "sku" | "name" | "category" | "type" | "unit" | "packSize" | "packUnit" | "sellPrice" | "minStock">
        >;
      };
    }
  | {
      type: "PURCHASE_RECORD";
      payload: {
        purchaseId: string;
        date: string;
        supplier: string;
        rows: {
          itemId: string;
          qtyBaseUnits: number;
          lineTotalCost: number;
        }[];
      };
    }
  | {
      type: "OPNAME_SUBMIT";
      payload: {
        opnameId: string;
        date: string;
        entries: {
          itemId: string;
          physicalStock: number;
          note?: string;
        }[];
      };
    }
  | {
      type: "MATERIAL_MANUAL_USAGE";
      payload: {
        usageId: string;
        itemId: string;
        qty: number;
        date: string;
        note: string;
      };
    }
  | {
      type: "SERVICE_UPDATE_CONVERSION";
      payload: {
        serviceId: string;
        materials: ServiceMaterial[];
        wastePct: number;
      };
    }
  | {
      type: "MACHINE_COUNTER_ADD";
      payload: {
        id: string;
        date: string;
        machineName: string;
        value: number;
      };
    }
  | {
      type: "EXPENSE_ADD";
      payload: {
        id: string;
        date: string;
        category: ExpenseCategory;
        amount: number;
        note: string;
      };
    }
  | {
      type: "KMEANS_SAVE_SNAPSHOT";
      payload: {
        snapshot: KmeansSnapshot;
      };
    }
  | {
      type: "USER_ADD_CASHIER";
      payload: {
        id: string;
        name: string;
        username: string;
      };
    }
  | {
      type: "USER_TOGGLE_ACTIVE";
      payload: {
        userId: string;
      };
    }
  | {
      type: "RESET_DEMO_DATA";
      payload: {
        nextState: AppState;
        preserveUserId: string | null;
      };
    };

function applyMovementDeltas(items: Item[], newMovements: StockMovement[]): Item[] {
  if (newMovements.length === 0) return items;
  const deltaMap = new Map<string, number>();
  for (const m of newMovements) {
    deltaMap.set(m.itemId, (deltaMap.get(m.itemId) ?? 0) + m.qty);
  }
  return items.map((item) => {
    const delta = deltaMap.get(item.id);
    return delta ? { ...item, stock: item.stock + delta } : item;
  });
}

/**
 * Pure reducer: contains no Date.now(), Math.random(), or ID generation.
 */
export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "AUTH_LOGIN": {
      const user = state.users.find((u) => u.id === action.payload.userId && u.active);
      if (!user) return state;
      return { ...state, currentUserId: user.id };
    }

    case "AUTH_LOGOUT": {
      return { ...state, currentUserId: null };
    }

    case "POS_COMPLETE_SALE": {
      const { saleId, date, cashierId, lines, discount, cashReceived } = action.payload;
      if (lines.length === 0) return state;

      // Aggregate requested goods quantity in base units per itemId
      const requestedGoodsQty = new Map<string, number>();
      for (const line of lines) {
        if (line.kind === "goods") {
          const qtyBase = Math.round(line.qty * line.unitMultiplier);
          requestedGoodsQty.set(line.refId, (requestedGoodsQty.get(line.refId) ?? 0) + qtyBase);
        }
      }

      // Block overselling goods beyond available stock
      for (const [itemId, needed] of requestedGoodsQty.entries()) {
        const item = state.items.find((i) => i.id === itemId);
        if (!item || needed <= 0 || item.stock < needed) {
          return state;
        }
      }

      const subtotal = lines.reduce((sum, l) => sum + Math.round(l.lineTotal), 0);
      const safeDiscount = Math.max(0, Math.min(subtotal, Math.round(discount)));
      const total = subtotal - safeDiscount;
      if (total < 0 || cashReceived < total) return state;

      const change = cashReceived - total;
      const newMovements: StockMovement[] = [];
      let mvIdx = 1;

      for (const line of lines) {
        if (line.kind === "goods") {
          const item = state.items.find((i) => i.id === line.refId);
          if (!item) continue;
          const qtyBase = Math.round(line.qty * line.unitMultiplier);
          newMovements.push({
            id: `${saleId}-M${mvIdx++}`,
            itemId: item.id,
            date,
            reason: "sale",
            qty: -qtyBase,
            unitCost: item.costPrice,
            refId: saleId,
            note: `Penjualan ${line.name}`,
          });
        } else {
          const service = state.services.find((s) => s.id === line.refId);
          if (!service) continue;
          const wasteMultiplier = 1 + service.wastePct / 100;
          for (const mat of service.materials) {
            const matItem = state.items.find((i) => i.id === mat.itemId);
            if (!matItem) continue;
            const consumed = Math.round(line.qty * mat.qtyPerUnit * wasteMultiplier);
            if (consumed <= 0) continue;
            newMovements.push({
              id: `${saleId}-M${mvIdx++}`,
              itemId: matItem.id,
              date,
              reason: "service_usage",
              qty: -consumed,
              unitCost: matItem.costPrice,
              refId: saleId,
              note: `Pemakaian jasa ${service.name} (${line.qty} ${service.unit})`,
            });
          }
        }
      }

      const newSale: Sale = {
        id: saleId,
        date,
        cashierId,
        lines,
        subtotal,
        discount: safeDiscount,
        total,
        cashReceived: Math.round(cashReceived),
        change,
        status: "paid",
      };

      return {
        ...state,
        sales: [newSale, ...state.sales],
        movements: [...newMovements, ...state.movements],
        items: applyMovementDeltas(state.items, newMovements),
      };
    }

    case "SALE_VOID": {
      const { saleId, reason, actorId, actorRole, voidedAt, todayDate } = action.payload;
      const trimmedReason = reason.trim();
      if (!trimmedReason) return state;

      const targetSale = state.sales.find((s) => s.id === saleId);
      if (!targetSale || targetSale.status === "void") return state;

      // Cashier may void only their own sales from the same day; owner may void any sale
      if (actorRole === "cashier") {
        if (targetSale.cashierId !== actorId || targetSale.date.slice(0, 10) !== todayDate) {
          return state;
        }
      }

      const origMovements = state.movements.filter(
        (m) => m.refId === saleId && (m.reason === "sale" || m.reason === "service_usage"),
      );

      const reversalMovements: StockMovement[] = origMovements.map((m, idx) => ({
        id: `${saleId}-REV${idx + 1}`,
        itemId: m.itemId,
        date: voidedAt,
        reason: "void_reversal",
        qty: -m.qty,
        unitCost: m.unitCost,
        refId: saleId,
        note: `Pembatalan ${saleId}: ${trimmedReason}`,
      }));

      return {
        ...state,
        sales: state.sales.map((s) =>
          s.id === saleId
            ? {
                ...s,
                status: "void",
                voidReason: trimmedReason,
                voidedAt,
                voidedBy: actorId,
              }
            : s,
        ),
        movements: [...reversalMovements, ...state.movements],
        items: applyMovementDeltas(state.items, reversalMovements),
      };
    }

    case "ITEM_ADD": {
      const { item, initialStock, date, movementId, purchaseRefId } = action.payload;
      const cleanInitialStock = Math.max(0, Math.round(initialStock));
      const newItem: Item = { ...item, stock: cleanInitialStock };
      const newMovements: StockMovement[] =
        cleanInitialStock > 0
          ? [
              {
                id: movementId,
                itemId: item.id,
                date,
                reason: "purchase",
                qty: cleanInitialStock,
                unitCost: item.costPrice,
                refId: purchaseRefId,
                note: "Stok awal barang baru",
              },
            ]
          : [];

      return {
        ...state,
        items: [...state.items, newItem],
        movements: [...newMovements, ...state.movements],
      };
    }

    case "ITEM_UPDATE": {
      const { id, patch } = action.payload;
      return {
        ...state,
        items: state.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      };
    }

    case "PURCHASE_RECORD": {
      const { purchaseId, date, supplier, rows } = action.payload;
      if (rows.length === 0) return state;

      const newMovements: StockMovement[] = [];
      const updatedCosts = new Map<string, number>();

      rows.forEach((row, idx) => {
        const qty = Math.round(row.qtyBaseUnits);
        const lineTotal = Math.round(row.lineTotalCost);
        if (qty <= 0 || lineTotal < 0) return;

        const item = state.items.find((i) => i.id === row.itemId);
        if (!item) return;

        const unitCost = lineTotal / qty;
        const currentCost = updatedCosts.get(item.id) ?? item.costPrice;
        // Calculate running stock across duplicate rows in same purchase if any
        const priorAdded = newMovements
          .filter((m) => m.itemId === item.id)
          .reduce((s, m) => s + m.qty, 0);
        const currentStock = item.stock + priorAdded;

        const nextCost =
          currentStock > 0
            ? (currentStock * currentCost + lineTotal) / (currentStock + qty)
            : unitCost;

        updatedCosts.set(item.id, nextCost);
        newMovements.push({
          id: `${purchaseId}-P${idx + 1}`,
          itemId: item.id,
          date,
          reason: "purchase",
          qty,
          unitCost,
          refId: purchaseId,
          supplier,
          note: `Pembelian dari ${supplier}`,
        });
      });

      if (newMovements.length === 0) return state;

      const itemsWithNewCost = state.items.map((item) => {
        const newCost = updatedCosts.get(item.id);
        return newCost !== undefined ? { ...item, costPrice: newCost } : item;
      });

      return {
        ...state,
        items: applyMovementDeltas(itemsWithNewCost, newMovements),
        movements: [...newMovements, ...state.movements],
      };
    }

    case "OPNAME_SUBMIT": {
      const { opnameId, date, entries } = action.payload;
      const newMovements: StockMovement[] = [];

      entries.forEach((entry, idx) => {
        const item = state.items.find((i) => i.id === entry.itemId);
        if (!item) return;
        const targetStock = Math.round(entry.physicalStock);
        const diff = targetStock - item.stock;
        if (diff === 0) return;

        newMovements.push({
          id: `${opnameId}-A${idx + 1}`,
          itemId: item.id,
          date,
          reason: "adjustment",
          qty: diff,
          unitCost: item.costPrice,
          refId: opnameId,
          note: entry.note?.trim() || "Penyesuaian stok opname",
        });
      });

      if (newMovements.length === 0) return state;

      return {
        ...state,
        movements: [...newMovements, ...state.movements],
        items: applyMovementDeltas(state.items, newMovements),
      };
    }

    case "MATERIAL_MANUAL_USAGE": {
      const { usageId, itemId, qty, date, note } = action.payload;
      const cleanQty = Math.round(qty);
      if (cleanQty <= 0) return state;
      const item = state.items.find((i) => i.id === itemId);
      if (!item) return state;

      const mv: StockMovement = {
        id: `${usageId}-U1`,
        itemId: item.id,
        date,
        reason: "manual_usage",
        qty: -cleanQty,
        unitCost: item.costPrice,
        refId: usageId,
        note: note.trim() || "Pemakaian manual / bahan rusak",
      };

      return {
        ...state,
        movements: [mv, ...state.movements],
        items: applyMovementDeltas(state.items, [mv]),
      };
    }

    case "SERVICE_UPDATE_CONVERSION": {
      const { serviceId, materials, wastePct } = action.payload;
      return {
        ...state,
        services: state.services.map((s) =>
          s.id === serviceId ? { ...s, materials, wastePct: Math.max(0, wastePct) } : s,
        ),
      };
    }

    case "MACHINE_COUNTER_ADD": {
      return {
        ...state,
        machineCounters: [action.payload, ...state.machineCounters],
      };
    }

    case "EXPENSE_ADD": {
      return {
        ...state,
        expenses: [
          {
            ...action.payload,
            amount: Math.max(0, Math.round(action.payload.amount)),
          },
          ...state.expenses,
        ],
      };
    }

    case "KMEANS_SAVE_SNAPSHOT": {
      return {
        ...state,
        kmeansSnapshots: [action.payload.snapshot, ...state.kmeansSnapshots],
      };
    }

    case "USER_ADD_CASHIER": {
      const { id, name, username } = action.payload;
      const exists = state.users.some(
        (u) => u.username.toLowerCase() === username.trim().toLowerCase(),
      );
      if (exists || !name.trim() || !username.trim()) return state;

      return {
        ...state,
        users: [
          ...state.users,
          {
            id,
            name: name.trim(),
            username: username.trim().toLowerCase(),
            role: "cashier",
            active: true,
          },
        ],
      };
    }

    case "USER_TOGGLE_ACTIVE": {
      const { userId } = action.payload;
      const target = state.users.find((u) => u.id === userId);
      if (!target || target.role === "owner") return state;

      return {
        ...state,
        users: state.users.map((u) => (u.id === userId ? { ...u, active: !u.active } : u)),
      };
    }

    case "RESET_DEMO_DATA": {
      const { nextState, preserveUserId } = action.payload;
      const validPreserved = preserveUserId
        ? nextState.users.find((u) => u.id === preserveUserId && u.active)?.id ?? null
        : null;
      return {
        ...nextState,
        currentUserId: validPreserved,
      };
    }

    default:
      return state;
  }
}
