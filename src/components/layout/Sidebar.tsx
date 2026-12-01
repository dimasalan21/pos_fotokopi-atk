import type { User } from "@/types/domain";
import type { MenuItem, MenuLabel } from "@/types/navigation";
import { Icon } from "@/components/ui/Icon";

export interface SidebarProps {
  active: MenuLabel;
  menuItems: readonly MenuItem[];
  user: Pick<User, "name" | "role">;
  criticalCount: number;
  onChange: (label: MenuLabel) => void;
  onLogout: () => void;
  onResetDemo?: () => void;
  onCloseMobile?: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Sidebar({
  active,
  menuItems,
  user,
  criticalCount,
  onChange,
  onLogout,
  onResetDemo,
  onCloseMobile,
}: SidebarProps) {
  const roleLabel = user.role === "owner" ? "Pemilik" : "Kasir";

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
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  DEMO
                </span>
              </div>
              <p className="text-xs text-slate-400">ATK & Fotokopi</p>
            </div>
          </div>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="lg:hidden min-h-[44px] min-w-[44px] p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition flex items-center justify-center"
              aria-label="Tutup Menu"
            >
              <Icon name="x" size={20} />
            </button>
          )}
        </div>

        {/* Navigation Section */}
        <div className="mb-2 px-3">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Menu {roleLabel}
          </p>
        </div>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = active === item.label;
            const badge = item.label === "Barang & Stok" && criticalCount > 0 ? criticalCount : 0;

            return (
              <button
                key={item.label}
                onClick={() => {
                  onChange(item.label);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    name={item.icon}
                    size={19}
                    className={
                      isActive
                        ? "text-white"
                        : "text-slate-400 group-hover:text-blue-400 transition-colors"
                    }
                  />
                  <span>{item.label}</span>
                </div>
                {badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      isActive
                        ? "bg-white text-blue-700"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom widgets: Demo Notice & Active User */}
      <div className="space-y-3 pt-4 mt-6 border-t border-slate-800/80">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-800/90 to-slate-800/40 border border-slate-700/60 relative overflow-hidden">
          <p className="text-xs font-semibold text-amber-300">Data Demo (In-Memory)</p>
          <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
            Data prototipe berada di memori sementara dan kembali ke kondisi awal saat halaman dimuat
            ulang.
          </p>
          {user.role === "owner" && onResetDemo && (
            <button
              type="button"
              onClick={onResetDemo}
              className="mt-3 w-full min-h-[40px] py-1.5 px-3 rounded-lg bg-slate-700/80 hover:bg-slate-700 text-amber-300 hover:text-amber-200 text-xs font-semibold transition border border-slate-600/50 flex items-center justify-center gap-1.5"
            >
              <Icon name="refresh" size={14} />
              <span>Reset Data Demo</span>
            </button>
          )}
        </div>

        {/* User Profile & Logout */}
        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-800/50 border border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center ring-2 ring-slate-700 shrink-0">
              {getInitials(user.name)}
            </div>
            <div className="text-left min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <p className="text-[11px] text-slate-400">{roleLabel}</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Keluar dari akun"
            title="Keluar"
            onClick={onLogout}
            className="min-h-[44px] min-w-[44px] p-2 text-slate-300 hover:text-rose-300 rounded-lg hover:bg-slate-700/60 transition flex items-center justify-center shrink-0"
          >
            <Icon name="logout" size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
