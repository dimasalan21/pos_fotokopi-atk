import { defaultAbcItems } from '@/features/abc/constants/abcData';
import { AbcSummaryBanner } from '@/features/abc/components/AbcSummaryBanner';
import { AbcTable } from '@/features/abc/components/AbcTable';

export function AbcPage() {
  return (
    <div className="space-y-6">
      <AbcSummaryBanner />
      <AbcTable
        items={defaultAbcItems}
        onExport={() => alert('Download Laporan Analisis ABC (Excel).')}
      />
    </div>
  );
}
export default AbcPage;
