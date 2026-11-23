import { useState, useId } from "react";
import { Icon } from "@/components/ui/Icon";

export interface TopbarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onOpenMobileMenu: () => void;
  onNavigateProfile: () => void;
}

export function Topbar({
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onNavigateProfile,
}: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const searchInputId = useId();

  const notifications = [
    {
      id: 1,
      title: "Stok Kritis: Map Plastik Biru",
      desc: "Sisa 0 pcs, segera pesan ke supplier.",
      time: "10 mnt lalu",
      unread: true,
    },
    {
      id: 2,
      title: "Transaksi Berhasil",
      desc: "Order #TRX-0064 sebesar Rp 180.000 sukses.",
      time: "25 mnt lalu",
      unread: false,
    },
    {
      id: 3,
      title: "Pemakaian Toner Canon IR",
      desc: "Toner mencapai batas minimum 1 cartridge.",
      time: "1 jam lalu",
      unread: true,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Mobile hamburger & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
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
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-100/80 hover:bg-slate-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20 border border-transparent focus-within:border-blue-500 transition-all text-xs text-slate-500 cursor-text"
          >
            <Icon name="search" size={16} className="text-slate-400" />
            <input
              id={searchInputId}
              type="text"
              placeholder="Cari data stok, laporan, harga, atau nota... (Ctrl+K)"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-transparent w-full focus:outline-none text-slate-800 placeholder:text-slate-400 font-medium"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="text-slate-400 hover:text-slate-600"
              >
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
                        n.unread ? "bg-blue-50/50" : "hover:bg-slate-50"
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
                    alert("Semua notifikasi ditandai dibaca.");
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
            onClick={onNavigateProfile}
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
  );
}
export default Topbar;
