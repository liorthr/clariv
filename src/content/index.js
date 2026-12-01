import fondations from "./fondations.js";
import videos from "./videos.js";
import sites from "./sites.js";
import dev from "./dev.js";
import ecommerce from "./ecommerce.js";
import freelance from "./freelance.js";

export const TRACKS = [fondations, videos, sites, dev, ecommerce, freelance];

export const getTrack = (id) => TRACKS.find((t) => t.id === id);

export function getLesson(trackId, lessonId) {
  const track = getTrack(trackId);
  if (!track) return {};
  const index = track.lessons.findIndex((l) => l.id === lessonId);
  return { track, lesson: track.lessons[index], index };
}

// Couleurs par parcours (classes Tailwind écrites en entier pour qu'elles soient générées)
// Teintes par parcours (classes Tailwind écrites en entier pour qu'elles soient générées).
// Discrètes sur le papier : la lampe (ambre) reste la seule couleur forte.
export const TRACK_COLORS = {
  brand: { bg: "bg-brand-50", text: "text-brand-700", bar: "bg-brand-600", dot: "bg-brand-600" },
  rose: { bg: "bg-rose-50", text: "text-rose-700", bar: "bg-rose-500", dot: "bg-rose-500" },
  sky: { bg: "bg-sky-50", text: "text-sky-800", bar: "bg-sky-600", dot: "bg-sky-600" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-800", bar: "bg-emerald-600", dot: "bg-emerald-600" },
  amber: { bg: "bg-orange-50", text: "text-orange-800", bar: "bg-orange-500", dot: "bg-orange-500" },
  violet: { bg: "bg-violet-50", text: "text-violet-700", bar: "bg-violet-600", dot: "bg-violet-600" },
};

// Ordre recommandé selon les centres d'intérêt choisis dans le questionnaire
export function recommendedTracks(interests = []) {
  const picked = TRACKS.filter((t) => interests.includes(t.id));
  const rest = TRACKS.filter((t) => !interests.includes(t.id) && t.id !== "fondations");
  return [getTrack("fondations"), ...picked.filter((t) => t.id !== "fondations"), ...rest];
}
