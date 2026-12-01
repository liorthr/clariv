import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Lock } from "lucide-react";
import { LampContainer } from "../../components/aceternity/Lamp.jsx";
import { MovingBorderButton } from "../../components/aceternity/MovingBorder.jsx";
import { MultiStepLoader } from "../../components/aceternity/MultiStepLoader.jsx";
import { TextGenerateEffect } from "../../components/aceternity/TextGenerateEffect.jsx";
import { GlowingEffect } from "../../components/aceternity/GlowingEffect.jsx";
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
  initial: { opacity: 0, y: 14, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.18 } },
};

function Shell({ step, total, onBack, children, wide = false }) {
  const pct = total ? Math.round((step / total) * 100) : 0;
  return (
    <div className="on-ink relative min-h-screen overflow-hidden bg-ink-900 text-paper-50">
      <DemoBanner tone="ink" />
      {/* halo de lampe au-dessus des questions */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lamp-400/15 blur-[90px]" />
      <header className="relative z-20">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 pb-3 pt-5">
          {onBack ? (
            <button onClick={onBack} className="-ml-2 rounded-full p-2 text-ink-300 transition-colors hover:bg-ink-800 hover:text-paper-50" aria-label="Question précédente">
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : (
            <span className="w-9" />
          )}
          <Logo to="/form" size="sm" tone="ink" />
          <span className="w-9 text-right text-xs font-medium text-ink-400 tabular">{total ? `${step}/${total}` : ""}</span>
        </div>
        {total > 0 && (
          <div className="mx-auto max-w-3xl px-5">
            <div className="h-1 overflow-hidden rounded-full bg-ink-800">
              <motion.div className="h-full rounded-full bg-lamp-400" initial={false} animate={{ width: `${pct}%` }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} />
            </div>
          </div>
        )}
      </header>
      <main className={cn("relative z-10 mx-auto px-5 py-10 sm:py-14", wide ? "max-w-3xl" : "max-w-xl")}>{children}</main>
    </div>
  );
}

function Welcome({ onStart }) {
  return (
    <div className="on-ink min-h-screen bg-ink-900 text-paper-50">
      <DemoBanner tone="ink" />
      <div className="relative z-[60] mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Logo to="/form" tone="ink" />
        <Link to="/connexion" className="rounded-full px-4 py-2 text-sm font-medium text-ink-200 transition-colors hover:bg-ink-800 hover:text-paper-50">
          J'ai déjà un compte
        </Link>
      </div>
      <LampContainer className="-mt-8 pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-center font-display text-[44px] font-medium leading-[1.05] tracking-[-0.03em] text-paper-50 sm:text-7xl"
        >
          L'intelligence artificielle, enfin claire. Et rentable.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-6 max-w-xl text-center text-lg leading-relaxed text-ink-200"
        >
          Répondez à neuf questions. Clariv construit votre programme : vidéos, sites internet, applications, produits digitaux ou services aux entreprises.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }} className="mt-10 flex flex-col items-center gap-4">
          <MovingBorderButton onClick={onStart} containerClassName="h-14 w-64" className="gap-2 bg-lamp-400 text-base font-semibold text-ink-950 transition-colors hover:bg-lamp-300">
            Commencer le test <ArrowRight className="h-5 w-5" />
          </MovingBorderButton>
          <p className="text-sm text-ink-300">Gratuit · environ 2 minutes · sans carte bancaire</p>
        </motion.div>
      </LampContainer>
      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-16">
        <h2 className="text-center font-display text-2xl font-medium text-paper-50">Cinq façons de vivre de l'IA, un seul programme</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-ink-800 bg-ink-800 sm:grid-cols-5">
          {TRACKS.filter((t) => t.id !== "fondations").map((t) => (
            <li key={t.id} className="group relative bg-ink-900 p-5 transition-colors hover:bg-ink-800/70">
              <TrackIcon track={t} size="sm" tone="ink" />
              <p className="mt-4 font-semibold text-paper-50">{t.title}</p>
              <p className="mt-1 text-sm leading-snug text-ink-300">{t.tagline}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-xs text-ink-400">En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.</p>
      </section>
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
      <h1 className="font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-paper-50 sm:text-[42px]">{q.title}</h1>
      {q.subtitle && <p className="mt-3 text-ink-300">{q.subtitle}</p>}
      <div className="mt-9 grid gap-3">
        {q.options.map((o) => {
          const on = q.multi ? selected.includes(o.value) : value === o.value;
          return (
            <button
              key={o.value}
              onClick={() => (q.multi ? toggle(o.value) : onAnswer(o.value))}
              aria-pressed={on}
              className={cn(
                "group relative flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-200",
                on ? "border-lamp-400 bg-lamp-400/10" : "border-ink-700 bg-ink-800/40 hover:border-ink-600 hover:bg-ink-800"
              )}
            >
              <GlowingEffect proximity={24} spread={28} />
              {o.track && <TrackIcon track={o.track} size="sm" tone="ink" />}
              <span className="relative flex-1">
                <span className="block font-medium text-paper-50">{o.label}</span>
                {o.hint && <span className="mt-0.5 block text-sm text-ink-300">{o.hint}</span>}
              </span>
              {q.multi ? (
                <span className={cn("relative flex h-6 w-6 items-center justify-center rounded-md border transition-colors", on ? "border-lamp-400 bg-lamp-400 text-ink-950" : "border-ink-600")}>
                  {on && <Check className="h-4 w-4" strokeWidth={3} />}
                </span>
              ) : (
                <ArrowRight className={cn("relative h-4 w-4 transition-all", on ? "text-lamp-300" : "text-ink-600 group-hover:translate-x-0.5 group-hover:text-ink-300")} />
              )}
            </button>
          );
        })}
      </div>
      {q.multi && (
        <button onClick={() => onAnswer(selected)} disabled={!selected.length} className="btn-lamp btn-lg mt-9 w-full">
          Continuer <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function Reassurance({ answers, onNext }) {
  return (
    <div>
      <h1 className="font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-paper-50 sm:text-[42px]">C'est noté. Et c'est prévu.</h1>
      <p className="mt-6 max-w-lg text-xl leading-relaxed text-ink-200">{OBSTACLE_MESSAGES[answers.obstacle] || OBSTACLE_MESSAGES["par-ou-commencer"]}</p>
      <button onClick={onNext} className="btn-lamp btn-lg mt-10">
        Voir mon programme <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function Analysis({ onDone }) {
  return (
    <div className="text-center">
      <h1 className="font-display text-[34px] font-medium text-paper-50">Création de votre programme</h1>
      <div className="mt-8">
        <MultiStepLoader
          onDone={onDone}
          duration={750}
          steps={["Lecture de vos réponses", "Choix des parcours adaptés", "Calcul de votre rythme", "Ordre des leçons", "Votre programme est prêt"]}
        />
      </div>
    </div>
  );
}

function Result({ answers, onNext }) {
  const interests = answers.interests || [];
  const plan = [getTrack("fondations"), ...interests.map(getTrack).filter(Boolean)];
  const lessons = plan.reduce((n, t) => n + t.lessons.length, 0);
  return (
    <div>
      <TextGenerateEffect
        words="Votre programme personnalisé"
        className="font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-paper-50 sm:text-[46px]"
      />
      <p className="mt-4 text-lg text-ink-200 tabular">
        {plan.length} parcours, {lessons} leçons, à raison de {TIME_LABEL[answers.time] || "3 sessions"} par semaine.
      </p>

      <ol className="mt-9 overflow-hidden rounded-3xl border border-ink-700">
        {plan.map((t, i) => (
          <motion.li
            key={t.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 border-b border-ink-800 bg-ink-800/30 px-5 py-4 last:border-b-0"
          >
            <span className="w-5 text-sm font-medium text-lamp-300 tabular">{i + 1}</span>
            <TrackIcon track={t} size="sm" tone="ink" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-paper-50">{t.title}</p>
              <p className="truncate text-sm text-ink-300">{t.tagline}</p>
            </div>
            <span className="text-sm text-ink-300 tabular">{t.lessons.length} leçons</span>
          </motion.li>
        ))}
      </ol>

      <p className="mt-6 text-sm leading-relaxed text-ink-300">
        Chaque leçon comprend un cours, un exercice pratique et un quiz de validation. Les résultats dépendent de votre implication : aucun revenu n'est garanti.
      </p>

      <button onClick={onNext} className="btn-lamp btn-lg mt-9 w-full">
        Recevoir mon programme <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function FieldError({ children }) {
  return children ? <p className="mt-1.5 text-sm text-lamp-300">{children}</p> : null;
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
      <h1 className="font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-paper-50 sm:text-[42px]">Où envoyer votre programme ?</h1>
      <p className="mt-3 text-ink-300">Vous créerez ensuite votre accès à la plateforme.</p>
      <div className="mt-9 space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-200" htmlFor="first_name">Prénom</label>
          <input id="first_name" className="input-ink" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} autoComplete="given-name" />
          <FieldError>{errors.first_name}</FieldError>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-200" htmlFor="email">Email</label>
          <input id="email" type="email" className="input-ink" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
          <FieldError>{errors.email}</FieldError>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-200" htmlFor="phone">
            Téléphone <span className="font-normal text-ink-400">(facultatif)</span>
          </label>
          <input id="phone" type="tel" className="input-ink" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder="06 12 34 56 78" />
          <FieldError>{errors.phone}</FieldError>
        </div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink-200">
          <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 rounded accent-lamp-400" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} />
          <span>J'accepte que Clariv utilise ces informations pour m'envoyer mon programme et me contacter au sujet de la formation. Je peux me désinscrire à tout moment.</span>
        </label>
        <FieldError>{errors.consent}</FieldError>
      </div>
      <button type="submit" disabled={busy} className="btn-lamp btn-lg mt-9 w-full">
        {busy && <Loader2 className="h-4 w-4 animate-spin" />} Continuer
      </button>
      <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-ink-400">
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
        <CheckCircle2 className="h-10 w-10 text-lamp-400" />
        <h1 className="mt-5 font-display text-[34px] font-medium text-paper-50">Vérifiez votre boîte email</h1>
        <p className="mt-3 text-ink-200">{info}</p>
        <Link to="/connexion" className="btn-lamp btn-lg mt-9">Aller à la connexion</Link>
      </div>
    );

  return (
    <form onSubmit={submit}>
      <h1 className="font-display text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-paper-50 sm:text-[42px]">Créez votre accès, {contact.first_name}.</h1>
      <p className="mt-3 text-ink-300">Votre programme vous attend sur la plateforme.</p>
      <div className="mt-9 space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-200" htmlFor="acc-email">Email</label>
          <input id="acc-email" className="input-ink opacity-70" value={contact.email} disabled />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink-200" htmlFor="pwd">Choisissez un mot de passe</label>
          <input id="pwd" type="password" className="input-ink" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" placeholder="8 caractères minimum" />
        </div>
        {error && (
          <p className="rounded-xl border border-lamp-400/40 bg-lamp-400/10 px-4 py-3 text-sm text-lamp-200" role="alert">
            {error} {/existe déjà/.test(error) && <Link to="/connexion" className="font-semibold underline">Se connecter</Link>}
          </p>
        )}
      </div>
      <button type="submit" disabled={busy} className="btn-lamp btn-lg mt-9 w-full">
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
