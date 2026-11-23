export interface PosProductItem {
  id: number;
  name: string;
  price: number;
  cat: string;
}

export const quickItems: readonly PosProductItem[] = [
  { id: 1, name: "Kertas HVS A4 80gr", price: 60000, cat: "Kertas" },
  { id: 2, name: "Fotokopi A4 (1 Sisi)", price: 250, cat: "Jasa" },
  { id: 3, name: "Print Warna Glossy", price: 3500, cat: "Jasa" },
  { id: 4, name: "Jilid Spiral Kawat", price: 8000, cat: "Jasa" },
  { id: 5, name: "Tinta Epson 003 Hitam", price: 70000, cat: "ATK" },
  { id: 6, name: "Map Plastik Business File", price: 4000, cat: "ATK" },
  { id: 7, name: "Bolpoin Standard 0.5", price: 3000, cat: "ATK" },
  { id: 8, name: "Laminating Pres A4", price: 5000, cat: "Jasa" },
] as const;
