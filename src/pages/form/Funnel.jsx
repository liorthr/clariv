import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Lock } from "lucide-react";
import CourseCover from "../../components/CourseCover.jsx";
import { cn } from "../../lib/cn.js";
import Logo from "../../components/Logo.jsx";
import DemoBanner from "../../components/DemoBanner.jsx";
import TrackIcon from "../../components/TrackIcon.jsx";
import { api } from "../../lib/backend.js";
import { useAuth } from "../../lib/auth.jsx";
import { TRACKS, getTrack } from "../../content/index.js";

// ---------------------------------------------------------------------------
// Questions du test d'orientation. Pour ajouter / modifier une question,
// il suffit d'éditer ce tableau.
// ---------------------------------------------------------------------------
const QUESTIONS = [
  {
    key: "goal",
    title: "Quel est votre objectif principal ?",
    subtitle: "Nous adaptons votre programme à ce que vous voulez vraiment.",
    options: [
      { value: "complement", label: "Un revenu complémentaire" },
      { value: "remplacer", label: "Remplacer mon salaire à terme" },
      { value: "business", label: "Lancer mon propre business" },
      { value: "competences", label: "Développer mes compétences professionnelles" },
    ],
  },
  {
    key: "age_range",
    title: "Quel âge avez-vous ?",
    subtitle: "Pour adapter le rythme et les exemples.",
    options: [
      { value: "18-29", label: "18 – 29 ans" },
      { value: "30-44", label: "30 – 44 ans" },
      { value: "45-54", label: "45 – 54 ans" },
      { value: "55+", label: "55 ans et plus" },
    ],
  },
  {
    key: "situation",
    title: "Quelle est votre situation actuelle ?",
    options: [
      { value: "salarie", label: "Salarié(e)" },
      { value: "independant", label: "Indépendant(e) / entrepreneur" },
      { value: "recherche", label: "En recherche d'emploi" },
      { value: "retraite", label: "Retraité(e)" },
      { value: "etudiant", label: "Étudiant(e)" },
    ],
  },
  {
    key: "ai_level",
    title: "Où en êtes-vous avec l'IA ?",
    subtitle: "ChatGPT, Claude, Midjourney…",
    options: [
      { value: "jamais", label: "Je ne l'ai jamais utilisée" },
      { value: "debutant", label: "Je l'ai essayée quelques fois" },
      { value: "regulier", label: "Je l'utilise régulièrement" },
      { value: "avance", label: "Je l'utilise déjà pour travailler" },
    ],
  },
  {
    key: "interests",
    multi: true,
    title: "Quels sujets vous intéressent ?",
    subtitle: "Plusieurs choix possibles.",
    options: TRACKS.filter((t) => t.id !== "fondations").map((t) => ({ value: t.id, label: t.title, hint: t.tagline, track: t })),
  },
  {
    key: "time",
    title: "Combien de temps pouvez-vous y consacrer par semaine ?",
    options: [
      { value: "<3h", label: "Moins de 3 heures" },
      { value: "3-7h", label: "3 à 7 heures" },
      { value: "7-15h", label: "7 à 15 heures" },
      { value: "15h+", label: "Plus de 15 heures" },
    ],
  },
  {
    key: "income_goal",
    title: "Quel revenu supplémentaire visez-vous par mois ?",
    subtitle: "Un objectif réaliste à 12 mois.",
    options: [
      { value: "<500", label: "Moins de 500 €" },
      { value: "500-1500", label: "500 à 1 500 €" },
      { value: "1500-3000", label: "1 500 à 3 000 €" },
      { value: "3000+", label: "Plus de 3 000 €" },
    ],
  },
  {
    key: "obstacle",
    title: "Qu'est-ce qui vous a freiné jusqu'ici ?",
    options: [
      { value: "par-ou-commencer", label: "Je ne sais pas par où commencer" },
      { value: "technique", label: "J'ai peur que ce soit trop technique" },
      { value: "temps", label: "Je manque de temps" },
      { value: "confiance", label: "Je doute de pouvoir y arriver" },
      { value: "argent", label: "Je n'ai pas de budget à investir" },
    ],
  },
  {
    key: "sold_online",
    title: "Avez-vous déjà vendu quelque chose en ligne ?",
    subtitle: "Un produit, un service, un objet d'occasion…",
    options: [
      { value: "non", label: "Non, jamais" },
      { value: "occasion", label: "Oui, des objets d'occasion (Vinted, Leboncoin…)" },
      { value: "oui", label: "Oui, mes produits ou services" },
    ],
  },
];

