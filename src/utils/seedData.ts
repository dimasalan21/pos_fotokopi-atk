import { createSeedUsers } from "@/features/auth/constants/demoAccounts";
import { verifyStockConsistency } from "@/store/stockConsistency";
import type {
  AppState,
  Expense,
  Item,
  MachineCounter,
  Sale,
  SaleLine,
  Service,
  StockMovement,
} from "@/types/domain";
import { DEFAULT_SEED } from "@/utils/constants";
import { getRelativeLocalDate, getRelativeLocalDateTime } from "@/utils/date";
import { mulberry32 } from "@/utils/prng";

/**
 * Generates deterministic demo data relative to `referenceDate` (defaults to current day).
 * Includes:
 * - 30 items (goods, material, both) with integer base units
 * - 10 photocopy/print/binding/laminating services with material conversions
 * - Opening stock purchase movements + 30 days of Pareto-skewed sales + today's sales
 * - Verified item.stock === sum(movements.qty) consistency
 */
export function createSeedState(
  referenceDate: Date = new Date(),
  seed: number = DEFAULT_SEED,
): AppState {
  const rng = mulberry32(seed);
  const users = createSeedUsers();

  // Base item catalog (30 items: 6 both, 8 material, 16 goods)
  const itemTemplates: (Omit<Item, "stock"> & { openingQty: number })[] = [
    // --- BOTH (sold in POS & consumed by services) ---
    {
      id: "itm-hvs-a4-70",
      sku: "KRT-001",
      name: "Kertas HVS A4 70gr PaperOne",
      category: "Kertas",
      type: "both",
      unit: "lembar",
      packSize: 500,
      packUnit: "rim",
      costPrice: 88, // Rp 44.000 / 500 lembar
      sellPrice: 110, // Rp 55.000 / rim
      minStock: 5000, // 10 rim
      openingQty: 40000, // 80 rim
    },
    {
      id: "itm-hvs-a4-80",
      sku: "KRT-002",
      name: "Kertas HVS A4 80gr Sinar Dunia",
      category: "Kertas",
      type: "both",
      unit: "lembar",
      packSize: 500,
      packUnit: "rim",
      costPrice: 96, // Rp 48.000 / rim
      sellPrice: 120, // Rp 60.000 / rim
      minStock: 4000, // 8 rim
      openingQty: 25000, // 50 rim
    },
    {
      id: "itm-hvs-f4-70",
      sku: "KRT-003",
      name: "Kertas HVS F4 70gr Sinar Dunia",
      category: "Kertas",
      type: "both",
      unit: "lembar",
      packSize: 500,
      packUnit: "rim",
      costPrice: 92, // Rp 46.000 / rim
      sellPrice: 116, // Rp 58.000 / rim
      minStock: 5000, // 10 rim
      openingQty: 18000, // 36 rim
    },
    {
      id: "itm-hvs-a3-80",
      sku: "KRT-004",
      name: "Kertas HVS A3 80gr PaperOne",
      category: "Kertas",
      type: "both",
      unit: "lembar",
      packSize: 500,
      packUnit: "rim",
      costPrice: 190, // Rp 95.000 / rim
      sellPrice: 240, // Rp 120.000 / rim
      minStock: 1000, // 2 rim
      openingQty: 4500, // 9 rim
    },
    {
      id: "itm-foto-a4",
      sku: "KRT-005",
      name: "Kertas Foto Glossy A4 210gr",
      category: "Kertas",
      type: "both",
      unit: "lembar",
      packSize: 20,
      packUnit: "pack",
      costPrice: 1100, // Rp 22.000 / pack
      sellPrice: 1500, // Rp 30.000 / pack
      minStock: 60,
      openingQty: 400,
    },
    {
      id: "itm-cover-buf",
      sku: "KRT-006",
      name: "Kertas Buffalo / Cover Jilid A4",
      category: "Kertas",
      type: "both",
      unit: "lembar",
      packSize: 100,
      packUnit: "pack",
      costPrice: 350, // Rp 35.000 / pack
      sellPrice: 500, // Rp 50.000 / pack
      minStock: 150,
      openingQty: 800,
    },

    // --- MATERIAL (consumed by services & manual usage) ---
    {
      id: "itm-toner-ir",
      sku: "BHN-001",
      name: "Toner Mesin Fotokopi Canon IR",
      category: "Toner & Tinta",
      type: "material",
      unit: "halaman setara",
      packSize: 12000,
      packUnit: "cartridge",
      costPrice: 15, // Rp 180.000 / 12.000 halaman
      sellPrice: 0,
      minStock: 12000, // 1 cartridge
      openingQty: 48000, // 4 cartridge
    },
    {
      id: "itm-toner-lj",
      sku: "BHN-002",
      name: "Toner LaserJet Hitam 85A",
      category: "Toner & Tinta",
      type: "material",
      unit: "halaman setara",
      packSize: 2500,
      packUnit: "cartridge",
      costPrice: 44, // Rp 110.000 / 2.500 halaman
      sellPrice: 0,
      minStock: 2500, // 1 cartridge
      openingQty: 12500, // 5 cartridge
    },
    {
      id: "itm-tinta-bk",
      sku: "BHN-003",
      name: "Tinta Printer Inkjet Hitam 003",
      category: "Toner & Tinta",
      type: "material",
      unit: "halaman setara",
      packSize: 4500,
      packUnit: "btl",
      costPrice: 14, // Rp 63.000 / 4.500 halaman
      sellPrice: 0,
      minStock: 4500,
      openingQty: 18000, // 4 btl
    },
    {
      id: "itm-tinta-cmy",
      sku: "BHN-004",
      name: "Tinta Printer Inkjet Warna CMY",
      category: "Toner & Tinta",
      type: "material",
      unit: "halaman setara",
      packSize: 6000,
      packUnit: "set",
      costPrice: 30, // Rp 180.000 / 6.000 halaman
      sellPrice: 0,
      minStock: 6000,
      openingQty: 18000, // 3 set
    },
    {
      id: "itm-lam-a4",
      sku: "BHN-005",
      name: "Plastik Laminating A4 100mic",
      category: "Jilid & Laminating",
      type: "material",
      unit: "lembar",
      packSize: 100,
      packUnit: "pack",
      costPrice: 650,
      sellPrice: 0,
      minStock: 100,
      openingQty: 600,
    },
    {
      id: "itm-lam-f4",
      sku: "BHN-006",
      name: "Plastik Laminating F4 100mic",
      category: "Jilid & Laminating",
      type: "material",
      unit: "lembar",
      packSize: 100,
      packUnit: "pack",
      costPrice: 750,
      sellPrice: 0,
      minStock: 100,
      openingQty: 400,
    },
    {
      id: "itm-spiral",
      sku: "BHN-007",
      name: "Kawat Spiral Jilid 12mm",
      category: "Jilid & Laminating",
      type: "material",
      unit: "pcs",
      packSize: 50,
      packUnit: "box",
      costPrice: 2200,
      sellPrice: 0,
      minStock: 30,
      openingQty: 200,
    },
    {
      id: "itm-mika",
      sku: "BHN-008",
      name: "Mika Jilid Transparan A4",
      category: "Jilid & Laminating",
      type: "material",
      unit: "lembar",
      packSize: 100,
      packUnit: "pack",
      costPrice: 400,
      sellPrice: 0,
      minStock: 100,
      openingQty: 700,
    },

    // --- GOODS (sold directly as ATK merchandise) ---
    {
      id: "itm-pen-std",
      sku: "ATK-001",
      name: "Bolpoin Standard AE7 Hitam",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 1800,
      sellPrice: 3000,
      minStock: 36,
      openingQty: 240,
    },
    {
      id: "itm-pen-gel",
      sku: "ATK-002",
      name: "Bolpoin Gel Kenko 0.5mm",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 3200,
      sellPrice: 5000,
      minStock: 24,
      openingQty: 140,
    },
    {
      id: "itm-pensil-2b",
      sku: "ATK-003",
      name: "Pensil 2B Faber-Castell",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 3500,
      sellPrice: 5500,
      minStock: 24,
      openingQty: 120,
    },
    {
      id: "itm-hapus",
      sku: "ATK-004",
      name: "Penghapus Karet Faber-Castell",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 2000,
      sellPrice: 3500,
      minStock: 20,
      openingQty: 100,
    },
    {
      id: "itm-penggaris",
      sku: "ATK-005",
      name: "Penggaris Mika 30cm Butterfly",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 2500,
      sellPrice: 4000,
      minStock: 15,
      openingQty: 70,
    },
    {
      id: "itm-spidol",
      sku: "ATK-006",
      name: "Spidol Whiteboard Snowman BG-12",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 6500,
      sellPrice: 9500,
      minStock: 12,
      openingQty: 75,
    },
    {
      id: "itm-tipex",
      sku: "ATK-007",
      name: "Correction Tape Joyko CT-522",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 5500,
      sellPrice: 8500,
      minStock: 12,
      openingQty: 80,
    },
    {
      id: "itm-map-plastik",
      sku: "ATK-008",
      name: "Map Plastik Business File Biru",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 2400,
      sellPrice: 4000,
      minStock: 20,
      openingQty: 30, // Intentionally runs low/out for critical stock alert
    },
    {
      id: "itm-map-snel",
      sku: "ATK-009",
      name: "Map Kertas Snelhecter Folio",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 1200,
      sellPrice: 2500,
      minStock: 30,
      openingQty: 150,
    },
    {
      id: "itm-amplop-pth",
      sku: "ATK-010",
      name: "Amplop Putih Polos No. 90",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 300,
      sellPrice: 500,
      minStock: 100,
      openingQty: 500,
    },
    {
      id: "itm-amplop-ckl",
      sku: "ATK-011",
      name: "Amplop Coklat Folio Tali",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 1500,
      sellPrice: 2500,
      minStock: 40,
      openingQty: 200,
    },
    {
      id: "itm-buku-tulis",
      sku: "ATK-012",
      name: "Buku Tulis Sinar Dunia 38 Lbr",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 3200,
      sellPrice: 5000,
      minStock: 30,
      openingQty: 180,
    },
    {
      id: "itm-sticky",
      sku: "ATK-013",
      name: "Sticky Notes 3x3 Kuning",
      category: "ATK",
      type: "goods",
      unit: "pack",
      costPrice: 4500,
      sellPrice: 7500,
      minStock: 10,
      openingQty: 50,
    },
    {
      id: "itm-lem",
      sku: "ATK-014",
      name: "Lem Kertas Stick UHU 8gr",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 6000,
      sellPrice: 9000,
      minStock: 10,
      openingQty: 45,
    },
    {
      id: "itm-gunting",
      sku: "ATK-015",
      name: "Gunting Sedang Joyko SC-838",
      category: "ATK",
      type: "goods",
      unit: "pcs",
      costPrice: 8000,
      sellPrice: 12000,
      minStock: 8,
      openingQty: 28,
    },
    {
      id: "itm-staples",
      sku: "ATK-016",
      name: "Isi Staples Kangaro No. 10",
      category: "ATK",
      type: "goods",
      unit: "box",
      costPrice: 2800,
      sellPrice: 4500,
      minStock: 12,
      openingQty: 14, // Intentionally drops to Menipis
    },
  ];

  const services: Service[] = [
    {
      id: "srv-fc-a4",
      name: "Fotokopi A4 Hitam Putih",
      price: 250,
      unit: "lembar",
      wastePct: 2,
      materials: [
        { itemId: "itm-hvs-a4-70", qtyPerUnit: 1, yieldNote: "1 lembar HVS A4 per sisi" },
        { itemId: "itm-toner-ir", qtyPerUnit: 1, yieldNote: "Yield 12.000 hal/cartridge" },
      ],
    },
    {
      id: "srv-fc-f4",
      name: "Fotokopi F4 Hitam Putih",
      price: 300,
      unit: "lembar",
      wastePct: 2,
      materials: [
        { itemId: "itm-hvs-f4-70", qtyPerUnit: 1, yieldNote: "1 lembar HVS F4 per sisi" },
        { itemId: "itm-toner-ir", qtyPerUnit: 1, yieldNote: "Yield 12.000 hal/cartridge" },
      ],
    },
    {
      id: "srv-fc-bb",
      name: "Fotokopi A4 Bolak-Balik",
      price: 400,
      unit: "lembar",
      wastePct: 3,
      materials: [
        { itemId: "itm-hvs-a4-70", qtyPerUnit: 1, yieldNote: "1 lembar HVS A4 (2 sisi)" },
        { itemId: "itm-toner-ir", qtyPerUnit: 2, yieldNote: "2 sisi toner per lembar" },
      ],
    },
    {
      id: "srv-prt-bw",
      name: "Print Hitam Putih A4",
      price: 500,
      unit: "lembar",
      wastePct: 2,
      materials: [
        { itemId: "itm-hvs-a4-80", qtyPerUnit: 1, yieldNote: "1 lembar HVS A4 80gr" },
        { itemId: "itm-toner-lj", qtyPerUnit: 1, yieldNote: "Yield 2.500 hal/cartridge" },
      ],
    },
    {
      id: "srv-prt-clr",
      name: "Print Warna A4",
      price: 1500,
      unit: "lembar",
      wastePct: 3,
      materials: [
        { itemId: "itm-hvs-a4-80", qtyPerUnit: 1, yieldNote: "1 lembar HVS A4 80gr" },
        { itemId: "itm-tinta-bk", qtyPerUnit: 1, yieldNote: "Yield 4.500 hal/botol" },
        { itemId: "itm-tinta-cmy", qtyPerUnit: 1, yieldNote: "Yield 6.000 hal/set" },
      ],
    },
    {
      id: "srv-prt-foto",
      name: "Print Foto Glossy A4",
      price: 5000,
      unit: "lembar",
      wastePct: 4,
      materials: [
        { itemId: "itm-foto-a4", qtyPerUnit: 1, yieldNote: "1 lembar kertas foto A4" },
        { itemId: "itm-tinta-bk", qtyPerUnit: 1, yieldNote: "Tinta hitam pekat" },
        { itemId: "itm-tinta-cmy", qtyPerUnit: 2, yieldNote: "2x konsumsi tinta warna penuh" },
      ],
    },
    {
      id: "srv-prt-a3",
      name: "Print A3 Hitam Putih",
      price: 1500,
      unit: "lembar",
      wastePct: 3,
      materials: [
        { itemId: "itm-hvs-a3-80", qtyPerUnit: 1, yieldNote: "1 lembar HVS A3 80gr" },
        { itemId: "itm-toner-ir", qtyPerUnit: 2, yieldNote: "Area cetak A3 = 2x A4" },
      ],
    },
    {
      id: "srv-jilid-lkb",
      name: "Jilid Lakban & Mika A4",
      price: 4000,
      unit: "jilid",
      wastePct: 2,
      materials: [
        { itemId: "itm-mika", qtyPerUnit: 1, yieldNote: "1 lembar mika sampul" },
        { itemId: "itm-cover-buf", qtyPerUnit: 1, yieldNote: "1 lembar kertas cover" },
      ],
    },
    {
      id: "srv-jilid-spr",
      name: "Jilid Spiral Kawat",
      price: 10000,
      unit: "jilid",
      wastePct: 2,
      materials: [
        { itemId: "itm-spiral", qtyPerUnit: 1, yieldNote: "1 pcs kawat spiral" },
        { itemId: "itm-mika", qtyPerUnit: 1, yieldNote: "1 lembar mika sampul" },
        { itemId: "itm-cover-buf", qtyPerUnit: 1, yieldNote: "1 lembar kertas cover" },
      ],
    },
    {
      id: "srv-lam-a4",
      name: "Laminating A4",
      price: 4000,
      unit: "lembar",
      wastePct: 3,
      materials: [{ itemId: "itm-lam-a4", qtyPerUnit: 1, yieldNote: "1 lembar plastik laminating" }],
    },
  ];

  // Track running stock in a mutable map while building opening + 30-day ledger
  const stockMap = new Map<string, number>();
  const itemById = new Map<string, Omit<Item, "stock">>();
  const movements: StockMovement[] = [];

  const openingDate = getRelativeLocalDateTime(referenceDate, -30, 8, 0);
  itemTemplates.forEach((tpl, idx) => {
    const { openingQty, ...baseItem } = tpl;
    itemById.set(baseItem.id, baseItem);
    stockMap.set(baseItem.id, openingQty);
    movements.push({
      id: `MV-INIT-${String(idx + 1).padStart(3, "0")}`,
      itemId: baseItem.id,
      date: openingDate,
      reason: "purchase",
      qty: openingQty,
      unitCost: baseItem.costPrice,
      refId: "PO-INIT-001",
      supplier: "PT Distributor ATK Nusantara",
      note: "Stok awal periode demo",
    });
  });

  // Helper to append a sale cleanly and keep stock consistent
  const sales: Sale[] = [];
  let saleSeq = 1;

  interface DraftLine {
    kind: "goods" | "service";
    refId: string;
    qty: number;
    sellByPack?: boolean;
  }

  function recordSeedSale(
    dayOffset: number,
    hour: number,
    minute: number,
    cashierId: string,
    draftLines: DraftLine[],
    discount = 0,
    voidInfo?: { reason: string; actorId: string },
  ) {
    const saleId = `TRX-${String(saleSeq++).padStart(4, "0")}`;
    const saleDate = getRelativeLocalDateTime(referenceDate, dayOffset, hour, minute);

    const lines: SaleLine[] = [];
    const createdMovements: StockMovement[] = [];
    let mvSeq = 1;

    for (const d of draftLines) {
      if (d.kind === "goods") {
        const item = itemById.get(d.refId);
        if (!item) continue;
        const unitMultiplier = d.sellByPack && item.packSize ? item.packSize : 1;
        const baseNeeded = d.qty * unitMultiplier;
        const available = stockMap.get(item.id) ?? 0;
        if (available < baseNeeded) continue;

        const unitPrice = Math.round(item.sellPrice * unitMultiplier);
        const lineTotal = Math.round(d.qty * unitPrice);
        const unitLabel = d.sellByPack && item.packUnit ? item.packUnit : item.unit;

        lines.push({
          kind: "goods",
          refId: item.id,
          name: item.name,
          unit: unitLabel,
          qty: d.qty,
          unitMultiplier,
          unitPrice,
          lineTotal,
        });

        stockMap.set(item.id, available - baseNeeded);
        createdMovements.push({
          id: `${saleId}-M${mvSeq++}`,
          itemId: item.id,
          date: saleDate,
          reason: "sale",
          qty: -baseNeeded,
          unitCost: item.costPrice,
          refId: saleId,
          note: `Penjualan ${item.name}`,
        });
      } else {
        const srv = services.find((s) => s.id === d.refId);
        if (!srv) continue;
        const lineTotal = Math.round(d.qty * srv.price);
        lines.push({
          kind: "service",
          refId: srv.id,
          name: srv.name,
          unit: srv.unit,
          qty: d.qty,
          unitMultiplier: 1,
          unitPrice: srv.price,
          lineTotal,
        });

        const wasteMul = 1 + srv.wastePct / 100;
        for (const mat of srv.materials) {
          const matItem = itemById.get(mat.itemId);
          if (!matItem) continue;
          const consumed = Math.round(d.qty * mat.qtyPerUnit * wasteMul);
          if (consumed <= 0) continue;
          stockMap.set(matItem.id, (stockMap.get(matItem.id) ?? 0) - consumed);
          createdMovements.push({
            id: `${saleId}-M${mvSeq++}`,
            itemId: matItem.id,
            date: saleDate,
            reason: "service_usage",
            qty: -consumed,
            unitCost: matItem.costPrice,
            refId: saleId,
            note: `Pemakaian jasa ${srv.name} (${d.qty} ${srv.unit})`,
          });
        }
      }
    }

    if (lines.length === 0) return;

    const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
    const safeDiscount = Math.min(subtotal, Math.max(0, discount));
    const total = subtotal - safeDiscount;
    const cashReceived = Math.ceil(total / 5000) * 5000 || total;
    const change = cashReceived - total;

    const sale: Sale = {
      id: saleId,
      date: saleDate,
      cashierId,
      lines,
      subtotal,
      discount: safeDiscount,
      total,
      cashReceived,
      change,
      status: voidInfo ? "void" : "paid",
      ...(voidInfo
        ? {
            voidReason: voidInfo.reason,
            voidedAt: getRelativeLocalDateTime(referenceDate, dayOffset, hour, Math.min(59, minute + 12)),
            voidedBy: voidInfo.actorId,
          }
        : {}),
    };

    movements.push(...createdMovements);

    if (voidInfo) {
      createdMovements.forEach((m, idx) => {
        stockMap.set(m.itemId, (stockMap.get(m.itemId) ?? 0) - m.qty);
        movements.push({
          id: `${saleId}-REV${idx + 1}`,
          itemId: m.itemId,
          date: sale.voidedAt!,
          reason: "void_reversal",
          qty: -m.qty,
          unitCost: m.unitCost,
          refId: saleId,
          note: `Pembatalan ${saleId}: ${voidInfo.reason}`,
        });
      });
    }

    sales.push(sale);
  }

  // Pareto-weighted demo sales over days -29..-1 (high-volume A items, moderate B, low C)
  const cashierIds = ["usr-cashier-1", "usr-cashier-2"];
  for (let dayOffset = -29; dayOffset <= -1; dayOffset++) {
    const txCount = 4 + Math.floor(rng() * 3); // 4..6 transactions/day
    for (let t = 0; t < txCount; t++) {
      const hour = 8 + Math.floor(rng() * 10);
      const minute = Math.floor(rng() * 50);
      const cashierId = cashierIds[Math.floor(rng() * cashierIds.length)];
      const basket: DraftLine[] = [];

      // High-frequency A-class drivers: Fotokopi A4, Print BW, HVS A4 rim, Print Warna
      const roll = rng();
      if (roll < 0.72) {
        basket.push({
          kind: "service",
          refId: "srv-fc-a4",
          qty: 20 + Math.floor(rng() * 90),
        });
      }
      if (rng() < 0.48) {
        basket.push({
          kind: "service",
          refId: "srv-prt-bw",
          qty: 10 + Math.floor(rng() * 45),
        });
      }
      if (rng() < 0.35) {
        basket.push({
          kind: "goods",
          refId: "itm-hvs-a4-70",
          qty: 1 + (rng() < 0.25 ? 1 : 0),
          sellByPack: true,
        });
      }
      if (rng() < 0.28) {
        basket.push({
          kind: "service",
          refId: "srv-fc-f4",
          qty: 15 + Math.floor(rng() * 50),
        });
      }

      // Moderate B-class drivers
      if (rng() < 0.24) {
        basket.push({
          kind: "service",
          refId: "srv-prt-clr",
          qty: 4 + Math.floor(rng() * 18),
        });
      }
      if (rng() < 0.18) {
        basket.push({
          kind: "goods",
          refId: "itm-hvs-a4-80",
          qty: 1,
          sellByPack: true,
        });
      }
      if (rng() < 0.2) {
        basket.push({
          kind: "service",
          refId: "srv-jilid-lkb",
          qty: 1 + Math.floor(rng() * 4),
        });
      }
      if (rng() < 0.14) {
        basket.push({
          kind: "service",
          refId: "srv-lam-a4",
          qty: 1 + Math.floor(rng() * 5),
        });
      }
      if (rng() < 0.14) {
        basket.push({
          kind: "service",
          refId: "srv-jilid-spr",
          qty: 1 + Math.floor(rng() * 2),
        });
      }
      if (rng() < 0.22) {
        basket.push({
          kind: "goods",
          refId: "itm-pen-std",
          qty: 2 + Math.floor(rng() * 6),
        });
      }
      if (rng() < 0.15) {
        basket.push({
          kind: "goods",
          refId: "itm-buku-tulis",
          qty: 2 + Math.floor(rng() * 5),
        });
      }

      // Low-frequency C-class ATK items
      const lowRoll = rng();
      if (lowRoll < 0.12) {
        basket.push({ kind: "goods", refId: "itm-spidol", qty: 1 + Math.floor(rng() * 2) });
      } else if (lowRoll < 0.22) {
        basket.push({ kind: "goods", refId: "itm-tipex", qty: 1 + Math.floor(rng() * 2) });
      } else if (lowRoll < 0.31) {
        basket.push({ kind: "goods", refId: "itm-pen-gel", qty: 1 + Math.floor(rng() * 3) });
      } else if (lowRoll < 0.39) {
        basket.push({ kind: "goods", refId: "itm-pensil-2b", qty: 1 + Math.floor(rng() * 3) });
      } else if (lowRoll < 0.46) {
        basket.push({ kind: "goods", refId: "itm-map-snel", qty: 2 + Math.floor(rng() * 4) });
      } else if (lowRoll < 0.52) {
        basket.push({ kind: "goods", refId: "itm-amplop-ckl", qty: 2 + Math.floor(rng() * 5) });
      } else if (lowRoll < 0.57) {
        basket.push({ kind: "goods", refId: "itm-sticky", qty: 1 + Math.floor(rng() * 2) });
      } else if (lowRoll < 0.61) {
        basket.push({ kind: "goods", refId: "itm-hapus", qty: 1 + Math.floor(rng() * 3) });
      } else if (lowRoll < 0.65) {
        basket.push({ kind: "goods", refId: "itm-penggaris", qty: 1 + Math.floor(rng() * 2) });
      } else if (lowRoll < 0.68) {
        basket.push({ kind: "goods", refId: "itm-lem", qty: 1 });
      } else if (lowRoll < 0.71) {
        basket.push({ kind: "goods", refId: "itm-gunting", qty: 1 });
      } else if (lowRoll < 0.75) {
        basket.push({ kind: "goods", refId: "itm-amplop-pth", qty: 5 + Math.floor(rng() * 10) });
      }

      if (basket.length === 0) {
        basket.push({ kind: "service", refId: "srv-fc-a4", qty: 15 });
      }

      recordSeedSale(dayOffset, hour, minute, cashierId, basket);
    }
  }

  // Bring Map Plastik Business File to 0 (Habis) and Isi Staples to Menipis via deterministic sales
  recordSeedSale(-4, 14, 15, "usr-cashier-1", [
    { kind: "goods", refId: "itm-map-plastik", qty: 30 },
    { kind: "goods", refId: "itm-staples", qty: 8 },
  ]);

  // Seed one historical voided transaction for void log visibility
  recordSeedSale(
    -3,
    11,
    10,
    "usr-cashier-2",
    [
      { kind: "goods", refId: "itm-buku-tulis", qty: 5 },
      { kind: "service", refId: "srv-fc-a4", qty: 40 },
    ],
    0,
    { reason: "Pelanggan salah jumlah cetak", actorId: "usr-cashier-2" },
  );

  // Today's sales (dayOffset = 0) for both cashiers so "today" is never empty and same-day void works
  recordSeedSale(0, 8, 25, "usr-cashier-1", [
    { kind: "service", refId: "srv-fc-a4", qty: 65 },
    { kind: "service", refId: "srv-jilid-lkb", qty: 2 },
    { kind: "goods", refId: "itm-pen-std", qty: 3 },
  ]);
  recordSeedSale(0, 9, 40, "usr-cashier-1", [
    { kind: "goods", refId: "itm-hvs-a4-80", qty: 1, sellByPack: true },
    { kind: "service", refId: "srv-prt-clr", qty: 12 },
  ]);
  recordSeedSale(0, 10, 15, "usr-cashier-2", [
    { kind: "service", refId: "srv-prt-bw", qty: 35 },
    { kind: "service", refId: "srv-lam-a4", qty: 4 },
  ]);
  recordSeedSale(0, 11, 5, "usr-cashier-2", [
    { kind: "goods", refId: "itm-spidol", qty: 2 },
    { kind: "goods", refId: "itm-tipex", qty: 2 },
    { kind: "service", refId: "srv-fc-bb", qty: 30 },
  ]);

  // Manual material usage records (paper jam / damaged sheets)
  const manualUsageSamples = [
    {
      id: "USG-SEED-001",
      itemId: "itm-hvs-a4-70",
      qty: 35,
      dayOffset: -8,
      hour: 15,
      note: "Kertas macet (paper jam) mesin fotokopi",
    },
    {
      id: "USG-SEED-002",
      itemId: "itm-hvs-f4-70",
      qty: 18,
      dayOffset: -3,
      hour: 16,
      note: "Hasil cetak buram / tes drum mesin",
    },
    {
      id: "USG-SEED-003",
      itemId: "itm-lam-a4",
      qty: 4,
      dayOffset: -1,
      hour: 13,
      note: "Plastik laminating terlipat saat pemanasan",
    },
  ];
  for (const u of manualUsageSamples) {
    const item = itemById.get(u.itemId);
    if (!item) continue;
    stockMap.set(u.itemId, (stockMap.get(u.itemId) ?? 0) - u.qty);
    movements.push({
      id: `${u.id}-U1`,
      itemId: u.itemId,
      date: getRelativeLocalDateTime(referenceDate, u.dayOffset, u.hour, 20),
      reason: "manual_usage",
      qty: -u.qty,
      unitCost: item.costPrice,
      refId: u.id,
      note: u.note,
    });
  }

  // Finalize items with derived stock
  const items: Item[] = itemTemplates.map(({ openingQty: _ignored, ...base }) => ({
    ...base,
    stock: stockMap.get(base.id) ?? 0,
  }));

  // Seed operating expenses
  const expenses: Expense[] = [
    {
      id: "EXP-001",
      date: getRelativeLocalDate(referenceDate, -25),
      category: "Sewa",
      amount: 1500000,
      note: "Sewa kios bulan berjalan",
    },
    {
      id: "EXP-002",
      date: getRelativeLocalDate(referenceDate, -14),
      category: "Listrik",
      amount: 420000,
      note: "Token listrik mesin fotokopi & toko",
    },
    {
      id: "EXP-003",
      date: getRelativeLocalDate(referenceDate, -7),
      category: "Servis Mesin",
      amount: 250000,
      note: "Pembersihan drum & roller Canon IR",
    },
    {
      id: "EXP-004",
      date: getRelativeLocalDate(referenceDate, -2),
      category: "Gaji",
      amount: 1800000,
      note: "Uang makan & insentif kasir",
    },
  ];

  // Seed machine counters
  const machineCounters: MachineCounter[] = [
    {
      id: "CNT-001",
      date: getRelativeLocalDate(referenceDate, -30),
      machineName: "Canon IR 2520",
      value: 142000,
    },
    {
      id: "CNT-002",
      date: getRelativeLocalDate(referenceDate, -15),
      machineName: "Canon IR 2520",
      value: 144650,
    },
    {
      id: "CNT-003",
      date: getRelativeLocalDate(referenceDate, 0),
      machineName: "Canon IR 2520",
      value: 147320,
    },
  ];

  // Sort sales & movements newest first for display convenience
  sales.sort((a, b) => b.date.localeCompare(a.date));
  movements.sort((a, b) => b.date.localeCompare(a.date));

  const consistencyErrors = verifyStockConsistency(items, movements);
  if (consistencyErrors.length > 0) {
    throw new Error(
      `Seed stock consistency check failed: ${consistencyErrors.map((e) => e.itemName).join(", ")}`,
    );
  }

  return {
    currentUserId: null,
    users,
    items,
    services,
    movements,
    sales,
    expenses,
    machineCounters,
    kmeansSnapshots: [],
  };
}
