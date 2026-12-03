import { Link } from "react-router-dom";
import CourseCover from "./CourseCover.jsx";
import ProgressBar from "./ProgressBar.jsx";

export const totalMinutes = (track) => track.lessons.reduce((n, l) => n + (l.duration || 0), 0);
export const formatHours = (min) => `${String(Math.round((min / 60) * 2) / 2).replace(".", ",")} h`;

// Carte de parcours : vignette, titre, auteur, infos ; avec barre de progression si commencé
export default function CourseCard({ track, stats, recommended = false, showProgress = false }) {
  const started = stats && stats.done > 0;
  return (
    <Link to={`/parcours/${track.id}`} className="group block">
      <div className="overflow-hidden rounded-lg border border-line-soft">
        <CourseCover track={track} className="transition-transform duration-300 group-hover:scale-[1.03]" />
      </div>
      <h3 className="mt-3 line-clamp-2 font-bold leading-snug text-ink group-hover:text-brand-700">{track.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{track.tagline}</p>
      <p className="mt-1 text-xs text-ink-muted">Équipe pédagogique Clariv</p>
      {showProgress ? (
        <div className="mt-3">
          <ProgressBar value={stats?.percent || 0} label={`Progression ${track.title}`} />
          <p className="mt-1.5 text-xs text-ink-muted tabular">{started ? `${stats.percent} % terminé` : "Pas encore commencé"}</p>
        </div>
      ) : (
        <p className="mt-1.5 text-xs text-ink-muted tabular">
          {formatHours(totalMinutes(track))} au total · {track.lessons.length} leçons · {track.level}
        </p>
      )}
      {recommended && <span className="badge mt-2 bg-gold-100 text-gold-600">Recommandé pour vous</span>}
    </Link>
  );
}
