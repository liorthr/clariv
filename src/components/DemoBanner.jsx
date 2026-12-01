import { useAuth } from "../lib/auth.jsx";

export default function DemoBanner({ tone = "paper" }) {
  const { mode } = useAuth();
  if (mode !== "demo") return null;
  return (
    <div className={tone === "ink" ? "border-b border-ink-800 bg-ink-950 px-4 py-1.5 text-center text-xs text-lamp-300" : "border-b border-lamp-200 bg-lamp-100 px-4 py-1.5 text-center text-xs text-lamp-800"}>
      Mode démo : la base de données n'est pas branchée, les données restent dans ce navigateur.
    </div>
  );
}
