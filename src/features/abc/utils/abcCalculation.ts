/**
 * Analisis ABC (ABC Inventory Classification Logic)
 *
 * Prinsip Pareto 80/20:
 * - Kelas A: Menghasilkan akumulasi nilai pemakaian hingga ~70% (Prioritas Tertinggi)
 * - Kelas B: Menghasilkan akumulasi nilai pemakaian berikutnya 70% s/d 90% (Prioritas Sedang)
 * - Kelas C: Menghasilkan sisa akumulasi nilai pemakaian 90% s/d 100% (Prioritas Rendah)
 */

import type { AbcRawItem, AbcClassifiedItem } from "@/features/abc/constants/abcData";
import { formatRupiah } from "@/utils/format";

export function calculateAbcClassification(items: readonly AbcRawItem[]): AbcClassifiedItem[] {
  // 1. Urutkan item berdasarkan nilai pemakaian terbesar (descending)
  const sorted = [...items].sort((a, b) => b.annualValue - a.annualValue);

  // 2. Hitung total nilai investasi pemakaian
  const totalValue = sorted.reduce((sum, item) => sum + item.annualValue, 0);

  if (totalValue === 0) return [];

  // 3. Hitung persentase kumulatif dan tentukan kelas A, B, atau C
  let cumulativeValue = 0;

  return sorted.map((item, index) => {
    cumulativeValue += item.annualValue;
    const cumPctNumber = Math.round((cumulativeValue / totalValue) * 100);

    let cls: "A" | "B" | "C" = "C";
    let rec = "Pemesanan minimum berkala";

    if (cumPctNumber <= 72) {
      cls = "A";
      rec = index === 0 ? "Kontrol harian, safety stock ketat" : "Order mingguan otomatis";
    } else if (cumPctNumber <= 90) {
      cls = "B";
      rec = "Review bulanan normal & pemesanan terencana";
    } else {
      cls = "C";
      rec = "Pemesanan borongan 2-3 bulan sekali";
    }

    return {
      rank: index + 1,
      name: item.name,
      cls,
      value: formatRupiah(item.annualValue),
      cumPct: `${cumPctNumber}%`,
      rec,
    };
  });
}
