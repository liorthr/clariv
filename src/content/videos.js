export default {
  id: "videos",
  title: "Vidéos monétisables",
  tagline: "YouTube, TikTok, Reels : créer et monétiser avec l'IA",
  description:
    "Choisir une niche rentable, écrire des scripts captivants, produire voix, visuels et montage avec l'IA, puis monétiser votre audience (publicité, affiliation, partenariats, produits).",
  icon: "Video",
  color: "rose",
  level: "Débutant à intermédiaire",
  lessons: [
    {
      id: "niche-plateforme",
      title: "Choisir sa niche et sa plateforme",
      summary: "Trouver un sujet qui attire une audience ET qui se monétise",
      duration: 30,
      intro:
        "Le succès d'une chaîne se joue avant même la première vidéo : dans le choix du sujet (la niche) et de la plateforme. Une bonne niche combine trois éléments : un public qui cherche ce contenu, des annonceurs prêts à payer pour toucher ce public, et un sujet que vous pouvez traiter pendant des mois.",
      toolUrl: "https://www.perplexity.ai",
      sections: [
        {
          title: "Les niches qui rapportent le plus",
          content:
            "La publicité ne paie pas la même chose selon le sujet. Les annonceurs paient plus cher pour toucher des personnes qui ont un pouvoir d'achat ou une décision financière à prendre.\n\nNICHES À FORTE VALEUR PUBLICITAIRE\n• Finances personnelles, épargne, investissement\n• Logiciels, outils numériques, IA\n• Immobilier, entrepreneuriat\n• Santé et bien-être (attention aux règles strictes)\n\nNICHES À FORTE AUDIENCE\n• Divertissement, histoires, faits étonnants\n• Cuisine, voyage, bricolage\n• Développement personnel\n\nLe compromis idéal : un sujet qui vous intéresse vraiment, dans une niche où l'on peut vendre quelque chose (un produit, une affiliation, un service).",
          tips: "Cherchez « [votre sujet] » sur YouTube et regardez les chaînes de moins de 10 000 abonnés qui font de grosses vues : c'est le signe d'une demande non satisfaite.",
        },
        {
          title: "Format long ou format court ?",
          content:
            "VIDÉOS LONGUES (YouTube, 8 à 20 min)\n+ Meilleure rémunération publicitaire\n+ Audience plus fidèle, plus de confiance pour vendre\n– Plus long à produire\n\nVIDÉOS COURTES (TikTok, Reels, Shorts, moins de 60–90 s)\n+ Croissance rapide, production légère\n+ Idéal pour tester des sujets\n– Rémunération directe plus faible\n\nLA STRATÉGIE GAGNANTE\nUtilisez les vidéos courtes pour attirer l'attention et tester les sujets, et les vidéos longues (ou une offre) pour monétiser. Une même idée peut être déclinée dans les deux formats.",
          tips: "Débutez avec un seul format pendant 30 jours. Ajoutez le second quand votre rythme de publication est stable.",
        },
        {
          title: "Chaîne « face caméra » ou « sans visage » ?",
          content:
            "Les chaînes sans visage (voix off + images, animations, captures d'écran) sont devenues très populaires grâce à l'IA. Elles permettent de rester anonyme et de produire plus vite.\n\nMais attention : YouTube ne monétise pas les contenus produits en masse, répétitifs ou à faible valeur ajoutée. Une chaîne sans visage doit apporter une vraie valeur : recherche, angle original, script travaillé, montage soigné.\n\nLa présence face caméra, même ponctuelle, crée plus de confiance et facilite la vente de produits ou de services par la suite.",
          tips: "Testez une approche hybride : voix off et visuels pour la majorité des vidéos, et une courte intervention face caméra en introduction.",
        },
      ],
      practicalCase: {
        objective: "Valider une niche avec des données réelles",
        instructions:
          "1. Listez 5 sujets qui vous intéressent.\n\n2. Pour chacun, demandez à Perplexity : 'Quelles sont les chaînes YouTube francophones qui parlent de [sujet] ? Donne leur nombre d'abonnés approximatif et les types de vidéos qui fonctionnent le mieux.'\n\n3. Sur YouTube, tapez chaque sujet et notez les vidéos de petites chaînes qui ont beaucoup de vues.\n\n4. Demandez à ChatGPT : 'Pour la niche [sujet], liste 5 façons de monétiser une audience (affiliation, produits, services) avec des exemples concrets.'\n\n5. Choisissez la niche qui a le meilleur équilibre intérêt / demande / monétisation.",
        deliverable: "Votre niche choisie, votre plateforme de départ et 3 chaînes de référence à étudier.",
      },
      quiz: [
        {
          question: "Pourquoi certaines niches rapportent-elles plus en publicité ?",
          options: [
            "Parce que les vidéos sont plus longues",
            "Parce que les annonceurs paient plus pour toucher ce public",
            "Parce que YouTube les préfère",
            "C'est aléatoire",
          ],
          correct: 1,
        },
        {
          question: "Quelle est la stratégie recommandée entre formats courts et longs ?",
          options: [
            "Uniquement les formats longs",
            "Uniquement les formats courts",
            "Les courts pour attirer et tester, les longs ou une offre pour monétiser",
            "Publier les mêmes vidéos partout sans adaptation",
          ],
          correct: 2,
        },
        {
          question: "Quel risque pour une chaîne sans visage produite en masse ?",
          options: ["Aucun", "Ne pas être monétisée car jugée répétitive ou à faible valeur", "Être trop populaire", "Payer des impôts"],
          correct: 1,
        },
      ],
    },
    {
      id: "scripts",
      title: "Écrire des scripts qui retiennent l'attention",
      summary: "Accroche, structure et rythme : la méthode pour des vidéos regardées jusqu'au bout",
      duration: 35,
      intro:
        "Une vidéo est d'abord un texte. Les algorithmes mettent en avant les vidéos que les gens regardent longtemps : votre script doit donc capter l'attention dans les premières secondes et la garder jusqu'à la fin. L'IA est un excellent partenaire d'écriture, à condition de bien la guider.",
      toolUrl: "https://claude.ai",
      sections: [
        {
          title: "L'accroche : les 3 premières secondes",
          content:
            "Sur les formats courts, la majorité des spectateurs décident en 1 à 3 secondes s'ils restent. Sur YouTube, les 30 premières secondes sont décisives.\n\n5 TYPES D'ACCROCHES QUI FONCTIONNENT\n1. La promesse : « Voici comment j'ai créé un site en 2 heures avec l'IA. »\n2. La question : « Pourquoi 90 % des débutants abandonnent leur chaîne ? »\n3. Le contre-pied : « Arrêtez de publier tous les jours. »\n4. Le résultat d'abord : montrer le résultat final, puis expliquer.\n5. L'histoire : « En janvier, je n'avais aucun abonné… »\n\nÉvitez les introductions du type « Bonjour à tous, aujourd'hui on va parler de… » : elles font fuir.",
          tips: "Écrivez 10 accroches différentes pour chaque vidéo et gardez la meilleure. L'IA est parfaite pour cet exercice.",
        },
        {
          title: "La structure d'un bon script",
          content:
            "FORMAT COURT (30 à 60 s)\n• Accroche (3 s)\n• Le problème ou le contexte (5–10 s)\n• 3 points clés rapides (30–40 s)\n• Conclusion + appel à l'action (5 s)\n\nFORMAT LONG (8 à 15 min)\n• Accroche + promesse de la vidéo (30 s)\n• Pourquoi c'est important (1 min)\n• Le contenu en 3 à 5 parties, chacune avec un mini-suspense (« et le point 3 est celui que personne ne fait »)\n• Récapitulatif\n• Appel à l'action (s'abonner, lien en description, vidéo suivante)\n\nLe rythme est essentiel : une idée par phrase, des phrases courtes, un changement visuel toutes les 3 à 5 secondes.",
          tips: "Lisez votre script à voix haute. Si vous butez sur une phrase, raccourcissez-la.",
        },
        {
          title: "Le prompt pour écrire avec l'IA",
          content:
            "Voici un prompt complet à adapter :\n\n'Tu es un scénariste spécialisé dans les vidéos [YouTube / TikTok] sur [niche]. Écris un script de [durée] pour une vidéo intitulée « [titre] ».\nCible : [qui regarde, ce qu'il veut].\nTon : [simple, dynamique, bienveillant].\nStructure : accroche forte en 1 phrase, 3 parties avec un exemple concret chacune, conclusion avec appel à l'action vers [objectif].\nContraintes : phrases courtes, vocabulaire simple, pas de jargon, indique entre crochets les idées de visuels.'\n\nEnsuite, itérez : « Rends l'accroche plus intrigante », « Ajoute une anecdote », « Raccourcis de 20 % ».",
          tips: "Ajoutez toujours votre touche personnelle (avis, expérience, exemple vécu). C'est ce qui différencie votre vidéo des milliers de contenus générés.",
        },
      ],
      practicalCase: {
        objective: "Écrire vos 3 premiers scripts",
        instructions:
          "1. Demandez à ChatGPT ou Claude : 'Propose 20 idées de vidéos pour ma niche [niche], classées par potentiel de vues.'\n\n2. Sélectionnez 3 idées.\n\n3. Pour chacune, générez 10 accroches et choisissez la meilleure.\n\n4. Utilisez le prompt de la leçon pour écrire le script complet.\n\n5. Lisez chaque script à voix haute, chronométrez-le et ajustez.",
        deliverable: "3 scripts finalisés, chronométrés, avec les indications de visuels.",
      },
      quiz: [
        {
          question: "Combien de temps a-t-on environ pour capter l'attention sur une vidéo courte ?",
          options: ["1 à 3 secondes", "30 secondes", "1 minute", "Le temps ne compte pas"],
          correct: 0,
        },
        {
          question: "Quelle introduction est à éviter ?",
          options: ["Une question intrigante", "Montrer le résultat d'abord", "« Bonjour à tous, aujourd'hui on va parler de… »", "Une courte histoire"],
          correct: 2,
        },
        {
          question: "Qu'est-ce qui différencie votre vidéo des contenus générés en masse ?",
          options: ["La longueur", "Votre touche personnelle : avis, expérience, exemples", "Le nombre de hashtags", "La musique"],
          correct: 1,
        },
        {
          question: "À quelle fréquence faut-il changer de visuel dans une vidéo dynamique ?",
          options: ["Toutes les 3 à 5 secondes environ", "Toutes les minutes", "Jamais", "Une seule fois au milieu"],
          correct: 0,
        },
      ],
    },
    {
      id: "production",
      title: "Voix, visuels et montage avec l'IA",
      summary: "Produire une vidéo de qualité professionnelle avec des outils simples",
      duration: 40,
      intro:
        "Vous avez votre script : place à la production. Bonne nouvelle, il n'est plus nécessaire d'avoir un studio. Une voix de qualité, des visuels adaptés et un montage rythmé suffisent, et l'IA peut vous aider à chaque étape.",
      toolUrl: "https://www.capcut.com",
      sections: [
        {
          title: "La voix",
          content:
            "OPTION 1 — VOTRE PROPRE VOIX\nUn simple micro-cravate (20 à 40 €) branché sur votre téléphone donne un résultat très correct. Enregistrez dans une pièce avec des tissus (rideaux, canapé) pour éviter l'écho.\n\nOPTION 2 — UNE VOIX DE SYNTHÈSE\nDes outils comme ElevenLabs génèrent des voix très naturelles en français. Vérifiez toujours les conditions d'utilisation commerciale de l'offre choisie.\n\nÀ RETENIR\n• Le son compte plus que l'image : un son mauvais fait fuir plus vite qu'une image moyenne.\n• Ne clonez jamais la voix d'une autre personne sans son accord écrit.",
          tips: "CapCut et d'autres outils proposent une fonction de réduction de bruit en un clic : utilisez-la systématiquement.",
        },
        {
          title: "Les visuels",
          content:
            "• SÉQUENCES LIBRES DE DROITS : Pexels, Pixabay, et les bibliothèques intégrées à Canva ou CapCut.\n• IMAGES GÉNÉRÉES PAR IA : Midjourney, DALL·E (dans ChatGPT), Ideogram, ou le générateur d'images de Canva.\n• CAPTURES D'ÉCRAN ET DÉMONSTRATIONS : idéales pour les tutoriels.\n• VIDÉOS GÉNÉRÉES PAR IA : de plus en plus réalistes, à utiliser avec parcimonie.\n\nRÈGLE IMPORTANTE\nYouTube et TikTok demandent de signaler les contenus réalistes générés ou modifiés par IA qui pourraient être pris pour de vraies scènes. N'utilisez jamais l'image d'une personne réelle (célébrité ou non) sans autorisation.",
          tips: "Créez une identité visuelle cohérente (2 couleurs, 1 police, même style de sous-titres) : votre chaîne sera reconnaissable en une seconde.",
        },
        {
          title: "Le montage",
          content:
            "CapCut (gratuit, sur ordinateur et mobile) suffit largement pour débuter.\n\nLES 5 ÉTAPES D'UN MONTAGE EFFICACE\n1. Importez la voix et coupez les silences et hésitations.\n2. Placez les visuels en suivant les indications de votre script.\n3. Ajoutez les sous-titres automatiques (beaucoup regardent sans le son) et corrigez-les.\n4. Ajoutez une musique de fond discrète (libre de droits).\n5. Exportez au bon format : 9:16 vertical pour TikTok/Reels/Shorts, 16:9 horizontal pour YouTube.\n\nLa miniature (YouTube) est aussi importante que la vidéo : un visage expressif ou un objet clair, 3 à 5 mots maximum, un fort contraste.",
          tips: "Créez des modèles de montage (intro, style de sous-titres, outro) pour diviser votre temps de production par deux à partir de la 5e vidéo.",
        },
      ],
      practicalCase: {
        objective: "Produire et exporter votre première vidéo",
        instructions:
          "1. Enregistrez la voix de votre premier script (ou générez-la avec un outil de synthèse vocale).\n\n2. Rassemblez 10 à 20 visuels correspondant aux indications du script.\n\n3. Montez la vidéo dans CapCut : voix, visuels, sous-titres, musique.\n\n4. Si c'est pour YouTube, créez une miniature dans Canva.\n\n5. Regardez la vidéo en entier sur votre téléphone : notez tout moment où vous auriez envie de zapper, et corrigez-le.",
        deliverable: "Une vidéo terminée, exportée au bon format, prête à être publiée.",
      },
      quiz: [
        {
          question: "Qu'est-ce qui fait fuir le plus vite un spectateur ?",
          options: ["Une image moyenne", "Un mauvais son", "Une musique discrète", "Des sous-titres"],
          correct: 1,
        },
        {
          question: "Que faut-il faire pour un contenu réaliste généré par IA ?",
          options: ["Le cacher", "Le signaler selon les règles de la plateforme", "Ne rien faire", "Le publier uniquement la nuit"],
          correct: 1,
        },
        {
          question: "Quel format pour TikTok, Reels et Shorts ?",
          options: ["16:9 horizontal", "9:16 vertical", "Carré 1:1", "Peu importe"],
          correct: 1,
        },
        {
          question: "Pourquoi ajouter des sous-titres ?",
          options: ["Pour faire joli uniquement", "Parce que beaucoup de personnes regardent sans le son", "C'est obligatoire légalement", "Pour allonger la vidéo"],
          correct: 1,
        },
      ],
    },
    {
      id: "publier-analyser",
      title: "Publier, optimiser et analyser",
      summary: "Titres, descriptions, régularité et lecture des statistiques",
      duration: 30,
      intro:
        "Une bonne vidéo mal publiée passe inaperçue. Le titre, la miniature, la description et la régularité comptent autant que le contenu. Puis viennent les statistiques : elles vous disent exactement quoi améliorer.",
      toolUrl: "https://studio.youtube.com",
      sections: [
        {
          title: "Titre, description et mots-clés",
          content:
            "LE TITRE\n• Moins de 60 caractères pour qu'il ne soit pas coupé.\n• Le mot-clé principal au début.\n• Une promesse claire ou une curiosité : « J'ai testé 5 IA pour créer un site (la 3e m'a bluffé) ».\n\nLA DESCRIPTION (YouTube)\n• 2 premières lignes : résumé avec le mot-clé (elles apparaissent dans les résultats).\n• Ensuite : chapitres horodatés, liens utiles (affiliation, produits), réseaux.\n\nSUR TIKTOK / REELS\n• Une légende courte qui donne envie de regarder jusqu'au bout.\n• 3 à 5 hashtags pertinents, pas 30.",
          tips: "Demandez à l'IA 15 propositions de titres, puis choisissez celui sur lequel vous cliqueriez vous-même.",
        },
        {
          title: "La régularité bat la perfection",
          content:
            "Les algorithmes favorisent les créateurs réguliers, et votre public prend l'habitude de vous retrouver.\n\nRYTHMES RÉALISTES\n• Formats courts : 3 à 5 vidéos par semaine.\n• Formats longs : 1 vidéo par semaine ou toutes les deux semaines.\n\nLA MÉTHODE DU « BATCH »\nRegroupez les tâches : un créneau pour écrire 4 scripts, un créneau pour enregistrer, un pour monter. Programmez ensuite la publication à l'avance (YouTube Studio, TikTok et Meta Business Suite le permettent).",
          tips: "Gardez toujours 2 à 3 vidéos d'avance : vous ne casserez jamais votre rythme en cas d'imprévu.",
        },
        {
          title: "Lire ses statistiques",
          content:
            "Trois indicateurs suffisent pour progresser :\n\n1. LE TAUX DE CLIC (CTR) sur YouTube : la part des personnes qui cliquent après avoir vu la miniature. S'il est faible → retravaillez titre et miniature.\n\n2. LA RÉTENTION : jusqu'où les gens regardent. Une chute brutale au début → accroche à revoir. Une chute au milieu → passage trop long.\n\n3. LES ABONNÉS GAGNÉS PAR VIDÉO : quelles vidéos convertissent les spectateurs en fans ? Faites-en plus.\n\nComparez chaque vidéo à votre propre moyenne, pas aux chaînes géantes.",
          tips: "Après 10 vidéos, demandez à l'IA d'analyser un tableau de vos statistiques (titre, vues, rétention, CTR) et de dégager des tendances.",
        },
      ],
      practicalCase: {
        objective: "Publier vos 3 premières vidéos et mettre en place votre routine",
        instructions:
          "1. Pour chaque vidéo, générez 15 titres et choisissez le meilleur.\n\n2. Rédigez la description (ou la légende) avec le mot-clé au début.\n\n3. Programmez les 3 publications sur 1 à 2 semaines.\n\n4. Créez un tableau de suivi : date, titre, vues à 7 jours, rétention moyenne, abonnés gagnés.\n\n5. Fixez votre rythme de publication et bloquez vos créneaux de « batch » dans votre agenda.",
        deliverable: "3 vidéos publiées ou programmées et votre tableau de suivi prêt.",
      },
      quiz: [
        {
          question: "Un taux de clic faible indique qu'il faut retravailler…",
          options: ["La musique", "Le titre et la miniature", "La durée", "Les sous-titres"],
          correct: 1,
        },
        {
          question: "Combien de hashtags utiliser sur TikTok ou Reels ?",
          options: ["Aucun", "3 à 5 pertinents", "Au moins 30", "Uniquement des hashtags populaires sans rapport"],
          correct: 1,
        },
        {
          question: "Qu'est-ce que la méthode du « batch » ?",
          options: ["Publier tout le même jour", "Regrouper les tâches similaires pour produire plus efficacement", "Acheter des vues", "Supprimer les vidéos qui marchent mal"],
          correct: 1,
        },
      ],
    },
    {
      id: "monetiser",
      title: "Monétiser son audience",
      summary: "Publicité, affiliation, partenariats et produits : les 4 sources de revenus",
      duration: 35,
      intro:
        "La publicité n'est qu'une des façons de gagner de l'argent avec des vidéos — et rarement la plus rentable. Les créateurs qui vivent de leur contenu combinent plusieurs sources de revenus. Vous pouvez en activer certaines dès vos premiers abonnés.",
      toolUrl: "https://www.youtube.com/howyoutubeworks/",
      sections: [
        {
          title: "1. Les programmes de rémunération des plateformes",
          content:
            "YOUTUBE (Programme Partenaire)\nAu moment de la rédaction, il faut notamment 1 000 abonnés et 4 000 heures de visionnage publiques sur 12 mois, ou 1 000 abonnés et 10 millions de vues de Shorts sur 90 jours, pour partager les revenus publicitaires. Un premier palier (avec des seuils plus bas) donne accès aux fonctionnalités de soutien des fans.\n\nTIKTOK (Creator Rewards)\nRéservé aux comptes de créateurs majeurs avec un nombre minimum d'abonnés et de vues récentes, et rémunère surtout les vidéos de plus d'une minute.\n\nCes conditions changent régulièrement : vérifiez toujours les pages officielles de chaque plateforme.",
          tips: "N'attendez pas d'être éligible pour gagner de l'argent : les sources suivantes fonctionnent dès les premières centaines d'abonnés engagés.",
        },
        {
          title: "2. L'affiliation et 3. les partenariats",
          content:
            "L'AFFILIATION\nVous recommandez un produit avec un lien personnalisé et touchez une commission sur chaque vente. Exemples : programme Amazon Partenaires, programmes d'affiliation des logiciels (beaucoup d'outils IA en proposent), plateformes comme Awin ou Impact.\n→ Ne recommandez que ce que vous avez testé, et mentionnez clairement le lien affilié.\n\nLES PARTENARIATS (sponsoring)\nUne marque vous paie pour présenter son produit. Possible dès quelques milliers d'abonnés dans une niche précise.\n→ En France, la loi impose d'indiquer clairement « Publicité » ou « Collaboration commerciale » sur ces contenus.",
          tips: "Créez un « media kit » d'une page (audience, statistiques, exemples de vidéos, tarifs) : vous paraîtrez professionnel face aux marques.",
        },
        {
          title: "4. Vos propres produits et services",
          content:
            "C'est souvent la source la plus rentable, car vous gardez toute la marge :\n\n• Un guide ou un ebook sur votre sujet (voir le parcours Produits digitaux)\n• Une formation ou un atelier en ligne\n• Du coaching ou un service (ex. : « je monte vos vidéos », « je gère votre chaîne »)\n• Une communauté payante\n\nVotre chaîne devient alors votre vitrine : chaque vidéo amène des personnes vers votre offre. Avec 1 000 abonnés vraiment intéressés, vendre un produit à 30 € à 2 % d'entre eux représente déjà 600 €.",
          tips: "Ajoutez un lien vers une page de capture d'emails (un guide gratuit en échange de l'email) : une liste email vous appartient, contrairement à vos abonnés.",
        },
      ],
      practicalCase: {
        objective: "Construire votre plan de monétisation",
        instructions:
          "1. Listez 5 produits ou outils que vous utilisez dans votre niche et vérifiez s'ils ont un programme d'affiliation.\n\n2. Inscrivez-vous à 2 programmes d'affiliation pertinents.\n\n3. Demandez à ChatGPT : 'Pour une chaîne sur [niche] avec un public de [description], propose 5 idées de produits digitaux ou de services que je pourrais vendre, avec un prix conseillé.'\n\n4. Ajoutez vos liens affiliés (avec la mention) dans la description de vos vidéos.\n\n5. Rédigez votre media kit d'une page avec l'aide de l'IA.",
        deliverable: "2 programmes d'affiliation actifs, 1 idée de produit validée et votre media kit.",
      },
      quiz: [
        {
          question: "Que faut-il faire lorsqu'une vidéo est sponsorisée par une marque, en France ?",
          options: ["Rien", "Indiquer clairement qu'il s'agit d'une publicité ou collaboration commerciale", "Le dire seulement si on vous le demande", "Le mettre en tout petit à la fin"],
          correct: 1,
        },
        {
          question: "Pourquoi construire une liste email ?",
          options: ["Parce qu'elle vous appartient, contrairement à vos abonnés", "C'est obligatoire", "Pour envoyer des spams", "Ça ne sert à rien"],
          correct: 0,
        },
        {
          question: "Quelle source de revenus est souvent la plus rentable ?",
          options: ["La publicité seule", "Vos propres produits et services", "Les dons", "Les concours"],
          correct: 1,
        },
        {
          question: "Où vérifier les conditions de monétisation à jour ?",
          options: ["Sur les pages officielles des plateformes", "Dans un vieux forum", "Ce n'est pas nécessaire", "Auprès d'un ami"],
          correct: 0,
        },
      ],
    },
  ],
};
