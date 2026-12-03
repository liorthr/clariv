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
// Couleurs par parcours : vignette (dégradé) et petites pastilles.
// Classes Tailwind écrites en entier pour qu'elles soient générées.
export const TRACK_COLORS = {
  brand: { cover: "from-[#4a2fb3] to-[#7c5cf0]", bg: "bg-brand-50", text: "text-brand-700", bar: "bg-brand-600" },
  rose: { cover: "from-[#b4233c] to-[#ef5a6f]", bg: "bg-rose-50", text: "text-rose-700", bar: "bg-rose-600" },
  sky: { cover: "from-[#0b5cad] to-[#2f9be8]", bg: "bg-sky-50", text: "text-sky-800", bar: "bg-sky-600" },
  emerald: { cover: "from-[#0d6b55] to-[#22a884]", bg: "bg-emerald-50", text: "text-emerald-800", bar: "bg-emerald-600" },
  amber: { cover: "from-[#c2560c] to-[#f59e2b]", bg: "bg-orange-50", text: "text-orange-800", bar: "bg-orange-500" },
  violet: { cover: "from-[#1f2a44] to-[#4b5b85]", bg: "bg-slate-100", text: "text-slate-800", bar: "bg-slate-700" },
};

// Ordre recommandé selon les centres d'intérêt choisis dans le questionnaire
export function recommendedTracks(interests = []) {
  const picked = TRACKS.filter((t) => interests.includes(t.id));
  const rest = TRACKS.filter((t) => !interests.includes(t.id) && t.id !== "fondations");
  return [getTrack("fondations"), ...picked.filter((t) => t.id !== "fondations"), ...rest];
}
