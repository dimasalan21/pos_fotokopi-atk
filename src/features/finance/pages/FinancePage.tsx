import { transactions } from '@/features/finance/constants/financeData';
import { FinanceSummaryCards } from '@/features/finance/components/FinanceSummaryCards';
import { CashflowList } from '@/features/finance/components/CashflowList';

export function FinancePage() {
  return (
    <div className="space-y-6">
      <FinanceSummaryCards />
      <CashflowList
        transactions={transactions}
        onAddTransaction={() => alert('+ Tambah Transaksi Keuangan Kas Masuk / Keluar.')}
      />
    </div>
  );
}
export default FinancePage;
