import { Link } from "react-router-dom";
import { ArrowRight, Flame, Trophy, CheckCircle2, Target } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { useProgress } from "../lib/progress.jsx";
import { TRACKS, recommendedTracks, TRACK_COLORS } from "../content/index.js";
import TrackIcon from "../components/TrackIcon.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import Spinner from "../components/Spinner.jsx";

function greeting() {
  const h = new Date().getHours();
  return h < 18 ? "Bonjour" : "Bonsoir";
}

export default function Dashboard() {
  const { profile } = useAuth();
  const { loaded, global, trackStats, rows } = useProgress();
  if (!loaded) return <Spinner label="Chargement de votre formation…" />;

  const interests = profile?.interests || [];
  const ordered = recommendedTracks(interests);
  const firstName = (profile?.full_name || "").split(" ")[0];

  // Leçon à reprendre : la dernière consultée non terminée, sinon la prochaine du premier parcours recommandé non terminé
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

  const stats = [
    { icon: CheckCircle2, label: "Leçons validées", value: `${global.done} / ${global.total}` },
    { icon: Flame, label: "Série en cours", value: `${global.streak} jour${global.streak > 1 ? "s" : ""}` },
    { icon: Trophy, label: "Score moyen aux quiz", value: global.avgScore === null ? "—" : `${global.avgScore} %` },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {greeting()}{firstName ? `, ${firstName}` : ""} 👋
        </h1>
        <p className="mt-1 text-slate-500">
          {global.done === 0 ? "Bienvenue sur Clariv. Votre parcours commence ici." : "Prêt à continuer ? Chaque leçon vous rapproche de votre objectif."}
        </p>
      </div>

      {next && (
        <Link
          to={`/lecon/${next.track.id}/${next.lesson.id}`}
          className="group block overflow-hidden rounded-2xl bg-brand-900 p-6 sm:p-8 text-white shadow-soft transition hover:bg-brand-800"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-300">
            {global.done === 0 ? "Commencer" : "Reprendre"} · {next.track.title}
          </p>
          <h2 className="mt-2 text-xl sm:text-2xl font-bold">
            Leçon {next.index + 1} — {next.lesson.title}
          </h2>
          <p className="mt-2 max-w-2xl text-brand-100">{next.lesson.summary}</p>
          <span className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-brand-900">
            Ouvrir la leçon <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      )}

      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="card p-3 sm:p-5">
            <div className="flex flex-col gap-1 text-slate-500 sm:flex-row sm:items-center sm:gap-2">
              <Icon className="h-4 w-4" />
              <span className="text-xs leading-tight sm:text-sm">{label}</span>
            </div>
            <p className="mt-2 text-lg font-bold sm:text-2xl">{value}</p>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-700">Progression globale</p>
          <p className="text-sm font-semibold text-brand-800">{global.percent} %</p>
        </div>
        <ProgressBar value={global.percent} className="mt-3" />
      </div>

      <section>
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold">Vos parcours</h2>
            <p className="text-sm text-slate-500">
              {interests.length ? "Classés selon vos réponses au test d'orientation." : "Commencez par les fondations, puis choisissez votre spécialité."}
            </p>
          </div>
          {!interests.length && (
            <Link to="/profil" className="hidden sm:inline-flex text-sm font-semibold text-brand-700 hover:underline">
              <Target className="mr-1 h-4 w-4" /> Choisir mes objectifs
            </Link>
          )}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {ordered.map((t) => {
            const s = trackStats(t);
            const c = TRACK_COLORS[t.color] || TRACK_COLORS.brand;
            const recommended = interests.includes(t.id);
            return (
              <Link key={t.id} to={`/parcours/${t.id}`} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start gap-4">
                  <TrackIcon track={t} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">{t.title}</h3>
                      {recommended && <span className={`badge ${c.bg} ${c.text}`}>Recommandé</span>}
                    </div>
                    <p className="mt-0.5 text-sm text-slate-500">{t.tagline}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <ProgressBar value={s.percent} className="flex-1" barClass={c.bar} />
                  <span className="text-xs font-medium text-slate-500">
                    {s.done}/{s.total}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
