import { Icon } from "@/components/ui/Icon";
import { topProducts } from "@/features/dashboard/constants/dashboardData";

export interface TopProductsTableProps {
  onViewAll: () => void;
  onNewSale: () => void;
}

export function TopProductsTable({ onViewAll, onNewSale }: TopProductsTableProps) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">Barang & Jasa Terlaris</h2>
            <p className="text-xs text-slate-500">Produk dengan omzet tertinggi bulan ini</p>
          </div>
          <button
            onClick={onViewAll}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-blue-50 transition"
          >
            <span>Lihat Semua</span>
            <Icon name="arrow" size={14} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-100">
                <th className="py-2.5 px-3">Produk / Layanan</th>
                <th className="py-2.5 px-3 text-center">Terjual</th>
                <th className="py-2.5 px-3 text-right">Total Nilai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {topProducts.map((item, index) => (
                <tr key={item.name} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          item.tone === "blue"
                            ? "bg-blue-50 text-blue-600"
                            : item.tone === "violet"
                              ? "bg-violet-50 text-violet-600"
                              : item.tone === "amber"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        <Icon name={index === 1 || index === 3 ? "file" : "box"} size={16} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-xs">{item.name}</p>
                        <span className="inline-block px-1.5 py-0.2 rounded text-[10px] font-medium bg-slate-100 text-slate-600">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="font-bold text-slate-700">{item.sold}</span>
                    <span className="text-[11px] text-slate-400 block">transaksi</span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="font-bold text-slate-900">{item.value}</span>
                    <span className="text-[10px] text-emerald-600 block font-medium">
                      Margin Baik
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between text-xs text-slate-500">
        <span>Menampilkan 4 produk unggulan</span>
        <button onClick={onNewSale} className="font-semibold text-blue-600 hover:text-blue-700">
          + Buat Penjualan Baru
        </button>
      </div>
    </div>
  );
}
export default TopProductsTable;
