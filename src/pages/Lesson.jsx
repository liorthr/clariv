import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Clock, ExternalLink, Lightbulb, Target, PackageCheck,
  CheckCircle2, XCircle, RotateCcw, Lock, Loader2, Check,
} from "lucide-react";
import { getLesson } from "../content/index.js";
import { useProgress, PASS_RATIO } from "../lib/progress.jsx";
import { TracingBeam } from "../components/aceternity/TracingBeam.jsx";
import { cn } from "../lib/cn.js";
import NotFound from "./NotFound.jsx";

function Paragraphs({ text, className = "" }) {
  return <div className={cn("whitespace-pre-line text-[17px] leading-[1.75] text-text", className)}>{text}</div>;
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
    if (correct / total >= PASS_RATIO) {
      setSaving(true);
      try {
        await onPassed(score);
      } finally {
        setSaving(false);
      }
    }
  };

  return (
    <section className="rounded-[28px] border border-paper-200 bg-white p-6 shadow-soft sm:p-9" aria-labelledby="quiz-title">
      <h2 id="quiz-title" className="font-display text-3xl font-semibold text-ink-900">Quiz de validation</h2>
      <p className="mt-2 text-text-muted">
        {needed} bonne{needed > 1 ? "s" : ""} réponse{needed > 1 ? "s" : ""} sur {total} pour valider la leçon.
        {alreadyDone && typeof previousScore === "number" ? ` Déjà validée avec ${previousScore} %.` : ""}
      </p>

      <div className="mt-8 space-y-9">
        {quiz.map((q, i) => (
          <fieldset key={i}>
            <legend className="text-[17px] font-semibold text-ink-900">
              <span className="mr-2 text-text-faint tabular">{i + 1}.</span>
              {q.question}
            </legend>
            <div className="mt-4 grid gap-2.5">
              {q.options.map((opt, j) => {
                const chosen = answers[i] === j;
                const isRight = j === q.correct;
                return (
                  <button
                    key={j}
                    type="button"
                    disabled={submitted}
                    aria-pressed={chosen}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[15px] transition-all duration-200",
                      !submitted && (chosen ? "border-ink-900 bg-ink-900 text-paper-50" : "border-paper-300 bg-paper-50 hover:border-text-faint hover:bg-white"),
                      submitted && isRight && "border-lamp-400 bg-lamp-100 text-ink-900",
                      submitted && chosen && !isRight && "border-red-300 bg-red-50 text-red-900",
                      submitted && !chosen && !isRight && "border-paper-200 bg-paper-50 text-text-faint"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                        !submitted && (chosen ? "border-lamp-400 bg-lamp-400 text-ink-950" : "border-paper-300 text-text-muted"),
                        submitted && "border-transparent"
                      )}
                    >
                      {submitted && isRight ? <CheckCircle2 className="h-5 w-5 text-lamp-700" /> : submitted && chosen ? <XCircle className="h-5 w-5 text-red-600" /> : String.fromCharCode(65 + j)}
                    </span>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>
            {submitted && q.explain && <p className="mt-3 text-sm leading-relaxed text-text-muted">{q.explain}</p>}
          </fieldset>
        ))}
      </div>

      <div className="mt-10">
        {!submitted ? (
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={submit} disabled={answered < total} className="btn-primary btn-lg">
              Valider mes réponses
            </button>
            <span className="text-sm text-text-muted tabular">
              {answered} / {total} réponses
            </span>
          </div>
        ) : (
          <div className={cn("rounded-2xl border p-6", passed ? "border-lamp-300 bg-lamp-100" : "border-paper-300 bg-paper-100")} role="status">
            <p className="font-display text-2xl font-semibold text-ink-900 tabular">
              {passed ? "Leçon validée." : "Pas encore."} {correct} sur {total}, soit {score} %.
            </p>
            <p className="mt-1.5 text-text-muted">
              {passed
                ? saving
                  ? "Enregistrement de votre progression…"
                  : "Votre progression est enregistrée, la leçon suivante est débloquée."
                : `Il faut ${needed} bonnes réponses. Relisez les passages concernés, puis recommencez.`}
            </p>
            <button
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="btn-secondary mt-5"
            >
              <RotateCcw className="h-4 w-4" /> Recommencer le quiz
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Lesson() {
  const { trackId, lessonId } = useParams();
  const { track, lesson, index } = getLesson(trackId, lessonId);
  const { loaded, get, isUnlocked, save } = useProgress();
  const row = track && lesson ? get(track.id, lesson.id) : null;
  const [notes, setNotes] = useState("");
  const [notesState, setNotesState] = useState("idle");
  const started = useRef(false);

  useEffect(() => {
    setNotes(row?.notes || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackId, lessonId, loaded]);

  useEffect(() => {
    window.scrollTo(0, 0);
    started.current = false;
  }, [trackId, lessonId]);

  const unlocked = track && lesson ? isUnlocked(track, index) : false;

  useEffect(() => {
    if (loaded && unlocked && !row && !started.current && track && lesson) {
      started.current = true;
      save({ track_id: track.id, lesson_id: lesson.id, status: "in_progress" }).catch(() => {});
    }
  }, [loaded, unlocked, row, track, lesson, save]);

  if (!track || !lesson) return <NotFound inline />;
  if (!loaded) return null;

  const nextLesson = track.lessons[index + 1];
  const done = row?.status === "completed";

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-paper-100 text-text-muted">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-semibold text-ink-900">Leçon verrouillée</h1>
        <p className="mt-3 text-text-muted">Réussissez d'abord le quiz de la leçon précédente pour ouvrir celle-ci.</p>
        <Link to={`/parcours/${track.id}`} className="btn-primary mt-8">
          Retour au parcours
        </Link>
      </div>
    );
  }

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
    <TracingBeam className="max-w-3xl">
      <article className="space-y-14">
        <header>
          <Link to={`/parcours/${track.id}`} className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-ink-900">
            <ArrowLeft className="h-4 w-4" /> {track.title}
          </Link>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-ink-900 sm:text-5xl">{lesson.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-text-muted tabular">
            <span>
              Leçon {index + 1} sur {track.lessons.length}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {lesson.duration} min
            </span>
            {done && (
              <span className="inline-flex items-center gap-1.5 font-medium text-lamp-700">
                <Check className="h-4 w-4" /> Validée
              </span>
            )}
          </div>
          <p className="mt-8 max-w-[62ch] font-display text-[21px] leading-[1.6] text-ink-800">{lesson.intro}</p>
          {lesson.toolUrl && (
            <a href={lesson.toolUrl} target="_blank" rel="noreferrer" className="btn-secondary mt-6">
              Ouvrir l'outil de la leçon <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </header>

        {lesson.sections.map((s, i) => (
          <section key={i} className="max-w-[68ch]">
            <h2 className="font-display text-[28px] font-semibold leading-tight text-ink-900">{s.title}</h2>
            <Paragraphs text={s.content} className="mt-5" />
            {s.tips && (
              <aside className="mt-7 flex gap-4 rounded-2xl border border-lamp-200 bg-lamp-100/70 p-5">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-lamp-700" />
                <p className="text-[15px] leading-relaxed text-ink-900">{s.tips}</p>
              </aside>
            )}
          </section>
        ))}

        {lesson.practicalCase && (
          <section className="on-ink relative overflow-hidden rounded-[28px] bg-ink-900 p-7 text-paper-50 sm:p-10" aria-labelledby="practice-title">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-lamp-400/20 blur-3xl" />
            <h2 id="practice-title" className="relative font-display text-3xl font-semibold">Mise en pratique</h2>
            <div className="relative mt-6 grid gap-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-lamp-300" />
                <div>
                  <p className="text-sm font-medium text-ink-300">Objectif</p>
                  <p className="mt-1 text-paper-50">{lesson.practicalCase.objective}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-lamp-300" />
                <div>
                  <p className="text-sm font-medium text-ink-300">Livrable attendu</p>
                  <p className="mt-1 text-paper-50">{lesson.practicalCase.deliverable}</p>
                </div>
              </div>
            </div>
            <div className="relative mt-8 rounded-2xl border border-ink-700 bg-ink-950/50 p-5 sm:p-6">
              <Paragraphs text={lesson.practicalCase.instructions} className="text-[15px] leading-relaxed text-ink-200" />
            </div>
          </section>
        )}

        <section aria-labelledby="notes-title">
          <h2 id="notes-title" className="font-display text-2xl font-semibold text-ink-900">Mes notes</h2>
          <p className="mt-1 text-sm text-text-muted">Vos idées, vos prompts qui fonctionnent, le résultat de l'exercice.</p>
          <textarea
            className="input mt-4 min-h-[140px] resize-y bg-white leading-relaxed"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            aria-label="Mes notes"
          />
          <div className="mt-3 flex items-center gap-3">
            <button onClick={saveNotes} className="btn-secondary" disabled={notesState === "saving"}>
              {notesState === "saving" && <Loader2 className="h-4 w-4 animate-spin" />}
              Enregistrer mes notes
            </button>
            {notesState === "saved" && <span className="text-sm text-lamp-700">Notes enregistrées</span>}
            {notesState === "error" && <span className="text-sm text-red-700">L'enregistrement a échoué, réessayez.</span>}
          </div>
        </section>

        <Quiz key={lesson.id} quiz={lesson.quiz} onPassed={onPassed} alreadyDone={done} previousScore={row?.quiz_score} />

        <nav className="flex flex-col-reverse gap-3 border-t border-paper-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link to={`/parcours/${track.id}`} className="btn-ghost">
            <ArrowLeft className="h-4 w-4" /> Retour au parcours
          </Link>
          {nextLesson ? (
            done ? (
              <Link to={`/lecon/${track.id}/${nextLesson.id}`} className="btn-primary btn-lg">
                Leçon suivante : {nextLesson.title} <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 text-sm text-text-muted">
                <Lock className="h-4 w-4" /> Réussissez le quiz pour ouvrir la leçon suivante
              </span>
            )
          ) : (
            done && (
              <Link to="/parcours" className="btn-primary btn-lg">
                Parcours terminé. Voir les autres parcours <ArrowRight className="h-4 w-4" />
              </Link>
            )
          )}
        </nav>
      </article>
    </TracingBeam>
  );
}
