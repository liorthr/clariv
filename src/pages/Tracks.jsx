import { useLocation, Link } from "react-router-dom";
import { TRACKS } from "../content/index.js";
import { useProgress } from "../lib/progress.jsx";
import { useAuth } from "../lib/auth.jsx";
import CourseCard from "../components/CourseCard.jsx";

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export default function Tracks() {
  const { trackStats } = useProgress();
  const { profile } = useAuth();
  const q = new URLSearchParams(useLocation().search).get("q") || "";
  const interests = profile?.interests || [];

  // Recherche dans les titres de parcours, de leçons et de sections
  const matches = q
    ? TRACKS.map((t) => {
        const nq = norm(q);
        const lessons = t.lessons.filter((l) => norm([l.title, l.summary, ...l.sections.map((s) => s.title)].join(" ")).includes(nq));
        const trackHit = norm([t.title, t.tagline, t.description].join(" ")).includes(nq);
        return { track: t, lessons, hit: trackHit || lessons.length > 0 };
      }).filter((x) => x.hit)
    : null;

  return (
    <div>
      <div className="bg-mist">
        <div className="mx-auto max-w-page px-4 py-10 sm:px-6">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{q ? `Résultats pour « ${q} »` : "Tous les parcours"}</h1>
          <p className="mt-2 max-w-2xl text-ink-muted">
            {q
              ? `${matches.length} parcours correspondent à votre recherche.`
              : "Six parcours pour apprendre à générer des revenus avec l'IA. Chaque leçon comprend un cours, un exercice pratique et un quiz."}
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-page px-4 py-10 sm:px-6">
        {q && matches.length === 0 && (
          <div className="max-w-xl">
            <p className="text-lg font-bold">Aucun résultat.</p>
            <p className="mt-1 text-ink-muted">Essayez un autre mot (par exemple « YouTube », « site », « ChatGPT »), ou <Link to="/parcours" className="link">voyez tous les parcours</Link>.</p>
          </div>
        )}
        {q ? (
          <div className="space-y-8">
            {matches.map(({ track, lessons }) => (
              <div key={track.id} className="grid gap-6 border-b border-line-soft pb-8 sm:grid-cols-[260px_1fr]">
                <CourseCard track={track} stats={trackStats(track)} />
                <ul className="space-y-2">
                  {lessons.map((l) => (
                    <li key={l.id}>
                      <Link to={`/lecon/${track.id}/${l.id}`} className="link">{l.title}</Link>
                      <p className="text-sm text-ink-muted">{l.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {TRACKS.map((t) => (
              <CourseCard key={t.id} track={t} stats={trackStats(t)} recommended={interests.includes(t.id)} showProgress={trackStats(t).done > 0} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
