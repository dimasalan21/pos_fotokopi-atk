import { useState } from "react";
import type { MenuLabel } from "@/types/navigation";
import { Icon } from "@/components/ui/Icon";
import { KpiCard } from "@/components/ui/KpiCard";
import { SalesChart } from "@/features/dashboard/components/SalesChart";
import { AbcDonutCard } from "@/features/dashboard/components/AbcDonutCard";
import { TopProductsTable } from "@/features/dashboard/components/TopProductsTable";
import { CriticalStockTable } from "@/features/dashboard/components/CriticalStockTable";

export interface DashboardPageProps {
  onNavigate: (page: MenuLabel) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [period, setPeriod] = useState("Hari ini");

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
      <section
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        aria-label="Statistik Toko"
      >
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
        <SalesChart onViewReport={() => onNavigate("Laporan")} />
        <AbcDonutCard onViewAbc={() => onNavigate("Klasifikasi ABC")} />
      </section>

      {/* Tables Grid: Barang Terlaris & Stok Kritis */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopProductsTable
          onViewAll={() => onNavigate("Barang & Stok")}
          onNewSale={() => onNavigate("Kasir")}
        />
        <CriticalStockTable onRestock={() => onNavigate("Barang & Stok")} />
      </section>
    </div>
  );
}
export default DashboardPage;
