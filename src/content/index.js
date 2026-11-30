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
export const TRACK_COLORS = {
  brand: { bg: "bg-brand-50", text: "text-brand-700", solid: "bg-brand-700", ring: "ring-brand-200", bar: "bg-brand-600" },
  rose: { bg: "bg-rose-50", text: "text-rose-700", solid: "bg-rose-600", ring: "ring-rose-200", bar: "bg-rose-500" },
  sky: { bg: "bg-sky-50", text: "text-sky-700", solid: "bg-sky-600", ring: "ring-sky-200", bar: "bg-sky-500" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", solid: "bg-emerald-600", ring: "ring-emerald-200", bar: "bg-emerald-500" },
  amber: { bg: "bg-amber-50", text: "text-amber-700", solid: "bg-amber-500", ring: "ring-amber-200", bar: "bg-amber-500" },
  violet: { bg: "bg-violet-50", text: "text-violet-700", solid: "bg-violet-600", ring: "ring-violet-200", bar: "bg-violet-500" },
};

// Ordre recommandé selon les centres d'intérêt choisis dans le questionnaire
export function recommendedTracks(interests = []) {
  const picked = TRACKS.filter((t) => interests.includes(t.id));
  const rest = TRACKS.filter((t) => !interests.includes(t.id) && t.id !== "fondations");
  return [getTrack("fondations"), ...picked.filter((t) => t.id !== "fondations"), ...rest];
}
