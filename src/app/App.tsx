import { useState } from "react";
import { AppProvider, useAppStore } from "@/store/AppContext";
import { selectCriticalItemCount, selectPublicItemsForCashier } from "@/store/selectors";
import {
  getLandingPageForRole,
  getMenuForRole,
  isMenuAllowedForRole,
  type MenuLabel,
} from "@/types/navigation";
import { formatStock, getStockStatus } from "@/utils/format";
import { AppLayout } from "@/components/layout/AppLayout";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";
import { PosPage } from "@/features/pos/pages/PosPage";
import { InventoryPage } from "@/features/inventory/pages/InventoryPage";
import { MaterialsPage } from "@/features/materials/pages/MaterialsPage";
import { AbcPage } from "@/features/abc/pages/AbcPage";
import { FinancePage } from "@/features/finance/pages/FinancePage";
import { ReportsPage } from "@/features/reports/pages/ReportsPage";
import { UsersPage } from "@/features/users/pages/UsersPage";
import { TransactionsPage } from "@/features/transactions/pages/TransactionsPage";
import type { LowStockNotification } from "@/components/layout/Topbar";

function AppShell() {
  const { state, dispatch, currentUser, resetDemoData } = useAppStore();
  const [active, setActive] = useState<MenuLabel>("Dashboard");

  if (!currentUser) {
    return (
      <LoginPage
        users={state.users}
        onLogin={(user) => {
          dispatch({ type: "AUTH_LOGIN", payload: { userId: user.id } });
          setActive(getLandingPageForRole(user.role));
        }}
      />
    );
  }

  const menuItems = getMenuForRole(currentUser.role);
  const safeActive: MenuLabel = isMenuAllowedForRole(active, currentUser.role)
    ? active
    : getLandingPageForRole(currentUser.role);

  const publicItems = selectPublicItemsForCashier(state);
  const lowStockItems: LowStockNotification[] = publicItems
    .filter((item) => item.stock <= item.minStock)
    .map((item) => ({
      id: item.id,
      name: item.name,
      stockLabel: formatStock(item.stock, item.unit, item.packSize, item.packUnit),
      status: getStockStatus(item) === "Habis" ? "Habis" : "Menipis",
    }));

  const criticalCount = selectCriticalItemCount(state);

  const handleLogout = () => {
    dispatch({ type: "AUTH_LOGOUT" });
  };

  const renderPage = () => {
    if (currentUser.role === "cashier") {
      switch (safeActive) {
        case "Kasir":
          return <PosPage />;
        case "Barang & Stok":
          return <InventoryPage />;
        case "Riwayat Transaksi":
          return <TransactionsPage />;
        default:
          return <PosPage />;
      }
    }

    switch (safeActive) {
      case "Dashboard":
        return <DashboardPage onNavigate={setActive} />;
      case "Kasir":
        return <PosPage />;
      case "Barang & Stok":
        return <InventoryPage />;
      case "Pemakaian Bahan":
        return <MaterialsPage />;
      case "Klasifikasi ABC":
        return <AbcPage />;
      case "Keuangan":
        return <FinancePage />;
      case "Laporan":
        return <ReportsPage />;
      case "Pengguna":
        return <UsersPage />;
      case "Riwayat Transaksi":
        return <TransactionsPage />;
      default:
        return <DashboardPage onNavigate={setActive} />;
    }
  };

  return (
    <AppLayout
      active={safeActive}
      menuItems={menuItems}
      user={{ name: currentUser.name, role: currentUser.role }}
      criticalCount={criticalCount}
      lowStockItems={lowStockItems}
      onNavigate={setActive}
      onLogout={handleLogout}
      onResetDemo={currentUser.role === "owner" ? resetDemoData : undefined}
    >
      {renderPage()}
    </AppLayout>
  );
}

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
