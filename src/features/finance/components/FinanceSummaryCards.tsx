export function FinanceSummaryCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <span className="text-xs text-slate-500 font-medium">Total Pemasukan Bulan Ini</span>
        <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">Rp 28.450.000</h3>
        <p className="text-xs text-slate-400 mt-1">↑ 14% dari bulan lalu</p>
      </div>
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <span className="text-xs text-slate-500 font-medium">Total Pengeluaran Bulan Ini</span>
        <h3 className="text-2xl font-extrabold text-rose-600 mt-1">Rp 16.200.000</h3>
        <p className="text-xs text-slate-400 mt-1">Belanja stok kertas & operasional</p>
      </div>
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <span className="text-xs text-slate-500 font-medium">Estimasi Laba Bersih</span>
        <h3 className="text-2xl font-extrabold text-blue-600 mt-1">Rp 12.250.000</h3>
        <p className="text-xs text-slate-400 mt-1">Margin operasional 43%</p>
      </div>
    </div>
  );
}
export default FinanceSummaryCards;
