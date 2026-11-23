import { Icon } from '@/components/ui/Icon';
import { criticalStock } from '@/features/dashboard/constants/dashboardData';

export interface CriticalStockTableProps {
  onRestock: () => void;
}

export function CriticalStockTable({ onRestock }: CriticalStockTableProps) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">Peringatan Stok Kritis</h2>
              <p className="text-xs text-slate-500">Bahan & ATK di bawah batas minimum</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200 flex items-center gap-1">
            <Icon name="alert" size={13} />
            <span>5 Item Kritis</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-100">
                <th className="py-2.5 px-3">Nama Barang</th>
                <th className="py-2.5 px-3 text-center">Sisa Stok</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {criticalStock.map((item) => (
                <tr key={item.name} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-3">
                    <p className="font-semibold text-slate-800 text-xs">{item.name}</p>
                    <span className="text-[11px] text-slate-400">Min. {item.min}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="font-bold text-slate-900 text-xs">{item.stock}</span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        item.status === 'Habis'
                          ? 'bg-rose-100 text-rose-700 border border-rose-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.status === 'Habis' ? 'bg-rose-600' : 'bg-amber-600'
                        }`}
                      />
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between text-xs">
        <span className="text-slate-500">Segera pesan ke supplier langganan</span>
        <button
          onClick={onRestock}
          className="py-1 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition flex items-center gap-1.5 shadow-sm shadow-blue-500/20"
        >
          <Icon name="cart" size={13} />
          <span>Restock Sekarang</span>
        </button>
      </div>
    </div>
  );
}
export default CriticalStockTable;
