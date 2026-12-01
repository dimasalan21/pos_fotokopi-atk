import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAppStore } from "@/store/AppContext";
import { selectPublicItemsForCashier } from "@/store/selectors";
import { formatRupiah, formatStock, getStockStatus } from "@/utils/format";
import type { PublicItem } from "@/types/domain";
import type { StockItem } from "@/features/inventory/constants/inventoryData";
import { stockList } from "@/features/inventory/constants/inventoryData";
import { StockSummaryCards } from "@/features/inventory/components/StockSummaryCards";
import { StockTable } from "@/features/inventory/components/StockTable";

function CashierReadOnlyStockView({ items }: { items: readonly PublicItem[] }) {
  const [filterCat, setFilterCat] = useState("Semua");
  const categories = ["Semua", ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered =
    filterCat === "Semua" ? items : items.filter((item) => item.category === filterCat);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Daftar Barang & Stok (Hanya Baca)</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Informasi ketersediaan barang ATK dan bahan cetak (harga jual tunai).
          </p>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition shrink-0 ${
                filterCat === cat
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Nama Barang</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4 text-right">Harga Jual</th>
                <th className="py-3 px-4 text-center">Stok</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => {
                const status = getStockStatus(item);
                return (
                  <tr key={item.id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-mono text-slate-500 font-semibold">{item.sku}</td>
                    <td className="py-3 px-4 font-bold text-slate-800">{item.name}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">
                      {item.sellPrice > 0
                        ? formatRupiah(
                            item.packSize && item.type === "both"
                              ? item.sellPrice * item.packSize
                              : item.sellPrice,
                          )
                        : "-"}
                    </td>
                    <td className="py-3 px-4 text-center font-bold text-slate-800">
                      {formatStock(item.stock, item.unit, item.packSize, item.packUnit)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          status === "Aman"
                            ? "bg-emerald-100 text-emerald-700"
                            : status === "Menipis"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function InventoryPage() {
  const { state, currentUser } = useAppStore();
  const [filterCat, setFilterCat] = useState("Semua");
  const [notice, setNotice] = useState<string | null>(null);

  if (currentUser?.role === "cashier") {
    const publicItems = selectPublicItemsForCashier(state);
    return <CashierReadOnlyStockView items={publicItems} />;
  }

  const filtered = filterCat === "Semua" ? stockList : stockList.filter((i) => i.cat === filterCat);

  return (
    <div className="space-y-6">
      <StockSummaryCards />

      {notice && (
        <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-2.5 text-xs text-blue-800 font-medium flex items-center justify-between">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="font-bold">
            Tutup
          </button>
        </div>
      )}

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {["Semua", "Kertas", "ATK", "Toner", "Jasa"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                filterCat === cat
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          onClick={() => setNotice("Modul CRUD Barang & Stok lengkap akan diaktifkan pada Fase 3.")}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition"
        >
          <Icon name="plus" size={16} />
          <span>Tambah Barang Baru</span>
        </button>
      </div>

      <StockTable
        items={filtered}
        onEditItem={(item: StockItem) =>
          setNotice(`Edit barang ${item.name} akan diaktifkan pada Fase 3.`)
        }
        onRestockItem={(item: StockItem) =>
          setNotice(`Barang Masuk untuk ${item.name} akan diaktifkan pada Fase 3.`)
        }
      />
    </div>
  );
}
export default InventoryPage;
