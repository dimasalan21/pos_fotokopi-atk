import type { IconName } from "@/types/icons";
import { Icon } from "@/components/ui/Icon";

export interface KpiCardProps {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: "blue" | "emerald" | "violet" | "amber";
  down?: boolean;
  highlight?: boolean;
}

export function KpiCard({ label, value, note, icon, tone, down, highlight }: KpiCardProps) {
  const toneClasses = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    violet: "bg-violet-50 text-violet-600 border-violet-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
  };

  if (highlight) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 text-white p-5 shadow-lg shadow-blue-500/20 border border-blue-400/20 transition-all hover:shadow-xl hover:shadow-blue-500/25 group">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
        <div className="flex items-start justify-between mb-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 text-white">
            <Icon name={icon} size={20} />
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20 flex items-center gap-1">
            <span>↑ 12,5%</span>
          </span>
        </div>
        <div className="relative z-10">
          <p className="text-xs font-medium text-blue-100">{label}</p>
          <h3 className="text-2xl font-extrabold tracking-tight text-white mt-1 mb-2">{value}</h3>
          <p className="text-xs text-blue-200/90 flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-300" />
            {note}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-200 group-hover:scale-105 ${toneClasses[tone]}`}
        >
          <Icon name={icon} size={20} />
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
              down
                ? "bg-rose-50 text-rose-600 border border-rose-100"
                : "bg-emerald-50 text-emerald-600 border border-emerald-100"
            }`}
          >
            <span>{down ? "↓ 8,2%" : "↑ 12,5%"}</span>
          </span>
          <button
            aria-label={`Opsi ${label}`}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
          >
            <Icon name="more" size={16} />
          </button>
        </div>
      </div>
      <div>
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 mt-1 mb-2">{value}</h3>
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${down ? "bg-rose-500" : "bg-emerald-500"}`}
          />
          {note}
        </p>
      </div>
    </div>
  );
}
export default KpiCard;
