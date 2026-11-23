import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { formatRupiah } from "@/utils/format";
import type { PosProductItem } from "@/features/pos/constants/posData";
import { quickItems } from "@/features/pos/constants/posData";

export interface PosProductGridProps {
  onAddToCart: (item: PosProductItem) => void;
}

export function PosProductGrid({ onAddToCart }: PosProductGridProps) {
  const [searchPOS, setSearchPOS] = useState("");

  const filteredItems = quickItems.filter((i) =>
    i.name.toLowerCase().includes(searchPOS.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      {/* Quick Search & Barcode input */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
          <Icon name="search" size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama barang, barcode, atau scan..."
            value={searchPOS}
            onChange={(e) => setSearchPOS(e.target.value)}
            className="bg-transparent text-sm w-full focus:outline-none text-slate-800 placeholder:text-slate-400"
          />
          {searchPOS && (
            <button
              type="button"
              onClick={() => setSearchPOS("")}
              className="text-slate-400 hover:text-slate-600"
            >
              <Icon name="x" size={16} />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => alert("Scanner barcode aktif.")}
          className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold flex items-center gap-2 transition shrink-0"
        >
          <Icon name="grid" size={16} />
          <span>Scan Barcode</span>
        </button>
      </div>

      {/* Quick Item Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onAddToCart(item)}
            className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm hover:border-blue-500 hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 mb-2 inline-block">
                {item.cat}
              </span>
              <h4 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                {item.name}
              </h4>
            </div>
            <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-xs font-extrabold text-slate-900">
                {formatRupiah(item.price)}
              </span>
              <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition">
                <Icon name="plus" size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default PosProductGrid;
