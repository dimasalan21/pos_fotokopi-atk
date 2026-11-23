import { Icon } from "@/components/ui/Icon";

export interface AbcDonutCardProps {
  onViewAbc: () => void;
}

export function AbcDonutCard({ onViewAbc }: AbcDonutCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">Komposisi Kelas ABC</h2>
            <p className="text-xs text-slate-500">Berdasarkan Pareto nilai omzet stok</p>
          </div>
          <button
            aria-label="Info Analisis ABC"
            onClick={() =>
              alert(
                "Analisis ABC: Klasifikasi nilai barang berdasarkan omzet penjualan. Kelas A (70%), Kelas B (20%), Kelas C (10%).",
              )
            }
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
          >
            <Icon name="more" size={17} />
          </button>
        </div>

        {/* Donut chart graphic */}
        <div className="flex items-center justify-center my-4">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* SVG Donut Ring */}
            <svg className="w-full h-full -rotate-90 abc-donut-ring" viewBox="0 0 100 100">
              {/* Background track */}
              <circle cx="50" cy="50" r="38" fill="none" stroke="#f1f5f9" strokeWidth="16" />
              {/* Segment A (70% = 0.7 * 238.76 = 167.13) */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#2563eb"
                strokeWidth="16"
                strokeDasharray="167.13 238.76"
                strokeDashoffset="0"
                strokeLinecap="round"
              />
              {/* Segment B (20% = 0.2 * 238.76 = 47.75) */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="16"
                strokeDasharray="47.75 238.76"
                strokeDashoffset="-167.13"
                strokeLinecap="round"
              />
              {/* Segment C (10% = 0.1 * 238.76 = 23.88) */}
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#10b981"
                strokeWidth="16"
                strokeDasharray="23.88 238.76"
                strokeDashoffset="-214.88"
                strokeLinecap="round"
              />
            </svg>

            {/* Center total */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-extrabold text-slate-900 leading-tight">156</span>
              <span className="text-[11px] font-medium text-slate-500">Total Barang</span>
            </div>
          </div>
        </div>

        {/* Legend list */}
        <div className="space-y-2.5 mt-2">
          <div className="flex items-center justify-between p-2 rounded-xl bg-blue-50/60 border border-blue-100/80">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <div>
                <span className="text-xs font-bold text-slate-800">Kelas A</span>
                <span className="text-[11px] text-slate-500 block">
                  Prioritas Tinggi (Kertas & Toner)
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-blue-700">70%</span>
              <span className="text-[10px] text-slate-500 block">109 Item</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-amber-50/60 border border-amber-100/80">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <div>
                <span className="text-xs font-bold text-slate-800">Kelas B</span>
                <span className="text-[11px] text-slate-500 block">
                  Prioritas Sedang (ATK Reguler)
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-amber-700">20%</span>
              <span className="text-[10px] text-slate-500 block">31 Item</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50/60 border border-emerald-100/80">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <div>
                <span className="text-xs font-bold text-slate-800">Kelas C</span>
                <span className="text-[11px] text-slate-500 block">
                  Prioritas Rendah (Aksesoris)
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-emerald-700">10%</span>
              <span className="text-[10px] text-slate-500 block">16 Item</span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onViewAbc}
        className="w-full mt-4 py-2 px-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition border border-slate-200/80 hover:border-blue-200"
      >
        <span>Buka Analisis ABC Lengkap</span>
        <Icon name="arrow" size={14} />
      </button>
    </div>
  );
}
export default AbcDonutCard;
