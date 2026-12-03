import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Clock, ExternalLink, Lightbulb, Target, PackageCheck, CheckCircle2, XCircle,
  RotateCcw, Lock, Loader2, PlayCircle, ChevronRight, X, ListChecks,
} from "lucide-react";
import { getLesson, TRACK_COLORS } from "../content/index.js";
import { api } from "../lib/backend.js";
import { useProgress, PASS_RATIO } from "../lib/progress.jsx";
import { useAuth } from "../lib/auth.jsx";
import Logo from "../components/Logo.jsx";
import DemoBanner from "../components/DemoBanner.jsx";
import Spinner from "../components/Spinner.jsx";
import { cn } from "../lib/cn.js";
import NotFound from "./NotFound.jsx";

function Text({ text, className = "" }) {
  return <div className={cn("whitespace-pre-line text-base leading-[1.7] text-ink", className)}>{text}</div>;
}

function Quiz({ quiz, onPassed, alreadyDone, previousScore }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const total = quiz.length;
  const correct = quiz.filter((q, i) => answers[i] === q.correct).length;
  const score = Math.round((correct / total) * 100);
  const passed = correct / total >= PASS_RATIO;
  const needed = Math.ceil(total * PASS_RATIO);
  const answered = Object.keys(answers).length;

  const submit = async () => {
    setSubmitted(true);
    if (passed) {
      setSaving(true);
      try {
        await onPassed(score);
      } finally {
        setSaving(false);
      }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-extrabold">Quiz de validation</h2>
      <p className="mt-1 text-ink-muted">
        {needed} bonne{needed > 1 ? "s" : ""} réponse{needed > 1 ? "s" : ""} sur {total} pour valider la leçon et débloquer la suivante.
        {alreadyDone && typeof previousScore === "number" ? ` Déjà réussi avec ${previousScore} %.` : ""}
      </p>
      <div className="mt-8 space-y-8">
        {quiz.map((q, i) => (
          <fieldset key={i}>
            <legend className="font-bold">
              Question {i + 1} : {q.question}
            </legend>
            <div className="mt-3 space-y-2">
              {q.options.map((opt, j) => {
                const chosen = answers[i] === j;
                const right = j === q.correct;
                return (
                  <label
                    key={j}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-[15px] transition-colors",
                      !submitted && (chosen ? "border-brand-600 bg-brand-50" : "border-line hover:bg-mist"),
                      submitted && right && "border-success-600 bg-success-50",
                      submitted && chosen && !right && "border-red-400 bg-red-50",
                      submitted && !chosen && !right && "border-line text-ink-muted",
                      submitted && "cursor-default"
                    )}
                  >
                    <input
                      type="radio"
                      name={`q${i}`}
                      className="h-4 w-4 accent-brand-600"
                      checked={chosen}
                      disabled={submitted}
                      onChange={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    />
                    <span className="flex-1">{opt}</span>
                    {submitted && right && <CheckCircle2 className="h-5 w-5 text-success-600" />}
                    {submitted && chosen && !right && <XCircle className="h-5 w-5 text-red-600" />}
                  </label>
                );
              })}
            </div>
            {submitted && q.explain && <p className="mt-2 text-sm text-ink-muted">{q.explain}</p>}
          </fieldset>
        ))}
      </div>
      <div className="mt-8">
        {!submitted ? (
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={submit} disabled={answered < total} className="btn-primary btn-lg">Valider mes réponses</button>
            <span className="text-sm text-ink-muted tabular">{answered} / {total} réponses</span>
          </div>
        ) : (
          <div className={cn("rounded-lg border p-5", passed ? "border-success-600 bg-success-50" : "border-gold-500 bg-gold-100")} role="status">
            <p className="text-lg font-extrabold">
              {passed ? "Bravo, leçon validée !" : "Pas encore validée."} {correct} / {total} ({score} %)
            </p>
            <p className="mt-1 text-sm">
              {passed
                ? saving
                  ? "Enregistrement de votre progression…"
                  : "Votre progression est enregistrée et la leçon suivante est débloquée."
                : `Il faut ${needed} bonnes réponses. Relisez le cours, puis recommencez.`}
            </p>
            <button onClick={() => { setAnswers({}); setSubmitted(false); }} className="btn-secondary mt-4">
              <RotateCcw className="h-4 w-4" /> Recommencer le quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Contents({ track, currentId, onNavigate }) {
  const { isDone, isUnlocked, trackStats } = useProgress();
  const s = trackStats(track);
  return (
    <div>
      <div className="border-b border-line px-4 py-4">
        <p className="font-bold">Contenu du parcours</p>
        <p className="mt-0.5 text-xs text-ink-muted tabular">{s.done} / {s.total} leçons validées</p>
      </div>
      <ol>
        {track.lessons.map((l, i) => {
          const done = isDone(track.id, l.id);
          const unlocked = isUnlocked(track, i);
          const current = l.id === currentId;
          const inner = (
            <div className={cn("flex gap-3 px-4 py-3", current ? "bg-brand-50" : unlocked ? "hover:bg-mist" : "")}>
              <span className="mt-0.5">
                {done ? <CheckCircle2 className="h-5 w-5 text-success-600" /> : unlocked ? <PlayCircle className={cn("h-5 w-5", current ? "text-brand-700" : "text-ink")} /> : <Lock className="h-5 w-5 text-ink-muted" />}
              </span>
              <div className="min-w-0">
                <p className={cn("text-sm", current ? "font-bold text-brand-800" : unlocked ? "text-ink" : "text-ink-muted")}>
                  {i + 1}. {l.title}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-muted tabular"><Clock className="h-3 w-3" /> {l.duration} min</p>
              </div>
            </div>
          );
          return (
            <li key={l.id} className="border-b border-line-soft">
              {unlocked && !current ? <Link to={`/lecon/${track.id}/${l.id}`} onClick={onNavigate}>{inner}</Link> : inner}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const TABS = [
  { id: "cours", label: "Cours" },
  { id: "exercice", label: "Exercice" },
  { id: "notes", label: "Notes" },
  { id: "quiz", label: "Quiz" },
];

export default function Lesson() {
  const { trackId, lessonId } = useParams();
  const { track, lesson, index } = getLesson(trackId, lessonId);
  const { loaded, get, isUnlocked, save, trackStats } = useProgress();
  const { loading } = useAuth();
  const row = track && lesson ? get(track.id, lesson.id) : null;
  const [tab, setTab] = useState("cours");
  const [showContents, setShowContents] = useState(false);
  const [notes, setNotes] = useState("");
  const [notesState, setNotesState] = useState("idle");
  const started = useRef(false);
  const [content, setContent] = useState(null); // cours, exercice et quiz, chargés depuis le serveur
  const [contentError, setContentError] = useState("");
  const tabsRef = useRef(null);

  useEffect(() => {
    setNotes(row?.notes || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackId, lessonId, loaded]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setTab("cours");
    started.current = false;
  }, [trackId, lessonId]);

  const unlocked = track && lesson ? isUnlocked(track, index) : false;

  useEffect(() => {
    if (!loaded || !unlocked || !track || !lesson) return;
    let cancelled = false;
    setContent(null);
    setContentError("");
    api
      .getLesson(track.id, lesson.id)
      .then((c) => !cancelled && setContent(c))
      .catch((e) => !cancelled && setContentError(e.message));
    return () => {
      cancelled = true;
    };
  }, [loaded, unlocked, track, lesson]);

  useEffect(() => {
    if (loaded && unlocked && !row && !started.current && track && lesson) {
      started.current = true;
      save({ track_id: track.id, lesson_id: lesson.id, status: "in_progress" }).catch(() => {});
    }
  }, [loaded, unlocked, row, track, lesson, save]);

  if (!track || !lesson) return <NotFound />;
  if (loading || !loaded) return <Spinner />;
  if (unlocked && !content && !contentError) return <Spinner label="Chargement de la leçon…" />;

  const s = trackStats(track);
  const nextLesson = track.lessons[index + 1];
  const done = row?.status === "completed";

  const goTab = (id) => {
    setTab(id);
    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onPassed = (score) =>
    save({
      track_id: track.id,
      lesson_id: lesson.id,
      status: "completed",
      quiz_score: Math.max(score, row?.quiz_score || 0),
      completed_at: row?.completed_at || new Date().toISOString(),
    });

  const saveNotes = async () => {
    setNotesState("saving");
    try {
      await save({ track_id: track.id, lesson_id: lesson.id, status: row?.status || "in_progress", notes });
      setNotesState("saved");
      setTimeout(() => setNotesState("idle"), 2200);
    } catch {
      setNotesState("error");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <DemoBanner />
      {/* barre du lecteur */}
      <header className="sticky top-0 z-40 flex h-14 items-center gap-4 bg-ink px-4 text-white">
        <Logo invert size="sm" to="/" />
        <span className="hidden h-6 w-px bg-white/25 sm:block" />
        <Link to={`/parcours/${track.id}`} className="hidden truncate text-sm font-bold hover:underline sm:block">{track.title}</Link>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-sm text-white/80 tabular md:inline">Votre progression : {s.done} / {s.total}</span>
          <button onClick={() => setShowContents(true)} className="btn border border-white/40 px-3 py-1.5 text-white hover:bg-white/10 lg:hidden">
            <ListChecks className="h-4 w-4" /> Contenu
          </button>
          <Link to={`/parcours/${track.id}`} className="btn border border-white/40 px-3 py-1.5 text-white hover:bg-white/10" aria-label="Quitter la leçon">
            <X className="h-4 w-4" /> <span className="hidden sm:inline">Quitter</span>
          </Link>
        </div>
      </header>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px]">
        <main className="min-w-0">
          {!unlocked ? (
            <div className="mx-auto max-w-lg px-6 py-20 text-center">
              <Lock className="mx-auto h-10 w-10 text-ink-muted" />
              <h1 className="mt-4 text-2xl font-extrabold">Leçon verrouillée</h1>
              <p className="mt-2 text-ink-muted">Réussissez d'abord le quiz de la leçon précédente pour ouvrir celle-ci.</p>
              <Link to={`/parcours/${track.id}`} className="btn-primary mt-6">Retour au parcours</Link>
            </div>
          ) : (
            <>
              {/* bandeau de la leçon (à la place d'une vidéo) */}
              <div className="relative bg-ink">
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50", (TRACK_COLORS[track.color] || TRACK_COLORS.brand).cover)} aria-hidden="true" />
                <div className="relative bg-gradient-to-t from-ink via-ink/80 to-ink/40 px-6 py-12 sm:px-10 sm:py-16">
                  <p className="text-sm font-bold text-white/80">Leçon {index + 1} sur {track.lessons.length} · {lesson.duration} min</p>
                  <h1 className="mt-2 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">{lesson.title}</h1>
                  <p className="mt-3 max-w-2xl text-white/85">{lesson.summary}</p>
                  {done && <span className="badge mt-4 bg-success-50 text-success-700"><CheckCircle2 className="h-3.5 w-3.5" /> Leçon validée</span>}
                </div>
              </div>

              {/* onglets */}
              <div ref={tabsRef} className="sticky top-14 z-30 scroll-mt-14 border-b border-line bg-white">
                <div className="flex gap-6 overflow-x-auto px-6 sm:px-10" role="tablist">
                  {TABS.map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={tab === t.id}
                      onClick={() => setTab(t.id)}
                      className={cn("whitespace-nowrap border-b-2 py-4 text-sm font-bold transition-colors", tab === t.id ? "border-ink text-ink" : "border-transparent text-ink-muted hover:text-ink")}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-w-3xl px-6 py-8 sm:px-10">
                {contentError && (
                  <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">{contentError}</p>
                )}
                {content && tab === "cours" && (
                  <article>
                    <Text text={content.intro} className="text-lg" />
                    {content.toolUrl && (
                      <a href={content.toolUrl} target="_blank" rel="noreferrer" className="btn-secondary mt-5">
                        Ouvrir l'outil de la leçon <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {content.sections.map((sec, i) => (
                      <section key={i} className="mt-10">
                        <h2 className="text-xl font-extrabold">{sec.title}</h2>
                        <Text text={sec.content} className="mt-3" />
                        {sec.tips && (
                          <div className="mt-5 flex gap-3 rounded-lg border border-brand-200 bg-brand-50 p-4">
                            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                            <p className="text-sm leading-relaxed"><span className="font-bold">Conseil : </span>{sec.tips}</p>
                          </div>
                        )}
                      </section>
                    ))}
                    <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-6">
                      <button onClick={() => goTab("exercice")} className="btn-dark">Passer à l'exercice <ArrowRight className="h-4 w-4" /></button>
                      <button onClick={() => goTab("quiz")} className="btn-secondary">Aller au quiz</button>
                    </div>
                  </article>
                )}

                {content && tab === "exercice" && content.practicalCase && (
                  <div>
                    <h2 className="text-2xl font-extrabold">Mise en pratique</h2>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-lg border border-line p-4">
                        <p className="flex items-center gap-2 text-sm font-bold"><Target className="h-4 w-4 text-brand-700" /> Objectif</p>
                        <p className="mt-2 text-sm leading-relaxed">{content.practicalCase.objective}</p>
                      </div>
                      <div className="rounded-lg border border-line p-4">
                        <p className="flex items-center gap-2 text-sm font-bold"><PackageCheck className="h-4 w-4 text-brand-700" /> Livrable attendu</p>
                        <p className="mt-2 text-sm leading-relaxed">{content.practicalCase.deliverable}</p>
                      </div>
                    </div>
                    <h3 className="mt-8 font-extrabold">Étapes</h3>
                    <div className="mt-3 rounded-lg bg-mist p-5"><Text text={content.practicalCase.instructions} className="text-[15px]" /></div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <button onClick={() => goTab("notes")} className="btn-secondary">Noter mes résultats</button>
                      <button onClick={() => goTab("quiz")} className="btn-dark">Passer au quiz <ArrowRight className="h-4 w-4" /></button>
                    </div>
                  </div>
                )}

                {tab === "notes" && (
                  <div>
                    <h2 className="text-2xl font-extrabold">Mes notes</h2>
                    <p className="mt-1 text-ink-muted">Vos idées, vos prompts qui fonctionnent, le résultat de l'exercice. Elles sont enregistrées avec votre progression.</p>
                    <textarea className="input mt-5 min-h-[220px] resize-y leading-relaxed" value={notes} onChange={(e) => setNotes(e.target.value)} aria-label="Mes notes" />
                    <div className="mt-3 flex items-center gap-3">
                      <button onClick={saveNotes} className="btn-dark" disabled={notesState === "saving"}>
                        {notesState === "saving" && <Loader2 className="h-4 w-4 animate-spin" />} Enregistrer
                      </button>
                      {notesState === "saved" && <span className="text-sm font-bold text-success-700">Notes enregistrées</span>}
                      {notesState === "error" && <span className="text-sm text-red-700">L'enregistrement a échoué, réessayez.</span>}
                    </div>
                  </div>
                )}

                {content && tab === "quiz" && <Quiz key={lesson.id} quiz={content.quiz} onPassed={onPassed} alreadyDone={done} previousScore={row?.quiz_score} />}

                <nav className="mt-12 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Link to={`/parcours/${track.id}`} className="btn-ghost"><ArrowLeft className="h-4 w-4" /> Retour au parcours</Link>
                  {nextLesson ? (
                    done ? (
                      <Link to={`/lecon/${track.id}/${nextLesson.id}`} className="btn-primary">Leçon suivante <ChevronRight className="h-4 w-4" /></Link>
                    ) : (
                      <span className="flex items-center gap-2 text-sm text-ink-muted"><Lock className="h-4 w-4" /> Réussissez le quiz pour débloquer la leçon suivante</span>
                    )
                  ) : (
                    done && <Link to="/parcours" className="btn-primary">Parcours terminé · voir les autres parcours</Link>
                  )}
                </nav>
              </div>
            </>
          )}
        </main>

        {/* sommaire (ordinateur) */}
        <aside className="hidden border-l border-line lg:block">
          <div className="sticky top-14 max-h-[calc(100vh-56px)] overflow-y-auto">
            <Contents track={track} currentId={lesson.id} />
          </div>
        </aside>
      </div>

      {/* sommaire (mobile) */}
      {showContents && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowContents(false)} />
          <div className="absolute inset-y-0 right-0 w-[88%] max-w-sm overflow-y-auto bg-white shadow-pop">
            <div className="flex justify-end p-2">
              <button onClick={() => setShowContents(false)} className="rounded-md p-2" aria-label="Fermer"><X className="h-5 w-5" /></button>
            </div>
            <Contents track={track} currentId={lesson.id} onNavigate={() => setShowContents(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
