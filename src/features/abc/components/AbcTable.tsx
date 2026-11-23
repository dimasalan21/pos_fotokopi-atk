import { Icon } from "@/components/ui/Icon";
import type { AbcClassifiedItem } from "@/features/abc/constants/abcData";

export interface AbcTableProps {
  items: readonly AbcClassifiedItem[];
  onExport: () => void;
}

export function AbcTable({ items, onExport }: AbcTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 text-sm">Peringkat Nilai Pemakaian Barang</h3>
        <button
          onClick={onExport}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5"
        >
          <Icon name="download" size={14} />
          <span>Ekspor Hasil Analisis</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
              <th className="py-3 px-4 text-center">Rank</th>
              <th className="py-3 px-4">Nama Barang</th>
              <th className="py-3 px-4 text-center">Kelas</th>
              <th className="py-3 px-4 text-right">Nilai Pemakaian (YTD)</th>
              <th className="py-3 px-4 text-center">% Kumulatif</th>
              <th className="py-3 px-4">Rekomendasi Tindakan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.rank} className="hover:bg-slate-50 transition">
                <td className="py-3 px-4 text-center font-bold text-slate-500">#{item.rank}</td>
                <td className="py-3 px-4 font-bold text-slate-800">{item.name}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                      item.cls === "A"
                        ? "bg-blue-100 text-blue-800 border border-blue-200"
                        : item.cls === "B"
                          ? "bg-amber-100 text-amber-800 border border-amber-200"
                          : "bg-emerald-100 text-emerald-800 border border-emerald-200"
                    }`}
                  >
                    Kelas {item.cls}
                  </span>
                </td>
                <td className="py-3 px-4 text-right font-bold text-slate-900">{item.value}</td>
                <td className="py-3 px-4 text-center font-semibold text-slate-600">
                  {item.cumPct}
                </td>
                <td className="py-3 px-4 text-slate-600">{item.rec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default AbcTable;
