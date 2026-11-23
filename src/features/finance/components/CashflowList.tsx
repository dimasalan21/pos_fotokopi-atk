import type { TransactionItem } from "@/features/finance/constants/financeData";

export interface CashflowListProps {
  transactions: readonly TransactionItem[];
  onAddTransaction: () => void;
}

export function CashflowList({ transactions: txs, onAddTransaction }: CashflowListProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 text-sm">Riwayat Arus Kas Terbaru</h3>
        <button
          onClick={onAddTransaction}
          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition"
        >
          + Catat Kas Baru
        </button>
      </div>
      <div className="divide-y divide-slate-100">
        {txs.map((t) => (
          <div
            key={t.id}
            className="p-4 flex items-center justify-between hover:bg-slate-50 transition"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                  t.type === "in" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                }`}
              >
                {t.type === "in" ? "↓" : "↑"}
              </div>
              <div>
                <p className="font-semibold text-xs text-slate-800">{t.desc}</p>
                <p className="text-[11px] text-slate-400">
                  Kode: {t.id} • {t.time}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p
                className={`font-extrabold text-xs ${
                  t.type === "in" ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {t.type === "in" ? "+" : "-"} {t.amount}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default CashflowList;
