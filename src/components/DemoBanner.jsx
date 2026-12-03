import { useAuth } from "../lib/auth.jsx";

export default function DemoBanner() {
  const { mode } = useAuth();
  if (mode !== "demo") return null;
  return (
    <div className="bg-gold-100 px-4 py-2 text-center text-xs font-medium text-gold-600">
      Mode démo : la base de données n'est pas branchée, les données restent dans ce navigateur.
    </div>
  );
}
