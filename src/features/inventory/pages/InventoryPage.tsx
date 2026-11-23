import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { StockItem } from '@/features/inventory/constants/inventoryData';
import { stockList } from '@/features/inventory/constants/inventoryData';
import { StockSummaryCards } from '@/features/inventory/components/StockSummaryCards';
import { StockTable } from '@/features/inventory/components/StockTable';

export function InventoryPage() {
  const [filterCat, setFilterCat] = useState('Semua');

  const filtered = filterCat === 'Semua' ? stockList : stockList.filter((i) => i.cat === filterCat);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <StockSummaryCards />

      {/* Action Bar & Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {['Semua', 'Kertas', 'ATK', 'Toner', 'Jasa'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                filterCat === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          onClick={() => alert('Form Tambah Barang Baru siap digunakan.')}
          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition"
        >
          <Icon name="plus" size={16} />
          <span>Tambah Barang Baru</span>
        </button>
      </div>

      {/* Stock Table */}
      <StockTable
        items={filtered}
        onEditItem={(item: StockItem) => alert(`Edit barang: ${item.name}`)}
        onRestockItem={(item: StockItem) => alert(`Buat Purchase Order Restock: ${item.name}`)}
      />
    </div>
  );
}
export default InventoryPage;
