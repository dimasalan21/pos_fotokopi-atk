export function StockSummaryCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <p className="text-xs text-slate-500 font-medium">Total SKU Barang</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">156 Item</h3>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <p className="text-xs text-slate-500 font-medium">Stok Aman</p>
        <h3 className="text-2xl font-bold text-emerald-600 mt-1">151 Item</h3>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <p className="text-xs text-slate-500 font-medium">Stok Menipis</p>
        <h3 className="text-2xl font-bold text-amber-600 mt-1">4 Item</h3>
      </div>
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
        <p className="text-xs text-slate-500 font-medium">Stok Habis</p>
        <h3 className="text-2xl font-bold text-rose-600 mt-1">1 Item</h3>
      </div>
    </div>
  );
}
export default StockSummaryCards;
