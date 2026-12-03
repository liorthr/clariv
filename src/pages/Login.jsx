import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import Logo from "../components/Logo.jsx";
import CourseCover from "../components/CourseCover.jsx";
import { TRACKS } from "../content/index.js";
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
    signin: ["Connectez-vous à votre compte Clariv", "Reprenez votre formation là où vous l\'avez laissée."],
    signup: ["Créer votre compte", "Accédez à tous les parcours et suivez votre progression."],
    reset: ["Mot de passe oublié", "Entrez votre email : l'équipe Clariv vous enverra un mot de passe provisoire."],
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <DemoBanner />
      <header className="border-b border-line-soft shadow-[0_2px_4px_rgba(0,0,0,.06)]">
        <div className="mx-auto flex h-[72px] max-w-page items-center justify-between px-4 sm:px-6">
          <Logo to="/form" />
          <Link to="/form" className="btn-secondary">Faire le test d'orientation</Link>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-page flex-1 items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="hidden lg:block">
          <div className="grid grid-cols-2 gap-4">
            {TRACKS.slice(0, 4).map((t, i) => (
              <div key={t.id} className={`overflow-hidden rounded-lg shadow-card ${i % 2 ? "mt-10" : ""}`}>
                <CourseCover track={t} />
                <p className="bg-white px-4 py-3 text-sm font-bold">{t.title}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <h1 className="text-3xl font-extrabold">{titles[mode][0]}</h1>
          <p className="mt-2 text-ink-muted">{titles[mode][1]}</p>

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
                <label className="label" htmlFor="password">Mot de passe</label>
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
            {error && <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{error}</p>}
            {info && <p className="rounded-lg border border-success-600 bg-success-50 px-4 py-3 text-sm" role="status">{info}</p>}
            <button type="submit" disabled={busy} className="btn-primary btn-lg w-full">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "signin" ? "Se connecter" : mode === "signup" ? "Créer mon compte" : "Envoyer la demande"}
            </button>
          </form>

          {mode === "signin" && (
            <p className="mt-4 text-center text-sm">
              <button onClick={() => setMode("reset")} className="link">Mot de passe oublié ?</button>
            </p>
          )}
          <div className="mt-8 rounded-lg bg-mist px-4 py-4 text-center text-sm">
            {mode === "signin" ? (
              <>Vous n'avez pas de compte ? <button onClick={() => setMode("signup")} className="link">Inscrivez-vous</button></>
            ) : (
              <>Vous avez déjà un compte ? <button onClick={() => setMode("signin")} className="link">Connectez-vous</button></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
