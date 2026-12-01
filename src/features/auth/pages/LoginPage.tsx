import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { DEMO_ACCOUNTS } from "@/features/auth/constants/demoAccounts";
import type { User } from "@/types/domain";

export interface LoginPageProps {
  users: readonly User[];
  onLogin: (user: User) => void;
}

export function LoginPage({ users, onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const normalized = username.trim().toLowerCase();
    const matchedUser = users.find((u) => u.username.toLowerCase() === normalized);

    if (!matchedUser) {
      setError("Username tidak ditemukan.");
      return;
    }

    if (!matchedUser.active) {
      setError("Akun ini berstatus Nonaktif. Hubungi Pemilik untuk mengaktifkan kembali.");
      return;
    }

    const demoCred = DEMO_ACCOUNTS.find(
      (acc) => acc.username.toLowerCase() === normalized,
    );
    const expectedPassword = demoCred ? demoCred.password : "demo123";

    if (password !== expectedPassword) {
      setError("Kata sandi demo tidak sesuai.");
      return;
    }

    onLogin(matchedUser);
  };

  const handleQuickFill = (role: "owner" | "cashier") => {
    setError(null);
    const demoAccount = DEMO_ACCOUNTS.find((acc) => acc.role === role);
    if (!demoAccount) return;
    setUsername(demoAccount.username);
    setPassword(demoAccount.password);

    const activeUser = users.find(
      (u) => u.username.toLowerCase() === demoAccount.username.toLowerCase() && u.active,
    );
    if (activeUser) {
      onLogin(activeUser);
    } else {
      setError(`Akun demo ${demoAccount.roleLabel} sedang nonaktif.`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 antialiased">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white p-7 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-blue-500/20 blur-2xl pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/30 ring-2 ring-white/15">
              T
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-xl tracking-tight">TokoKu</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 uppercase tracking-wider">
                  DEMO
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Aplikasi POS, Persediaan & Keuangan ATK Fotokopi
              </p>
            </div>
          </div>
        </div>

        <div className="p-7 space-y-5">
          {/* Demo Notice */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900">
            <p className="font-bold flex items-center gap-1.5">
              <Icon name="lock" size={14} className="text-amber-700" />
              <span>Data Demo (In-Memory Prototipe)</span>
            </p>
            <p className="text-[11px] text-amber-800 mt-1 leading-relaxed">
              Seluruh data disimpan sementara di memori browser dan akan kembali ke data awal saat
              halaman dimuat ulang. Pembatasan peran di antarmuka ini adalah simulasi prototipe.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-username"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Username
              </label>
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Contoh: pemilik atau kasir1"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm text-slate-900"
                autoComplete="username"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-bold text-slate-700 mb-1.5"
              >
                Kata Sandi
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi demo"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm text-slate-900"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-700 flex items-center gap-2">
                <Icon name="alert" size={15} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition"
            >
              Masuk ke Aplikasi
            </button>
          </form>

          {/* Quick-fill DEMO buttons */}
          <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Akses Cepat Akun Demo
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleQuickFill("owner")}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <Icon name="users" size={15} />
                <span>Masuk sebagai Pemilik</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill("cashier")}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <Icon name="cart" size={15} />
                <span>Masuk sebagai Kasir</span>
              </button>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 text-[11px] text-slate-600 space-y-1">
              {DEMO_ACCOUNTS.map((acc) => (
                <div key={acc.userId} className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700">
                    {acc.roleLabel} ({acc.name})
                  </span>
                  <span className="font-mono text-slate-500">
                    {acc.username} / {acc.password}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
