import type { MaterialItem } from '@/features/materials/constants/materialData';

export interface MaterialCardProps {
  material: MaterialItem;
}

export function MaterialCard({ material: m }: MaterialCardProps) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-bold text-sm text-slate-800">{m.name}</h4>
          <p className="text-xs text-slate-400">Satuan: {m.unit}</p>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-xs font-bold ${
            m.percent > 70 ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
          }`}
        >
          {m.percent}% Terpakai
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            m.percent > 70 ? 'bg-rose-500' : 'bg-blue-600'
          }`}
          style={{ width: `${m.percent}%` }}
        />
      </div>

      <div className="flex justify-between text-xs text-slate-500 pt-1">
        <span>
          Stok Awal: <strong className="text-slate-700">{m.initial}</strong>
        </span>
        <span>
          Terpakai: <strong className="text-slate-700">{m.used}</strong>
        </span>
        <span>
          Sisa: <strong className="text-slate-900">{m.remaining}</strong>
        </span>
      </div>
    </div>
  );
}
export default MaterialCard;
