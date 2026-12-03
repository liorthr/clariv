// Contenu COMPLET des parcours (cours, exercices, quiz).
// Importé uniquement par le serveur (functions/api) : il n'est jamais envoyé
// aux visiteurs qui n'ont pas d'abonnement actif.
import fondations from "./fondations.js";
import videos from "./videos.js";
import sites from "./sites.js";
import dev from "./dev.js";
import ecommerce from "./ecommerce.js";
import freelance from "./freelance.js";

export const FULL_TRACKS = [fondations, videos, sites, dev, ecommerce, freelance];

export function getFullLesson(trackId, lessonId) {
  const track = FULL_TRACKS.find((t) => t.id === trackId);
  const index = track ? track.lessons.findIndex((l) => l.id === lessonId) : -1;
  return index === -1 ? null : { track, lesson: track.lessons[index], index };
}
