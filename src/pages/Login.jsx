import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import Logo from "../components/Logo.jsx";
import DemoBanner from "../components/DemoBanner.jsx";
import { api } from "../lib/backend.js";
import { useAuth } from "../lib/auth.jsx";

export default function Login() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState(location.pathname === "/inscription" ? "signup" : "signin");
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && user) return <Navigate to={location.state?.from || "/"} replace />;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setBusy(true);
    try {
      if (mode === "signin") {
        await api.auth.signIn(form);
        navigate(location.state?.from || "/", { replace: true });
      } else if (mode === "signup") {
        if (form.password.length < 8) throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
        const { needsConfirmation } = await api.auth.signUp(form);
        if (needsConfirmation) setInfo("Compte créé ! Cliquez sur le lien reçu par email pour l'activer, puis connectez-vous.");
        else navigate("/", { replace: true });
      } else {
        await api.auth.resetPassword(form.email);
        setInfo("Demande envoyée. Si un compte existe avec cet email, l'équipe Clariv vous transmettra un mot de passe provisoire.");
      }
    } catch (err) {
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setBusy(false);
    }
  };

  const titles = {
    signin: ["Bon retour parmi nous", "Connectez-vous pour reprendre votre formation."],
    signup: ["Créer votre compte", "Accédez à tous les parcours et suivez votre progression."],
    reset: ["Mot de passe oublié", "Entrez votre email : l'équipe Clariv vous enverra un mot de passe provisoire."],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <DemoBanner />
      <div className="flex flex-1">
        <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12">
          <div className="mx-auto w-full max-w-sm">
            <Logo size="lg" to="/form" />
            <h1 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">{titles[mode][0]}</h1>
            <p className="mt-2 text-sm text-slate-500">{titles[mode][1]}</p>

            <form onSubmit={submit} className="mt-8 space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="label" htmlFor="fullName">Prénom et nom</label>
                  <input id="fullName" className="input" value={form.fullName} onChange={set("fullName")} autoComplete="name" required />
                </div>
              )}
              <div>
                <label className="label" htmlFor="email">Email</label>
                <input id="email" type="email" className="input" value={form.email} onChange={set("email")} autoComplete="email" required />
              </div>
              {mode !== "reset" && (
                <div>
                  <div className="flex items-center justify-between">
                    <label className="label" htmlFor="password">Mot de passe</label>
                    {mode === "signin" && (
                      <button type="button" onClick={() => setMode("reset")} className="mb-1.5 text-xs font-medium text-brand-700 hover:underline">
                        Mot de passe oublié ?
                      </button>
                    )}
                  </div>
                  <input
                    id="password"
                    type="password"
                    className="input"
                    value={form.password}
                    onChange={set("password")}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    minLength={mode === "signup" ? 8 : undefined}
                    required
                  />
                </div>
              )}

              {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              {info && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{info}</p>}

              <button type="submit" disabled={busy} className="btn-primary btn-lg w-full">
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "signin" ? "Se connecter" : mode === "signup" ? "Créer mon compte" : "Envoyer la demande"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              {mode === "signin" ? (
                <>
                  Pas encore de compte ?{" "}
                  <button onClick={() => setMode("signup")} className="font-semibold text-brand-700 hover:underline">Créer un compte</button>
                </>
              ) : (
                <>
                  Déjà inscrit ?{" "}
                  <button onClick={() => setMode("signin")} className="font-semibold text-brand-700 hover:underline">Se connecter</button>
                </>
              )}
            </p>
            <p className="mt-3 text-center text-sm text-slate-500">
              Nouveau ici ? <Link to="/form" className="font-semibold text-brand-700 hover:underline">Faire le test d'orientation</Link>
            </p>
          </div>
        </div>
        <div className="hidden lg:flex flex-1 items-center justify-center bg-brand-900 p-12">
          <div className="max-w-md text-white">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-300">Clariv</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight">Apprenez à générer des revenus avec l'intelligence artificielle.</h2>
            <ul className="mt-8 space-y-4 text-brand-100">
              {[
                "6 parcours : vidéos, sites internet, développement, produits digitaux, freelance",
                "Des leçons concrètes avec exercices pratiques et quiz",
                "Votre progression enregistrée, à votre rythme",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
