# Clariv — système de design

## Monde visuel : « la lampe de bureau du soir »

Le public de Clariv apprend le soir, chez lui, par créneaux de 30 à 90 minutes. Le produit transforme le flou de l'IA
en un chemin clair. Le monde visuel part de cette scène : une lampe allumée sur un cahier, dans une pièce sombre.

- **Le test d'orientation (/form)** — mode *Persuade* : la nuit autour de la lampe. Fond encre, lumière ambre,
  composant Lamp d'Aceternity en ouverture.
- **La plateforme (/)** — modes *Operate* (tableau de bord, admin) et *Read* (leçons) : le cahier sous la lampe.
  Fond papier chaud, barre latérale encre, la lumière ambre signale « où vous en êtes ».

## Palette (tailwind.config.js)

| Rôle | Jeton | Valeur |
|---|---|---|
| Nuit / barre latérale / panneaux forts | `ink-900` | `#16123a` |
| Fond de la plateforme | `paper` | `#faf7f2` |
| Surfaces | `paper-50` / blanc | `#fdfcf9` |
| Lumière (progression, action principale, focus) | `lamp-400` | `#f4b740` |
| Texte ambre lisible sur papier | `lamp-700` | `#8a5a00` |
| Texte | `text` / `text-muted` | `#1d1a2e` / `#5b5570` |
| Violet du logo (liens secondaires) | `brand-700` | `#3f3392` |

L'ambre est la seule couleur forte : il marque la leçon en cours, les leçons validées, l'action principale et le focus clavier.

## Typographie

- **Fraunces** (titres, introduction des leçons) : serif chaleureux, « livre ».
- **Geist** (interface et texte courant) : sans-serif net, chiffres tabulaires pour les compteurs.
- Texte des leçons : 17 px, interligne 1,75, mesure ≤ 68 caractères.

## Signature

La lampe qui suit l'apprenant : faisceau de lecture (Tracing Beam) dans les leçons, frise qui se remplit (Timeline)
dans les parcours, contour qui s'allume au survol (Glowing Effect) sur la leçon à reprendre.

## Composants Aceternity UI utilisés (src/components/aceternity)

Lamp, Background Beams, Moving Border, Multi Step Loader, Text Generate Effect, Glowing Effect, Sidebar,
Timeline, Tracing Beam — adaptés à la palette et à React Router.

## Interdits (règles impeccable)

Pas de texte en dégradé, pas d'étiquette au-dessus des titres, pas d'émoji à la place des icônes,
pas de grille de cartes identiques comme structure, pas de numérotation décorative des sections.
