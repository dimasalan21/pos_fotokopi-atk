import { useState } from "react";
import type { User } from "@/types/domain";
import type { MenuLabel } from "@/types/navigation";
import { Icon } from "@/components/ui/Icon";

export interface LowStockNotification {
  id: string;
  name: string;
  stockLabel: string;
  status: "Menipis" | "Habis";
}

export interface TopbarProps {
  activePage: MenuLabel;
  user: Pick<User, "name" | "role">;
  lowStockItems: readonly LowStockNotification[];
  onOpenMobileMenu: () => void;
  onLogout: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Topbar({
  activePage,
  user,
  lowStockItems,
  onOpenMobileMenu,
  onLogout,
}: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationsRead, setNotificationsRead] = useState(false);
  const roleLabel = user.role === "owner" ? "Pemilik" : "Kasir";
  const hasUnread = !notificationsRead && lowStockItems.length > 0;

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Mobile hamburger & Current Page Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden min-h-[44px] min-w-[44px] p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition flex items-center justify-center"
            aria-label="Buka Menu"
          >
            <Icon name="grid" size={20} />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-sm sm:text-base text-slate-900 truncate">
                {activePage}
              </h1>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                Data Demo
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              TokoKu ATK & Fotokopi • Pembayaran Tunai
            </p>
          </div>
        </div>

        {/* Right: Notifications, User Info & Logout */}
        <div className="flex items-center gap-2 sm:gap-3 relative">
          {/* Low-stock Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className="min-h-[44px] min-w-[44px] p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition relative flex items-center justify-center"
              aria-label="Pemberitahuan Stok"
            >
              <Icon name="bell" size={20} />
              {hasUnread && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-slate-900">Peringatan Stok</h4>
                    {lowStockItems.length > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700">
                        {lowStockItems.length} Item
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1"
                  >
                    Tutup
                  </button>
                </div>

                <div className="divide-y divide-slate-100 mt-2 max-h-64 overflow-y-auto">
                  {lowStockItems.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-500">
                      Semua stok barang dalam kondisi aman.
                    </p>
                  ) : (
                    lowStockItems.map((item) => (
                      <div key={item.id} className="py-2.5 px-2 rounded-xl hover:bg-slate-50">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-slate-800">{item.name}</p>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                              item.status === "Habis"
                                ? "bg-rose-100 text-rose-700"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Sisa stok: {item.stockLabel}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {lowStockItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setNotificationsRead(true);
                      setShowNotifications(false);
                    }}
                    className="w-full mt-3 py-2 text-center text-xs font-semibold text-blue-600 hover:text-blue-700 border-t border-slate-100 pt-2"
                  >
                    Tandai Sudah Dibaca
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* User Name & Role */}
          <div className="flex items-center gap-2.5 pl-1">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
              {getInitials(user.name)}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold text-slate-800 leading-tight">{user.name}</p>
              <span
                className={`inline-block mt-0.5 px-1.5 py-0.2 rounded text-[10px] font-bold ${
                  user.role === "owner"
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                }`}
              >
                {roleLabel}
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={onLogout}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 hover:border-rose-200 text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Icon name="logout" size={15} />
            <span className="hidden sm:inline">Keluar</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
