import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import Logo from "../components/Logo.jsx";
import { api } from "../lib/backend.js";
import { useAuth } from "../lib/auth.jsx";

// Retour après le paiement Stripe : on vérifie le paiement auprès du serveur, puis on ouvre l'accès
export default function Merci() {
  const { refreshProfile, profile } = useAuth();
  const sessionId = new URLSearchParams(useLocation().search).get("session_id");
  const [state, setState] = useState(sessionId ? "checking" : profile?.has_access ? "ok" : "missing");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    (async () => {
      // le paiement peut mettre quelques secondes à être confirmé
      for (let i = 0; i < 5; i++) {
        try {
          await api.billing.confirm(sessionId);
          await refreshProfile();
          if (!cancelled) setState("ok");
          return;
        } catch (e) {
          if (i === 4 && !cancelled) {
            setError(e.message);
            setState("error");
          }
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sessionId, refreshProfile]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-mist px-4 py-10">
      <Logo />
      <div className="mt-8 w-full max-w-md rounded-xl border border-line bg-white p-8 text-center shadow-card">
        {state === "checking" && (
          <>
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-brand-600" />
            <h1 className="mt-4 text-2xl font-extrabold">Confirmation du paiement…</h1>
            <p className="mt-2 text-ink-muted">Quelques secondes, nous activons votre accès.</p>
          </>
        )}
        {state === "ok" && (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-success-600" />
            <h1 className="mt-4 text-2xl font-extrabold">Bienvenue dans Clariv !</h1>
            <p className="mt-2 text-ink-muted">Votre essai de 28 jours a commencé. Vous avez accès à tous les parcours.</p>
            <Link to="/" className="btn-primary btn-lg mt-8 w-full">Accéder à ma formation</Link>
          </>
        )}
        {(state === "error" || state === "missing") && (
          <>
            <AlertCircle className="mx-auto h-12 w-12 text-gold-500" />
            <h1 className="mt-4 text-2xl font-extrabold">Paiement non confirmé</h1>
            <p className="mt-2 text-ink-muted">{error || "Nous n'avons pas trouvé de paiement à confirmer."} Si vous avez été débité, écrivez-nous depuis la page Aide : nous activerons votre accès.</p>
            <Link to="/abonnement" className="btn-secondary mt-8 w-full">Revenir à l'abonnement</Link>
          </>
        )}
      </div>
    </div>
  );
}
