// Page de paiement (fin du test /form) — style de la page d'offre d'origine, branchée sur Stripe.
import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { Sparkles, Check, Shield, Loader2 } from "lucide-react";
import DemoBanner from "../components/DemoBanner.jsx";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/backend.js";

// Doivent correspondre aux prix configurés dans Stripe
const PRICE_PER_DAY = "0,87€";
const TRIAL_DAYS = 28;
const TRIAL_TOTAL = "24,36€";
const MONTHLY = "39,99€";

const BENEFITS = [
  "Accès aux 6 parcours et 29 leçons",
  "Méthodes concrètes pour générer des revenus avec l'IA",
  "Contenu adapté aux débutants",
  "Exercices pratiques et quiz à chaque leçon",
  "Support par message depuis la plateforme",
];

const IMG_BEFORE = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face";
const IMG_AFTER = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face";

function Gauge({ position, border }) {
  return (
    <div className="h-2 rounded-full bg-gradient-to-r from-red-400 via-yellow-400 to-green-400">
      <div className="relative">
        <div className={`absolute ${position} -top-1 h-4 w-4 rounded-full border-2 bg-white ${border}`} />
      </div>
    </div>
  );
}

export default function Abonnement() {
  const { profile, refreshProfile } = useAuth();
  const canceled = new URLSearchParams(useLocation().search).has("annule");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    if (canceled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const end = Date.now() + 1500;
    const colors = ["#6366f1", "#8b5cf6", "#ec4899"];
    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, [canceled]);

  if (profile?.has_access) return <Navigate to="/" replace />;

  const start = async () => {
    if (!consent) {
      setError("Cochez la case ci-dessus pour continuer.");
      document.getElementById("consent")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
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

  return (
    <div className="min-h-screen bg-white">
      <DemoBanner />
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-5 py-4">
        {/* bandeau fixe avec rappel de l'offre */}
        <div className="sticky top-0 z-50 -mx-5 mb-6 flex items-center justify-between bg-gray-900 px-5 py-3">
          <div>
            <p className="text-xs text-gray-400">Essai de {TRIAL_DAYS} jours</p>
            <p className="text-2xl font-bold text-white tabular">
              {PRICE_PER_DAY}
              <span className="text-sm font-medium text-gray-400"> /jour</span>
            </p>
          </div>
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <button onClick={start} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">
              OBTENIR MON PLAN
            </button>
          </motion.div>
        </div>

        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-5 text-center text-2xl font-bold text-gray-900">
          {firstName ? `${firstName}, votre plan est prêt !` : "Votre plan est prêt !"}
        </motion.h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-lg">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="mb-3 font-semibold text-gray-600">Maintenant</p>
              <img src={IMG_BEFORE} alt="Avant" className="mx-auto h-24 w-24 rounded-full object-cover grayscale" />
              <div className="mt-3">
                <p className="mb-1 text-sm text-gray-500">Compétences IA</p>
                <Gauge position="left-1/4" border="border-yellow-400" />
                <span className="mt-1 inline-block rounded-full bg-gray-800 px-2 py-0.5 text-xs text-white">Modéré</span>
              </div>
              <div className="mt-2">
                <p className="mb-1 text-sm text-gray-500">Potentiel de revenus</p>
                <div className="h-2 rounded-full bg-indigo-100">
                  <div className="h-full w-1/3 rounded-full bg-indigo-500" />
                </div>
                <span className="text-xs text-gray-600">Limité</span>
              </div>
            </div>
            <div className="text-center">
              <p className="mb-3 font-semibold text-indigo-600">Objectif</p>
              <div className="relative">
                <img src={IMG_AFTER} alt="Après" className="mx-auto h-24 w-24 rounded-full object-cover" />
                <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute -right-1 -top-1 rounded-full bg-green-500 px-2 py-0.5 text-xs text-white">
                  28 j
                </motion.div>
              </div>
              <div className="mt-3">
                <p className="mb-1 text-sm text-gray-500">Compétences IA</p>
                <Gauge position="left-3/4" border="border-green-500" />
                <span className="mt-1 inline-block rounded-full bg-gray-800 px-2 py-0.5 text-xs text-white">Élevé</span>
              </div>
              <div className="mt-2">
                <p className="mb-1 text-sm text-gray-500">Potentiel de revenus</p>
                <div className="h-2 rounded-full bg-indigo-100">
                  <div className="h-full w-4/5 rounded-full bg-indigo-500" />
                </div>
                <span className="text-xs font-medium text-indigo-600">Élevé</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-gray-400">Ceci n'est pas une garantie ou promesse de résultats.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-6 text-white shadow-xl shadow-indigo-200">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium">ESSAI DE {TRIAL_DAYS} JOURS</span>
          </div>
          <div className="mb-2 flex items-baseline gap-2">
            <span className="text-5xl font-bold tabular">{PRICE_PER_DAY}</span>
            <span className="text-white/70">/jour</span>
          </div>
          <p className="mb-4 text-white/85">
            Soit {TRIAL_TOTAL} aujourd'hui pour {TRIAL_DAYS} jours d'accès complet
          </p>
          <div className="rounded-xl bg-white/15 px-4 py-3 text-sm">
            Puis <span className="font-bold">{MONTHLY}/mois</span>, sans engagement. Résiliable à tout moment, avant la fin de l'essai pour ne pas être prélevé.
          </div>
        </motion.div>

        <div className="mb-6 space-y-3">
          {BENEFITS.map((b, i) => (
            <motion.div key={b} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }} className="flex items-center gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100">
                <Check className="h-4 w-4 text-green-600" />
              </div>
              <span className="text-gray-700">{b}</span>
            </motion.div>
          ))}
        </div>

        {canceled && <p className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Le paiement a été annulé. Vous pouvez reprendre quand vous voulez.</p>}

        <label id="consent" className="mb-5 flex items-start gap-3 rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-700">
          <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-indigo-600" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            Je demande l'accès immédiat à la formation et je reconnais perdre mon droit de rétractation pour ce contenu numérique dès l'accès ouvert. J'accepte qu'après {TRIAL_DAYS} jours l'abonnement continue à {MONTHLY}/mois, résiliable à tout moment.
          </span>
        </label>

        {error && (
          <p className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
            {error}
          </p>
        )}

        <motion.div
          animate={{ boxShadow: ["0 0 0 0 rgba(99, 102, 241, 0.4)", "0 0 0 20px rgba(99, 102, 241, 0)", "0 0 0 0 rgba(99, 102, 241, 0)"] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="rounded-2xl"
        >
          <button onClick={start} disabled={busy} className="flex h-16 w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 text-lg font-bold text-white hover:bg-indigo-700 disabled:opacity-70">
            {busy && <Loader2 className="h-5 w-5 animate-spin" />} COMMENCER MON ESSAI
          </button>
        </motion.div>

        <div className="mt-5 flex items-center justify-center gap-2 text-sm text-gray-500">
          <Shield className="h-5 w-5 text-green-600" />
          <span>Paiement sécurisé par Stripe</span>
        </div>
        <p className="mt-3 pb-6 text-center text-xs text-gray-400">Clariv ne voit ni ne stocke vos informations bancaires.</p>
      </div>
    </div>
  );
}
