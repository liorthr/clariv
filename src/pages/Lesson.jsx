import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Clock, ExternalLink, Lightbulb, ClipboardList, Target, PackageCheck,
  CheckCircle2, XCircle, RotateCcw, Lock, NotebookPen, Loader2, Trophy,
} from "lucide-react";
import { getLesson, TRACK_COLORS } from "../content/index.js";
import { useProgress, PASS_RATIO } from "../lib/progress.jsx";
import NotFound from "./NotFound.jsx";

function Paragraphs({ text }) {
  return <div className="whitespace-pre-line leading-relaxed text-slate-700">{text}</div>;
}

function Quiz({ quiz, onPassed, alreadyDone, previousScore }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const total = quiz.length;
  const correct = quiz.filter((q, i) => answers[i] === q.correct).length;
  const score = Math.round((correct / total) * 100);
  const passed = correct / total >= PASS_RATIO;
  const needed = Math.ceil(total * PASS_RATIO);
  const allAnswered = Object.keys(answers).length === total;

  const submit = () => {
    setSubmitted(true);
    if (correct / total >= PASS_RATIO) onPassed(score);
  };
  const retry = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="card p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <Trophy className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold">Quiz de validation</h2>
          <p className="text-sm text-slate-500">
            {needed} bonne{needed > 1 ? "s" : ""} réponse{needed > 1 ? "s" : ""} sur {total} pour valider la leçon
            {alreadyDone && typeof previousScore === "number" ? ` · déjà validée (${previousScore} %)` : ""}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {quiz.map((q, i) => (
          <fieldset key={i}>
            <legend className="font-medium text-slate-900">
              {i + 1}. {q.question}
            </legend>
            <div className="mt-3 grid gap-2">
              {q.options.map((opt, j) => {
                const chosen = answers[i] === j;
                let style = chosen ? "border-brand-500 bg-brand-50 ring-2 ring-brand-100" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50";
                if (submitted) {
                  if (j === q.correct) style = "border-emerald-400 bg-emerald-50";
                  else if (chosen) style = "border-red-300 bg-red-50";
                  else style = "border-slate-200 opacity-70";
                }
                return (
                  <button
                    key={j}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${style}`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                        chosen ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300"
                      }`}
                    >
                      {String.fromCharCode(65 + j)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {submitted && j === q.correct && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    {submitted && chosen && j !== q.correct && <XCircle className="h-4 w-4 text-red-500" />}
                  </button>
                );
              })}
            </div>
            {submitted && q.explain && <p className="mt-2 text-sm text-slate-500">💡 {q.explain}</p>}
          </fieldset>
        ))}
      </div>

      <div className="mt-8">
        {!submitted ? (
          <button onClick={submit} disabled={!allAnswered} className="btn-primary btn-lg w-full sm:w-auto">
            Valider mes réponses
          </button>
        ) : (
          <div className={`rounded-2xl p-5 ${passed ? "bg-emerald-50" : "bg-amber-50"}`}>
            <p className={`text-lg font-bold ${passed ? "text-emerald-800" : "text-amber-800"}`}>
              {passed ? "Bravo, leçon validée !" : "Presque !"} {correct} / {total} ({score} %)
            </p>
            <p className={`mt-1 text-sm ${passed ? "text-emerald-700" : "text-amber-700"}`}>
              {passed ? "Votre progression est enregistrée et la leçon suivante est débloquée." : "Relisez les sections concernées, puis retentez le quiz."}
            </p>
            <button onClick={retry} className="btn-secondary mt-4">
              <RotateCcw className="h-4 w-4" /> Recommencer le quiz
            </button>
          </div>
        )}
      </div>
    </div>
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

  // Marque la leçon comme « en cours » à la première ouverture
  useEffect(() => {
    if (loaded && unlocked && !row && !started.current && track && lesson) {
      started.current = true;
      save({ track_id: track.id, lesson_id: lesson.id, status: "in_progress" }).catch(() => {});
    }
  }, [loaded, unlocked, row, track, lesson, save]);

  const c = useMemo(() => (track ? TRACK_COLORS[track.color] || TRACK_COLORS.brand : TRACK_COLORS.brand), [track]);

  if (!track || !lesson) return <NotFound inline />;
  if (!loaded) return null;

  const nextLesson = track.lessons[index + 1];
  const done = row?.status === "completed";

  if (!unlocked) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="mt-4 text-xl font-bold">Leçon verrouillée</h1>
        <p className="mt-2 text-slate-500">Validez d'abord le quiz de la leçon précédente pour accéder à celle-ci.</p>
        <Link to={`/parcours/${track.id}`} className="btn-primary mt-6">
          Retour au parcours
        </Link>
      </div>
    );
  }

  const onPassed = async (score) => {
    await save({
      track_id: track.id,
      lesson_id: lesson.id,
      status: "completed",
      quiz_score: Math.max(score, row?.quiz_score || 0),
      completed_at: row?.completed_at || new Date().toISOString(),
    });
  };

  const saveNotes = async () => {
    setNotesState("saving");
    try {
      await save({ track_id: track.id, lesson_id: lesson.id, status: row?.status || "in_progress", notes });
      setNotesState("saved");
      setTimeout(() => setNotesState("idle"), 2000);
    } catch {
      setNotesState("error");
    }
  };

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <Link to={`/parcours/${track.id}`} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" /> {track.title}
      </Link>

      <header>
        <p className={`text-sm font-semibold ${c.text}`}>
          Leçon {index + 1} sur {track.lessons.length}
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">{lesson.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> {lesson.duration} min</span>
          {done && <span className="badge bg-emerald-50 text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" /> Validée</span>}
        </div>
      </header>

      <div className="card p-5 sm:p-7">
        <Paragraphs text={lesson.intro} />
        {lesson.toolUrl && (
          <a href={lesson.toolUrl} target="_blank" rel="noreferrer" className="btn-secondary mt-5">
            Ouvrir l'outil <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>

      {lesson.sections.map((s, i) => (
        <section key={i} className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">
            <span className="text-slate-300">{String(i + 1).padStart(2, "0")}</span> {s.title}
          </h2>
          <Paragraphs text={s.content} />
          {s.tips && (
            <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <p className="text-sm text-amber-900">
                <span className="font-semibold">Conseil : </span>
                {s.tips}
              </p>
            </div>
          )}
        </section>
      ))}

      {lesson.practicalCase && (
        <section className="card overflow-hidden">
          <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4 sm:px-7">
            <ClipboardList className="h-5 w-5 text-brand-700" />
            <h2 className="text-lg font-bold">Mise en pratique</h2>
          </div>
          <div className="space-y-5 p-5 sm:p-7">
            <div className="flex gap-3">
              <Target className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Objectif</p>
                <p className="text-slate-700">{lesson.practicalCase.objective}</p>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 text-sm">
              <Paragraphs text={lesson.practicalCase.instructions} />
            </div>
            <div className="flex gap-3">
              <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">Livrable attendu</p>
                <p className="text-slate-700">{lesson.practicalCase.deliverable}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="card p-5 sm:p-7">
        <div className="flex items-center gap-2">
          <NotebookPen className="h-5 w-5 text-slate-500" />
          <h2 className="font-bold">Mes notes</h2>
        </div>
        <textarea
          className="input mt-3 min-h-[120px] resize-y"
          placeholder="Vos idées, prompts qui fonctionnent, résultats de l'exercice…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <div className="mt-3 flex items-center gap-3">
          <button onClick={saveNotes} className="btn-secondary" disabled={notesState === "saving"}>
            {notesState === "saving" && <Loader2 className="h-4 w-4 animate-spin" />}
            Enregistrer mes notes
          </button>
          {notesState === "saved" && <span className="text-sm text-emerald-600">Enregistré ✓</span>}
          {notesState === "error" && <span className="text-sm text-red-600">Erreur, réessayez.</span>}
        </div>
      </section>

      <Quiz key={lesson.id} quiz={lesson.quiz} onPassed={onPassed} alreadyDone={done} previousScore={row?.quiz_score} />

      <nav className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-between">
        <Link to={`/parcours/${track.id}`} className="btn-ghost">
          <ArrowLeft className="h-4 w-4" /> Retour au parcours
        </Link>
        {nextLesson ? (
          done ? (
            <Link to={`/lecon/${track.id}/${nextLesson.id}`} className="btn-primary">
              Leçon suivante : {nextLesson.title} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <span className="btn-secondary pointer-events-none opacity-60">
              <Lock className="h-4 w-4" /> Validez le quiz pour continuer
            </span>
          )
        ) : (
          done && (
            <Link to="/parcours" className="btn-primary">
              Parcours terminé 🎉 Voir les autres parcours <ArrowRight className="h-4 w-4" />
            </Link>
          )
        )}
      </nav>
    </article>
  );
}
