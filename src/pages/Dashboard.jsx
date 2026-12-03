import { Link } from "react-router-dom";
import { PlayCircle, Flame, Trophy, CheckCircle2 } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { useProgress } from "../lib/progress.jsx";
import { TRACKS, recommendedTracks } from "../content/index.js";
import CourseCover from "../components/CourseCover.jsx";
import CourseCard from "../components/CourseCard.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import Spinner from "../components/Spinner.jsx";

export default function Dashboard() {
  const { profile, user } = useAuth();
  const { loaded, global, trackStats, rows } = useProgress();
  if (!loaded) return <Spinner label="Chargement de votre formation…" />;

  const interests = profile?.interests || [];
  const ordered = recommendedTracks(interests);
  const name = profile?.full_name || user?.email || "";
  const firstName = name.split(" ")[0];
  const initials = name.split(/[\s@]/).filter(Boolean).slice(0, 2).map((x) => x[0].toUpperCase()).join("");

  // Leçon à reprendre : la dernière ouverte non terminée, sinon la suivante du premier parcours conseillé
  const lastOpen = [...rows].filter((r) => r.status !== "completed").sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""))[0];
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

  const started = ordered.filter((t) => trackStats(t).done > 0 || rows.some((r) => r.track_id === t.id));
  const stats = [
    { icon: CheckCircle2, label: "Leçons validées", value: `${global.done} / ${global.total}` },
    { icon: Flame, label: "Jours d'affilée", value: global.streak },
    { icon: Trophy, label: "Moyenne aux quiz", value: global.avgScore === null ? "—" : `${global.avgScore} %` },
  ];

  return (
    <div className="mx-auto max-w-page px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-xl font-bold text-white">{initials || "?"}</div>
        <div>
          <h1 className="text-2xl font-extrabold sm:text-[32px]">Bon retour{firstName ? `, ${firstName}` : ""}</h1>
          <p className="mt-1 text-sm text-ink-muted">
            {interests.length ? (
              <>
                Vos objectifs : {ordered.filter((t) => interests.includes(t.id)).map((t) => t.title).join(", ")} ·{" "}
                <Link to="/profil" className="link">Modifier</Link>
              </>
            ) : (
              <>
                <Link to="/profil" className="link">Choisissez vos objectifs</Link> pour recevoir des recommandations.
              </>
            )}
          </p>
        </div>
      </div>

      {next && (
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold">Reprenons là où vous en étiez</h2>
          <Link
            to={`/lecon/${next.track.id}/${next.lesson.id}`}
            className="group mt-4 flex max-w-3xl overflow-hidden rounded-lg border border-line bg-white shadow-card transition-shadow hover:shadow-pop"
          >
            <div className="relative w-36 shrink-0 sm:w-64">
              <CourseCover track={next.track} className="h-full" label={false} />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                <PlayCircle className="h-12 w-12 text-white opacity-0 drop-shadow transition-opacity group-hover:opacity-100" />
              </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-6">
              <p className="text-xs font-bold text-ink-muted">{next.track.title}</p>
              <p className="mt-1 line-clamp-2 text-lg font-extrabold leading-snug group-hover:text-brand-700">
                Leçon {next.index + 1} · {next.lesson.title}
              </p>
              <p className="mt-1 hidden text-sm text-ink-muted sm:block">{next.lesson.summary}</p>
              <div className="mt-4">
                <ProgressBar value={trackStats(next.track).percent} label="Progression du parcours" />
                <p className="mt-1.5 text-xs text-ink-muted tabular">
                  {trackStats(next.track).done} sur {next.track.lessons.length} leçons validées · {next.lesson.duration} min
                </p>
              </div>
            </div>
          </Link>
        </section>
      )}

      <section className="mt-10 grid max-w-3xl grid-cols-3 divide-x divide-line rounded-lg border border-line">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="px-4 py-4 sm:px-6">
            <div className="flex items-center gap-2 text-xs font-bold text-ink-muted sm:text-sm">
              <Icon className="h-4 w-4 shrink-0" /> {label}
            </div>
            <p className="mt-1 text-xl font-extrabold tabular sm:text-2xl">{value}</p>
          </div>
        ))}
      </section>

      {started.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold">Mes parcours en cours</h2>
          <div className="mt-5 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {started.map((t) => (
              <CourseCard key={t.id} track={t} stats={trackStats(t)} showProgress />
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">{interests.length ? "Recommandés pour vous" : "Tous les parcours"}</h2>
        <p className="mt-1 text-sm text-ink-muted">
          {interests.length ? "Selon vos réponses au test d'orientation." : "Commencez par les fondations, puis choisissez votre spécialité."}
        </p>
        <div className="mt-5 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {ordered
            .filter((t) => !started.includes(t))
            .map((t) => (
              <CourseCard key={t.id} track={t} stats={trackStats(t)} recommended={interests.includes(t.id)} />
            ))}
        </div>
      </section>
    </div>
  );
}
