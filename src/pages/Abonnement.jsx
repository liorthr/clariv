import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Check, Loader2, Lock, ShieldCheck } from "lucide-react";
import Logo from "../components/Logo.jsx";
import DemoBanner from "../components/DemoBanner.jsx";
import CourseCover from "../components/CourseCover.jsx";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/backend.js";
import { TRACKS } from "../content/index.js";

// Tarifs affichés (doivent correspondre aux prix configurés dans Stripe)
const PRICE_PER_DAY = "0,87 €";
const TRIAL_DAYS = 28;
const TRIAL_TOTAL = "24,36 €";
const MONTHLY = "39,99 €";

const INCLUDED = [
  "Les 6 parcours et leurs 29 leçons",
  "Un exercice pratique à chaque leçon",
  "Des quiz de validation et le suivi de votre progression",
  "Vos notes personnelles enregistrées",
  "Le support par message depuis la plateforme",
];

export default function Abonnement() {
  const { profile, user, refreshProfile } = useAuth();
  const location = useLocation();
  const canceled = new URLSearchParams(location.search).has("annule");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (profile?.has_access) return <Navigate to="/" replace />;

  const start = async () => {
    if (!consent) return setError("Cochez la case pour continuer.");
    setBusy(true);
    setError("");
    try {
      const { url } = await api.billing.checkout();
      if (url === "/") {
        await refreshProfile();
        window.location.assign("/");
      } else window.location.assign(url);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  const firstName = (profile?.full_name || "").split(" ")[0];
  const total = TRACKS.reduce((n, t) => n + t.lessons.length, 0);

  return (
    <div className="min-h-screen bg-mist">
      <DemoBanner />
      <header className="border-b border-line-soft bg-white">
        <div className="mx-auto flex h-16 max-w-page items-center justify-between px-4 sm:px-6">
          <Logo to="/abonnement" size="sm" />
          <span className="text-sm text-ink-muted">{user?.email}</span>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_420px] lg:py-14">
        <section>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            {firstName ? `${firstName}, votre programme est prêt` : "Votre programme est prêt"}
          </h1>
          <p className="mt-3 max-w-xl text-lg text-ink-soft">
            Activez votre accès pour commencer dès maintenant : {TRACKS.length} parcours, {total} leçons pratiques avec exercices et quiz.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {TRACKS.slice(0, 3).map((t) => (
              <div key={t.id} className="overflow-hidden rounded-lg bg-white shadow-card">
                <CourseCover track={t} label={false} />
                <p className="px-3 py-2 text-xs font-bold leading-snug">{t.title}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-10 text-xl font-extrabold">Ce qui est inclus</h2>
          <ul className="mt-4 space-y-3">
            {INCLUDED.map((t) => (
              <li key={t} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-success-600" /> {t}
              </li>
            ))}
          </ul>
        </section>

        <aside>
          <div className="rounded-xl border border-line bg-white p-6 shadow-pop sm:p-8">
            {canceled && <p className="mb-5 rounded-lg bg-gold-100 px-4 py-3 text-sm text-gold-600">Le paiement a été annulé. Vous pouvez reprendre quand vous voulez.</p>}
            <p className="text-sm font-bold uppercase tracking-wide text-brand-700">Essai de {TRIAL_DAYS} jours</p>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight tabular">{PRICE_PER_DAY}</span>
              <span className="text-lg font-bold text-ink-muted">/ jour</span>
            </p>
            <div className="mt-5 space-y-2 rounded-lg bg-mist p-4 text-sm">
              <p className="flex justify-between gap-4"><span>Aujourd'hui ({TRIAL_DAYS} jours d'accès)</span><span className="font-bold tabular">{TRIAL_TOTAL}</span></p>
              <p className="flex justify-between gap-4"><span>Ensuite, chaque mois</span><span className="font-bold tabular">{MONTHLY}</span></p>
            </div>
            <p className="mt-3 text-sm text-ink-muted">
              Après {TRIAL_DAYS} jours, l'abonnement se poursuit automatiquement à {MONTHLY}/mois. Sans engagement : résiliable à tout moment depuis votre profil, avant la fin de l'essai pour ne pas être prélevé.
            </p>

            <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-brand-600" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>
                Je demande l'accès immédiat à la formation et je reconnais perdre mon droit de rétractation pour ce contenu numérique dès l'accès ouvert. J'accepte le renouvellement mensuel décrit ci-dessus.
              </span>
            </label>

            {error && <p className="mt-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{error}</p>}

            <button onClick={start} disabled={busy} className="btn-primary btn-lg mt-6 w-full">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} Commencer mon essai
            </button>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
              <Lock className="h-3.5 w-3.5" /> Paiement sécurisé par Stripe
            </p>
          </div>
          <p className="mt-4 flex items-start gap-2 px-1 text-xs text-ink-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Clariv ne voit ni ne stocke vos informations bancaires. Les résultats dépendent de votre implication : aucun revenu n'est garanti.
          </p>
        </aside>
      </main>
    </div>
  );
}
