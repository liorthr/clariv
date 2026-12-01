import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TRACKS, TRACK_COLORS } from "../content/index.js";
import { useProgress } from "../lib/progress.jsx";
import TrackIcon from "../components/TrackIcon.jsx";
import ProgressBar from "../components/ProgressBar.jsx";

const hours = (min) => {
  const h = Math.round((min / 60) * 2) / 2;
  return `${String(h).replace(".", ",")} h`;
};

export default function Tracks() {
  const { trackStats } = useProgress();
  const total = TRACKS.reduce((n, t) => n + t.lessons.length, 0);
  return (
    <div className="space-y-10">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold text-ink-900 sm:text-5xl">Les parcours</h1>
        <p className="mt-3 text-lg text-text-muted">
          Six parcours, {total} leçons. Chaque leçon se termine par un exercice concret et un quiz de validation.
        </p>
      </header>
      <div className="grid gap-5 md:grid-cols-6">
        {TRACKS.map((t, i) => {
          const s = trackStats(t);
          const minutes = t.lessons.reduce((n, l) => n + (l.duration || 0), 0);
          const c = TRACK_COLORS[t.color] || TRACK_COLORS.brand;
          // composition éditoriale : le parcours de base occupe toute la largeur, les autres alternent 3+3 et 4+2
          const span = i === 0 ? "md:col-span-6" : [1, 2].includes(i) ? "md:col-span-3" : i === 3 ? "md:col-span-4" : i === 4 ? "md:col-span-2" : "md:col-span-6";
          const featured = i === 0;
          return (
            <Link
              key={t.id}
              to={`/parcours/${t.id}`}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] border p-6 transition-shadow duration-300 hover:shadow-lift sm:p-7 ${span} ${
                featured ? "on-ink border-ink-800 bg-ink-900 text-paper-50" : "border-paper-200 bg-paper-50"
              }`}
            >
              {featured && <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-lamp-400/20 blur-3xl" />}
              <div className="relative">
                <TrackIcon track={t} tone={featured ? "ink" : "paper"} />
                <h2 className={`mt-5 font-display text-2xl font-semibold ${featured ? "text-paper-50" : "text-ink-900"}`}>{t.title}</h2>
                <p className={`mt-2 max-w-2xl text-[15px] leading-relaxed ${featured ? "text-ink-200" : "text-text-muted"}`}>{t.description}</p>
              </div>
              <div className="relative mt-6">
                <p className={`text-sm tabular ${featured ? "text-ink-300" : "text-text-faint"}`}>
                  {t.lessons.length} leçons · environ {hours(minutes)} · {t.level}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={s.percent} className={`flex-1 ${featured ? "bg-ink-800" : ""}`} barClass={featured ? "bg-lamp-400" : c.bar} label={`Progression ${t.title}`} />
                  <span className={`text-sm font-medium tabular ${featured ? "text-ink-200" : "text-text-muted"}`}>{s.percent} %</span>
                  <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${featured ? "text-lamp-300" : "text-text-faint"}`} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
