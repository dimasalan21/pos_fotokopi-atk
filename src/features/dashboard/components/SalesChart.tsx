import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { sales } from '@/features/dashboard/constants/dashboardData';

export interface SalesChartProps {
  onViewReport: () => void;
}

export function SalesChart({ onViewReport }: SalesChartProps) {
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  return (
    <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 flex-wrap gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-slate-900">Penjualan 7 Hari Terakhir</h2>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Minggu ke-4 Juni
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">Performa omzet mingguan toko ATK & Fotokopi</p>
        </div>
        <button
          onClick={onViewReport}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100/80 transition"
        >
          <span>Lihat Laporan Lengkap</span>
          <Icon name="arrow" size={14} />
        </button>
      </div>

      {/* Bar Chart Area */}
      <div className="h-64 flex flex-col justify-end pt-4">
        <div className="flex-1 flex">
          {/* Y Axis scale */}
          <div className="w-14 flex flex-col justify-between text-right pr-3 text-[11px] text-slate-400 font-medium">
            <span>2,0 jt</span>
            <span>1,5 jt</span>
            <span>1,0 jt</span>
            <span>500 rb</span>
            <span>0</span>
          </div>

          {/* Bars container */}
          <div className="flex-1 flex items-end justify-between border-b border-slate-200 pb-2 relative px-2 gap-2 sm:gap-4">
            {/* Horizontal grid lines */}
            <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 pointer-events-none" />
            <div className="absolute inset-x-0 top-1/4 border-b border-dashed border-slate-100 pointer-events-none" />
            <div className="absolute inset-x-0 top-2/4 border-b border-dashed border-slate-100 pointer-events-none" />
            <div className="absolute inset-x-0 top-3/4 border-b border-dashed border-slate-100 pointer-events-none" />

            {sales.map((item, index) => {
              const isHovered = hoveredBarIndex === index;
              const isPeak = item.isPeak;

              return (
                <div
                  key={item.day}
                  className="flex-1 flex flex-col items-center justify-end h-full relative group cursor-pointer"
                  onMouseEnter={() => setHoveredBarIndex(index)}
                  onMouseLeave={() => setHoveredBarIndex(null)}
                >
                  {/* Tooltip on hover or peak */}
                  {(isHovered || isPeak) && (
                    <div
                      className={`absolute -top-11 z-20 px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg transition-all whitespace-nowrap pointer-events-none ${
                        isPeak
                          ? 'bg-slate-900 text-white'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        <span>{item.amount}</span>
                        <span className="text-[10px] opacity-80">({item.count} trx)</span>
                      </div>
                      <div
                        className={`w-2 h-2 rotate-45 mx-auto -mb-1 ${
                          isPeak ? 'bg-slate-900' : 'bg-blue-600'
                        }`}
                      />
                    </div>
                  )}

                  {/* Bar pillar */}
                  <div className="w-full max-w-[36px] bg-slate-100 rounded-t-lg overflow-hidden flex flex-col justify-end h-[85%]">
                    <div
                      className={`w-full rounded-t-lg bar-fill ${
                        isPeak
                          ? 'bg-gradient-to-t from-blue-700 to-indigo-500 shadow-md shadow-blue-500/20'
                          : isHovered
                          ? 'bg-blue-500'
                          : 'bg-blue-300 hover:bg-blue-400'
                      }`}
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium ${
                      isPeak ? 'text-blue-700 font-bold' : 'text-slate-500'
                    }`}
                  >
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between text-xs text-slate-400 pt-3 px-2">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
            Hari Tersibuk: Sabtu (78 transaksi)
          </span>
          <span>Rata-rata Harian: Rp 1.282.000</span>
        </div>
      </div>
    </div>
  );
}
export default SalesChart;
