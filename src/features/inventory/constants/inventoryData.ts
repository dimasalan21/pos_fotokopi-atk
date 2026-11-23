export interface StockItem {
  sku: string;
  name: string;
  cat: string;
  buy: number;
  sell: number;
  stock: string;
  status: "Aman" | "Menipis" | "Habis";
}

export const stockList: readonly StockItem[] = [
  {
    sku: "ATK-001",
    name: "Kertas HVS A4 80gr PaperOne",
    cat: "Kertas",
    buy: 48000,
    sell: 60000,
    stock: "24 rim",
    status: "Aman",
  },
  {
    sku: "ATK-002",
    name: "Kertas HVS F4 70gr Sinar Dunia",
    cat: "Kertas",
    buy: 42000,
    sell: 52000,
    stock: "3 rim",
    status: "Menipis",
  },
  {
    sku: "TNR-010",
    name: "Toner Canon 325 Hitam",
    cat: "Toner",
    buy: 180000,
    sell: 235000,
    stock: "1 pcs",
    status: "Menipis",
  },
  {
    sku: "MAP-005",
    name: "Map Plastik Business Biru",
    cat: "ATK",
    buy: 2500,
    sell: 4000,
    stock: "0 pcs",
    status: "Habis",
  },
  {
    sku: "STP-003",
    name: "Isi Staples Kangaro No. 10",
    cat: "ATK",
    buy: 3000,
    sell: 5000,
    stock: "2 box",
    status: "Menipis",
  },
  {
    sku: "TNT-001",
    name: "Tinta Epson 003 Black Original",
    cat: "Toner",
    buy: 55000,
    sell: 70000,
    stock: "12 btl",
    status: "Aman",
  },
  {
    sku: "JSA-001",
    name: "Jasa Fotokopi A4 B/W",
    cat: "Jasa",
    buy: 100,
    sell: 250,
    stock: "Tersedia",
    status: "Aman",
  },
] as const;
