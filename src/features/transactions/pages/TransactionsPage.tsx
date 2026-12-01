import { Icon } from "@/components/ui/Icon";

export function TransactionsPage() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-3">
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
          <Icon name="history" size={20} />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Riwayat Transaksi</h2>
          <p className="text-xs text-slate-500">
            Daftar transaksi dan pembatalan (void) akan diaktifkan penuh pada Fase 2.
          </p>
        </div>
      </div>
    </div>
  );
}

export default TransactionsPage;
