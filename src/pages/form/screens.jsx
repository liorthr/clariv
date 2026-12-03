// Écrans du test d'orientation, repris de la version d'origine (Base44) : même mise en page,
// mêmes animations. Les chiffres non vérifiables (nombre d'utilisateurs, note Trustpilot,
// témoignage) ont été remplacés par des informations vraies sur le programme.
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft, Menu, CircleCheckBig, Star, ChevronRight, Users, ThumbsUp, Zap, Target, Brain, Mail, Phone, Lock, Check, BookOpen,
} from "lucide-react";
import TrackIcon from "../../components/TrackIcon.jsx";

const IMG_TRAINER = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face";
const IMG_HAPPY = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=400&fit=crop";

function Wordmark({ size = "text-2xl" }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <img src="/logo-mark.png" alt="" className="h-7 w-7" />
      <span className={`${size} text-indigo-600`} style={{ fontFamily: "cursive" }}>
        Clariv
      </span>
    </span>
  );
}

export function QuizHeader({ step, totalSteps, onBack, showProgress = true }) {
  const progress = (step / totalSteps) * 100;
  return (
    <div className="sticky top-0 z-10 bg-white px-4 pb-2 pt-4">
      <div className="mb-3 flex items-center justify-between">
        {step > 1 && onBack ? (
          <button onClick={onBack} className="-ml-2 p-2" aria-label="Question précédente">
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
        ) : (
          <div className="w-9" />
        )}
        <Wordmark />
        {showProgress ? (
          <span className="text-sm text-gray-500 tabular">
            {step} / {totalSteps}
          </span>
        ) : (
          <div className="w-12" />
        )}
      </div>
      {showProgress && (
        <div className="h-1 overflow-hidden rounded-full bg-gray-100">
          <motion.div className="h-full rounded-full bg-indigo-600" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
        </div>
      )}
    </div>
  );
}

