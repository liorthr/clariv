import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Lock, Sparkles, Clock, BookOpen, ClipboardCheck, Trophy,
} from "lucide-react";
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
      { value: "complement", label: "Un revenu complémentaire", emoji: "💶" },
      { value: "remplacer", label: "Remplacer mon salaire à terme", emoji: "🚀" },
      { value: "business", label: "Lancer mon propre business", emoji: "🏢" },
      { value: "competences", label: "Développer mes compétences professionnelles", emoji: "🎓" },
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
      { value: "jamais", label: "Je ne l'ai jamais utilisée", emoji: "🌱" },
      { value: "debutant", label: "Je l'ai essayée quelques fois", emoji: "🌿" },
      { value: "regulier", label: "Je l'utilise régulièrement", emoji: "🌳" },
      { value: "avance", label: "Je l'utilise déjà pour travailler", emoji: "⚡" },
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
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.25 } },
  exit: { opacity: 0, x: -24, transition: { duration: 0.15 } },
};

function Shell({ step, total, onBack, children, wide = false }) {
  const pct = total ? Math.round((step / total) * 100) : 0;
  return (
    <div className="min-h-screen bg-white">
      <DemoBanner />
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-5 py-3">
          {onBack ? (
            <button onClick={onBack} className="btn-ghost -ml-2 px-2" aria-label="Retour">
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : (
            <span className="w-9" />
          )}
          <Logo to="/form" size="sm" />
          <span className="w-9 text-right text-xs font-medium text-slate-400">{total ? `${step}/${total}` : ""}</span>
        </div>
        {total > 0 && (
          <div className="h-1 bg-slate-100">
            <motion.div className="h-full bg-brand-700" initial={false} animate={{ width: `${pct}%` }} transition={{ duration: 0.3 }} />
          </div>
        )}
      </header>
      <main className={`mx-auto px-5 py-8 sm:py-12 ${wide ? "max-w-3xl" : "max-w-xl"}`}>{children}</main>
    </div>
  );
}

function Welcome({ onStart }) {
  return (
    <div className="min-h-screen bg-white">
      <DemoBanner />
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-5 py-6">
        <div className="flex items-center justify-between">
          <Logo to="/form" />
          <Link to="/connexion" className="text-sm font-semibold text-brand-700 hover:underline">
            Se connecter
          </Link>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <span className="badge bg-brand-50 text-brand-800 px-3 py-1">
            <Sparkles className="h-3.5 w-3.5" /> Test d'orientation gratuit · 2 minutes
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Découvrez comment l'IA peut vous faire <span className="text-brand-700">gagner de l'argent</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            Répondez à quelques questions et recevez un programme personnalisé : vidéos, sites internet, développement, produits digitaux ou services.
          </p>
          <button onClick={onStart} className="btn-primary btn-lg mt-10 px-8 text-base">
            Commencer le test <ArrowRight className="h-5 w-5" />
          </button>
          <div className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-5">
            {TRACKS.filter((t) => t.id !== "fondations").map((t) => (
              <div key={t.id} className="flex flex-col items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                <TrackIcon track={t} size="sm" />
                <span className="text-xs font-medium text-slate-700">{t.title}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-center text-xs text-slate-400">
          En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
        </p>
      </div>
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
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{q.title}</h1>
      {q.subtitle && <p className="mt-2 text-slate-500">{q.subtitle}</p>}
      <div className="mt-8 grid gap-3">
        {q.options.map((o) => {
          const on = q.multi ? selected.includes(o.value) : value === o.value;
          return (
            <button
              key={o.value}
              onClick={() => (q.multi ? toggle(o.value) : onAnswer(o.value))}
              className={`flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition ${
                on ? "border-brand-600 bg-brand-50 ring-2 ring-brand-100" : "border-slate-200 hover:border-brand-300 hover:bg-slate-50"
              }`}
            >
              {o.track ? <TrackIcon track={o.track} size="sm" /> : o.emoji ? <span className="text-xl">{o.emoji}</span> : null}
              <span className="flex-1">
                <span className="block font-medium text-slate-900">{o.label}</span>
                {o.hint && <span className="block text-sm text-slate-500">{o.hint}</span>}
              </span>
              {q.multi ? (
                <span className={`flex h-6 w-6 items-center justify-center rounded-md border ${on ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300"}`}>
                  {on && <Check className="h-4 w-4" />}
                </span>
              ) : (
                <ArrowRight className={`h-4 w-4 ${on ? "text-brand-700" : "text-slate-300"}`} />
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
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">C'est noté. Bonne nouvelle :</h1>
      <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-slate-600">{OBSTACLE_MESSAGES[answers.obstacle] || OBSTACLE_MESSAGES["par-ou-commencer"]}</p>
      <button onClick={onNext} className="btn-primary btn-lg mt-10 w-full sm:w-auto sm:px-10">
        Continuer <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function Analysis({ onDone }) {
  const steps = ["Analyse de vos réponses", "Sélection des parcours adaptés", "Calcul de votre rythme idéal", "Préparation de votre programme"];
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
    <div className="py-6 text-center">
      <Loader2 className="mx-auto h-10 w-10 animate-spin text-brand-700" />
      <h1 className="mt-6 text-2xl font-bold">Création de votre programme…</h1>
      <ul className="mx-auto mt-8 max-w-xs space-y-3 text-left">
        {steps.map((s, k) => (
          <li key={s} className={`flex items-center gap-3 text-sm transition ${k < i ? "text-slate-900" : "text-slate-400"}`}>
            {k < i ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <span className="h-5 w-5 rounded-full border-2 border-slate-200" />}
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
      <span className="badge bg-emerald-50 text-emerald-700">Votre programme est prêt</span>
      <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Votre programme personnalisé</h1>
      <p className="mt-2 text-slate-500">Construit à partir de vos réponses.</p>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          { icon: BookOpen, label: "Parcours", value: plan.length },
          { icon: ClipboardCheck, label: "Leçons", value: lessons },
          { icon: Clock, label: "Par semaine", value: TIME_LABEL[answers.time] || "3 sessions" },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl border border-slate-200 p-4 text-center">
            <Icon className="mx-auto h-5 w-5 text-brand-700" />
            <p className="mt-2 text-lg font-bold leading-tight">{value}</p>
            <p className="text-xs text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      <ol className="mt-6 space-y-3">
        {plan.map((t, i) => (
          <li key={t.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">{i + 1}</span>
            <TrackIcon track={t} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{t.title}</p>
              <p className="truncate text-sm text-slate-500">{t.tagline}</p>
            </div>
            <span className="text-xs text-slate-400">{t.lessons.length} leçons</span>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
        <Trophy className="mr-1 inline h-4 w-4 text-brand-700" /> Chaque leçon comprend un cours, un exercice pratique et un quiz de validation. Les résultats dépendent de votre implication : aucun revenu n'est garanti.
      </div>

      <button onClick={onNext} className="btn-primary btn-lg mt-8 w-full">
        Recevoir mon programme <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function ContactStep({ initial, onSubmit }) {
  const [form, setForm] = useState({ first_name: initial.first_name || "", email: initial.email || "", phone: initial.phone || "", consent: false });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.first_name.trim()) err.first_name = "Indiquez votre prénom";
    if (!/\S+@\S+\.\S+/.test(form.email)) err.email = "Email invalide";
    if (form.phone && form.phone.replace(/\D/g, "").length < 9) err.phone = "Numéro invalide";
    if (!form.consent) err.consent = "Merci d'accepter pour continuer";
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
    <form onSubmit={submit}>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Où envoyer votre programme ?</h1>
      <p className="mt-2 text-slate-500">Vous allez ensuite créer votre accès à la plateforme.</p>
      <div className="mt-8 space-y-4">
        <div>
          <label className="label" htmlFor="first_name">Prénom</label>
          <input id="first_name" className="input" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} autoComplete="given-name" />
          {errors.first_name && <p className="mt-1 text-sm text-red-600">{errors.first_name}</p>}
        </div>
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label className="label" htmlFor="phone">Téléphone <span className="font-normal text-slate-400">(facultatif)</span></label>
          <input id="phone" type="tel" className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder="06 12 34 56 78" />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>
        <label className="flex items-start gap-3 text-sm text-slate-600">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 accent-brand-700" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
          <span>J'accepte que Clariv utilise ces informations pour m'envoyer mon programme et me contacter au sujet de la formation. Je peux me désinscrire à tout moment.</span>
        </label>
        {errors.consent && <p className="text-sm text-red-600">{errors.consent}</p>}
      </div>
      <button type="submit" disabled={busy} className="btn-primary btn-lg mt-8 w-full">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Continuer
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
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
      if (needsConfirmation) setInfo("Votre compte est créé ! Cliquez sur le lien envoyé à " + contact.email + " pour l'activer, puis connectez-vous.");
      else navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (info)
    return (
      <div className="text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h1 className="mt-4 text-2xl font-bold">Vérifiez votre boîte email</h1>
        <p className="mt-3 text-slate-600">{info}</p>
        <Link to="/connexion" className="btn-primary btn-lg mt-8">Aller à la connexion</Link>
      </div>
    );

  return (
    <form onSubmit={submit}>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Créez votre accès, {contact.first_name}</h1>
      <p className="mt-2 text-slate-500">Votre programme vous attend sur la plateforme Clariv.</p>
      <div className="mt-8 space-y-4">
        <div>
          <label className="label">Email</label>
          <input className="input bg-slate-50 text-slate-500" value={contact.email} disabled />
        </div>
        <div>
          <label className="label" htmlFor="pwd">Choisissez un mot de passe</label>
          <input id="pwd" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" placeholder="8 caractères minimum" />
        </div>
        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error} {/existe déjà/.test(error) && <Link to="/connexion" className="font-semibold underline">Se connecter</Link>}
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
