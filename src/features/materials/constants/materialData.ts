export interface MaterialItem {
  name: string;
  initial: string;
  used: string;
  remaining: string;
  percent: number;
  unit: string;
}

export const materials: readonly MaterialItem[] = [
  {
    name: "Kertas HVS A4 70gr PaperOne",
    initial: "50 rim",
    used: "18 rim",
    remaining: "32 rim",
    percent: 36,
    unit: "Rim",
  },
  {
    name: "Kertas HVS F4 70gr Sinar Dunia",
    initial: "40 rim",
    used: "24 rim",
    remaining: "16 rim",
    percent: 60,
    unit: "Rim",
  },
  {
    name: "Tinta Hitam Mesin Canon IR",
    initial: "5.000 ml",
    used: "1.200 ml",
    remaining: "3.800 ml",
    percent: 24,
    unit: "ml",
  },
  {
    name: "Toner Canon 325 Laser",
    initial: "4 cartridge",
    used: "3 cartridge",
    remaining: "1 cartridge",
    percent: 75,
    unit: "Pcs",
  },
  {
    name: "Plastik Laminating A4 Panfix",
    initial: "200 lembar",
    used: "45 lembar",
    remaining: "155 lembar",
    percent: 22,
    unit: "Lbr",
  },
] as const;
