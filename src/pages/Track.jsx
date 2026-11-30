import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Lock, PlayCircle, Clock } from "lucide-react";
import { getTrack, TRACK_COLORS } from "../content/index.js";
import { useProgress } from "../lib/progress.jsx";
import TrackIcon from "../components/TrackIcon.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import NotFound from "./NotFound.jsx";

export default function Track() {
  const { trackId } = useParams();
  const track = getTrack(trackId);
  const { trackStats, isDone, isUnlocked, get } = useProgress();
  if (!track) return <NotFound inline />;
  const s = trackStats(track);
  const c = TRACK_COLORS[track.color] || TRACK_COLORS.brand;

  return (
    <div className="space-y-6">
      <Link to="/parcours" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" /> Tous les parcours
      </Link>

      <div className="card p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <TrackIcon track={track} size="lg" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold tracking-tight">{track.title}</h1>
            <p className="mt-2 text-slate-600">{track.description}</p>
            <div className="mt-5 flex items-center gap-3">
              <ProgressBar value={s.percent} className="flex-1" barClass={c.bar} />
              <span className="text-sm font-medium text-slate-600">
                {s.done} / {s.total} leçons
              </span>
            </div>
          </div>
        </div>
      </div>

      <ol className="space-y-3">
        {track.lessons.map((lesson, i) => {
          const done = isDone(track.id, lesson.id);
          const unlocked = isUnlocked(track, i);
          const score = get(track.id, lesson.id)?.quiz_score;
          const inner = (
            <div className={`card flex items-center gap-4 p-4 sm:p-5 transition ${unlocked ? "hover:shadow-md" : "opacity-60"}`}>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  done ? "bg-emerald-100 text-emerald-700" : unlocked ? `${c.bg} ${c.text}` : "bg-slate-100 text-slate-400"
                }`}
              >
                {done ? <CheckCircle2 className="h-5 w-5" /> : unlocked ? i + 1 : <Lock className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-900">{lesson.title}</p>
                <p className="mt-0.5 text-sm text-slate-500 line-clamp-2">{lesson.summary}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {lesson.duration} min</span>
                  {done && typeof score === "number" && <span className="text-emerald-600 font-medium">Quiz réussi · {score} %</span>}
                  {!unlocked && <span>Validez la leçon précédente pour débloquer</span>}
                </div>
              </div>
              {unlocked && !done && <PlayCircle className={`hidden sm:block h-6 w-6 ${c.text}`} />}
            </div>
          );
          return (
            <li key={lesson.id}>
              {unlocked ? <Link to={`/lecon/${track.id}/${lesson.id}`}>{inner}</Link> : <div aria-disabled>{inner}</div>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
