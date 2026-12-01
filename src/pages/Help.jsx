import { useState } from "react";
import { ChevronDown, Send, CheckCircle2, Loader2, Mail } from "lucide-react";
import { api } from "../lib/backend.js";

const FAQ = [
  {
    q: "Comment fonctionne la progression ?",
    a: "Chaque parcours est composé de leçons. Pour débloquer la leçon suivante, il suffit de réussir le quiz de la leçon en cours (60 % de bonnes réponses). Vous pouvez refaire un quiz autant de fois que nécessaire.",
  },
  {
    q: "Par quel parcours commencer ?",
    a: "Nous recommandons de commencer par « Les fondations de l'IA », qui vous apprend à bien utiliser les assistants IA et à choisir votre modèle de revenus. Ensuite, suivez le parcours qui correspond à votre objectif. Les parcours sont classés selon vos réponses au test d'orientation.",
  },
  {
    q: "Combien de temps faut-il consacrer à la formation ?",
    a: "Chaque leçon prend entre 25 et 45 minutes, plus le temps de l'exercice pratique. À raison de 3 sessions par semaine, un parcours se termine en 2 à 3 semaines.",
  },
  {
    q: "Les outils utilisés sont-ils payants ?",
    a: "La plupart des outils présentés ont une version gratuite suffisante pour débuter (ChatGPT, Claude, Perplexity, Canva, CapCut…). Nous indiquons toujours quand un outil payant peut être utile.",
  },
  {
    q: "Les revenus sont-ils garantis ?",
    a: "Non. Clariv vous donne des méthodes et des outils, mais les résultats dépendent de votre travail, de votre régularité et de votre marché. Méfiez-vous de toute promesse de revenus garantis.",
  },
  {
    q: "Mes notes sont-elles enregistrées ?",
    a: "Oui, les notes que vous enregistrez dans chaque leçon sont sauvegardées avec votre progression.",
  },
];

export default function Help() {
  const [open, setOpen] = useState(0);
  const [form, setForm] = useState({ subject: "", message: "" });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  const send = async (e) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      await api.createMessage(form);
      setState("sent");
      setForm({ subject: "", message: "" });
    } catch (err) {
      setError(err.message);
      setState("idle");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-semibold text-ink-900 sm:text-5xl">Aide</h1>
        <p className="mt-1 text-text-muted">Les réponses aux questions fréquentes, et un formulaire pour nous écrire.</p>
      </div>

      <div className="card divide-y divide-paper-200">
        {FAQ.map((item, i) => (
          <div key={i}>
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
              <span className="font-medium text-ink-900">{item.q}</span>
              <ChevronDown className={`h-5 w-5 shrink-0 text-text-faint transition ${open === i ? "rotate-180" : ""}`} />
            </button>
            {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-text-muted">{item.a}</p>}
          </div>
        ))}
      </div>

      <div className="card p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Nous contacter</h2>
            <p className="text-sm text-text-muted">Réponse sous 24 heures ouvrées.</p>
          </div>
        </div>

        {state === "sent" ? (
          <div className="mt-6 rounded-2xl border border-lamp-300 bg-lamp-100 p-5 text-ink-900">
            <p className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-5 w-5" /> Message envoyé !
            </p>
            <p className="mt-1 text-sm">Nous vous répondrons par email dès que possible.</p>
            <button onClick={() => setState("idle")} className="btn-secondary mt-4">
              Envoyer un autre message
            </button>
          </div>
        ) : (
          <form onSubmit={send} className="mt-6 space-y-4">
            <div>
              <label className="label" htmlFor="subject">Sujet</label>
              <input id="subject" className="input" required maxLength={150} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="message">Votre message</label>
              <textarea id="message" className="input min-h-[140px]" required maxLength={5000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" className="btn-primary" disabled={state === "sending"}>
              {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Envoyer
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
