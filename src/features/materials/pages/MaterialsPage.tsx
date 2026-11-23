import { Icon } from '@/components/ui/Icon';
import { materials } from '@/features/materials/constants/materialData';
import { MaterialCard } from '@/features/materials/components/MaterialCard';

export function MaterialsPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Pemakaian Bahan Baku Operasional</h2>
          <p className="text-xs text-slate-500 mt-1">
            Monitoring konsumsi kertas, toner, tinta, dan bahan habis pakai mesin fotokopi
          </p>
        </div>
        <button
          onClick={() => alert('Log pencatatan pemakaian bahan harian dibuka.')}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-2 shadow-sm transition"
        >
          <Icon name="plus" size={16} />
          <span>+ Catat Pemakaian Hari Ini</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {materials.map((m) => (
          <MaterialCard key={m.name} material={m} />
        ))}
      </div>
    </div>
  );
}
export default MaterialsPage;
