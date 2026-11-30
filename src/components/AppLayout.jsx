import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Library, LifeBuoy, UserRound, Shield, LogOut } from "lucide-react";
import Logo from "./Logo.jsx";
import DemoBanner from "./DemoBanner.jsx";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/backend.js";

const NAV = [
  { to: "/", label: "Accueil", icon: LayoutDashboard, end: true },
  { to: "/parcours", label: "Parcours", icon: Library },
  { to: "/aide", label: "Aide", icon: LifeBuoy },
  { to: "/profil", label: "Profil", icon: UserRound },
];

export default function AppLayout() {
  const { profile, user } = useAuth();
  const navigate = useNavigate();
  const items = profile?.is_admin ? [...NAV, { to: "/admin", label: "Admin", icon: Shield }] : NAV;
  const name = profile?.full_name || user?.email || "";

  const logout = async () => {
    await api.auth.signOut();
    navigate("/connexion");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
      isActive ? "bg-brand-50 text-brand-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <div className="min-h-screen">
      <DemoBanner />
      {/* Barre latérale (ordinateur) */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-slate-200 bg-white px-4 py-6">
        <Logo className="px-2" />
        <nav className="mt-8 flex flex-col gap-1">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto border-t border-slate-100 pt-4">
          <div className="flex items-center gap-3 px-2">
            <div className="h-9 w-9 rounded-full bg-brand-100 text-brand-800 flex items-center justify-center text-sm font-semibold">
              {(name[0] || "?").toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900">{profile?.full_name || "Mon compte"}</p>
              <p className="truncate text-xs text-slate-500">{user?.email}</p>
            </div>
          </div>
          <button onClick={logout} className="btn-ghost mt-3 w-full justify-start">
            <LogOut className="h-4 w-4" /> Se déconnecter
          </button>
        </div>
      </aside>

      {/* En-tête (mobile) */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur">
        <Logo size="sm" />
        <button onClick={logout} className="btn-ghost px-2 py-1.5" aria-label="Se déconnecter">
          <LogOut className="h-4 w-4" />
        </button>
      </header>

      <main className="lg:pl-64 pb-24 lg:pb-10">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <Outlet />
        </div>
      </main>

      {/* Navigation basse (mobile) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 grid border-t border-slate-200 bg-white" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${isActive ? "text-brand-800" : "text-slate-500"}`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
