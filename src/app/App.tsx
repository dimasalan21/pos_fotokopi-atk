import { useState } from "react";
import type { MenuLabel } from "@/types/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";
import { PosPage } from "@/features/pos/pages/PosPage";
import { InventoryPage } from "@/features/inventory/pages/InventoryPage";
import { MaterialsPage } from "@/features/materials/pages/MaterialsPage";
import { AbcPage } from "@/features/abc/pages/AbcPage";
import { FinancePage } from "@/features/finance/pages/FinancePage";
import { ReportsPage } from "@/features/reports/pages/ReportsPage";
import { UsersPage } from "@/features/users/pages/UsersPage";

export function App() {
  const [active, setActive] = useState<MenuLabel>("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <AppLayout
      active={active}
      onNavigate={setActive}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
    >
      {active === "Dashboard" && <DashboardPage onNavigate={setActive} />}
      {active === "Kasir" && <PosPage />}
      {active === "Barang & Stok" && <InventoryPage />}
      {active === "Pemakaian Bahan" && <MaterialsPage />}
      {active === "Analisis ABC" && <AbcPage />}
      {active === "Keuangan" && <FinancePage />}
      {active === "Laporan" && <ReportsPage />}
      {active === "Pengguna" && <UsersPage />}
    </AppLayout>
  );
}

export default App;
