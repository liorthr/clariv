// Test d'orientation /form — même parcours et mêmes animations que la version d'origine,
// enrichi des questions « sujets » et « temps disponible » et de la création du compte.
// Fin du parcours : page de paiement /abonnement.
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import DemoBanner from "../../components/DemoBanner.jsx";
import { api } from "../../lib/backend.js";
import { useAuth } from "../../lib/auth.jsx";
import { TRACKS, getTrack } from "../../content/index.js";
import {
  QuizHeader, IntroScreen, QuestionScreen, InterestsScreen, SocialProofScreen, ProfileScreen, LoadingScreen, ContactForm, PasswordScreen,
} from "./screens.jsx";

const TOTAL = 11;

export default function Funnel() {
  const navigate = useNavigate();
  const { user, profile, refreshProfile } = useAuth();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [contact, setContact] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const answer = (key, value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setStep((s) => s + 1);
  };
  const back = () => setStep((s) => Math.max(1, s - 1));
  const next = useCallback(() => setStep((s) => s + 1), []);

  const plan = [getTrack("fondations"), ...(answers.interests || []).map(getTrack).filter(Boolean)];
  const lessonsCount = plan.reduce((n, t) => n + t.lessons.length, 0);

  const submitContact = async (c) => {
    setBusy(true);
    setContact(c);
    try {
      await api.createLead({ first_name: c.first_name, email: c.email.toLowerCase(), phone: c.phone, answers });
    } catch (e) {
      console.error("Prospect non enregistré :", e);
    }
    setBusy(false);
    if (user) {
      await api.updateProfile({ answers, interests: answers.interests || [] }).catch(() => {});
      await refreshProfile();
      navigate(profile?.has_access ? "/" : "/abonnement");
    } else setStep((s) => s + 1);
  };

  const createAccount = async (password) => {
    setBusy(true);
    setError("");
    try {
      await api.auth.signUp({
        email: contact.email,
        password,
        fullName: contact.first_name,
        phone: contact.phone,
        answers,
        interests: answers.interests || [],
      });
      navigate("/abonnement", { replace: true });
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const header = (n, showProgress = true) => <QuizHeader step={n} totalSteps={TOTAL} onBack={back} showProgress={showProgress} />;

  const screen = () => {
    switch (step) {
      case 0:
        return <IntroScreen key="intro" onStart={(v) => answer("used_ai", v)} />;
      case 1:
        return (
          <div key="age">
            {header(1)}
            <QuestionScreen
              question="Quel âge avez-vous ?"
              subtitle="Nous personnaliserons votre challenge IA selon vos réponses"
              options={[
                { label: "-45 ans", value: "-45" },
                { label: "Entre 45 et 55 ans", value: "45-55" },
                { label: "+55 ans", value: "+55" },
              ]}
              onSelect={(v) => answer("age_range", v)}
            />
          </div>
        );
      case 2:
        return (
          <div key="chatgpt">
            {header(2)}
            <QuestionScreen
              question="Avez-vous déjà utilisé ChatGPT ?"
              subtitle="Cela nous aide à adapter le niveau de la formation"
              options={[
                { label: "Oui, régulièrement", value: "regulier" },
                { label: "Oui, quelques fois", value: "oui" },
                { label: "Non, jamais", value: "non" },
              ]}
              onSelect={(v) => answer("used_chatgpt", v)}
            />
          </div>
        );
      case 3:
        return (
          <div key="interests">
            {header(3)}
            <InterestsScreen tracks={TRACKS.filter((t) => t.id !== "fondations")} initial={answers.interests || []} onContinue={(v) => answer("interests", v)} />
          </div>
        );
      case 4:
        return (
          <div key="income">
            {header(4)}
            <QuestionScreen
              question="Combien pensez-vous générer d'argent avec l'IA sur 1 an ?"
              subtitle="Définissez votre objectif de revenus"
              options={[
                { label: "-50 000€", value: "-50000" },
                { label: "Entre 50 000€ et 100 000€", value: "50000-100000" },
                { label: "+100 000€", value: "+100000" },
              ]}
              onSelect={(v) => answer("income_goal", v)}
            />
          </div>
        );
      case 5:
        return (
          <div key="time">
            {header(5)}
            <QuestionScreen
              question="Combien de temps pouvez-vous y consacrer ?"
              subtitle="Par semaine, en moyenne"
              options={[
                { label: "Moins de 3 heures", value: "<3h" },
                { label: "3 à 7 heures", value: "3-7h" },
                { label: "Plus de 7 heures", value: "7h+" },
              ]}
              useColoredOptions
              onSelect={(v) => answer("time", v)}
            />
          </div>
        );
      case 6:
        return (
          <div key="proof">
            {header(6, false)}
            <SocialProofScreen answers={answers} onContinue={next} />
          </div>
        );
      case 7:
        return (
          <div key="level">
            {header(7)}
            <QuestionScreen
              question="Notez vos connaissances en IA"
              subtitle="Évaluez votre niveau actuel"
              options={[
                { label: "Débutant", value: "debutant" },
                { label: "Intermédiaire", value: "intermediaire" },
                { label: "Expert", value: "expert" },
              ]}
              useColoredOptions
              onSelect={(v) => answer("ai_level", v)}
            />
          </div>
        );
      case 8:
        return (
          <div key="profile">
            {header(8)}
            <ProfileScreen answers={answers} onContinue={next} />
          </div>
        );
      case 9:
        return (
          <div key="loading">
            {header(9, false)}
            <LoadingScreen onComplete={next} lessonsCount={lessonsCount} tracksCount={plan.length} />
          </div>
        );
      case 10:
        return (
          <div key="contact">
            {header(10)}
            <ContactForm onSubmit={submitContact} isLoading={busy} />
          </div>
        );
      default:
        return (
          <div key="password">
            {header(11)}
            <PasswordScreen firstName={contact?.first_name} email={contact?.email} onSubmit={createAccount} isLoading={busy} error={error} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <DemoBanner />
      <div className="mx-auto min-h-screen max-w-md bg-white">
        <AnimatePresence mode="wait">{screen()}</AnimatePresence>
      </div>
    </div>
  );
}
