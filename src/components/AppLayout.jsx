import { Outlet, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { House, Library, LifeBuoy, UserRound, Shield, LogOut } from "lucide-react";
import Logo from "./Logo.jsx";
import DemoBanner from "./DemoBanner.jsx";
import { Sidebar, DesktopSidebar, MobileSidebar, SidebarLink, useSidebar } from "./aceternity/Sidebar.jsx";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/backend.js";

const NAV = [
  { to: "/", label: "Accueil", icon: House, end: true },
  { to: "/parcours", label: "Parcours", icon: Library },
  { to: "/aide", label: "Aide", icon: LifeBuoy },
  { to: "/profil", label: "Profil", icon: UserRound },
];

function Account({ forceOpen = false, onLogout }) {
  const { profile, user } = useAuth();
  const { open } = useSidebar();
  const show = forceOpen || open;
  const name = profile?.full_name || user?.email || "";
  return (
    <div className="border-t border-ink-800 pt-4">
      <div className="flex items-center gap-3 px-1.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lamp-400 text-sm font-semibold text-ink-950">
          {(name[0] || "?").toUpperCase()}
        </div>
        <motion.div initial={false} animate={{ opacity: show ? 1 : 0 }} className="min-w-0">
          <p className="truncate text-sm font-medium text-paper-50">{profile?.full_name || "Mon compte"}</p>
          <p className="truncate text-xs text-ink-300">{user?.email}</p>
        </motion.div>
      </div>
      <button onClick={onLogout} className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-300 transition-colors hover:bg-ink-800/60 hover:text-paper-50">
        <LogOut className="h-[20px] w-[20px] shrink-0" />
        <motion.span initial={false} animate={{ opacity: show ? 1 : 0 }} className="whitespace-pre">
          Se déconnecter
        </motion.span>
      </button>
    </div>
  );
}

function SidebarContent({ items, mobile = false, onNavigate, onLogout }) {
  const { open } = useSidebar();
  return (
    <div className="flex h-full flex-col">
      <div className="px-1.5">
        <Logo tone="ink" showText={mobile || open} to="/" />
      </div>
      <nav className="mt-10 flex flex-col gap-1" aria-label="Navigation principale">
        {items.map((l) => (
          <SidebarLink key={l.to} {...l} forceOpen={mobile} onClick={onNavigate} />
        ))}
      </nav>
      <div className="mt-auto">
        <Account forceOpen={mobile} onLogout={onLogout} />
      </div>
    </div>
  );
}

function Shell() {
  const { profile } = useAuth();
  const { setOpen } = useSidebar();
  const navigate = useNavigate();
  const items = profile?.is_admin ? [...NAV, { to: "/admin", label: "Admin", icon: Shield }] : NAV;

  const logout = async () => {
    await api.auth.signOut();
    navigate("/connexion");
  };

  return (
    <div className="min-h-screen bg-paper">
      <DesktopSidebar>
        <SidebarContent items={items} onLogout={logout} />
      </DesktopSidebar>
      <MobileSidebar header={<Logo tone="ink" size="sm" />}>
        <SidebarContent items={items} mobile onNavigate={() => setOpen(false)} onLogout={logout} />
      </MobileSidebar>
      <div className="lg:pl-[76px]">
        <DemoBanner />
        <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-12 lg:py-14">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function AppLayout() {
  return (
    <Sidebar>
      <Shell />
    </Sidebar>
  );
}
