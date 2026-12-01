import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Lock, Clock } from "lucide-react";
import { getTrack } from "../content/index.js";
import { useProgress } from "../lib/progress.jsx";
import TrackIcon from "../components/TrackIcon.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import { Timeline } from "../components/aceternity/Timeline.jsx";
import NotFound from "./NotFound.jsx";

export default function Track() {
  const { trackId } = useParams();
  const track = getTrack(trackId);
  const { trackStats, isDone, isUnlocked, get } = useProgress();
  if (!track) return <NotFound inline />;
  const s = trackStats(track);

  const items = track.lessons.map((lesson, i) => {
    const done = isDone(track.id, lesson.id);
    const unlocked = isUnlocked(track, i);
    const current = unlocked && !done && i === s.nextIndex;
    const score = get(track.id, lesson.id)?.quiz_score;

    const marker = done ? (
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lamp-400 text-ink-950 shadow-[0_0_0_6px_theme(colors.paper.DEFAULT)]">
        <Check className="h-5 w-5" strokeWidth={2.5} />
      </span>
    ) : current ? (
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-lamp-400 bg-paper-50 text-sm font-semibold text-ink-900 shadow-[0_0_0_6px_theme(colors.paper.DEFAULT)]">
        <span className="absolute inset-0 animate-ping rounded-full border-2 border-lamp-300 opacity-40 motion-reduce:hidden" aria-hidden="true" />
        {i + 1}
      </span>
    ) : (
      <span className={`flex h-10 w-10 items-center justify-center rounded-full border bg-paper-50 text-sm font-semibold shadow-[0_0_0_6px_theme(colors.paper.DEFAULT)] ${unlocked ? "border-paper-300 text-ink-900" : "border-paper-200 text-text-faint"}`}>
        {unlocked ? i + 1 : <Lock className="h-4 w-4" />}
      </span>
    );

    const body = (
      <div className={`rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${current ? "border-lamp-300 bg-white shadow-lift" : unlocked ? "border-paper-200 bg-paper-50 hover:bg-white hover:shadow-soft" : "border-dashed border-paper-300 bg-transparent"}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className={`font-display text-xl font-semibold ${unlocked ? "text-ink-900" : "text-text-faint"}`}>{lesson.title}</h3>
            <p className={`mt-1.5 text-[15px] ${unlocked ? "text-text-muted" : "text-text-faint"}`}>{lesson.summary}</p>
          </div>
          {unlocked && <ArrowRight className={`mt-1.5 hidden h-5 w-5 shrink-0 sm:block ${current ? "text-lamp-500" : "text-text-faint"}`} />}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-faint tabular">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {lesson.duration} min</span>
          {done && typeof score === "number" && <span className="font-medium text-lamp-700">Quiz réussi à {score} %</span>}
          {current && <span className="font-medium text-lamp-700">À faire maintenant</span>}
          {!unlocked && <span>Se débloque après la leçon {i}</span>}
        </div>
      </div>
    );

    return {
      key: lesson.id,
      marker,
      content: unlocked ? (
        <Link to={`/lecon/${track.id}/${lesson.id}`} className="block">
          {body}
        </Link>
      ) : (
        <div aria-disabled="true">{body}</div>
      ),
    };
  });

  return (
    <div className="space-y-12">
      <div>
        <Link to="/parcours" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-ink-900">
          <ArrowLeft className="h-4 w-4" /> Tous les parcours
        </Link>
        <header className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
          <TrackIcon track={track} size="lg" />
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-semibold text-ink-900 sm:text-5xl">{track.title}</h1>
            <p className="mt-3 text-lg leading-relaxed text-text-muted">{track.description}</p>
            <div className="mt-6 flex max-w-md items-center gap-4">
              <ProgressBar value={s.percent} className="flex-1" label="Progression du parcours" />
              <span className="whitespace-nowrap text-sm font-medium text-text-muted tabular">
                {s.done} sur {s.total} leçons validées
              </span>
            </div>
          </div>
        </header>
      </div>
      <Timeline items={items} />
    </div>
  );
}