const OBSTACLE_MESSAGES = {
  "par-ou-commencer": "Chaque parcours Clariv est découpé en leçons courtes, dans un ordre précis. Vous saurez toujours exactement quelle est la prochaine étape.",
  technique: "Aucune compétence technique n'est nécessaire. Les leçons partent de zéro, avec des exemples et des prompts prêts à copier.",
  temps: "Les leçons durent entre 25 et 45 minutes. Trois sessions par semaine suffisent pour avancer.",
  confiance: "Vous avancez étape par étape, avec un exercice concret et un quiz à chaque leçon : vous verrez vos progrès semaine après semaine.",
  argent: "Tous les parcours peuvent être suivis avec des outils gratuits. Nous signalons toujours quand un outil payant peut être utile.",
};

const TIME_LABEL = { "<3h": "2 sessions", "3-7h": "3 sessions", "7-15h": "4 à 5 sessions", "15h+": "5 sessions ou plus" };

const slide = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, x: -16, transition: { duration: 0.15 } },
};

function Shell({ step, total, onBack, children, wide = false }) {
  const pct = total ? Math.round((step / total) * 100) : 0;
  return (
    <div className="min-h-screen bg-white">
      <DemoBanner />
      <header className="sticky top-0 z-20 border-b border-line-soft bg-white">
        <div className="mx-auto flex h-16 max-w-page items-center justify-between px-4 sm:px-6">
          <Logo to="/form" size="sm" />
          <span className="text-sm font-bold text-ink-muted tabular">{total ? `Étape ${step} sur ${total}` : ""}</span>
        </div>
        {total > 0 && (
          <div className="h-1 bg-line-soft">
            <motion.div className="h-full bg-brand-600" initial={false} animate={{ width: `${pct}%` }} transition={{ duration: 0.3 }} />
          </div>
        )}
      </header>
      <main className={cn("mx-auto px-4 py-10 sm:py-14", wide ? "max-w-3xl" : "max-w-xl")}>
        {onBack && (
          <button onClick={onBack} className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Retour
          </button>
        )}
        {children}
      </main>
    </div>
  );
}

