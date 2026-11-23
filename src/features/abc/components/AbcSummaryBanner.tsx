export function AbcSummaryBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold">Analisis ABC (Prinsip Pareto Inventaris)</h2>
      <p className="text-xs text-blue-200 mt-1 max-w-2xl leading-relaxed">
        Metode pengendalian stok berdasarkan nilai pemakaian dan kontribusi pendapatan.
        Membantu TokoKu memprioritaskan modal kerja agar perputaran barang selalu optimal.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15">
          <span className="text-xs font-bold text-blue-300">Kelas A (Prioritas Tinggi)</span>
          <p className="text-2xl font-black mt-1">70% Omzet</p>
          <p className="text-[11px] text-blue-100 mt-1">20% dari total varian barang</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15">
          <span className="text-xs font-bold text-amber-300">Kelas B (Prioritas Sedang)</span>
          <p className="text-2xl font-black mt-1">20% Omzet</p>
          <p className="text-[11px] text-blue-100 mt-1">30% dari total varian barang</p>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15">
          <span className="text-xs font-bold text-emerald-300">Kelas C (Prioritas Rendah)</span>
          <p className="text-2xl font-black mt-1">10% Omzet</p>
          <p className="text-[11px] text-blue-100 mt-1">50% dari total varian barang</p>
        </div>
      </div>
    </div>
  );
}
export default AbcSummaryBanner;
