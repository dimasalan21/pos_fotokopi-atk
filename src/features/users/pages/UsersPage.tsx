import { Icon } from "@/components/ui/Icon";
import type { StaffUser } from "@/features/users/constants/userData";
import { staffList } from "@/features/users/constants/userData";
import { UserTable } from "@/features/users/components/UserTable";

export function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Manajemen Hak Akses & Pengguna</h2>
          <p className="text-xs text-slate-500 mt-1">
            Daftar staf kasir, operator fotokopi, dan administrator
          </p>
        </div>
        <button
          onClick={() => alert("Form Tambah Pengguna / Staf Baru dibuka.")}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-2 shadow-sm transition"
        >
          <Icon name="plus" size={16} />
          <span>+ Tambah Staf Baru</span>
        </button>
      </div>

      <UserTable
        users={staffList}
        onManageUser={(user: StaffUser) => alert(`Pengaturan akses staf: ${user.name}`)}
      />
    </div>
  );
}
export default UsersPage;
