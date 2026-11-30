import { isDemo } from "../lib/backend.js";

export default function DemoBanner() {
  if (!isDemo) return null;
  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-800 text-xs text-center px-4 py-1.5">
      Mode démo : les comptes et la progression sont enregistrés uniquement dans ce navigateur.
    </div>
  );
}
