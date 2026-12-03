import { Link, useParams } from "react-router-dom";
import { Check, Lock, PlayCircle, Clock, FileText, ClipboardCheck, ListChecks, Infinity as InfinityIcon, ChevronRight, CheckCircle2 } from "lucide-react";
import { getTrack } from "../content/index.js";
import { useProgress } from "../lib/progress.jsx";
import CourseCover from "../components/CourseCover.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import { totalMinutes, formatHours } from "../components/CourseCard.jsx";
import NotFound from "./NotFound.jsx";

export default function Track() {
  const { trackId } = useParams();
  const track = getTrack(trackId);
  const { trackStats, isDone, isUnlocked, get } = useProgress();
  if (!track) return <NotFound inline />;
  const s = trackStats(track);
  const minutes = totalMinutes(track);
  const nextIndex = s.nextIndex === -1 ? 0 : s.nextIndex;
  const cta = s.done === 0 ? "Commencer le parcours" : s.nextIndex === -1 ? "Revoir le parcours" : "Continuer le parcours";
  const learn = track.lessons.map((l) => l.practicalCase?.objective).filter(Boolean);
  const quizCount = track.lessons.reduce((n, l) => n + l.quiz.length, 0);

  const Includes = () => (
    <ul className="space-y-2 text-sm">
      <li className="flex items-center gap-3"><PlayCircle className="h-4 w-4" /> {track.lessons.length} leçons · {formatHours(minutes)} de cours</li>
      <li className="flex items-center gap-3"><FileText className="h-4 w-4" /> {track.lessons.length} exercices pratiques</li>
      <li className="flex items-center gap-3"><ListChecks className="h-4 w-4" /> {quizCount} questions de quiz</li>
      <li className="flex items-center gap-3"><ClipboardCheck className="h-4 w-4" /> Notes personnelles par leçon</li>
      <li className="flex items-center gap-3"><InfinityIcon className="h-4 w-4" /> Accès illimité, à votre rythme</li>
    </ul>
  );

  return (
    <div>
      {/* En-tête sombre */}
      <div className="bg-ink text-white">
        <div className="mx-auto max-w-page px-4 py-10 sm:px-6 lg:py-12">
          <div className="lg:max-w-[700px]">
            <nav className="flex items-center gap-1 text-sm font-bold text-brand-200" aria-label="Fil d'Ariane">
              <Link to="/parcours" className="hover:underline">Parcours</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-white/80">{track.title}</span>
            </nav>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{track.title}</h1>
            <p className="mt-3 text-lg text-white/90">{track.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="badge bg-gold-100 text-gold-600">{track.level}</span>
              <span className="text-white/80 tabular">{track.lessons.length} leçons · {formatHours(minutes)}</span>
              <span className="text-white/80">Équipe pédagogique Clariv</span>
            </div>
            {/* version mobile : vignette + bouton */}
            <div className="mt-6 lg:hidden">
              <div className="overflow-hidden rounded-lg"><CourseCover track={track} size="lg" /></div>
              <Link to={`/lecon/${track.id}/${track.lessons[nextIndex].id}`} className="btn-primary btn-lg mt-4 w-full">{cta}</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-page px-4 sm:px-6">
        <div className="relative lg:grid lg:grid-cols-[minmax(0,700px)_340px] lg:justify-between lg:gap-12">
          <div className="py-10">
            {s.done > 0 && (
              <div className="mb-8 rounded-lg border border-line p-5">
                <div className="flex items-center justify-between text-sm font-bold">
                  <span>Votre progression</span>
                  <span className="tabular">{s.done} / {s.total} leçons</span>
                </div>
                <ProgressBar value={s.percent} className="mt-3 h-2 rounded-full" barClass="bg-brand-600 rounded-full" label="Progression du parcours" />
              </div>
            )}

            <section className="rounded-lg border border-line p-6">
              <h2 className="text-2xl font-extrabold">Ce que vous apprendrez</h2>
              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {learn.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-extrabold">Contenu du parcours</h2>
              <p className="mt-1 text-sm text-ink-muted tabular">{track.lessons.length} leçons · {formatHours(minutes)} au total · une leçon se débloque quand le quiz de la précédente est réussi</p>
              <ol className="mt-4 overflow-hidden rounded-lg border border-line">
                {track.lessons.map((lesson, i) => {
                  const done = isDone(track.id, lesson.id);
                  const unlocked = isUnlocked(track, i);
                  const score = get(track.id, lesson.id)?.quiz_score;
                  const row = (
                    <div className={`flex items-start gap-4 border-b border-line-soft px-5 py-4 last:border-b-0 ${unlocked ? "hover:bg-mist" : "bg-mist/50"}`}>
                      <span className="mt-0.5">
                        {done ? <CheckCircle2 className="h-5 w-5 text-success-600" /> : unlocked ? <PlayCircle className="h-5 w-5 text-ink" /> : <Lock className="h-5 w-5 text-ink-muted" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className={`font-bold ${unlocked ? "text-ink" : "text-ink-muted"}`}>
                          {i + 1}. {lesson.title}
                        </p>
                        <p className="mt-0.5 text-sm text-ink-muted">{lesson.summary}</p>
                        {done && typeof score === "number" && <p className="mt-1 text-xs font-bold text-success-700">Quiz réussi à {score} %</p>}
                        {!unlocked && <p className="mt-1 text-xs text-ink-muted">Se débloque après la leçon {i}</p>}
                      </div>
                      <span className="flex shrink-0 items-center gap-1 text-sm text-ink-muted tabular"><Clock className="h-3.5 w-3.5" /> {lesson.duration} min</span>
                    </div>
                  );
                  return <li key={lesson.id}>{unlocked ? <Link to={`/lecon/${track.id}/${lesson.id}`}>{row}</Link> : row}</li>;
                })}
              </ol>
            </section>

            <section className="mt-10 lg:hidden">
              <h2 className="text-2xl font-extrabold">Ce parcours comprend</h2>
              <div className="mt-4"><Includes /></div>
            </section>
          </div>

          {/* carte latérale (ordinateur) */}
          <aside className="hidden lg:block">
            <div className="sticky top-[96px] -mt-64 overflow-hidden rounded-lg border border-line bg-white shadow-pop">
              <CourseCover track={track} size="lg" />
              <div className="p-6">
                <Link to={`/lecon/${track.id}/${track.lessons[nextIndex].id}`} className="btn-primary btn-lg w-full">{cta}</Link>
                <p className="mt-6 font-bold">Ce parcours comprend :</p>
                <div className="mt-3"><Includes /></div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
