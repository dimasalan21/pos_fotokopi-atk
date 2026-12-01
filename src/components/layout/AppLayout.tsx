import { useState } from "react";
import type { User } from "@/types/domain";
import type { MenuItem, MenuLabel } from "@/types/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar, type LowStockNotification } from "@/components/layout/Topbar";
import { Icon } from "@/components/ui/Icon";

export interface AppLayoutProps {
  active: MenuLabel;
  menuItems: readonly MenuItem[];
  user: Pick<User, "name" | "role">;
  criticalCount: number;
  lowStockItems: readonly LowStockNotification[];
  onNavigate: (page: MenuLabel) => void;
  onLogout: () => void;
  onResetDemo?: () => void;
  children: React.ReactNode;
}

export function AppLayout({
  active,
  menuItems,
  user,
  criticalCount,
  lowStockItems,
  onNavigate,
  onLogout,
  onResetDemo,
  children,
}: AppLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/70 flex text-slate-900 antialiased font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block print:hidden">
        <Sidebar
          active={active}
          menuItems={menuItems}
          user={user}
          criticalCount={criticalCount}
          onChange={onNavigate}
          onLogout={onLogout}
          onResetDemo={onResetDemo}
        />
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden print:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 transform transition-transform duration-300 ease-in-out lg:hidden print:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          active={active}
          menuItems={menuItems}
          user={user}
          criticalCount={criticalCount}
          onChange={onNavigate}
          onLogout={onLogout}
          onResetDemo={onResetDemo}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <div className="print:hidden">
          <Topbar
            activePage={active}
            user={user}
            lowStockItems={lowStockItems}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onLogout={onLogout}
          />
        </div>

        {/* Mobile Horizontal Navigation Tabs */}
        <div className="lg:hidden print:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.label)}
              className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                active === item.label
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Icon name={item.icon} size={14} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Content Container */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">{children}</main>

        {/* Footer */}
        <footer className="print:hidden border-t border-slate-200/80 bg-white py-4 px-8 text-center text-xs text-slate-400">
          <p>
            © 2026 TokoKu ATK & Fotokopi — Prototipe Aplikasi (Data Demo In-Memory).
          </p>
        </footer>
      </div>
    </div>
  );
}

export default AppLayout;
