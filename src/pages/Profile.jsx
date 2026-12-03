import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/backend.js";
import { TRACKS } from "../content/index.js";
import TrackIcon from "../components/TrackIcon.jsx";

const STATUS = {
  trialing: "Essai en cours",
  active: "Abonnement actif",
  past_due: "Paiement en attente",
  canceled: "Résilié",
  unpaid: "Impayé",
  incomplete: "Paiement incomplet",
  incomplete_expired: "Expiré",
};

function Subscription({ profile }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (!profile) return null;
  const end = profile.current_period_end ? new Date(profile.current_period_end).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : null;
  const manage = async () => {
    setBusy(true);
    setError("");
    try {
      const { url } = await api.billing.portal();
      window.location.assign(url);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };
  return (
    <section className="card space-y-3 p-5 sm:p-7">
      <h2 className="font-bold">Mon abonnement</h2>
      {profile.subscription_status ? (
        <>
          <p>
            <span className="font-bold">{STATUS[profile.subscription_status] || profile.subscription_status}</span>
            {end && (profile.subscription_status === "trialing" ? ` · essai jusqu'au ${end}, puis 39,99 €/mois` : ` · prochaine échéance le ${end}`)}
          </p>
          <p className="text-sm text-ink-muted">Changez de carte bancaire, téléchargez vos factures ou résiliez à tout moment.</p>
          <button onClick={manage} disabled={busy} className="btn-secondary">{busy ? "Ouverture…" : "Gérer mon abonnement"}</button>
        </>
      ) : (
        <p className="text-sm text-ink-muted">{profile.is_admin ? "Compte administrateur : accès complet sans abonnement." : "Aucun abonnement."}</p>
      )}
      {error && <p className="text-sm text-red-700">{error}</p>}
    </section>
  );
}

export default function Profile() {
  const { profile, user, refreshProfile, mode } = useAuth();
  const [form, setForm] = useState({ full_name: "", phone: "", interests: [] });
  const [state, setState] = useState("idle");
  const [pwd, setPwd] = useState("");
  const [currentPwd, setCurrentPwd] = useState("");
  const [pwdState, setPwdState] = useState("");

  useEffect(() => {
    if (profile) setForm({ full_name: profile.full_name || "", phone: profile.phone || "", interests: profile.interests || [] });
  }, [profile]);

  const toggle = (id) =>
    setForm((f) => ({ ...f, interests: f.interests.includes(id) ? f.interests.filter((x) => x !== id) : [...f.interests, id] }));

  const save = async (e) => {
    e.preventDefault();
    setState("saving");
    try {
      await api.updateProfile(form);
      await refreshProfile();
      setState("saved");
      setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("error");
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    if (pwd.length < 8) return setPwdState("Le mot de passe doit contenir au moins 8 caractères.");
    try {
      await api.updatePassword(pwd, currentPwd);
      setPwd("");
      setCurrentPwd("");
      setPwdState("Mot de passe mis à jour ✓");
    } catch (err) {
      setPwdState(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-page space-y-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Mon profil</h1>
        <p className="mt-1 text-ink-muted">{user?.email}</p>
      </div>

      <form onSubmit={save} className="card space-y-6 p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="name">Prénom et nom</label>
            <input id="name" className="input" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="phone">Téléphone</label>
            <input id="phone" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
        </div>

        <div>
          <p className="label">Mes objectifs</p>
          <p className="mb-3 text-sm text-ink-muted">Les parcours choisis seront mis en avant sur votre tableau de bord.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {TRACKS.filter((t) => t.id !== "fondations").map((t) => {
              const on = form.interests.includes(t.id);
              return (
                <button
                  type="button"
                  key={t.id}
                  onClick={() => toggle(t.id)}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                    on ? "border-brand-600 bg-brand-50 ring-2 ring-brand-200" : "border-line hover:bg-white"
                  }`}
                >
                  <TrackIcon track={t} size="sm" />
                  <span className="flex-1 text-sm font-medium">{t.title}</span>
                  {on && <CheckCircle2 className="h-5 w-5 text-success-700" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary" disabled={state === "saving"}>
            {state === "saving" && <Loader2 className="h-4 w-4 animate-spin" />}
            Enregistrer
          </button>
          {state === "saved" && <span className="text-sm text-success-700">Profil mis à jour ✓</span>}
          {state === "error" && <span className="text-sm text-red-600">Une erreur est survenue.</span>}
        </div>
      </form>

      {mode === "api" && <Subscription profile={profile} />}

      {mode === "api" && (
        <form onSubmit={changePassword} className="card space-y-4 p-5 sm:p-7">
          <h2 className="font-bold">Changer mon mot de passe</h2>
          <p className="text-sm text-ink-muted">Si vous avez reçu un mot de passe provisoire, remplacez-le ici.</p>
          <input type="password" className="input max-w-sm" placeholder="Mot de passe actuel" value={currentPwd} onChange={(e) => setCurrentPwd(e.target.value)} autoComplete="current-password" />
          <input type="password" className="input max-w-sm" placeholder="Nouveau mot de passe (8 caractères minimum)" value={pwd} onChange={(e) => setPwd(e.target.value)} autoComplete="new-password" />
          <div className="flex items-center gap-3">
            <button className="btn-secondary">Mettre à jour</button>
            {pwdState && <span className="text-sm text-ink-muted">{pwdState}</span>}
          </div>
        </form>
      )}
    </div>
  );
}
