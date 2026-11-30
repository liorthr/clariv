export default {
  id: "dev",
  title: "Développer avec l'IA",
  tagline: "Créer des applications sans être développeur",
  description:
    "Comprendre les bases du développement sans jargon, créer une application avec les outils de « vibe coding », la mettre en ligne et la transformer en source de revenus (micro-SaaS, outils pour entreprises, missions).",
  icon: "Code2",
  color: "emerald",
  level: "Intermédiaire",
  lessons: [
    {
      id: "bases",
      title: "Comprendre le développement sans jargon",
      summary: "Front, back, base de données, API : les briques d'une application",
      duration: 30,
      intro:
        "Pas besoin de devenir développeur pour créer une application avec l'IA, mais il faut comprendre comment elle est construite. Sinon, vous ne saurez ni quoi demander à l'IA, ni comment réparer un problème. Cette leçon vous donne le vocabulaire essentiel, avec des analogies simples.",
      toolUrl: "https://claude.ai",
      sections: [
        {
          title: "Les 4 briques d'une application",
          content:
            "Imaginez un restaurant :\n\n1. LE FRONT-END (la salle) : ce que voit l'utilisateur — pages, boutons, formulaires. Technologies courantes : HTML, CSS, JavaScript, React.\n\n2. LE BACK-END (la cuisine) : la logique cachée — vérifier un mot de passe, calculer un prix, envoyer un email.\n\n3. LA BASE DE DONNÉES (la réserve) : là où sont stockées les informations — comptes, commandes, messages. Exemples : PostgreSQL, Supabase, Firebase.\n\n4. L'API (le serveur qui fait le lien) : le moyen par lequel les briques, et d'autres services (paiement, emails, IA), communiquent entre elles.\n\nL'application que vous utilisez en ce moment, Clariv, est construite exactement ainsi : React pour les pages, Supabase pour les comptes et la progression.",
          tips: "Quand vous décrivez un projet à l'IA, précisez ces 4 briques : « Les utilisateurs se connectent, voient X, peuvent faire Y, et les données Z sont enregistrées. »",
        },
        {
          title: "Hébergement, nom de domaine et code source",
          content:
            "• LE CODE SOURCE : les fichiers texte qui décrivent votre application. On le range sur GitHub, une sorte de Google Drive pour le code, avec l'historique de chaque modification.\n\n• L'HÉBERGEMENT : l'ordinateur, allumé en permanence, qui fait tourner votre application. Des services comme Vercel ou Netlify hébergent gratuitement les petits projets.\n\n• LE NOM DE DOMAINE : l'adresse (monapp.fr), achetée environ 10 à 15 € par an et reliée à l'hébergement.\n\n• LES VARIABLES D'ENVIRONNEMENT : les clés secrètes (accès à la base, au paiement) qui ne doivent jamais apparaître dans le code public.",
          tips: "Ne collez jamais une clé secrète (mot de passe, clé API privée) dans une conversation publique ou dans un dépôt GitHub public.",
        },
        {
          title: "Lire une erreur sans paniquer",
          content:
            "Les erreurs font partie du développement, même pour les experts. Votre réflexe :\n\n1. COPIEZ le message d'erreur complet (dans le navigateur : clic droit → Inspecter → onglet Console).\n2. DONNEZ LE CONTEXTE à l'IA : « J'ai ajouté le bouton X, et au clic j'obtiens cette erreur : […]. Voici le code du fichier concerné : […] »\n3. DEMANDEZ UNE EXPLICATION avant la correction : « Explique-moi simplement la cause, puis propose la correction. »\n4. TESTEZ une seule modification à la fois.\n\nAvec cette méthode, la grande majorité des erreurs se règle en quelques minutes.",
          tips: "Gardez une version qui fonctionne avant chaque gros changement (un « commit » sur GitHub ou une copie du projet). Vous pourrez toujours revenir en arrière.",
        },
      ],
      practicalCase: {
        objective: "Décrire votre future application avec les bons mots",
        instructions:
          "1. Pensez à un problème simple que vous ou votre entourage rencontrez (suivre des dépenses, gérer des réservations, un quiz pour des clients…).\n\n2. Demandez à Claude : 'Je veux créer une application qui [problème]. Explique-moi, sans jargon, quelles seraient les 4 briques (front-end, back-end, base de données, API) et quelles données il faudrait stocker.'\n\n3. Demandez ensuite : 'Quelle serait la version la plus simple possible (MVP) de cette application, avec 3 fonctionnalités maximum ?'\n\n4. Créez un compte GitHub (gratuit).",
        deliverable: "Une description en une page de votre application (MVP) et un compte GitHub.",
      },
      quiz: [
        {
          question: "À quoi correspond le front-end ?",
          options: ["À la base de données", "À ce que voit l'utilisateur : pages, boutons, formulaires", "Au nom de domaine", "Aux emails"],
          correct: 1,
        },
        {
          question: "Où ne faut-il jamais mettre une clé secrète ?",
          options: ["Dans les variables d'environnement", "Dans un dépôt GitHub public", "Dans un gestionnaire de mots de passe", "Nulle part, elle n'existe pas"],
          correct: 1,
        },
        {
          question: "Quel est le bon réflexe face à une erreur ?",
          options: ["Tout supprimer", "Copier l'erreur, donner le contexte à l'IA et tester une modification à la fois", "Changer d'ordinateur", "Ignorer l'erreur"],
          correct: 1,
        },
      ],
    },
    {
      id: "vibe-coding",
      title: "Créer une application avec le « vibe coding »",
      summary: "Lovable, Bolt, Cursor, Claude Code : décrire son application et la voir naître",
      duration: 45,
      intro:
        "Le « vibe coding » consiste à créer une application en la décrivant en langage naturel : l'IA écrit le code, vous testez et vous guidez. Ces outils ont rendu possible ce qui demandait autrefois une équipe de développeurs, à condition de procéder par petites étapes.",
      toolUrl: "https://lovable.dev",
      sections: [
        {
          title: "Les outils et quand les utiliser",
          content:
            "DANS LE NAVIGATEUR (idéal pour débuter)\n• Lovable, Bolt, v0 : vous décrivez l'application, elle apparaît en direct. Base de données et mise en ligne souvent intégrées.\n• Replit : un environnement complet en ligne avec un agent IA.\n\nSUR VOTRE ORDINATEUR (pour aller plus loin)\n• Cursor ou VS Code avec un assistant IA : un éditeur de code dans lequel l'IA écrit et modifie les fichiers.\n• Claude Code : un agent qui travaille directement dans votre projet, lance les commandes et teste.\n\nLa plupart proposent une offre gratuite limitée pour essayer. Commencez par un outil dans le navigateur, puis passez à un outil plus avancé si votre projet grandit.",
          tips: "Ne changez pas d'outil à chaque difficulté : la plupart des blocages viennent de la façon de demander, pas de l'outil.",
        },
        {
          title: "La méthode en petites étapes",
          content:
            "L'erreur classique est de tout demander en une fois. Procédez ainsi :\n\nÉTAPE 1 — LA STRUCTURE\n« Crée une application web de [type] avec une page d'accueil, une page de connexion et un tableau de bord. Design sobre et professionnel, couleurs [X]. Ne fais que la structure et la navigation. »\n\nÉTAPE 2 — UNE FONCTIONNALITÉ À LA FOIS\n« Ajoute la possibilité de [action]. Les données doivent être enregistrées dans la base de données. »\n\nÉTAPE 3 — TESTER\nEssayez réellement la fonctionnalité, comme un utilisateur.\n\nÉTAPE 4 — CORRIGER\nDécrivez précisément ce qui ne va pas : « Quand je clique sur Enregistrer sans remplir le nom, rien ne se passe. Je veux un message d'erreur sous le champ. »\n\nPuis recommencez à l'étape 2.",
          tips: "Rédigez un document « cahier des charges » d'une page et collez-le au début de chaque nouvelle conversation avec l'IA : elle gardera la vision d'ensemble.",
        },
        {
          title: "Qualité, sécurité et limites",
          content:
            "L'IA produit du code qui fonctionne… mais pas toujours du code sûr. Points à vérifier systématiquement :\n\n• LES ACCÈS AUX DONNÉES : un utilisateur ne doit voir que ses propres données. Demandez : « Vérifie que les règles de sécurité de la base de données empêchent un utilisateur de lire les données des autres. »\n• LES CLÉS SECRÈTES : jamais dans le code visible par le navigateur.\n• LES FORMULAIRES : vérification des champs (email valide, longueur maximale).\n• LES DONNÉES PERSONNELLES : RGPD — ne collectez que le nécessaire, et prévoyez une politique de confidentialité.\n\nPour un projet qui gère de l'argent ou des données sensibles, faites relire le code par un développeur expérimenté avant le lancement.",
          tips: "Demandez régulièrement à l'IA : « Fais une revue de sécurité de cette application et liste les risques par ordre de gravité. »",
        },
      ],
      practicalCase: {
        objective: "Créer la première version de votre application",
        instructions:
          "1. Reprenez la description de votre MVP (leçon précédente) et rédigez un cahier des charges d'une page avec l'aide de l'IA.\n\n2. Créez un compte sur Lovable, Bolt ou Replit.\n\n3. Étape 1 : faites générer la structure et la navigation uniquement.\n\n4. Ajoutez vos 3 fonctionnalités, une par une, en testant à chaque fois.\n\n5. Demandez une revue de sécurité et appliquez les corrections importantes.",
        deliverable: "Une première version fonctionnelle de votre application avec ses 3 fonctionnalités clés.",
      },
      quiz: [
        {
          question: "Qu'est-ce que le « vibe coding » ?",
          options: ["Coder en musique", "Créer une application en la décrivant en langage naturel à une IA", "Un langage de programmation", "Un réseau social"],
          correct: 1,
        },
        {
          question: "Quelle est l'erreur classique en vibe coding ?",
          options: ["Tester chaque fonctionnalité", "Tout demander en une seule fois", "Écrire un cahier des charges", "Faire une revue de sécurité"],
          correct: 1,
        },
        {
          question: "Quelle règle de sécurité est essentielle ?",
          options: ["Un utilisateur ne doit voir que ses propres données", "Tout le monde peut tout voir", "Les clés secrètes vont dans le code public", "Il n'y a pas de règle"],
          correct: 0,
        },
      ],
    },
    {
      id: "mettre-en-ligne",
      title: "Mettre son application en ligne",
      summary: "GitHub, Vercel, base de données et nom de domaine : du prototype au vrai produit",
      duration: 35,
      intro:
        "Une application qui ne tourne que sur votre ordinateur n'existe pas pour vos clients. Mettre en ligne est devenu simple et souvent gratuit pour démarrer. Voici le chemin le plus courant, utilisé par des milliers de projets.",
      toolUrl: "https://vercel.com",
      sections: [
        {
          title: "Le trio gagnant : GitHub, Vercel, Supabase",
          content:
            "1. GITHUB stocke votre code et son historique.\n2. VERCEL (ou Netlify) se connecte à GitHub et met votre site en ligne automatiquement à chaque modification. Offre gratuite pour les projets personnels.\n3. SUPABASE fournit la base de données, les comptes utilisateurs et le stockage de fichiers, avec une offre gratuite pour démarrer.\n\nLE PRINCIPE\nVous modifiez le code → vous l'envoyez sur GitHub → Vercel met à jour le site en 1 à 2 minutes.\n\nLes outils comme Lovable ou Bolt permettent souvent d'exporter le projet vers GitHub en un clic : vous restez propriétaire de votre code.",
          tips: "Vérifiez toujours que vous pouvez exporter votre code. Un outil qui vous empêche de le récupérer vous rend dépendant.",
        },
        {
          title: "Les étapes de mise en ligne",
          content:
            "1. Envoyez votre code sur un dépôt GitHub (privé de préférence).\n2. Sur Vercel : « Add New Project » → importez le dépôt.\n3. Ajoutez les variables d'environnement (clés de la base de données) dans les réglages du projet.\n4. Cliquez sur « Deploy ». Vous obtenez une adresse du type monapp.vercel.app.\n5. Testez tout le parcours utilisateur sur la version en ligne (inscription, fonctionnalités, sur mobile aussi).\n6. Reliez votre nom de domaine dans les réglages « Domains » de Vercel, en suivant les instructions DNS.\n\nLa sécurité HTTPS (le cadenas) est ajoutée automatiquement.",
          tips: "Créez un compte de test séparé et parcourez votre application comme un nouvel utilisateur avant chaque lancement important.",
        },
        {
          title: "Après le lancement",
          content:
            "• SAUVEGARDES : vérifiez la politique de sauvegarde de votre base de données (et exportez régulièrement les données importantes).\n• SUIVI DES ERREURS : consultez les journaux (logs) de Vercel et Supabase en cas de problème.\n• RETOURS UTILISATEURS : ajoutez un moyen simple de vous contacter dans l'application.\n• MISES À JOUR : avancez par petites améliorations, testées une par une.\n• OBLIGATIONS LÉGALES : mentions légales, politique de confidentialité, et conditions générales si vous faites payer.",
          tips: "Les 10 premiers utilisateurs sont les plus précieux : parlez-leur directement, ils vous diront quoi construire ensuite.",
        },
      ],
      practicalCase: {
        objective: "Mettre votre application en ligne",
        instructions:
          "1. Exportez ou envoyez votre projet sur GitHub.\n\n2. Créez un compte Vercel avec votre compte GitHub et importez le projet.\n\n3. Configurez les variables d'environnement et déployez.\n\n4. Testez le parcours complet sur ordinateur et sur mobile avec un compte de test.\n\n5. Envoyez le lien à 3 personnes de votre cible et recueillez leurs retours.",
        deliverable: "Votre application en ligne avec une adresse publique et 3 premiers retours d'utilisateurs.",
      },
      quiz: [
        {
          question: "Que fait Vercel quand vous envoyez une modification sur GitHub ?",
          options: ["Rien", "Il met à jour le site en ligne automatiquement", "Il supprime le projet", "Il envoie un email à vos clients"],
          correct: 1,
        },
        {
          question: "Où mettre les clés de la base de données sur Vercel ?",
          options: ["Dans le titre du projet", "Dans les variables d'environnement", "Dans un commentaire public", "Sur la page d'accueil"],
          correct: 1,
        },
        {
          question: "Pourquoi vérifier qu'on peut exporter son code ?",
          options: ["Pour ne pas dépendre d'un seul outil", "C'est inutile", "Pour payer moins d'impôts", "Pour accélérer le site"],
          correct: 0,
        },
      ],
    },
    {
      id: "gagner-dev",
      title: "Gagner de l'argent avec vos applications",
      summary: "Micro-SaaS, outils pour entreprises, missions freelance et modèles",
      duration: 35,
      intro:
        "Savoir créer des applications avec l'IA ouvre plusieurs portes. Vous pouvez vendre votre propre logiciel, créer des outils sur mesure pour des entreprises, ou proposer vos services. Chaque voie a son rythme et son potentiel.",
      toolUrl: "https://www.malt.fr",
      sections: [
        {
          title: "Le micro-SaaS",
          content:
            "Un micro-SaaS est un petit logiciel en ligne, vendu sur abonnement, qui résout UN problème précis pour UNE cible précise.\n\nEXEMPLES D'IDÉES\n• Un générateur de devis pour les artisans d'un métier\n• Un outil de planning pour les coachs sportifs\n• Un générateur de fiches produits pour les vendeurs Etsy\n\nLA BONNE MÉTHODE\n1. Trouvez un problème que des gens paient déjà pour résoudre (ou résolvent mal avec Excel).\n2. Validez avant de coder : parlez à 10 personnes de la cible, proposez une préinscription.\n3. Construisez la version minimale en quelques semaines.\n4. Faites payer tôt (Stripe), même un petit montant.\n\n100 clients à 19 € par mois représentent environ 1 900 € de revenus mensuels récurrents.",
          tips: "Les meilleures idées viennent des forums, groupes Facebook et avis négatifs de logiciels existants : les gens y décrivent leurs frustrations.",
        },
        {
          title: "Les outils sur mesure pour entreprises",
          content:
            "Beaucoup de PME gèrent encore leur activité avec des tableurs, des emails et du papier. Vous pouvez leur créer :\n• Un petit outil interne (suivi des demandes, planning, inventaire)\n• Un formulaire intelligent relié à leur base de clients\n• Un assistant IA entraîné sur leurs documents\n\nCes projets se facturent souvent de 1 000 à plusieurs milliers d'euros, avec une maintenance mensuelle. Ils demandent de bien comprendre le besoin : posez beaucoup de questions avant de construire.",
          tips: "Commencez par une entreprise que vous connaissez (votre employeur, un proche commerçant). Un premier cas réussi devient votre meilleure vitrine.",
        },
        {
          title: "Missions freelance et vente de modèles",
          content:
            "LES MISSIONS FREELANCE\nDes plateformes comme Malt, Codeur.com ou Upwork publient des missions : création de sites, d'automatisations, de petites applications. Mettez en avant vos réalisations concrètes plutôt que des diplômes.\n\nLES MODÈLES (templates)\nVous pouvez vendre des modèles d'applications, de sites ou de tableaux de bord (sur Gumroad, la marketplace de Framer, etc.). Créé une fois, vendu plusieurs fois.\n\nSOYEZ TRANSPARENT\nDites à vos clients que vous travaillez avec l'IA : c'est un argument de rapidité, pas un défaut. Votre valeur est de comprendre leur besoin et de livrer un résultat fiable.",
          tips: "Créez un portfolio avec 3 réalisations (même personnelles) : une capture, le problème résolu, le lien. C'est votre meilleur argument commercial.",
        },
      ],
      practicalCase: {
        objective: "Choisir et valider votre voie de monétisation",
        instructions:
          "1. Demandez à Perplexity : 'Quels sont les problèmes les plus fréquents rencontrés par [cible] dans leur gestion quotidienne ? Donne des sources (forums, avis).'\n\n2. Listez 3 idées d'outils correspondant à ces problèmes.\n\n3. Contactez 5 personnes de la cible et demandez-leur comment elles gèrent ce problème aujourd'hui et combien elles paieraient pour une solution.\n\n4. Créez un compte Malt ou Codeur.com avec votre premier projet en portfolio.",
        deliverable: "Une idée validée par au moins 5 échanges réels et votre profil freelance en ligne.",
      },
      quiz: [
        {
          question: "Qu'est-ce qu'un micro-SaaS ?",
          options: ["Un très petit ordinateur", "Un petit logiciel en ligne sur abonnement qui résout un problème précis", "Un réseau social", "Un type de site gratuit"],
          correct: 1,
        },
        {
          question: "Que faire avant de coder un micro-SaaS ?",
          options: ["Acheter de la publicité", "Valider l'idée en parlant à des personnes de la cible", "Recruter une équipe", "Déposer un brevet"],
          correct: 1,
        },
        {
          question: "Faut-il cacher à ses clients qu'on utilise l'IA ?",
          options: ["Oui, toujours", "Non, c'est un argument de rapidité ; votre valeur est le résultat fiable", "Seulement si le client est jeune", "C'est interdit de l'utiliser"],
          correct: 1,
        },
      ],
    },
  ],
};
