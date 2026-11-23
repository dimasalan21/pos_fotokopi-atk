import { useState, useId } from 'react';

type IconName =
  | 'grid'
  | 'cart'
  | 'box'
  | 'layers'
  | 'chart'
  | 'wallet'
  | 'file'
  | 'users'
  | 'bell'
  | 'calendar'
  | 'arrow'
  | 'search'
  | 'chevron'
  | 'plus'
  | 'filter'
  | 'check'
  | 'alert'
  | 'x'
  | 'printer'
  | 'more'
  | 'help'
  | 'download'
  | 'refresh'
  | 'eye'
  | 'trash';

const iconPaths: Record<IconName, React.ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </>
  ),
  box: (
    <>
      <path d="m4 7 8-4 8 4-8 4-8-4Z" />
      <path d="m4 7 8 4 8-4v10l-8 4-8-4V7Z" />
      <path d="M12 11v10" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V9" />
      <path d="M10 19V5" />
      <path d="M16 19v-7" />
      <path d="M22 19V2" />
      <path d="M2 19h22" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 5h14a2 2 0 0 1 2 2v12H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <path d="M20 10h-5a2 2 0 0 0 0 4h5" />
      <circle cx="15" cy="12" r=".75" />
    </>
  ),
  file: (
    <>
      <path d="M6 2h8l4 4v16H6V2Z" />
      <path d="M14 2v5h5" />
      <path d="M9 13h6M9 17h6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21a7 7 0 0 1 14 0" />
      <path d="M16 4a4 4 0 0 1 0 8M18 14a7 7 0 0 1 4 7" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
      <path d="M10 21h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  check: <path d="m5 12 5 5L20 7" />,
  alert: (
    <>
      <path d="m10.29 3.86-8.58 14.85A1.5 1.5 0 0 0 3 21h18a1.5 1.5 0 0 0 1.29-2.29l-8.58-14.85a1.5 1.5 0 0 0-2.6 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  x: <path d="M18 6 6 18M6 6l12 12" />,
  printer: (
    <>
      <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" rx="1" />
    </>
  ),
  more: (
    <>
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="19" cy="12" r="1.5" />
      <circle cx="5" cy="12" r="1.5" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </>
  ),
  refresh: (
    <>
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </>
  ),
};

function Icon({ name, size = 20, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

const menu = [
  { label: 'Dashboard', icon: 'grid' },
  { label: 'Kasir', icon: 'cart' },
  { label: 'Barang & Stok', icon: 'box', badge: 5 },
  { label: 'Pemakaian Bahan', icon: 'layers' },
  { label: 'Analisis ABC', icon: 'chart' },
  { label: 'Keuangan', icon: 'wallet' },
  { label: 'Laporan', icon: 'file' },
  { label: 'Pengguna', icon: 'users' },
] as const;

type MenuLabel = (typeof menu)[number]['label'];

const sales = [
  { day: 'Sen', value: 44, amount: 'Rp 880.000', count: 32 },
  { day: 'Sel', value: 59, amount: 'Rp 1.180.000', count: 47 },
  { day: 'Rab', value: 48, amount: 'Rp 960.000', count: 39 },
  { day: 'Kam', value: 75, amount: 'Rp 1.500.000', count: 62 },
  { day: 'Jum', value: 61, amount: 'Rp 1.220.000', count: 54 },
  { day: 'Sab', value: 92, amount: 'Rp 1.840.000', count: 78, isPeak: true },
  { day: 'Min', value: 70, amount: 'Rp 1.400.000', count: 59 },
];

const topProducts = [
  { name: 'Kertas HVS A4 80gr', category: 'ATK', sold: 128, value: 'Rp 7.680.000', tone: 'blue', stock: '24 rim' },
  { name: 'Fotokopi A4', category: 'Jasa', sold: 96, value: 'Rp 4.800.000', tone: 'violet', stock: 'Siap Pakai' },
  { name: 'Tinta Epson 003', category: 'ATK', sold: 54, value: 'Rp 3.780.000', tone: 'amber', stock: '12 btl' },
  { name: 'Print Warna', category: 'Jasa', sold: 47, value: 'Rp 2.350.000', tone: 'emerald', stock: 'Siap Pakai' },
];

const criticalStock = [
  { name: 'Kertas HVS F4 70gr', stock: '3 rim', min: '10 rim', status: 'Menipis', category: 'Kertas' },
  { name: 'Toner Canon 325', stock: '1 pcs', min: '4 pcs', status: 'Menipis', category: 'Toner' },
  { name: 'Map Plastik Biru', stock: '0 pcs', min: '20 pcs', status: 'Habis', category: 'ATK' },
  { name: 'Isi Staples No. 10', stock: '2 box', min: '8 box', status: 'Menipis', category: 'ATK' },
];

// Sidebar Component
function Sidebar({
  active,
  onChange,
  onCloseMobile,
}: {
  active: MenuLabel;
  onChange: (label: MenuLabel) => void;
  onCloseMobile?: () => void;
}) {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between shrink-0 p-4 border-r border-slate-800 h-screen sticky top-0 overflow-y-auto">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-3 py-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-blue-500/25 ring-2 ring-white/10">
              <span>T</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base tracking-tight text-white">TokoKu</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  POS
                </span>
              </div>
              <p className="text-xs text-slate-400">ATK & Fotokopi</p>
            </div>
          </div>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Tutup Menu"
            >
              <Icon name="x" size={20} />
            </button>
          )}
        </div>

        {/* Navigation Section */}
        <div className="mb-2 px-3">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Menu Utama</p>
        </div>
        <nav className="space-y-1">
          {menu.map((item) => {
            const isActive = active === item.label;
            return (
              <button
                key={item.label}
                onClick={() => {
                  onChange(item.label);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    name={item.icon}
                    size={19}
                    className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400 transition-colors'}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge ? (
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      isActive ? 'bg-white text-blue-700' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom widgets: Help card & Profile */}
      <div className="space-y-4 pt-4 mt-6 border-t border-slate-800/80">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-800/40 border border-slate-700/60 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold text-xs border border-amber-400/30">
              ?
            </div>
            <span className="font-semibold text-xs text-slate-100">Butuh bantuan?</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-3">
            Panduan lengkap penggunaan TokoKu dan sistem inventaris.
          </p>
          <button
            onClick={() => alert('Pusat Bantuan: Buka dokumentasi dan panduan TokoKu ATK & Fotokopi.')}
            className="w-full py-1.5 px-3 rounded-lg bg-slate-700/80 hover:bg-slate-700 text-blue-300 hover:text-blue-200 text-xs font-semibold transition border border-slate-600/50 flex items-center justify-center gap-1.5"
          >
            <span>Pusat Bantuan</span>
            <Icon name="arrow" size={13} />
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-800/60 transition group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center ring-2 ring-slate-700">
              AS
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-white group-hover:text-blue-300 transition-colors">
                Andi Setiawan
              </p>
              <p className="text-[11px] text-slate-400">Pemilik Toko</p>
            </div>
          </div>
          <button
            aria-label="Pengaturan profil"
            onClick={() => alert('Profil: Andi Setiawan (Pemilik Toko). Status: Admin Utama.')}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700/60 transition"
          >
            <Icon name="more" size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}

// KPI Card Component
function KpiCard({
  label,
  value,
  note,
  icon,
  tone,
  down,
  highlight,
}: {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone: 'blue' | 'emerald' | 'violet' | 'amber';
  down?: boolean;
  highlight?: boolean;
}) {
  const toneClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    violet: 'bg-violet-50 text-violet-600 border-violet-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
  };

  if (highlight) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 text-white p-5 shadow-lg shadow-blue-500/20 border border-blue-400/20 transition-all hover:shadow-xl hover:shadow-blue-500/25 group">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
        <div className="flex items-start justify-between mb-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 text-white">
            <Icon name={icon} size={20} />
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20 flex items-center gap-1">
            <span>↑ 12,5%</span>
          </span>
        </div>
        <div className="relative z-10">
          <p className="text-xs font-medium text-blue-100">{label}</p>
          <h3 className="text-2xl font-extrabold tracking-tight text-white mt-1 mb-2">{value}</h3>
          <p className="text-xs text-blue-200/90 flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-300" />
            {note}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-200 group-hover:scale-105 ${toneClasses[tone]}`}
        >
          <Icon name={icon} size={20} />
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
              down ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
            }`}
          >
            <span>{down ? '↓ 8,2%' : '↑ 12,5%'}</span>
          </span>
          <button
            aria-label={`Opsi ${label}`}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
          >
            <Icon name="more" size={16} />
          </button>
        </div>
      </div>
      <div>
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <h3 className="text-2xl font-bold tracking-tight text-slate-900 mt-1 mb-2">{value}</h3>
        <p className="text-xs text-slate-500 flex items-center gap-1.5">
          <span className={`inline-block w-1.5 h-1.5 rounded-full ${down ? 'bg-rose-500' : 'bg-emerald-500'}`} />
          {note}
        </p>
      </div>
    </div>
  );
}

// Interactive Dashboard View
function DashboardView({ onNavigate }: { onNavigate: (page: MenuLabel) => void }) {
  const [period, setPeriod] = useState('Hari ini');
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      {/* Page Heading & Store Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
              <Icon name="calendar" size={14} className="text-slate-400" />
              Senin, 24 Juni 2024
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 status-dot-pulse" />
              Toko Buka • Shift Pagi
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Selamat pagi, Andi!
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Berikut ringkasan performa penjualan ATK dan layanan fotokopi hari ini.
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-50 p-1.5 rounded-xl border border-slate-200">
          <Icon name="calendar" size={16} className="text-slate-400 ml-2" />
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer pr-2 py-1"
            aria-label="Pilih Periode"
          >
            <option>Hari ini</option>
            <option>Minggu ini</option>
            <option>Bulan ini</option>
            <option>Tahun ini</option>
          </select>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Statistik Toko">
        <KpiCard
          label="Omzet Hari Ini"
          value="Rp 1.250.000"
          note="dibandingkan kemarin"
          icon="wallet"
          tone="blue"
          highlight
        />
        <KpiCard
          label="Laba Hari Ini"
          value="Rp 410.000"
          note="margin 32,8%"
          icon="chart"
          tone="emerald"
        />
        <KpiCard
          label="Total Transaksi"
          value="64 Nota"
          note="rata-rata Rp 19.500/nota"
          icon="file"
          tone="violet"
        />
        <KpiCard
          label="Stok Kritis & Menipis"
          value="5 Item"
          note="perlu pemesanan ulang"
          icon="box"
          tone="amber"
          down
        />
      </section>

      {/* Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 flex-wrap gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">Penjualan 7 Hari Terakhir</h2>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                  Minggu ke-4 Juni
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Performa omzet mingguan toko ATK & Fotokopi</p>
            </div>
            <button
              onClick={() => onNavigate('Laporan')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100/80 transition"
            >
              <span>Lihat Laporan Lengkap</span>
              <Icon name="arrow" size={14} />
            </button>
          </div>

          {/* Bar Chart Area */}
          <div className="h-64 flex flex-col justify-end pt-4">
            <div className="flex-1 flex">
              {/* Y Axis scale */}
              <div className="w-14 flex flex-col justify-between text-right pr-3 text-[11px] text-slate-400 font-medium">
                <span>2,0 jt</span>
                <span>1,5 jt</span>
                <span>1,0 jt</span>
                <span>500 rb</span>
                <span>0</span>
              </div>

              {/* Bars container */}
              <div className="flex-1 flex items-end justify-between border-b border-slate-200 pb-2 relative px-2 gap-2 sm:gap-4">
                {/* Horizontal grid lines */}
                <div className="absolute inset-x-0 top-0 border-b border-dashed border-slate-100 pointer-events-none" />
                <div className="absolute inset-x-0 top-1/4 border-b border-dashed border-slate-100 pointer-events-none" />
                <div className="absolute inset-x-0 top-2/4 border-b border-dashed border-slate-100 pointer-events-none" />
                <div className="absolute inset-x-0 top-3/4 border-b border-dashed border-slate-100 pointer-events-none" />

                {sales.map((item, index) => {
                  const isHovered = hoveredBarIndex === index;
                  const isPeak = item.isPeak;

                  return (
                    <div
                      key={item.day}
                      className="flex-1 flex flex-col items-center justify-end h-full relative group cursor-pointer"
                      onMouseEnter={() => setHoveredBarIndex(index)}
                      onMouseLeave={() => setHoveredBarIndex(null)}
                    >
                      {/* Tooltip on hover or peak */}
                      {(isHovered || isPeak) && (
                        <div
                          className={`absolute -top-11 z-20 px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg transition-all whitespace-nowrap pointer-events-none ${
                            isPeak
                              ? 'bg-slate-900 text-white'
                              : 'bg-blue-600 text-white'
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            <span>{item.amount}</span>
                            <span className="text-[10px] opacity-80">({item.count} trx)</span>
                          </div>
                          <div
                            className={`w-2 h-2 rotate-45 mx-auto -mb-1 ${
                              isPeak ? 'bg-slate-900' : 'bg-blue-600'
                            }`}
                          />
                        </div>
                      )}

                      {/* Bar pillar */}
                      <div className="w-full max-w-[36px] bg-slate-100 rounded-t-lg overflow-hidden flex flex-col justify-end h-[85%]">
                        <div
                          className={`w-full rounded-t-lg bar-fill ${
                            isPeak
                              ? 'bg-gradient-to-t from-blue-700 to-indigo-500 shadow-md shadow-blue-500/20'
                              : isHovered
                              ? 'bg-blue-500'
                              : 'bg-blue-300 hover:bg-blue-400'
                          }`}
                          style={{ height: `${item.value}%` }}
                        />
                      </div>
                      <span
                        className={`text-xs mt-2 font-medium ${
                          isPeak ? 'text-blue-700 font-bold' : 'text-slate-500'
                        }`}
                      >
                        {item.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-3 px-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                Hari Tersibuk: Sabtu (78 transaksi)
              </span>
              <span>Rata-rata Harian: Rp 1.282.000</span>
            </div>
          </div>
        </div>

        {/* ABC Analysis Donut Card (1 col) */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Komposisi Kelas ABC</h2>
                <p className="text-xs text-slate-500">Berdasarkan Pareto nilai omzet stok</p>
              </div>
              <button
                aria-label="Info Analisis ABC"
                onClick={() => alert('Analisis ABC: Klasifikasi nilai barang berdasarkan omzet penjualan. Kelas A (70%), Kelas B (20%), Kelas C (10%).')}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
              >
                <Icon name="more" size={17} />
              </button>
            </div>

            {/* Donut chart graphic */}
            <div className="flex items-center justify-center my-4">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* SVG Donut Ring */}
                <svg className="w-full h-full -rotate-90 abc-donut-ring" viewBox="0 0 100 100">
                  {/* Background track */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#f1f5f9" strokeWidth="16" />
                  {/* Segment A (70% = 0.7 * 238.76 = 167.13) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="16"
                    strokeDasharray="167.13 238.76"
                    strokeDashoffset="0"
                    strokeLinecap="round"
                  />
                  {/* Segment B (20% = 0.2 * 238.76 = 47.75) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="16"
                    strokeDasharray="47.75 238.76"
                    strokeDashoffset="-167.13"
                    strokeLinecap="round"
                  />
                  {/* Segment C (10% = 0.1 * 238.76 = 23.88) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="16"
                    strokeDasharray="23.88 238.76"
                    strokeDashoffset="-214.88"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Center total */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-extrabold text-slate-900 leading-tight">156</span>
                  <span className="text-[11px] font-medium text-slate-500">Total Barang</span>
                </div>
              </div>
            </div>

            {/* Legend list */}
            <div className="space-y-2.5 mt-2">
              <div className="flex items-center justify-between p-2 rounded-xl bg-blue-50/60 border border-blue-100/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  <div>
                    <span className="text-xs font-bold text-slate-800">Kelas A</span>
                    <span className="text-[11px] text-slate-500 block">Prioritas Tinggi (Kertas & Toner)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-blue-700">70%</span>
                  <span className="text-[10px] text-slate-500 block">109 Item</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-amber-50/60 border border-amber-100/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <div>
                    <span className="text-xs font-bold text-slate-800">Kelas B</span>
                    <span className="text-[11px] text-slate-500 block">Prioritas Sedang (ATK Reguler)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-700">20%</span>
                  <span className="text-[10px] text-slate-500 block">31 Item</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-2 rounded-xl bg-emerald-50/60 border border-emerald-100/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <div>
                    <span className="text-xs font-bold text-slate-800">Kelas C</span>
                    <span className="text-[11px] text-slate-500 block">Prioritas Rendah (Aksesoris)</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-700">10%</span>
                  <span className="text-[10px] text-slate-500 block">16 Item</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('Analisis ABC')}
            className="w-full mt-4 py-2 px-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-blue-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition border border-slate-200/80 hover:border-blue-200"
          >
            <span>Buka Analisis ABC Lengkap</span>
            <Icon name="arrow" size={14} />
          </button>
        </div>
      </section>

      {/* Tables Grid: Barang Terlaris & Stok Kritis */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products Table */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Barang & Jasa Terlaris</h2>
                <p className="text-xs text-slate-500">Produk dengan omzet tertinggi bulan ini</p>
              </div>
              <button
                onClick={() => onNavigate('Barang & Stok')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-blue-50 transition"
              >
                <span>Lihat Semua</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-100">
                    <th className="py-2.5 px-3">Produk / Layanan</th>
                    <th className="py-2.5 px-3 text-center">Terjual</th>
                    <th className="py-2.5 px-3 text-right">Total Nilai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {topProducts.map((item, index) => (
                    <tr key={item.name} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              item.tone === 'blue'
                                ? 'bg-blue-50 text-blue-600'
                                : item.tone === 'violet'
                                ? 'bg-violet-50 text-violet-600'
                                : item.tone === 'amber'
                                ? 'bg-amber-50 text-amber-600'
                                : 'bg-emerald-50 text-emerald-600'
                            }`}
                          >
                            <Icon name={index === 1 || index === 3 ? 'file' : 'box'} size={16} />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800 text-xs">{item.name}</p>
                            <span className="inline-block px-1.5 py-0.2 rounded text-[10px] font-medium bg-slate-100 text-slate-600">
                              {item.category}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="font-bold text-slate-700">{item.sold}</span>
                        <span className="text-[11px] text-slate-400 block">transaksi</span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <span className="font-bold text-slate-900">{item.value}</span>
                        <span className="text-[10px] text-emerald-600 block font-medium">Margin Baik</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>Menampilkan 4 produk unggulan</span>
            <button
              onClick={() => onNavigate('Kasir')}
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              + Buat Penjualan Baru
            </button>
          </div>
        </div>

        {/* Critical Stock Alert Table */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Peringatan Stok Kritis</h2>
                  <p className="text-xs text-slate-500">Bahan & ATK di bawah batas minimum</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200 flex items-center gap-1">
                <Icon name="alert" size={13} />
                <span>5 Item Kritis</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-100">
                    <th className="py-2.5 px-3">Nama Barang</th>
                    <th className="py-2.5 px-3 text-center">Sisa Stok</th>
                    <th className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {criticalStock.map((item) => (
                    <tr key={item.name} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-3">
                        <p className="font-semibold text-slate-800 text-xs">{item.name}</p>
                        <span className="text-[11px] text-slate-400">Min. {item.min}</span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="font-bold text-slate-900 text-xs">{item.stock}</span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            item.status === 'Habis'
                              ? 'bg-rose-100 text-rose-700 border border-rose-200'
                              : 'bg-amber-100 text-amber-800 border border-amber-200'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              item.status === 'Habis' ? 'bg-rose-600' : 'bg-amber-600'
                            }`}
                          />
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 mt-2 flex items-center justify-between text-xs">
            <span className="text-slate-500">Segera pesan ke supplier langganan</span>
            <button
              onClick={() => onNavigate('Barang & Stok')}
              className="py-1 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition flex items-center gap-1.5 shadow-sm shadow-blue-500/20"
            >
              <Icon name="cart" size={13} />
              <span>Restock Sekarang</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// POS (Kasir) Module View
function KasirView() {
  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number }[]>([
    { id: 1, name: 'Kertas HVS A4 80gr', price: 60000, qty: 1 },
    { id: 2, name: 'Fotokopi A4 (Bolak-balik)', price: 300, qty: 25 },
  ]);
  const [paymentMethod, setPaymentMethod] = useState<'Tunai' | 'QRIS' | 'Transfer'>('Tunai');
  const [searchPOS, setSearchPOS] = useState('');
  const [receiptSuccess, setReceiptSuccess] = useState(false);

  const quickItems = [
    { id: 1, name: 'Kertas HVS A4 80gr', price: 60000, cat: 'Kertas' },
    { id: 2, name: 'Fotokopi A4 (1 Sisi)', price: 250, cat: 'Jasa' },
    { id: 3, name: 'Print Warna Glossy', price: 3500, cat: 'Jasa' },
    { id: 4, name: 'Jilid Spiral Kawat', price: 8000, cat: 'Jasa' },
    { id: 5, name: 'Tinta Epson 003 Hitam', price: 70000, cat: 'ATK' },
    { id: 6, name: 'Map Plastik Business File', price: 4000, cat: 'ATK' },
    { id: 7, name: 'Bolpoin Standard 0.5', price: 3000, cat: 'ATK' },
    { id: 8, name: 'Laminating Pres A4', price: 5000, cat: 'Jasa' },
  ];

  const filteredItems = quickItems.filter((i) =>
    i.name.toLowerCase().includes(searchPOS.toLowerCase())
  );

  const addToCart = (item: { id: number; name: string; price: number }) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const subtotal = cart.reduce((acc, curr) => acc + curr.price * curr.qty, 0);
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Keranjang kasir masih kosong!');
      return;
    }
    setReceiptSuccess(true);
    setTimeout(() => {
      setCart([]);
      setReceiptSuccess(false);
    }, 2800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Product Selection (2 Cols) */}
      <div className="lg:col-span-2 space-y-4">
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
              <button onClick={() => setSearchPOS('')} className="text-slate-400 hover:text-slate-600">
                <Icon name="x" size={16} />
              </button>
            )}
          </div>
          <button
            onClick={() => alert('Scanner barcode aktif.')}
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
              onClick={() => addToCart(item)}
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
                  Rp {item.price.toLocaleString('id-ID')}
                </span>
                <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition">
                  <Icon name="plus" size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Summary (1 Col) */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between h-[640px]">
        <div>
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">Nota Penjualan</h3>
              <p className="text-xs text-slate-400">Order #TRX-20240624-0065</p>
            </div>
            <button
              onClick={() => setCart([])}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold"
            >
              Reset
            </button>
          </div>

          {/* Cart items list */}
          <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1">
            {cart.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Icon name="cart" size={40} className="mx-auto mb-2 opacity-30" />
                <p className="text-xs">Keranjang masih kosong</p>
                <p className="text-[11px] text-slate-400">Pilih barang di sebelah kiri</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-between">
                  <div className="flex-1 pr-2">
                    <p className="text-xs font-bold text-slate-800">{item.name}</p>
                    <p className="text-[11px] text-slate-500">
                      @ Rp {item.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Payment & Totals */}
        <div className="border-t border-slate-100 pt-4 space-y-3">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Subtotal</span>
            <span>Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-xs text-slate-500">
            <span>PPN (11%)</span>
            <span>Rp {tax.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-base font-extrabold text-slate-900 border-t border-slate-200 pt-2">
            <span>Total Pembayaran</span>
            <span className="text-blue-600">Rp {total.toLocaleString('id-ID')}</span>
          </div>

          {/* Payment Method Selector */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {(['Tunai', 'QRIS', 'Transfer'] as const).map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`py-1.5 rounded-lg text-xs font-semibold border transition ${
                  paymentMethod === method
                    ? 'bg-blue-50 border-blue-600 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {method}
              </button>
            ))}
          </div>

          {/* Success toast */}
          {receiptSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <Icon name="check" size={16} className="text-emerald-600" />
              <span>Transaksi Sukses! Struk berhasil dicetak.</span>
            </div>
          )}

          <button
            onClick={handleCheckout}
            disabled={receiptSuccess}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition flex items-center justify-center gap-2"
          >
            <Icon name="printer" size={18} />
            <span>Selesaikan & Cetak Struk</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Barang & Stok Module View
function BarangStokView() {
  const [filterCat, setFilterCat] = useState('Semua');

  const stockList = [
    { sku: 'ATK-001', name: 'Kertas HVS A4 80gr PaperOne', cat: 'Kertas', buy: 48000, sell: 60000, stock: '24 rim', status: 'Aman' },
    { sku: 'ATK-002', name: 'Kertas HVS F4 70gr Sinar Dunia', cat: 'Kertas', buy: 42000, sell: 52000, stock: '3 rim', status: 'Menipis' },
    { sku: 'TNR-010', name: 'Toner Canon 325 Hitam', cat: 'Toner', buy: 180000, sell: 235000, stock: '1 pcs', status: 'Menipis' },
    { sku: 'MAP-005', name: 'Map Plastik Business Biru', cat: 'ATK', buy: 2500, sell: 4000, stock: '0 pcs', status: 'Habis' },
    { sku: 'STP-003', name: 'Isi Staples Kangaro No. 10', cat: 'ATK', buy: 3000, sell: 5000, stock: '2 box', status: 'Menipis' },
    { sku: 'TNT-001', name: 'Tinta Epson 003 Black Original', cat: 'Toner', buy: 55000, sell: 70000, stock: '12 btl', status: 'Aman' },
    { sku: 'JSA-001', name: 'Jasa Fotokopi A4 B/W', cat: 'Jasa', buy: 100, sell: 250, stock: 'Tersedia', status: 'Aman' },
  ];

  const filtered = filterCat === 'Semua' ? stockList : stockList.filter((i) => i.cat === filterCat);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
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
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Nama Barang</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4 text-right">Harga Beli</th>
                <th className="py-3 px-4 text-right">Harga Jual</th>
                <th className="py-3 px-4 text-center">Stok</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.sku} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 font-mono text-slate-500 font-semibold">{item.sku}</td>
                  <td className="py-3 px-4 font-bold text-slate-800">{item.name}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium">
                      {item.cat}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-600">
                    Rp {item.buy.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-900">
                    Rp {item.sell.toLocaleString('id-ID')}
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-slate-800">{item.stock}</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        item.status === 'Aman'
                          ? 'bg-emerald-100 text-emerald-700'
                          : item.status === 'Menipis'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => alert(`Edit barang: ${item.name}`)}
                      className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px] transition mr-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => alert(`Buat Purchase Order Restock: ${item.name}`)}
                      className="px-2 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] transition"
                    >
                      Restock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Pemakaian Bahan Module View
function PemakaianBahanView() {
  const materials = [
    { name: 'Kertas HVS A4 70gr PaperOne', initial: '50 rim', used: '18 rim', remaining: '32 rim', percent: 36, unit: 'Rim' },
    { name: 'Kertas HVS F4 70gr Sinar Dunia', initial: '40 rim', used: '24 rim', remaining: '16 rim', percent: 60, unit: 'Rim' },
    { name: 'Tinta Hitam Mesin Canon IR', initial: '5.000 ml', used: '1.200 ml', remaining: '3.800 ml', percent: 24, unit: 'ml' },
    { name: 'Toner Canon 325 Laser', initial: '4 cartridge', used: '3 cartridge', remaining: '1 cartridge', percent: 75, unit: 'Pcs' },
    { name: 'Plastik Laminating A4 Panfix', initial: '200 lembar', used: '45 lembar', remaining: '155 lembar', percent: 22, unit: 'Lbr' },
  ];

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
          <div key={m.name} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-sm text-slate-800">{m.name}</h4>
                <p className="text-xs text-slate-400">Satuan: {m.unit}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                m.percent > 70 ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
              }`}>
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
              <span>Stok Awal: <strong className="text-slate-700">{m.initial}</strong></span>
              <span>Terpakai: <strong className="text-slate-700">{m.used}</strong></span>
              <span>Sisa: <strong className="text-slate-900">{m.remaining}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Analisis ABC Module View
function AnalisisAbcView() {
  const abcItems = [
    { rank: 1, name: 'Kertas HVS A4 80gr', cls: 'A', value: 'Rp 45.600.000', cumPct: '42%', rec: 'Kontrol harian, safety stock ketat' },
    { rank: 2, name: 'Toner Canon IR 2520', cls: 'A', value: 'Rp 28.500.000', cumPct: '68%', rec: 'Supplier kontrak berkala' },
    { rank: 3, name: 'Kertas HVS F4 70gr', cls: 'A', value: 'Rp 14.200.000', cumPct: '71%', rec: 'Order mingguan otomatis' },
    { rank: 4, name: 'Tinta Epson 003 Color', cls: 'B', value: 'Rp 9.800.000', cumPct: '80%', rec: 'Review bulanan normal' },
    { rank: 5, name: 'Plastik Jilid & Kawat', cls: 'B', value: 'Rp 6.400.000', cumPct: '86%', rec: 'Pemesanan bi-weekly' },
    { rank: 6, name: 'Map & Amplop Coklat', cls: 'C', value: 'Rp 3.100.000', cumPct: '94%', rec: 'Pemesanan borongan 2 bulan' },
    { rank: 7, name: 'Pen & Correction Tape', cls: 'C', value: 'Rp 1.800.000', cumPct: '100%', rec: 'Pemesanan minimum berkala' },
  ];

  return (
    <div className="space-y-6">
      {/* Explanation Banner */}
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

      {/* ABC Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">Peringkat Nilai Pemakaian Barang</h3>
          <button
            onClick={() => alert('Download Laporan Analisis ABC (Excel).')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5"
          >
            <Icon name="download" size={14} />
            <span>Ekspor Hasil Analisis</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
                <th className="py-3 px-4 text-center">Rank</th>
                <th className="py-3 px-4">Nama Barang</th>
                <th className="py-3 px-4 text-center">Kelas</th>
                <th className="py-3 px-4 text-right">Nilai Pemakaian (YTD)</th>
                <th className="py-3 px-4 text-center">% Kumulatif</th>
                <th className="py-3 px-4">Rekomendasi Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {abcItems.map((item) => (
                <tr key={item.rank} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4 text-center font-bold text-slate-500">#{item.rank}</td>
                  <td className="py-3 px-4 font-bold text-slate-800">{item.name}</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                        item.cls === 'A'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : item.cls === 'B'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      Kelas {item.cls}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-900">{item.value}</td>
                  <td className="py-3 px-4 text-center font-semibold text-slate-600">{item.cumPct}</td>
                  <td className="py-3 px-4 text-slate-600">{item.rec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Keuangan Module View
function KeuanganView() {
  const transactions = [
    { id: 'KAS-01', desc: 'Pendapatan Kasir Shift Pagi', type: 'in', amount: 'Rp 850.000', time: '12:30' },
    { id: 'KAS-02', desc: 'Pembelian Kertas HVS Restock', type: 'out', amount: 'Rp 480.000', time: '10:15' },
    { id: 'KAS-03', desc: 'Jasa Cetak Banner & Skripsi', type: 'in', amount: 'Rp 400.000', time: '09:40' },
    { id: 'KAS-04', desc: 'Servis Rutin Mesin Fotokopi IR 2520', type: 'out', amount: 'Rp 250.000', time: 'Kemarin' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <span className="text-xs text-slate-500 font-medium">Total Pemasukan Bulan Ini</span>
          <h3 className="text-2xl font-extrabold text-emerald-600 mt-1">Rp 28.450.000</h3>
          <p className="text-xs text-slate-400 mt-1">↑ 14% dari bulan lalu</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <span className="text-xs text-slate-500 font-medium">Total Pengeluaran Bulan Ini</span>
          <h3 className="text-2xl font-extrabold text-rose-600 mt-1">Rp 16.200.000</h3>
          <p className="text-xs text-slate-400 mt-1">Belanja stok kertas & operasional</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <span className="text-xs text-slate-500 font-medium">Estimasi Laba Bersih</span>
          <h3 className="text-2xl font-extrabold text-blue-600 mt-1">Rp 12.250.000</h3>
          <p className="text-xs text-slate-400 mt-1">Margin operasional 43%</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">Riwayat Arus Kas Terbaru</h3>
          <button
            onClick={() => alert('+ Tambah Transaksi Keuangan Kas Masuk / Keluar.')}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition"
          >
            + Catat Kas Baru
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {transactions.map((t) => (
            <div key={t.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                    t.type === 'in' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  {t.type === 'in' ? '↓' : '↑'}
                </div>
                <div>
                  <p className="font-semibold text-xs text-slate-800">{t.desc}</p>
                  <p className="text-[11px] text-slate-400">Kode: {t.id} • {t.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-extrabold text-xs ${t.type === 'in' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {t.type === 'in' ? '+' : '-'} {t.amount}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Laporan Module View
function LaporanView() {
  const reportTypes = [
    { title: 'Laporan Penjualan Harian', desc: 'Rincian transaksi nota kasir per kasir dan produk', icon: 'file' },
    { title: 'Laporan Laba Rugi Komprehensif', desc: 'Margin keuntungan kotor dan bersih bulanan', icon: 'chart' },
    { title: 'Laporan Perputaran Stok & ABC', desc: 'Daftar stok masuk, keluar, dan klasifikasi ABC', icon: 'box' },
    { title: 'Laporan Pemakaian Bahan Fotokopi', desc: 'Kalkulasi pemakaian rim kertas dan volume tinta', icon: 'layers' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Pusat Laporan & Rekapitulasi</h2>
        <p className="text-xs text-slate-500 mt-1">Unduh dan cetak laporan operasional TokoKu secara instan</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportTypes.map((r) => (
          <div key={r.title} className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Icon name={r.icon as IconName} size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900">{r.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => alert(`Mengunduh ${r.title} format PDF...`)}
                className="flex-1 py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Icon name="download" size={14} />
                <span>PDF</span>
              </button>
              <button
                onClick={() => alert(`Mengunduh ${r.title} format Excel...`)}
                className="flex-1 py-1.5 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Icon name="download" size={14} />
                <span>Excel (.xlsx)</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Pengguna Module View
function PenggunaView() {
  const staff = [
    { name: 'Andi Setiawan', role: 'Pemilik Toko (Super Admin)', email: 'andi@tokoku.id', phone: '0812-3456-7890', status: 'Aktif' },
    { name: 'Budi Pratama', role: 'Kasir Shift Pagi', email: 'budi@tokoku.id', phone: '0813-9876-5432', status: 'Aktif' },
    { name: 'Siti Rahma', role: 'Operator Fotokopi & Desain', email: 'siti@tokoku.id', phone: '0857-1122-3344', status: 'Aktif' },
    { name: 'Deni Kurniawan', role: 'Kasir Shift Sore', email: 'deni@tokoku.id', phone: '0878-5566-7788', status: 'Aktif' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Manajemen Hak Akses & Pengguna</h2>
          <p className="text-xs text-slate-500 mt-1">Daftar staf kasir, operator fotokopi, dan administrator</p>
        </div>
        <button
          onClick={() => alert('Form Tambah Pengguna / Staf Baru dibuka.')}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-2 shadow-sm transition"
        >
          <Icon name="plus" size={16} />
          <span>+ Tambah Staf Baru</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
                <th className="py-3 px-4">Nama Lengkap</th>
                <th className="py-3 px-4">Role / Jabatan</th>
                <th className="py-3 px-4">Kontak</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {staff.map((s) => (
                <tr key={s.name} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                        {s.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <span className="font-bold text-slate-800">{s.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-600">{s.role}</td>
                  <td className="py-3 px-4 text-slate-500">
                    <div>{s.email}</div>
                    <div className="text-[10px] text-slate-400">{s.phone}</div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[11px]">
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => alert(`Pengaturan akses staf: ${s.name}`)}
                      className="text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      Kelola
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Main App Component
export default function App() {
  const [active, setActive] = useState<MenuLabel>('Dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputId = useId();

  const notifications = [
    { id: 1, title: 'Stok Kritis: Map Plastik Biru', desc: 'Sisa 0 pcs, segera pesan ke supplier.', time: '10 mnt lalu', unread: true },
    { id: 2, title: 'Transaksi Berhasil', desc: 'Order #TRX-0064 sebesar Rp 180.000 sukses.', time: '25 mnt lalu', unread: false },
    { id: 3, title: 'Pemakaian Toner Canon IR', desc: 'Toner mencapai batas minimum 1 cartridge.', time: '1 jam lalu', unread: true },
  ];

  return (
    <div className="min-h-screen bg-slate-50/70 flex text-slate-900 antialiased font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar active={active} onChange={setActive} />
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 transform transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar active={active} onChange={setActive} onCloseMobile={() => setMobileMenuOpen(false)} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Sticky Glassmorphic Topbar */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 transition-all">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Left: Mobile hamburger & Brand */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
                aria-label="Buka Menu"
              >
                <Icon name="grid" size={20} />
              </button>

              <div className="lg:hidden flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-sm flex items-center justify-center">
                  T
                </div>
                <span className="font-bold text-base text-slate-900">TokoKu</span>
              </div>
            </div>

            {/* Center: Search input */}
            <div className="flex-1 max-w-md hidden sm:block">
              <label
                htmlFor={searchInputId}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-100/80 hover:bg-slate-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 border border-transparent focus-within:border-blue-500 transition-all text-xs text-slate-500"
              >
                <Icon name="search" size={16} className="text-slate-400" />
                <input
                  id={searchInputId}
                  type="text"
                  placeholder="Cari data stok, laporan, harga, atau nota... (Ctrl+K)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent w-full focus:outline-none text-slate-800 placeholder:text-slate-400 font-medium"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600">
                    <Icon name="x" size={14} />
                  </button>
                )}
              </label>
            </div>

            {/* Right: Quick Actions & Profile */}
            <div className="flex items-center gap-3 relative">
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition relative"
                  aria-label="Pemberitahuan"
                >
                  <Icon name="bell" size={20} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
                </button>

                {/* Notification Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 z-50">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-slate-900">Pemberitahuan</h4>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700">
                          2 Baru
                        </span>
                      </div>
                      <button
                        onClick={() => setShowNotifications(false)}
                        className="text-xs text-slate-400 hover:text-slate-600"
                      >
                        Tutup
                      </button>
                    </div>
                    <div className="divide-y divide-slate-100 mt-2 max-h-72 overflow-y-auto">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`py-2.5 px-2 rounded-xl transition ${
                            n.unread ? 'bg-blue-50/50' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <p className="text-xs font-bold text-slate-800">{n.title}</p>
                            <span className="text-[10px] text-slate-400">{n.time}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">{n.desc}</p>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => {
                        alert('Semua notifikasi ditandai dibaca.');
                        setShowNotifications(false);
                      }}
                      className="w-full mt-3 py-1.5 text-center text-xs font-semibold text-blue-600 hover:text-blue-700 border-t border-slate-100 pt-2"
                    >
                      Tandai Semua Sudah Dibaca
                    </button>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="h-6 w-px bg-slate-200 hidden sm:block" />

              {/* Top User Profile */}
              <div
                onClick={() => setActive('Pengguna')}
                className="flex items-center gap-2.5 pl-1 cursor-pointer hover:opacity-85 transition"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                  AS
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-slate-800 leading-tight">Andi Setiawan</p>
                  <p className="text-[11px] text-slate-500 leading-tight">Pemilik</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Horizontal Navigation Tabs */}
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {menu.map((item) => (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                active === item.label
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Icon name={item.icon} size={14} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Content Container */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">
          {active === 'Dashboard' && <DashboardView onNavigate={setActive} />}
          {active === 'Kasir' && <KasirView />}
          {active === 'Barang & Stok' && <BarangStokView />}
          {active === 'Pemakaian Bahan' && <PemakaianBahanView />}
          {active === 'Analisis ABC' && <AnalisisAbcView />}
          {active === 'Keuangan' && <KeuanganView />}
          {active === 'Laporan' && <LaporanView />}
          {active === 'Pengguna' && <PenggunaView />}
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-slate-200/80 bg-white py-4 px-8 text-center text-xs text-slate-400">
          <p>© 2024 TokoKu POS & Inventory ATK Fotokopi. Semua hak dilindungi.</p>
        </footer>
      </div>
    </div>
  );
}
