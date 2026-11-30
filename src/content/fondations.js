import base from "./fondations-base.js";

const extra = [
  {
    id: "modele-revenus",
    title: "Choisir son modèle de revenus",
    summary: "Comparer les 6 grandes façons de gagner de l'argent avec l'IA et choisir la vôtre",
    duration: 30,
    intro:
      "L'IA ne rapporte rien toute seule : c'est un accélérateur. Ce qui génère des revenus, c'est un modèle économique clair — vendre un service, un produit, de l'attention ou un logiciel. Dans cette leçon, vous allez comparer les principaux modèles et choisir celui qui correspond à votre profil, votre temps et votre budget.",
    toolUrl: "https://chat.openai.com",
    sections: [
      {
        title: "Les 6 modèles qui fonctionnent avec l'IA",
        content:
          "1. VENDRE UN SERVICE (freelance)\nVous réalisez une tâche pour un client (rédaction, visuels, automatisation, site web). Revenus rapides, pas d'investissement, mais votre temps est limité.\n\n2. CRÉER DU CONTENU MONÉTISÉ (vidéos, réseaux)\nVous attirez une audience et gagnez via la publicité, l'affiliation et les partenariats. Long à démarrer, mais très puissant à terme.\n\n3. ÉDITER UN SITE INTERNET\nUn site qui attire du trafic Google et gagne via l'affiliation, la publicité ou la génération de contacts. Revenus progressifs et assez passifs.\n\n4. VENDRE DES PRODUITS DIGITAUX\nEbooks, modèles, guides, formations. Vous créez une fois, vous vendez de nombreuses fois.\n\n5. E-COMMERCE ET PRINT ON DEMAND\nVous vendez des produits physiques sans stock grâce à des fournisseurs qui impriment et expédient pour vous.\n\n6. DÉVELOPPER UN OUTIL (micro-SaaS, application)\nUn petit logiciel vendu sur abonnement. Le plus exigeant, mais le plus scalable.",
        tips: "Le meilleur modèle pour débuter est souvent le service : il vous paie pendant que vous apprenez, et il vous révèle les vrais problèmes de vos clients… qui deviendront vos futurs produits.",
      },
      {
        title: "Comment choisir : la matrice temps / argent / compétences",
        content:
          "Posez-vous trois questions honnêtes :\n\n• COMBIEN DE TEMPS AI-JE PAR SEMAINE ?\nMoins de 5 h : produits digitaux, site de niche.\n5 à 15 h : services freelance, vidéos courtes.\nPlus de 15 h : chaîne vidéo, application, agence.\n\n• QUEL BUDGET PUIS-JE INVESTIR ?\n0 € : services, vidéos, produits digitaux (outils gratuits).\n50 à 300 € : site internet (hébergement, nom de domaine), outils premium.\nPlus : publicité, développement d'application.\n\n• QU'EST-CE QUE JE SAIS DÉJÀ FAIRE ?\nVotre métier actuel est un actif énorme. Une comptable qui crée des modèles Excel pour indépendants, un commercial qui vend des scripts de prospection, un passionné de cuisine qui lance une chaîne… L'IA vous aide à produire, votre expérience vous rend crédible.",
        tips: "Écrivez vos réponses noir sur blanc. Un modèle choisi par élimination est souvent plus solide qu'un modèle choisi par enthousiasme.",
      },
      {
        title: "Les attentes réalistes",
        content:
          "Méfiez-vous des promesses de revenus faciles. Dans la réalité :\n\n• Un service freelance peut générer ses premiers euros en quelques semaines si vous prospectez activement.\n• Un site internet ou une chaîne vidéo met généralement 3 à 12 mois avant de rapporter régulièrement.\n• Un produit digital se vend rarement sans audience ou sans canal de distribution.\n\nLa règle d'or : un seul projet à la fois pendant au moins 90 jours. La dispersion est la première cause d'échec.",
        tips: "Mesurez vos progrès en actions (prospects contactés, vidéos publiées, articles écrits) plutôt qu'en euros au début : les euros suivent les actions.",
      },
    ],
    practicalCase: {
      objective: "Choisir votre modèle de revenus principal pour les 90 prochains jours",
      instructions:
        "1. Ouvrez ChatGPT ou Claude et collez ce prompt :\n'Tu es un coach business. Voici mon profil : temps disponible [X h/semaine], budget [X €], compétences [liste], centres d'intérêt [liste], objectif de revenus [X €/mois]. Compare pour moi ces 6 modèles : service freelance, création de vidéos, site internet, produits digitaux, e-commerce sans stock, micro-application. Donne une note sur 10 à chacun selon mon profil et justifie.'\n\n2. Challengez la réponse : 'Quels sont les 3 plus grands risques du modèle classé n°1 pour moi ?'\n\n3. Choisissez UN modèle et écrivez en une phrase : 'Dans 90 jours, j'aurai…'\n\n4. Ouvrez le parcours correspondant dans Clariv et ajoutez-le à vos favoris dans votre profil.",
      deliverable: "Une phrase d'objectif à 90 jours et le parcours Clariv que vous allez suivre en priorité.",
    },
    quiz: [
      {
        question: "Quel modèle permet généralement de gagner ses premiers euros le plus rapidement ?",
        options: ["Une chaîne YouTube", "Un service freelance", "Un site de niche", "Une application"],
        correct: 1,
        explain: "Un service est payé dès la première mission, sans attendre de construire une audience ou du trafic.",
      },
      {
        question: "Quelle est la première cause d'échec citée dans la leçon ?",
        options: ["Le manque d'argent", "La dispersion entre plusieurs projets", "Le choix des outils", "La concurrence"],
        correct: 1,
      },
      {
        question: "Pourquoi votre métier actuel est-il un atout ?",
        options: [
          "Il n'a aucun intérêt avec l'IA",
          "Il vous donne de la crédibilité et une connaissance des problèmes réels",
          "Il permet d'éviter d'apprendre l'IA",
          "Il garantit des revenus",
        ],
        correct: 1,
      },
      {
        question: "Combien de temps faut-il généralement à un site internet pour rapporter régulièrement ?",
        options: ["Quelques jours", "Environ 3 à 12 mois", "Toujours plus de 5 ans", "Il ne rapporte jamais"],
        correct: 1,
      },
    ],
  },
  {
    id: "plan-action",
    title: "Votre plan d'action sur 30 jours",
    summary: "Organiser votre semaine, vos outils et vos objectifs pour passer à l'action",
    duration: 25,
    intro:
      "Savoir n'est pas faire. Cette dernière leçon des fondations transforme ce que vous avez appris en un plan concret : des créneaux dans votre agenda, une boîte à outils réduite à l'essentiel et des objectifs mesurables semaine par semaine.",
    toolUrl: "https://www.notion.so",
    sections: [
      {
        title: "Bloquer du temps (vraiment)",
        content:
          "Les personnes qui réussissent ne sont pas plus motivées : elles ont des rendez-vous fixes avec leur projet.\n\n• Choisissez 3 créneaux par semaine, toujours les mêmes (ex. mardi 20 h – 21 h 30, jeudi 20 h – 21 h 30, samedi 9 h – 11 h).\n• Inscrivez-les dans votre agenda comme un rendez-vous médical.\n• Chaque créneau a UNE mission définie à l'avance (« écrire 2 scripts », « contacter 10 prospects »).\n\nTravailler 1 h 30 concentré vaut mieux que 4 h dispersé.",
        tips: "Commencez chaque session par 2 minutes pour relire votre objectif à 90 jours. Ça évite de partir dans tous les sens.",
      },
      {
        title: "Votre boîte à outils minimale",
        content:
          "Inutile de payer 10 abonnements. Pour démarrer, il suffit de :\n\n• UN assistant IA principal : ChatGPT ou Claude (versions gratuites suffisantes au début).\n• UN outil de recherche : Perplexity.\n• UN espace de notes : Notion, Google Docs ou simplement un dossier bien rangé.\n• UN outil de création selon votre parcours : Canva (visuels), CapCut (vidéo), un constructeur de site, etc.\n\nNe passez à la version payante d'un outil que lorsqu'il vous fait gagner du temps chaque semaine.",
        tips: "Créez un document « Mes meilleurs prompts » : à chaque fois qu'un prompt fonctionne bien, copiez-le dedans. C'est votre capital.",
      },
      {
        title: "Des objectifs mesurables semaine par semaine",
        content:
          "Découpez votre objectif à 90 jours en actions hebdomadaires :\n\nSEMAINE 1 : apprendre (suivre le parcours choisi, 2 à 3 leçons).\nSEMAINE 2 : produire une première version (1 vidéo, 1 page de site, 1 offre de service…).\nSEMAINE 3 : la montrer au monde (publier, envoyer à 10 personnes, mettre en ligne).\nSEMAINE 4 : analyser et améliorer (qu'est-ce qui a marché ? que changer ?).\n\nPuis recommencez ce cycle. Chaque cycle vous rapproche de vos premiers revenus.",
        tips: "Faites un bilan de 10 minutes chaque dimanche : 3 choses faites, 1 chose apprise, 1 priorité pour la semaine suivante.",
      },
    ],
    practicalCase: {
      objective: "Construire votre plan d'action des 30 prochains jours",
      instructions:
        "1. Ouvrez votre agenda et bloquez 3 créneaux récurrents par semaine.\n\n2. Demandez à ChatGPT : 'Voici mon objectif à 90 jours : [votre phrase]. J'ai [X] créneaux de [Y] heures par semaine. Crée-moi un plan semaine par semaine sur 4 semaines avec, pour chaque créneau, une mission précise et mesurable.'\n\n3. Copiez le plan dans votre outil de notes.\n\n4. Créez votre document « Mes meilleurs prompts » et ajoutez-y les 3 meilleurs prompts vus dans les leçons précédentes.",
      deliverable: "Un plan de 4 semaines avec une mission par créneau, et votre document de prompts démarré.",
    },
    quiz: [
      {
        question: "Quelle est la meilleure façon de garantir du temps pour son projet ?",
        options: ["Attendre d'être motivé", "Bloquer des créneaux fixes dans son agenda", "Travailler uniquement le week-end entier", "Réduire son sommeil"],
        correct: 1,
      },
      {
        question: "Quand passer à la version payante d'un outil ?",
        options: ["Dès le premier jour", "Jamais", "Quand il vous fait gagner du temps chaque semaine", "Quand un influenceur le recommande"],
        correct: 2,
      },
      {
        question: "Quelle est la mission de la semaine 3 du cycle ?",
        options: ["Apprendre", "Montrer son travail au monde", "Prendre des vacances", "Changer de projet"],
        correct: 1,
      },
    ],
  },
];

export default {
  id: "fondations",
  title: "Les fondations de l'IA",
  tagline: "Maîtriser les assistants IA et choisir votre stratégie",
  description:
    "Le point de départ de tous les parcours : apprendre à bien utiliser ChatGPT, Claude et Perplexity, puis choisir le modèle de revenus qui vous correspond et bâtir votre plan d'action.",
  icon: "Brain",
  color: "brand",
  level: "Débutant",
  lessons: [...base, ...extra],
};
