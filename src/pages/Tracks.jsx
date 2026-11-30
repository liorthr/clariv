import { Link } from "react-router-dom";
import { Clock, BarChart3 } from "lucide-react";
import { TRACKS, TRACK_COLORS } from "../content/index.js";
import { useProgress } from "../lib/progress.jsx";
import TrackIcon from "../components/TrackIcon.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

export default function Tracks() {
  const { trackStats } = useProgress();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Tous les parcours</h1>
        <p className="mt-1 text-slate-500">Six parcours complets pour apprendre à générer des revenus avec l'IA.</p>
      </div>
      <div className="space-y-4">
        {TRACKS.map((t) => {
          const s = trackStats(t);
          const minutes = t.lessons.reduce((n, l) => n + (l.duration || 0), 0);
          const c = TRACK_COLORS[t.color] || TRACK_COLORS.brand;
          return (
            <Link key={t.id} to={`/parcours/${t.id}`} className="card block p-5 sm:p-6 transition hover:shadow-md">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <TrackIcon track={t} size="lg" />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{t.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">{t.description}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1"><BarChart3 className="h-3.5 w-3.5" /> {t.level}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {t.lessons.length} leçons · environ {Math.round(minutes / 60 * 10) / 10} h</span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <ProgressBar value={s.percent} className="flex-1" barClass={c.bar} />
                    <span className="text-xs font-medium text-slate-500">{s.percent} %</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