function Welcome({ onStart }) {
  const tracks = TRACKS.filter((t) => t.id !== "fondations");
  return (
    <div className="min-h-screen bg-white">
      <DemoBanner />
      <header className="border-b border-line-soft shadow-[0_2px_4px_rgba(0,0,0,.06)]">
        <div className="mx-auto flex h-[72px] max-w-page items-center justify-between px-4 sm:px-6">
          <Logo to="/form" />
          <div className="flex items-center gap-2">
            <Link to="/connexion" className="btn-secondary">Se connecter</Link>
            <button onClick={onStart} className="btn-dark hidden sm:inline-flex">Commencer</button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-page items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1fr] lg:py-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Apprenez à générer des revenus avec l'intelligence artificielle
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">
            Vidéos monétisables, sites internet, applications, produits digitaux, services aux entreprises : répondez à 9 questions et recevez le programme fait pour vous.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button onClick={onStart} className="btn-primary btn-lg">
              Faire le test gratuit <ArrowRight className="h-5 w-5" />
            </button>
            <span className="text-sm text-ink-muted">Environ 2 minutes · sans carte bancaire</span>
          </div>
          <ul className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ["6", "parcours complets"],
              ["29", "leçons pratiques"],
              ["98", "questions de quiz"],
            ].map(([n, l]) => (
              <li key={l}>
                <p className="text-2xl font-extrabold tabular">{n}</p>
                <p className="text-sm text-ink-muted">{l}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden lg:block">
          <div className="grid grid-cols-2 gap-4">
            {tracks.slice(0, 4).map((t, i) => (
              <div key={t.id} className={cn("overflow-hidden rounded-lg bg-white shadow-pop", i % 2 && "mt-12")}>
                <CourseCover track={t} />
                <div className="p-4">
                  <p className="font-bold leading-snug">{t.title}</p>
                  <p className="mt-1 text-xs text-ink-muted">{t.lessons.length} leçons · {t.level}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-page px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-extrabold">Choisissez votre façon de gagner avec l'IA</h2>
          <p className="mt-2 max-w-2xl text-ink-muted">Chaque parcours part de zéro, avec des exercices concrets. Tous commencent par les fondations : bien utiliser ChatGPT, Claude et Perplexity.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {tracks.map((t) => (
              <button key={t.id} onClick={onStart} className="group text-left">
                <div className="overflow-hidden rounded-lg"><CourseCover track={t} className="transition-transform duration-300 group-hover:scale-[1.03]" /></div>
                <p className="mt-3 font-bold group-hover:text-brand-700">{t.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{t.tagline}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-page px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-extrabold">Comment ça marche</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            ["Faites le test", "9 questions sur vos objectifs, votre temps disponible et vos centres d'intérêt."],
            ["Recevez votre programme", "Les parcours adaptés à votre profil, dans le bon ordre."],
            ["Avancez leçon par leçon", "Un cours, un exercice et un quiz à chaque étape. Votre progression est enregistrée."],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-extrabold text-white tabular">{i + 1}</span>
              <div>
                <p className="text-lg font-bold">{t}</p>
                <p className="mt-1 text-ink-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <button onClick={onStart} className="btn-primary btn-lg mt-10">Commencer le test <ArrowRight className="h-5 w-5" /></button>
      </section>

      <footer className="bg-ink text-white">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo invert size="sm" to="/form" />
          <p className="text-xs text-white/70">En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.</p>
        </div>
      </footer>
    </div>
  );
}

function Question({ q, value, onAnswer }) {
  const [selected, setSelected] = useState(Array.isArray(value) ? value : []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const toggle = (v) => setSelected((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]));

  return (
    <div>
      <h1 className="text-3xl font-extrabold leading-tight">{q.title}</h1>
      {q.subtitle && <p className="mt-2 text-ink-muted">{q.subtitle}</p>}
      <div className="mt-8 space-y-3">
        {q.options.map((o) => {
          const on = q.multi ? selected.includes(o.value) : value === o.value;
          return (
            <button
              key={o.value}
              onClick={() => (q.multi ? toggle(o.value) : onAnswer(o.value))}
              aria-pressed={on}
              className={cn(
                "flex w-full items-center gap-4 rounded-lg border px-5 py-4 text-left transition-colors",
                on ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-ink-muted/50 hover:bg-mist"
              )}
            >
              {o.track && <TrackIcon track={o.track} size="sm" />}
              <span className="flex-1">
                <span className="block font-bold">{o.label}</span>
                {o.hint && <span className="mt-0.5 block text-sm text-ink-muted">{o.hint}</span>}
              </span>
              {q.multi ? (
                <span className={cn("flex h-5 w-5 items-center justify-center rounded border", on ? "border-brand-600 bg-brand-600 text-white" : "border-ink")}>
                  {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
              ) : (
                <span className={cn("h-5 w-5 rounded-full border", on ? "border-[6px] border-brand-600" : "border-ink")} />
              )}
            </button>
          );
        })}
      </div>
      {q.multi && (
        <button onClick={() => onAnswer(selected)} disabled={!selected.length} className="btn-primary btn-lg mt-8 w-full">
          Continuer <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function Reassurance({ answers, onNext }) {
  return (
    <div>
      <CheckCircle2 className="h-10 w-10 text-success-600" />
      <h1 className="mt-4 text-3xl font-extrabold leading-tight">C'est noté, et c'est prévu.</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">{OBSTACLE_MESSAGES[answers.obstacle] || OBSTACLE_MESSAGES["par-ou-commencer"]}</p>
      <button onClick={onNext} className="btn-primary btn-lg mt-8">
        Voir mon programme <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function Analysis({ onDone }) {
  const steps = ["Lecture de vos réponses", "Choix des parcours adaptés", "Calcul de votre rythme", "Préparation de votre programme"];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= steps.length) {
      const t = setTimeout(onDone, 400);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setI((x) => x + 1), 700);
    return () => clearTimeout(t);
  }, [i, onDone, steps.length]);
  return (
    <div>
      <h1 className="text-3xl font-extrabold">Création de votre programme…</h1>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-line-soft">
        <motion.div className="h-full bg-brand-600" animate={{ width: `${(i / steps.length) * 100}%` }} transition={{ duration: 0.6 }} />
      </div>
      <ul className="mt-8 space-y-4">
        {steps.map((s, k) => (
          <li key={s} className={cn("flex items-center gap-3", k < i ? "text-ink" : "text-ink-muted")}>
            {k < i ? <CheckCircle2 className="h-5 w-5 text-success-600" /> : <Loader2 className={cn("h-5 w-5", k === i && "animate-spin")} />}
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Result({ answers, onNext }) {
  const interests = answers.interests || [];
  const plan = [getTrack("fondations"), ...interests.map(getTrack).filter(Boolean)];
  const lessons = plan.reduce((n, t) => n + t.lessons.length, 0);
  return (
    <div>
      <span className="badge bg-success-50 text-success-700">Votre programme est prêt</span>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Votre programme personnalisé</h1>
      <p className="mt-2 text-lg text-ink-soft tabular">
        {plan.length} parcours · {lessons} leçons · {TIME_LABEL[answers.time] || "3 sessions"} par semaine
      </p>
      <ol className="mt-8 space-y-4">
        {plan.map((t, i) => (
          <li key={t.id} className="flex gap-4 rounded-lg border border-line p-3 sm:p-4">
            <div className="w-28 shrink-0 overflow-hidden rounded sm:w-40"><CourseCover track={t} label={false} /></div>
            <div className="min-w-0 flex-1 py-1">
              <p className="text-xs font-bold text-ink-muted">Étape {i + 1}</p>
              <p className="font-bold leading-snug">{t.title}</p>
              <p className="mt-1 hidden text-sm text-ink-muted sm:block">{t.tagline}</p>
              <p className="mt-1 text-xs text-ink-muted tabular">{t.lessons.length} leçons · {t.level}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-ink-muted">Chaque leçon comprend un cours, un exercice pratique et un quiz de validation. Les résultats dépendent de votre implication : aucun revenu n'est garanti.</p>
      <button onClick={onNext} className="btn-primary btn-lg mt-8 w-full">
        Recevoir mon programme <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function FieldError({ children }) {
  return children ? <p className="mt-1.5 text-sm font-medium text-red-700">{children}</p> : null;
}

function ContactStep({ initial, onSubmit }) {
  const [form, setForm] = useState({ first_name: initial.first_name || "", email: initial.email || "", phone: initial.phone || "", consent: false });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.first_name.trim()) err.first_name = "Indiquez votre prénom.";
    if (!/\S+@\S+\.\S+/.test(form.email)) err.email = "Cet email ne semble pas valide.";
    if (form.phone && form.phone.replace(/\D/g, "").length < 9) err.phone = "Ce numéro semble incomplet.";
    if (!form.consent) err.consent = "Cochez la case pour recevoir votre programme.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    try {
      await onSubmit(form);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="text-3xl font-extrabold leading-tight">Où envoyer votre programme ?</h1>
      <p className="mt-2 text-ink-muted">Vous créerez ensuite votre accès à la plateforme.</p>
      <div className="mt-8 space-y-5">
        <div>
          <label className="label" htmlFor="first_name">Prénom</label>
          <input id="first_name" className="input" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} autoComplete="given-name" />
          <FieldError>{errors.first_name}</FieldError>
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
          <FieldError>{errors.email}</FieldError>
        </div>
        <div>
          <label className="label" htmlFor="phone">Téléphone <span className="font-normal text-ink-muted">(facultatif)</span></label>
          <input id="phone" type="tel" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder="06 12 34 56 78" />
          <FieldError>{errors.phone}</FieldError>
        </div>
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-brand-600" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
          <span>J'accepte que Clariv utilise ces informations pour m'envoyer mon programme et me contacter au sujet de la formation. Je peux me désinscrire à tout moment.</span>
        </label>
        <FieldError>{errors.consent}</FieldError>
      </div>
      <button type="submit" disabled={busy} className="btn-primary btn-lg mt-8 w-full">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Continuer
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
        <Lock className="h-3.5 w-3.5" /> Vos données restent confidentielles et ne sont jamais revendues.
      </p>
    </form>
  );
}

function AccountStep({ contact, answers }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (password.length < 8) return setError("Le mot de passe doit contenir au moins 8 caractères.");
    setBusy(true);
    setError("");
    try {
      const { needsConfirmation } = await api.auth.signUp({
        email: contact.email,
        password,
        fullName: contact.first_name,
        phone: contact.phone,
        answers,
        interests: answers.interests || [],
      });
      // TODO (plus tard) : rediriger vers le paiement Stripe avant l'accès à la plateforme
      if (needsConfirmation) setInfo("Votre compte est créé. Cliquez sur le lien envoyé à " + contact.email + " pour l'activer, puis connectez-vous.");
      else navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (info)
    return (
      <div>
        <CheckCircle2 className="h-10 w-10 text-success-600" />
        <h1 className="mt-4 text-3xl font-extrabold">Vérifiez votre boîte email</h1>
        <p className="mt-3 text-ink-soft">{info}</p>
        <Link to="/connexion" className="btn-primary btn-lg mt-8">Aller à la connexion</Link>
      </div>
    );

  return (
    <form onSubmit={submit}>
      <h1 className="text-3xl font-extrabold leading-tight">Créez votre accès, {contact.first_name}</h1>
      <p className="mt-2 text-ink-muted">Votre programme vous attend sur la plateforme.</p>
      <div className="mt-8 space-y-5">
        <div>
          <label className="label" htmlFor="acc-email">Email</label>
          <input id="acc-email" className="input bg-mist text-ink-muted" value={contact.email} disabled />
        </div>
        <div>
          <label className="label" htmlFor="pwd">Choisissez un mot de passe</label>
          <input id="pwd" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" placeholder="8 caractères minimum" />
        </div>
        {error && (
          <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
            {error} {/existe déjà/.test(error) && <Link to="/connexion" className="link">Se connecter</Link>}
          </p>
        )}
      </div>
      <button type="submit" disabled={busy} className="btn-primary btn-lg mt-8 w-full">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Accéder à ma formation <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}

// Étapes : 0 accueil · 1..N questions · puis réassurance, analyse, résultat, contact, compte
export default function Funnel() {
  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contact, setContact] = useState({});

  const N = QUESTIONS.length;
  const REASSURE = N + 1, ANALYSIS = N + 2, RESULT = N + 3, CONTACT = N + 4, ACCOUNT = N + 5;
  const TOTAL = ACCOUNT;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const answer = (key, value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setStep((s) => s + 1);
  };
  const back = () => setStep((s) => (s === RESULT ? REASSURE : s === ANALYSIS ? REASSURE : Math.max(0, s - 1)));

  const submitContact = async (c) => {
    setContact(c);
    try {
      await api.createLead({ first_name: c.first_name.trim(), email: c.email.trim().toLowerCase(), phone: c.phone || null, answers });
    } catch (e) {
      console.error("Lead non enregistré :", e);
    }
    if (user) {
      // Déjà connecté : on met simplement à jour le profil avec les nouvelles réponses
      await api.updateProfile({ answers, interests: answers.interests || [] }).catch(() => {});
      await refreshProfile();
      navigate("/");
    } else setStep(ACCOUNT);
  };

  if (step === 0) return <Welcome onStart={() => setStep(1)} />;

  let content;
  if (step >= 1 && step <= N) {
    const q = QUESTIONS[step - 1];
    content = <Question key={q.key} q={q} value={answers[q.key]} onAnswer={(v) => answer(q.key, v)} />;
  } else if (step === REASSURE) content = <Reassurance answers={answers} onNext={() => setStep(ANALYSIS)} />;
  else if (step === ANALYSIS) content = <Analysis onDone={() => setStep(RESULT)} />;
  else if (step === RESULT) content = <Result answers={answers} onNext={() => setStep(CONTACT)} />;
  else if (step === CONTACT) content = <ContactStep initial={contact} onSubmit={submitContact} />;
  else content = <AccountStep contact={contact} answers={answers} />;

  return (
    <Shell step={step} total={TOTAL} onBack={step === ANALYSIS ? null : back} wide={step === RESULT}>
      <AnimatePresence mode="wait">
        <motion.div key={step} {...slide}>
          {content}
        </motion.div>
      </AnimatePresence>
    </Shell>
  );
}
