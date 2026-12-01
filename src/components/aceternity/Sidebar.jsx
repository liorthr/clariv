// Adapté d'Aceternity UI — Sidebar (https://ui.aceternity.com/components/sidebar)
// Barre latérale encre qui s'ouvre au survol (ordinateur) et en tiroir (mobile).
import { createContext, useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "../../lib/cn.js";

const SidebarContext = createContext(null);
export const useSidebar = () => useContext(SidebarContext);

export function Sidebar({ children, open: openProp, setOpen: setOpenProp }) {
  const [state, setState] = useState(false);
  const open = openProp ?? state;
  const setOpen = setOpenProp ?? setState;
  return <SidebarContext.Provider value={{ open, setOpen }}>{children}</SidebarContext.Provider>;
}

export function DesktopSidebar({ className, children }) {
  const { open, setOpen } = useSidebar();
  return (
    <motion.aside
      className={cn("on-ink fixed inset-y-0 left-0 z-40 hidden flex-col overflow-hidden bg-ink-900 px-3 py-5 lg:flex", className)}
      initial={false}
      animate={{ width: open ? 264 : 76 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      {children}
    </motion.aside>
  );
}

export function MobileSidebar({ className, header, children }) {
  const { open, setOpen } = useSidebar();
  return (
    <>
      <div className="on-ink sticky top-0 z-40 flex items-center justify-between bg-ink-900 px-4 py-3 lg:hidden">
        {header}
        <button onClick={() => setOpen(!open)} className="rounded-full p-2 text-ink-200 hover:bg-ink-800" aria-label="Ouvrir le menu">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-100%", opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn("on-ink fixed inset-0 z-[100] flex flex-col bg-ink-900 p-6 lg:hidden", className)}
          >
            <button onClick={() => setOpen(false)} className="absolute right-5 top-5 rounded-full p-2 text-ink-200 hover:bg-ink-800" aria-label="Fermer le menu">
              <X className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SidebarLink({ to, label, icon: Icon, end, forceOpen = false, onClick }) {
  const { open } = useSidebar();
  const show = forceOpen || open;
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          "group/link relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
          isActive ? "bg-ink-800 text-paper-50" : "text-ink-300 hover:bg-ink-800/60 hover:text-paper-50"
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon className={cn("h-[20px] w-[20px] shrink-0", isActive && "text-lamp-400")} />
          <motion.span
            initial={false}
            animate={{ opacity: show ? 1 : 0, x: show ? 0 : -4 }}
            transition={{ duration: 0.2 }}
            className="whitespace-pre transition-transform group-hover/link:translate-x-0.5"
          >
            {label}
          </motion.span>
        </>
      )}
    </NavLink>
  );
}