export function IntroScreen({ onStart }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-[100dvh] flex-col overflow-hidden bg-white">
      <div className="flex items-center justify-between px-5 pb-3 pt-4">
        <Wordmark size="text-3xl" />
        <a href="/connexion" className="text-sm font-semibold text-indigo-600" aria-label="Se connecter">
          <Menu className="h-7 w-7 text-gray-800" />
        </a>
      </div>

      <div className="px-5 pb-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border-2 border-gray-200 bg-white p-3">
            <div className="mb-1 flex items-center gap-2">
              <CircleCheckBig className="h-4 w-4 text-indigo-600" />
              <span className="text-xs font-semibold text-gray-600">6 PARCOURS COMPLETS</span>
            </div>
            <p className="text-sm font-bold text-gray-900">29 leçons pratiques</p>
          </div>
          <div className="rounded-2xl border-2 border-gray-200 bg-white p-3">
            <div className="mb-1 flex items-center gap-2">
              <Star className="h-4 w-4 fill-green-500 text-green-500" />
              <span className="text-xs font-semibold text-gray-600">100 % EN LIGNE</span>
            </div>
            <p className="text-sm font-bold text-gray-900">À votre rythme</p>
          </div>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-5 py-4">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-5 gap-4 opacity-20">
            {[1, 2, 4, 5, 6, 8, 10].map((day, i) => (
              <motion.div key={i} className="text-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${i % 3 === 0 ? "bg-green-200" : i % 3 === 1 ? "bg-orange-200" : "bg-blue-200"}`}>
                  <BookOpen className="h-4 w-4 text-gray-700" />
                </div>
                <p className="mt-1 text-xs font-bold text-gray-800">JOUR {day}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.img
          src={IMG_TRAINER}
          alt="Formateur"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 h-64 w-48 rounded-2xl object-cover object-top shadow-xl"
        />
      </div>

      <div className="px-5 pb-5">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">CHALLENGE IA 28 JOURS</h1>
        <p className="mb-6 text-center text-lg font-medium text-gray-500">AVEZ-VOUS DÉJÀ UTILISÉ L'IA ?</p>
        <div className="mb-4 grid grid-cols-2 gap-3">
          {[
            ["OUI", "oui"],
            ["NON", "non"],
          ].map(([label, value]) => (
            <motion.button
              key={value}
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              onClick={() => onStart(value)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 text-lg font-bold text-white shadow-lg shadow-indigo-200"
            >
              {label} <ChevronRight className="h-5 w-5" />
            </motion.button>
          ))}
        </div>
        <p className="mb-1 text-center text-xs leading-relaxed text-gray-400">
          En continuant, vous acceptez les Conditions générales, la Politique de confidentialité et les Conditions d'abonnement.
        </p>
        <p className="text-center text-xs text-gray-400">
          Déjà membre ? <a href="/connexion" className="font-semibold text-indigo-600 underline">Se connecter</a>
        </p>
      </div>
    </motion.div>
  );
}

const COLORED = [
  "bg-green-50 hover:bg-green-100 border-green-200 hover:border-green-300",
  "bg-orange-50 hover:bg-orange-100 border-orange-200 hover:border-orange-300",
  "bg-blue-50 hover:bg-blue-100 border-blue-200 hover:border-blue-300",
  "bg-purple-50 hover:bg-purple-100 border-purple-200 hover:border-purple-300",
];
const DEFAULT = "bg-gray-50 hover:bg-indigo-50 border-transparent hover:border-indigo-200";

export function QuestionScreen({ question, subtitle, options, onSelect, useColoredOptions = false, image }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex min-h-[calc(100dvh-80px)] flex-col px-5 py-3">
      <div className="mb-4 text-center">
        <h2 className="mb-1 text-xl font-bold text-gray-900">{question}</h2>
        {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
      </div>
      {image && (
        <motion.img src={image} alt="" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mb-4 h-40 w-full max-w-xs rounded-2xl object-cover" />
      )}
      <div className="flex flex-1 flex-col justify-center">
        <div className="space-y-2.5">
          {options.map((opt, i) => (
            <motion.button
              key={opt.value}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(opt.value)}
              className={`group w-full rounded-2xl border-2 p-3.5 text-left transition-all duration-200 ${(useColoredOptions && COLORED[i]) || DEFAULT}`}
            >
              <div className="flex items-center justify-between gap-3">
                {opt.emoji && <span className="text-xl">{opt.emoji}</span>}
                <span className="flex-1 text-sm font-semibold text-gray-800">{opt.label}</span>
                <ChevronRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function InterestsScreen({ tracks, initial = [], onContinue }) {
  const [selected, setSelected] = useState(initial);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex min-h-[calc(100dvh-80px)] flex-col px-5 py-3">
      <div className="mb-4 text-center">
        <h2 className="mb-1 text-xl font-bold text-gray-900">Comment voulez-vous gagner de l'argent avec l'IA ?</h2>
        <p className="text-xs text-gray-500">Plusieurs choix possibles</p>
      </div>
      <div className="space-y-2.5">
        {tracks.map((t, i) => {
          const on = selected.includes(t.id);
          return (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggle(t.id)}
              className={`flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition-all ${on ? "border-indigo-500 bg-indigo-50" : "border-transparent bg-gray-50 hover:border-indigo-200"}`}
            >
              <TrackIcon track={t} size="sm" />
              <span className="flex-1">
                <span className="block text-sm font-semibold text-gray-800">{t.title}</span>
                <span className="block text-xs text-gray-500">{t.tagline}</span>
              </span>
              <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors ${on ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-300"}`}>
                {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
            </motion.button>
          );
        })}
      </div>
      <div className="py-6">
        <motion.button
          whileTap={{ scale: 0.98 }}
          disabled={!selected.length}
          onClick={() => onContinue(selected)}
          className="h-14 w-full rounded-2xl bg-indigo-600 text-lg font-semibold text-white shadow-lg shadow-indigo-200 transition-opacity disabled:opacity-40"
        >
          Continuer
        </motion.button>
      </div>
    </motion.div>
  );
}

const AGE_TEXT = {
  "-45": "Ce programme part de zéro et va droit au but : idéal pour avancer vite, même avec un emploi du temps chargé.",
  "45-55": "Ce programme a été pensé pour les personnes de votre âge : des explications claires, sans jargon, et des exercices concrets.",
  "+55": "Ce programme a été pensé pour les débutants de tous âges : on part de zéro, étape par étape, à votre rythme.",
};

export function SocialProofScreen({ answers, onContinue }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex min-h-[calc(100dvh-100px)] flex-col px-5">
      <div className="flex flex-1 flex-col">
        <div className="mb-6 overflow-hidden rounded-2xl">
          <motion.img src={IMG_HAPPY} alt="Personne heureuse avec son téléphone" initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.2 }} className="h-64 w-full object-cover" />
        </div>
        <div className="flex flex-1 flex-col justify-center">
          <div className="mb-6 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100">
                <Users className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-3xl font-bold text-indigo-600">
                  28 jours
                </motion.p>
                <p className="text-sm text-gray-600">pour passer de l'idée à l'action</p>
              </div>
            </div>
          </div>
          <h2 className="mb-4 text-center text-2xl font-bold text-gray-900">Parfait !</h2>
          <p className="text-center leading-relaxed text-gray-600">{AGE_TEXT[answers.age_range] || AGE_TEXT["45-55"]}</p>
        </div>
      </div>
      <div className="py-6">
        <motion.button whileTap={{ scale: 0.98 }} onClick={onContinue} className="h-14 w-full rounded-2xl bg-indigo-600 text-lg font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">
          Continuer
        </motion.button>
      </div>
    </motion.div>
  );
}

export function ProfileScreen({ answers, onContinue }) {
  const motivation = answers.income_goal === "+100000" ? "Très élevée" : answers.income_goal === "50000-100000" ? "Élevée" : "Modérée";
  const knowledge = answers.ai_level === "expert" ? "Avancé" : answers.ai_level === "intermediaire" ? "Intermédiaire" : "Débutant";
  const level = answers.ai_level === "expert" ? 80 : answers.ai_level === "intermediaire" ? 55 : 30;
  const levelLabel = answers.ai_level === "expert" ? "Élevé" : answers.ai_level === "intermediaire" ? "Modéré" : "À construire";
  const stats = [
    { icon: Zap, bg: "bg-indigo-100", color: "text-indigo-600", label: "Motivation", value: motivation },
    { icon: Star, bg: "bg-yellow-100", color: "text-yellow-600", label: "Potentiel", value: "Élevé" },
    { icon: Target, bg: "bg-blue-100", color: "text-blue-600", label: "Focus", value: "À développer" },
    { icon: Brain, bg: "bg-purple-100", color: "text-purple-600", label: "Connaissances IA", value: knowledge },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex min-h-[calc(100dvh-80px)] flex-col px-5 py-3">
      <h2 className="mb-3 text-center text-xl font-bold text-gray-900">Votre Profil de Croissance IA</h2>
      <div className="mb-3 flex-1 rounded-2xl border border-gray-100 bg-white p-4 shadow-lg">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-800">Niveau de départ</h3>
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">Profil analysé</span>
        </div>
        <div className="relative mb-4">
          <div className="mb-2 flex items-center justify-center">
            <span className="rounded-full bg-gray-800 px-4 py-1 text-sm font-medium text-white">{levelLabel}</span>
          </div>
          <div className="h-3 rounded-full bg-gradient-to-r from-red-400 via-yellow-400 to-green-400">
            <div className="relative">
              <motion.div
                initial={{ left: "0%" }}
                animate={{ left: `${level}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute -top-1 h-5 w-5 rounded-full border-4 border-gray-300 bg-white shadow"
                style={{ transform: "translateX(-50%)" }}
              />
            </div>
          </div>
          <div className="mt-2 flex justify-between text-xs text-gray-500">
            <span>FAIBLE</span>
            <span>INTERMÉDIAIRE</span>
            <span>ÉLEVÉ</span>
          </div>
        </div>
        <div className="mb-3 rounded-xl bg-amber-50 p-3">
          <div className="flex items-start gap-2">
            <ThumbsUp className="mt-0.5 h-4 w-4 text-amber-600" />
            <div>
              <p className="mb-0.5 text-sm font-semibold text-gray-800">Un bon point de départ</p>
              <p className="text-xs text-gray-600">Votre programme commence par les bases des assistants IA, puis passe aux parcours que vous avez choisis.</p>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          {stats.map(({ icon: Icon, bg, color, label, value }, i) => (
            <motion.div key={label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${bg}`}>
                <Icon className={`h-4 w-4 ${color}`} />
              </div>
              <div>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-sm font-bold text-gray-800">{value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="py-2">
        <motion.button whileTap={{ scale: 0.98 }} onClick={onContinue} className="h-12 w-full rounded-2xl bg-indigo-600 text-base font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">
          Continuer vers le challenge
        </motion.button>
      </div>
    </motion.div>
  );
}

const LOADING_STEPS = ["Analyse de vos réponses", "Choix de vos parcours", "Ordre des leçons", "Votre challenge de 28 jours"];

export function LoadingScreen({ onComplete, lessonsCount, tracksCount }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let done = false;
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          if (!done) {
            done = true;
            setTimeout(onComplete, 500);
          }
          return 100;
        }
        return p + 2;
      });
    }, 70);
    return () => clearInterval(id);
  }, [onComplete]);
  const c = 2 * Math.PI * 45;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-[calc(100dvh-80px)] flex-col px-5 py-8">
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative mb-6 h-40 w-40">
          <svg className="h-full w-full -rotate-90 transform">
            <circle cx="80" cy="80" r="45" stroke="#E5E7EB" strokeWidth="8" fill="none" />
            <motion.circle cx="80" cy="80" r="45" stroke="#6366F1" strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c - (progress / 100) * c }} transition={{ duration: 0.1 }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-indigo-600 tabular">{progress}%</span>
          </div>
        </div>
        <p className="mb-8 text-center text-gray-600">Création de votre challenge personnalisé...</p>
        <div className="w-full space-y-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-lg">
          {LOADING_STEPS.map((s, i) => {
            const done = progress >= (i + 1) * 25;
            return (
              <div key={s} className={`flex items-center gap-3 text-sm transition-colors ${done ? "text-gray-900" : "text-gray-400"}`}>
                <span className={`flex h-5 w-5 items-center justify-center rounded-full ${done ? "bg-green-500 text-white" : "border-2 border-gray-200"}`}>{done && <Check className="h-3 w-3" strokeWidth={3} />}</span>
                {s}
              </div>
            );
          })}
          <p className="border-t border-gray-100 pt-3 text-center text-sm font-semibold text-indigo-600 tabular">
            {tracksCount} parcours · {lessonsCount} leçons préparés pour vous
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function ContactForm({ onSubmit, isLoading }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const submit = () => {
    const e = {};
    if (!firstName.trim()) e.firstName = "Indiquez votre prénom";
    if (!email || !/\S+@\S+\.\S+/.test(email)) e.email = "Email invalide";
    if (!phone || phone.replace(/\D/g, "").length < 9) e.phone = "Numéro invalide";
    if (!consent) e.consent = "Cochez la case pour recevoir votre programme";
    setErrors(e);
    if (!Object.keys(e).length) onSubmit({ first_name: firstName.trim(), email: email.trim(), phone });
  };
  const field = (err) => `h-14 w-full rounded-xl border-2 bg-transparent pl-12 pr-3 text-base focus:border-indigo-500 focus:outline-none ${err ? "border-red-300" : "border-gray-200"}`;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex min-h-[calc(100dvh-100px)] flex-col px-5 py-6">
      <div className="mb-8 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100">
          <Mail className="h-8 w-8 text-indigo-600" />
        </motion.div>
        <h2 className="mb-2 text-2xl font-bold text-gray-900">Recevez votre programme</h2>
        <p className="text-gray-500">Entrez vos coordonnées pour recevoir votre plan de challenge en 28 jours</p>
      </div>
      <div className="flex-1 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="first_name">Prénom</label>
          <div className="relative">
            <Users className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input id="first_name" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Votre prénom" autoComplete="given-name" className={field(errors.firstName)} />
          </div>
          {errors.firstName && <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="email">Adresse email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" autoComplete="email" className={field(errors.email)} />
          </div>
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="phone">Numéro de téléphone</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="06 12 34 56 78" autoComplete="tel" className={field(errors.phone)} />
          </div>
          {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
        </div>
        <label className="flex items-start gap-3 text-sm text-gray-600">
          <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>J'accepte que Clariv utilise ces informations pour m'envoyer mon programme et me contacter au sujet de la formation. Désinscription possible à tout moment.</span>
        </label>
        {errors.consent && <p className="text-sm text-red-500">{errors.consent}</p>}
        <div className="flex items-center gap-2 rounded-xl bg-gray-50 p-3 text-sm text-gray-500">
          <Lock className="h-4 w-4" />
          <span>Vos données sont sécurisées et ne seront jamais partagées</span>
        </div>
      </div>
      <div className="py-6">
        <motion.button whileTap={{ scale: 0.98 }} onClick={submit} disabled={isLoading} className="h-14 w-full rounded-2xl bg-indigo-600 text-lg font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-60">
          {isLoading ? "Envoi en cours..." : "Recevoir mon programme"}
        </motion.button>
      </div>
    </motion.div>
  );
}

export function PasswordScreen({ firstName, email, onSubmit, isLoading, error }) {
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");
  const submit = () => {
    if (password.length < 8) return setLocalError("8 caractères minimum");
    setLocalError("");
    onSubmit(password);
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex min-h-[calc(100dvh-100px)] flex-col px-5 py-6">
      <div className="mb-8 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
          <CircleCheckBig className="h-8 w-8 text-green-600" />
        </motion.div>
        <h2 className="mb-2 text-2xl font-bold text-gray-900">Plus qu'une étape{firstName ? `, ${firstName}` : ""} !</h2>
        <p className="text-gray-500">Créez votre mot de passe pour accéder à votre espace Clariv.</p>
      </div>
      <div className="flex-1 space-y-4">
        <div className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-600">{email}</div>
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="pwd">Mot de passe</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              id="pwd"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="8 caractères minimum"
              autoComplete="new-password"
              className={`h-14 w-full rounded-xl border-2 bg-transparent pl-12 pr-3 text-base focus:border-indigo-500 focus:outline-none ${localError || error ? "border-red-300" : "border-gray-200"}`}
            />
          </div>
          {(localError || error) && (
            <p className="mt-1 text-sm text-red-500" role="alert">
              {localError || error} {/existe déjà/.test(error || "") && <a href="/connexion" className="font-semibold underline">Se connecter</a>}
            </p>
          )}
        </div>
      </div>
      <div className="py-6">
        <motion.button whileTap={{ scale: 0.98 }} onClick={submit} disabled={isLoading} className="h-14 w-full rounded-2xl bg-indigo-600 text-lg font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-60">
          {isLoading ? "Création du compte..." : "Voir mon offre"}
        </motion.button>
      </div>
    </motion.div>
  );
}
