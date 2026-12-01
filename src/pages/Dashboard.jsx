import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { useProgress } from "../lib/progress.jsx";
import { TRACKS, recommendedTracks, TRACK_COLORS } from "../content/index.js";
import TrackIcon from "../components/TrackIcon.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import Spinner from "../components/Spinner.jsx";
import { GlowingEffect } from "../components/aceternity/GlowingEffect.jsx";

const greeting = () => (new Date().getHours() < 18 ? "Bonjour" : "Bonsoir");
const plural = (n, s, p = s + "s") => `${n} ${n > 1 ? p : s}`;

export default function Dashboard() {
  const { profile } = useAuth();
  const { loaded, global, trackStats, rows } = useProgress();
  if (!loaded) return <Spinner label="Chargement de votre formation…" />;

  const interests = profile?.interests || [];
  const ordered = recommendedTracks(interests);
  const firstName = (profile?.full_name || "").split(" ")[0];

  const lastOpen = [...rows]
    .filter((r) => r.status !== "completed")
    .sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""))[0];
  let next = null;
  if (lastOpen) {
    const t = TRACKS.find((x) => x.id === lastOpen.track_id);
    const l = t?.lessons.find((x) => x.id === lastOpen.lesson_id);
    if (t && l) next = { track: t, lesson: l, index: t.lessons.indexOf(l) };
  }
  if (!next) {
    for (const t of ordered) {
      const s = trackStats(t);
      if (s.nextIndex !== -1) {
        next = { track: t, lesson: t.lessons[s.nextIndex], index: s.nextIndex };
        break;
      }
    }
  }

  const summary =
    global.done === 0
      ? "Votre première leçon vous attend. Comptez une trentaine de minutes."
      : `${plural(global.done, "leçon validée", "leçons validées")} sur ${global.total}` +
        (global.streak ? ` · série de ${plural(global.streak, "jour")}` : "") +
        (global.avgScore !== null ? ` · ${global.avgScore} % de moyenne aux quiz` : "");

  return (
    <div className="space-y-14">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold text-ink-900 sm:text-5xl">
          {greeting()}
          {firstName ? `, ${firstName}` : ""}.
        </h1>
        <p className="mt-3 text-lg text-text-muted tabular">{summary}</p>
        <div className="mt-5 flex max-w-md items-center gap-4">
          <ProgressBar value={global.percent} className="h-1.5 flex-1" label="Progression globale" />
          <span className="whitespace-nowrap text-sm font-medium text-text-muted tabular">{global.percent} % du programme</span>
        </div>
      </header>

      {next && (
        <Link
          to={`/lecon/${next.track.id}/${next.lesson.id}`}
          className="on-ink group relative block overflow-hidden rounded-[28px] bg-ink-900 p-7 text-paper-50 shadow-lift sm:p-10"
        >
          <GlowingEffect />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-lamp-400/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-medium leading-snug sm:text-[32px]">{next.lesson.title}</h2>
              <p className="mt-2 text-sm text-ink-300">
                {next.track.title} · leçon {next.index + 1} sur {next.track.lessons.length}
              </p>
              <p className="mt-5 text-ink-200">{next.lesson.summary}</p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <span className="btn-lamp btn-lg">
                {global.done === 0 && !lastOpen ? "Commencer" : "Reprendre"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-300">
                <Clock className="h-4 w-4" /> {next.lesson.duration} min
              </span>
            </div>
          </div>
        </Link>
      )}

      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink-900">Vos parcours</h2>
            <p className="mt-1 text-sm text-text-muted">
              {interests.length ? "Dans l'ordre conseillé selon vos réponses au test d'orientation." : "Commencez par les fondations, puis choisissez votre spécialité."}
            </p>
          </div>
          {!interests.length && (
            <Link to="/profil" className="text-sm font-semibold text-brand-700 underline decoration-brand-200 hover:decoration-brand-700">
              Choisir mes objectifs
            </Link>
          )}
        </div>
        <ul className="card mt-6 divide-y divide-paper-200 overflow-hidden">
          {ordered.map((t) => {
            const s = trackStats(t);
            const c = TRACK_COLORS[t.color] || TRACK_COLORS.brand;
            const recommended = interests.includes(t.id);
            return (
              <li key={t.id}>
                <Link to={`/parcours/${t.id}`} className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-white sm:gap-6 sm:px-7">
                  <TrackIcon track={t} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-semibold text-ink-900">{t.title}</h3>
                      {recommended && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-lamp-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-lamp-400" aria-hidden="true" /> Recommandé pour vous
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-text-muted">{t.tagline}</p>
                  </div>
                  <div className="hidden w-40 shrink-0 sm:block">
                    <ProgressBar value={s.percent} barClass={c.bar} label={`Progression ${t.title}`} />
                  </div>
                  <span className="w-12 shrink-0 text-right text-sm font-medium text-text-muted tabular">
                    {s.done}/{s.total}
                  </span>
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink-900 sm:block" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
