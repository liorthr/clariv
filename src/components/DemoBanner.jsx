import { useAuth } from "../lib/auth.jsx";

export default function DemoBanner() {
  const { mode } = useAuth();
  if (mode !== "demo") return null;
  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-800 text-xs text-center px-4 py-1.5">
      Mode démo : la base de données n'est pas branchée, les comptes et la progression sont enregistrés uniquement dans ce navigateur.
    </div>
  );
}
