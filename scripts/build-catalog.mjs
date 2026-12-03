// Génère src/content/catalog.generated.js : uniquement les informations publiques
// (titres, résumés, durées, objectifs). Le contenu des leçons reste côté serveur.
import { writeFileSync } from "node:fs";
import { FULL_TRACKS } from "../src/content/full.js";

const catalog = FULL_TRACKS.map(({ lessons, ...track }) => ({
  ...track,
  lessons: lessons.map((l) => ({
    id: l.id,
    title: l.title,
    summary: l.summary,
    duration: l.duration,
    objective: l.practicalCase?.objective || "",
    quizCount: l.quiz.length,
    sectionTitles: l.sections.map((s) => s.title),
  })),
}));

writeFileSync(
  new URL("../src/content/catalog.generated.js", import.meta.url),
  "// Fichier généré automatiquement par scripts/build-catalog.mjs — ne pas modifier.\nexport default " + JSON.stringify(catalog, null, 1) + ";\n"
);
console.log(`Catalogue généré : ${catalog.length} parcours, ${catalog.reduce((n, t) => n + t.lessons.length, 0)} leçons.`);
