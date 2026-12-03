import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Search, Menu, X, LogOut, UserRound, Shield, LifeBuoy, BookOpen, House } from "lucide-react";
import Logo from "./Logo.jsx";
import DemoBanner from "./DemoBanner.jsx";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/backend.js";
import { cn } from "../lib/cn.js";

function SearchBox({ className = "", onDone }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [q, setQ] = useState(new URLSearchParams(location.search).get("q") || "");
  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/parcours?q=${encodeURIComponent(q.trim())}` : "/parcours");
    onDone?.();
  };
  return (
    <form onSubmit={submit} role="search" className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Rechercher une leçon, un outil, un sujet…"
        aria-label="Rechercher dans les parcours"
        className="h-12 w-full rounded-full border border-ink bg-mist pl-11 pr-4 text-sm text-ink placeholder:text-ink-muted focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200"
      />
    </form>
  );
}

function UserMenu({ onLogout }) {
  const { profile, user } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const name = profile?.full_name || user?.email || "";
  const initials = name.split(/[\s@]/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join("");
  const item = "flex items-center gap-3 px-4 py-2.5 text-sm text-ink hover:bg-mist hover:text-brand-700";
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm font-bold text-white"
        aria-label="Mon compte"
        aria-expanded={open}
      >
        {initials || "?"}
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-lg border border-line bg-white shadow-pop">
          <div className="flex items-center gap-3 border-b border-line-soft px-4 py-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-base font-bold text-white">{initials || "?"}</div>
            <div className="min-w-0">
              <p className="truncate font-bold">{profile?.full_name || "Mon compte"}</p>
              <p className="truncate text-xs text-ink-muted">{user?.email}</p>
            </div>
          </div>
          <div className="py-2" onClick={() => setOpen(false)}>
            <Link to="/" className={item}><House className="h-4 w-4" /> Mon apprentissage</Link>
            <Link to="/parcours" className={item}><BookOpen className="h-4 w-4" /> Tous les parcours</Link>
            <Link to="/profil" className={item}><UserRound className="h-4 w-4" /> Profil et objectifs</Link>
            <Link to="/aide" className={item}><LifeBuoy className="h-4 w-4" /> Aide</Link>
            {profile?.is_admin && <Link to="/admin" className={item}><Shield className="h-4 w-4" /> Administration</Link>}
          </div>
          <div className="border-t border-line-soft py-2">
            <button onClick={onLogout} className={cn(item, "w-full")}><LogOut className="h-4 w-4" /> Se déconnecter</button>
          </div>
        </div>
      )}
    </div>
  );
}

export function TopNav() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const logout = async () => {
    await api.auth.signOut();
    navigate("/connexion");
  };
  const link = ({ isActive }) => cn("rounded-md px-3 py-2 text-sm font-medium hover:text-brand-700", isActive ? "text-brand-700" : "text-ink");

  return (
    <header className="sticky top-0 z-40 border-b border-line-soft bg-white shadow-[0_2px_4px_rgba(0,0,0,.06)]">
      <div className="mx-auto flex h-[72px] max-w-page items-center gap-4 px-4 sm:px-6">
        <button className="rounded-md p-2 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Ouvrir le menu">
          <Menu className="h-6 w-6" />
        </button>
        <Logo className="mr-2" />
        <NavLink to="/parcours" className={cn(link, "hidden lg:inline-flex")}>Parcours</NavLink>
        <SearchBox className="hidden flex-1 md:block" />
        <nav className="ml-auto flex items-center gap-1">
          <NavLink to="/" end className={cn(link, "hidden lg:inline-flex")}>Mon apprentissage</NavLink>
          <NavLink to="/aide" className={cn(link, "hidden lg:inline-flex")}>Aide</NavLink>
          {profile?.is_admin && <NavLink to="/admin" className={cn(link, "hidden lg:inline-flex")}>Admin</NavLink>}
          <div className="ml-2"><UserMenu onLogout={logout} /></div>
        </nav>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-white shadow-pop">
            <div className="flex items-center justify-between border-b border-line-soft p-4">
              <Logo size="sm" />
              <button onClick={() => setMobileOpen(false)} className="rounded-md p-2" aria-label="Fermer le menu"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-4"><SearchBox onDone={() => setMobileOpen(false)} /></div>
            <nav className="flex flex-col px-2" onClick={() => setMobileOpen(false)}>
              {[
                ["/", "Mon apprentissage"],
                ["/parcours", "Tous les parcours"],
                ["/profil", "Profil et objectifs"],
                ["/aide", "Aide"],
                ...(profile?.is_admin ? [["/admin", "Administration"]] : []),
              ].map(([to, label]) => (
                <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => cn("rounded-md px-3 py-3 font-medium", isActive ? "bg-brand-50 text-brand-700" : "text-ink")}>
                  {label}
                </NavLink>
              ))}
            </nav>
            <button onClick={logout} className="mt-auto flex items-center gap-3 border-t border-line-soft px-5 py-4 text-sm font-medium">
              <LogOut className="h-4 w-4" /> Se déconnecter
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <DemoBanner />
      <TopNav />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-ink text-white">
        <div className="mx-auto flex max-w-page flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo invert size="sm" />
          <p className="text-sm text-white/70">© {new Date().getFullYear()} Clariv · Formation IA et revenus en ligne</p>
        </div>
      </footer>
    </div>
  );
}
