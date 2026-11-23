import type { StaffUser } from "@/features/users/constants/userData";

export interface UserTableProps {
  users: readonly StaffUser[];
  onManageUser: (user: StaffUser) => void;
}

export function UserTable({ users, onManageUser }: UserTableProps) {
  return (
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
            {users.map((s) => (
              <tr key={s.name} className="hover:bg-slate-50 transition">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                      {s.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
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
                    onClick={() => onManageUser(s)}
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
  );
}
export default UserTable;
