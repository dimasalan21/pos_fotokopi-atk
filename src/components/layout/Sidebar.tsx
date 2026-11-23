import type { MenuLabel } from "@/types/navigation";
import { menu } from "@/types/navigation";
import { Icon } from "@/components/ui/Icon";

export interface SidebarProps {
  active: MenuLabel;
  onChange: (label: MenuLabel) => void;
  onCloseMobile?: () => void;
}

export function Sidebar({ active, onChange, onCloseMobile }: SidebarProps) {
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
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Menu Utama
          </p>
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
                {item.badge ? (
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      isActive
                        ? "bg-white text-blue-700"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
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
            onClick={() =>
              alert("Pusat Bantuan: Buka dokumentasi dan panduan TokoKu ATK & Fotokopi.")
            }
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
            onClick={() => alert("Profil: Andi Setiawan (Pemilik Toko). Status: Admin Utama.")}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-700/60 transition"
          >
            <Icon name="more" size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;
