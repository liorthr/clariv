import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import Logo from "../components/Logo.jsx";
import { BackgroundBeams } from "../components/aceternity/BackgroundBeams.jsx";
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
    <div className="flex min-h-screen flex-col bg-paper">
      <DemoBanner />
      <div className="flex flex-1">
        <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12">
          <div className="mx-auto w-full max-w-sm">
            <Logo size="lg" to="/form" />
            <h1 className="mt-12 font-display text-4xl font-semibold text-ink-900">{titles[mode][0]}</h1>
            <p className="mt-2 text-sm text-text-muted">{titles[mode][1]}</p>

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
                      <button type="button" onClick={() => setMode("reset")} className="mb-1.5 text-xs font-medium text-text-muted underline decoration-paper-300 hover:text-ink-900">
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

              {error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
              {info && <p className="rounded-xl border border-lamp-300 bg-lamp-100 px-4 py-3 text-sm text-ink-900">{info}</p>}

              <button type="submit" disabled={busy} className="btn-primary btn-lg w-full">
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "signin" ? "Se connecter" : mode === "signup" ? "Créer mon compte" : "Envoyer la demande"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-text-muted">
              {mode === "signin" ? (
                <>
                  Pas encore de compte ?{" "}
                  <button onClick={() => setMode("signup")} className="font-semibold text-ink-900 underline decoration-lamp-400 decoration-2 underline-offset-4 hover:decoration-ink-900">Créer un compte</button>
                </>
              ) : (
                <>
                  Déjà inscrit ?{" "}
                  <button onClick={() => setMode("signin")} className="font-semibold text-ink-900 underline decoration-lamp-400 decoration-2 underline-offset-4 hover:decoration-ink-900">Se connecter</button>
                </>
              )}
            </p>
            <p className="mt-3 text-center text-sm text-text-muted">
              Nouveau ici ? <Link to="/form" className="font-semibold text-ink-900 underline decoration-lamp-400 decoration-2 underline-offset-4 hover:decoration-ink-900">Faire le test d'orientation</Link>
            </p>
          </div>
        </div>
        <div className="on-ink relative hidden flex-1 items-center justify-center overflow-hidden bg-ink-900 p-12 lg:flex">
          <BackgroundBeams />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lamp-400/15 blur-3xl" />
          <div className="relative max-w-md text-paper-50">
            <h2 className="font-display text-[42px] font-medium leading-[1.1] tracking-[-0.02em]">Une leçon ce soir. Un projet qui avance chaque semaine.</h2>
            <ul className="mt-10 space-y-5 text-ink-200">
              {[
                "Six parcours : vidéos, sites internet, applications, produits digitaux, services aux entreprises",
                "Des leçons concrètes, chacune avec un exercice et un quiz",
                "Votre progression enregistrée, à votre rythme",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lamp-400" />
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
