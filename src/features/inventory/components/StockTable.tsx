import type { StockItem } from "@/features/inventory/constants/inventoryData";
import { formatRupiah } from "@/utils/format";

export interface StockTableProps {
  items: readonly StockItem[];
  onEditItem: (item: StockItem) => void;
  onRestockItem: (item: StockItem) => void;
}

export function StockTable({ items, onEditItem, onRestockItem }: StockTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
              <th className="py-3 px-4">SKU</th>
              <th className="py-3 px-4">Nama Barang</th>
              <th className="py-3 px-4">Kategori</th>
              <th className="py-3 px-4 text-right">Harga Beli</th>
              <th className="py-3 px-4 text-right">Harga Jual</th>
              <th className="py-3 px-4 text-center">Stok</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.sku} className="hover:bg-slate-50 transition">
                <td className="py-3 px-4 font-mono text-slate-500 font-semibold">{item.sku}</td>
                <td className="py-3 px-4 font-bold text-slate-800">{item.name}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium">
                    {item.cat}
                  </span>
                </td>
                <td className="py-3 px-4 text-right text-slate-600">
                  {formatRupiah(item.buy)}
                </td>
                <td className="py-3 px-4 text-right font-bold text-slate-900">
                  {formatRupiah(item.sell)}
                </td>
                <td className="py-3 px-4 text-center font-bold text-slate-800">{item.stock}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      item.status === "Aman"
                        ? "bg-emerald-100 text-emerald-700"
                        : item.status === "Menipis"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => onEditItem(item)}
                    className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px] transition mr-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onRestockItem(item)}
                    className="px-2 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] transition"
                  >
                    Restock
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default StockTable;
