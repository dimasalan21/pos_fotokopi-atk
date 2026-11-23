import { reportTypes } from "@/features/reports/constants/reportData";
import { ReportCard } from "@/features/reports/components/ReportCard";

export function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Pusat Laporan & Rekapitulasi</h2>
        <p className="text-xs text-slate-500 mt-1">
          Unduh dan cetak laporan operasional TokoKu secara instan
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportTypes.map((r) => (
          <ReportCard
            key={r.title}
            report={r}
            onDownloadPdf={() => alert(`Mengunduh ${r.title} format PDF...`)}
            onDownloadExcel={() => alert(`Mengunduh ${r.title} format Excel...`)}
          />
        ))}
      </div>
    </div>
  );
}
export default ReportsPage;
