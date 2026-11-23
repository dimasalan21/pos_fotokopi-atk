import { Icon } from "@/components/ui/Icon";
import type { ReportTypeItem } from "@/features/reports/constants/reportData";

export interface ReportCardProps {
  report: ReportTypeItem;
  onDownloadPdf: () => void;
  onDownloadExcel: () => void;
}

export function ReportCard({ report: r, onDownloadPdf, onDownloadExcel }: ReportCardProps) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <Icon name={r.icon} size={20} />
        </div>
        <div>
          <h4 className="font-bold text-sm text-slate-900">{r.title}</h4>
          <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
        <button
          onClick={onDownloadPdf}
          className="flex-1 py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
        >
          <Icon name="download" size={14} />
          <span>PDF</span>
        </button>
        <button
          onClick={onDownloadExcel}
          className="flex-1 py-1.5 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
        >
          <Icon name="download" size={14} />
          <span>Excel (.xlsx)</span>
        </button>
      </div>
    </div>
  );
}
export default ReportCard;
