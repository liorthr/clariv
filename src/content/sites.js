export default {
  id: "sites",
  title: "Sites internet rentables",
  tagline: "Créer, référencer et vendre des sites avec l'IA",
  description:
    "Créer un site professionnel en une journée, choisir son modèle de revenus (affiliation, publicité, prospects), écrire du contenu bien référencé sur Google, et vendre des sites aux entreprises locales.",
  icon: "Globe",
  color: "sky",
  level: "Débutant",
  lessons: [
    {
      id: "creer-site",
      title: "Créer un site en une journée avec l'IA",
      summary: "Choisir le bon outil et mettre en ligne un site propre et rapide",
      duration: 40,
      intro:
        "Il y a quelques années, créer un site demandait des semaines ou un développeur. Aujourd'hui, avec les bons outils, vous pouvez mettre en ligne un site professionnel en une journée. Le plus important n'est pas l'outil, mais la clarté : à qui s'adresse le site et quelle action le visiteur doit-il faire ?",
      toolUrl: "https://www.framer.com",
      sections: [
        {
          title: "Quel outil choisir ?",
          content:
            "CONSTRUCTEURS VISUELS AVEC IA (le plus simple)\n• Framer, Wix, Squarespace, Hostinger Website Builder : vous décrivez votre site, l'IA crée une première version, vous ajustez à la souris.\n→ Idéal pour un site vitrine, un portfolio ou une page de vente.\n\nWORDPRESS (le plus polyvalent)\n• Installé en un clic chez la plupart des hébergeurs.\n→ Idéal pour un blog, un site de contenu ou de l'affiliation, grâce à ses nombreuses extensions SEO.\n\nGÉNÉRATEURS DE CODE PAR IA (le plus flexible)\n• Lovable, Bolt, v0 : vous décrivez l'application, l'IA écrit le code.\n→ Idéal pour des sites sur mesure (voir le parcours Développer avec l'IA).\n\nBUDGET\nComptez environ 10 à 15 € par an pour un nom de domaine, et de 0 à 20 € par mois pour l'hébergement selon l'outil.",
          tips: "Pour un premier site, privilégiez la rapidité : un site en ligne imparfait vaut mieux qu'un site parfait jamais publié.",
        },
        {
          title: "La structure d'un site qui convertit",
          content:
            "Chaque page doit avoir UN objectif. Pour une page d'accueil :\n\n1. EN-TÊTE : une phrase qui dit ce que vous faites et pour qui (« Sites internet pour artisans à Lyon, livrés en 7 jours »).\n2. BOUTON D'ACTION visible tout de suite (« Demander un devis », « Télécharger le guide »).\n3. LES BÉNÉFICES (pas les caractéristiques) : ce que le visiteur y gagne.\n4. LA PREUVE : avis, exemples, chiffres réels, logos de clients.\n5. LES QUESTIONS FRÉQUENTES : levez les doutes.\n6. RAPPEL DU BOUTON D'ACTION en bas de page.\n\nAjoutez aussi les pages obligatoires : mentions légales, politique de confidentialité et, si vous vendez, conditions générales de vente.",
          tips: "Faites relire votre page d'accueil par l'IA avec ce prompt : 'Tu es un expert en conversion. Voici le texte de ma page. Que comprend un visiteur en 5 secondes ? Que dois-je améliorer ?'",
        },
        {
          title: "Rédiger les textes avec l'IA",
          content:
            "Prompt de départ :\n\n'Tu es un rédacteur web spécialisé en conversion. Rédige les textes de la page d'accueil d'un site pour [activité], qui s'adresse à [cible] à [lieu]. Objectif de la page : [action souhaitée]. Ton : [professionnel et chaleureux]. Sections : titre principal, sous-titre, 3 bénéfices, 3 étapes « comment ça marche », FAQ de 5 questions, appel à l'action final. Phrases courtes, pas de superlatifs vides.'\n\nRelisez et personnalisez : ajoutez des détails vrais (vos années d'expérience, une anecdote, des photos réelles). Les visiteurs sentent immédiatement les textes génériques.",
          tips: "Utilisez vos propres photos dès que possible : elles inspirent beaucoup plus confiance que des images de banque.",
        },
      ],
      practicalCase: {
        objective: "Mettre en ligne votre premier site",
        instructions:
          "1. Définissez en une phrase : pour qui est ce site et quelle action le visiteur doit faire.\n\n2. Choisissez votre outil (constructeur visuel recommandé pour débuter) et créez un compte.\n\n3. Générez les textes avec le prompt de la leçon et intégrez-les.\n\n4. Ajoutez mentions légales et politique de confidentialité (des générateurs gratuits existent, à adapter à votre situation).\n\n5. Publiez le site, même sur une adresse gratuite, et envoyez le lien à 3 personnes pour avoir leur avis.",
        deliverable: "Un site en ligne avec une page d'accueil structurée et les pages légales.",
      },
      quiz: [
        {
          question: "Quel outil est le plus adapté pour un blog ou un site d'affiliation ?",
          options: ["WordPress", "Un tableur", "Un logiciel de montage vidéo", "Aucun outil n'existe"],
          correct: 0,
        },
        {
          question: "Que doit contenir l'en-tête d'une page d'accueil ?",
          options: ["L'historique de l'entreprise", "Ce que vous faites et pour qui, en une phrase", "Une longue vidéo automatique", "Les mentions légales"],
          correct: 1,
        },
        {
          question: "Pourquoi parler de bénéfices plutôt que de caractéristiques ?",
          options: ["Parce que le visiteur veut savoir ce qu'il y gagne", "Pour allonger le texte", "Ça n'a pas d'importance", "Pour le référencement uniquement"],
          correct: 0,
        },
      ],
    },
    {
      id: "modeles-site",
      title: "Les modèles de revenus d'un site",
      summary: "Affiliation, publicité, génération de prospects et vente : lequel choisir ?",
      duration: 30,
      intro:
        "Un site internet peut rapporter de quatre grandes façons. Chacune demande un type de site et un volume de visiteurs différent. Choisir le bon modèle dès le départ vous évitera de construire un site qui attire du monde… sans jamais rien rapporter.",
      toolUrl: "https://www.perplexity.ai",
      sections: [
        {
          title: "Affiliation et publicité",
          content:
            "L'AFFILIATION\nVous publiez des comparatifs, tests et guides d'achat (« Les 5 meilleurs aspirateurs robots en 2025 ») avec des liens affiliés. Vous touchez une commission sur les ventes générées.\n• Fonctionne avec un trafic modéré si les visiteurs ont une intention d'achat.\n• Commissions typiques : de 1 à 10 % pour des produits physiques, souvent 20 à 50 % pour des logiciels.\n\nLA PUBLICITÉ (Google AdSense, régies spécialisées)\nVous êtes payé selon le nombre de visiteurs qui voient ou cliquent les annonces.\n• Demande beaucoup de trafic pour être significative.\n• Fonctionne bien avec des sujets populaires (recettes, voyage, bricolage).",
          tips: "Les pages les plus rentables en affiliation répondent à une question d'achat précise : « meilleur X pour Y », « X ou Y », « avis sur X ».",
        },
        {
          title: "Génération de prospects et vente directe",
          content:
            "LA GÉNÉRATION DE PROSPECTS (lead generation)\nVotre site attire des demandes de devis dans un domaine (rénovation, déménagement, assurance…) et vous revendez ces contacts à des professionnels, ou vous louez le site à une entreprise locale.\n• Très rentable avec peu de trafic si le secteur a de fortes marges.\n• Demande de bien respecter le RGPD (consentement clair des personnes).\n\nLA VENTE DIRECTE\nVotre site vend vos propres services ou produits (voir les parcours Freelance et Produits digitaux). C'est le modèle qui rapporte le plus par visiteur.",
          tips: "Un site local bien positionné sur « plombier + ville » peut se louer chaque mois à un artisan. C'est un modèle discret mais très efficace.",
        },
        {
          title: "Trouver une niche de site rentable",
          content:
            "Les bons critères :\n\n1. UNE INTENTION D'ACHAT : les gens cherchent à acheter ou à contacter quelqu'un.\n2. UNE CONCURRENCE ABORDABLE : les premiers résultats Google ne sont pas tous de très gros sites.\n3. DES MOTS-CLÉS NOMBREUX : vous pourrez écrire 30 à 100 articles sur le sujet.\n4. UNE MONÉTISATION ÉVIDENTE : des produits à recommander ou des pros à qui vendre des contacts.\n\nOutils pour évaluer : la barre de recherche Google (suggestions), Google Trends, et les outils de mots-clés (Ubersuggest, Semrush ou Ahrefs en version d'essai).",
          tips: "Tapez votre sujet dans Google suivi de chaque lettre de l'alphabet (« robot cuisine a… », « robot cuisine b… ») : les suggestions sont des idées d'articles gratuites.",
        },
      ],
      practicalCase: {
        objective: "Choisir le modèle et la niche de votre site",
        instructions:
          "1. Listez 5 niches possibles.\n\n2. Pour chacune, demandez à Perplexity : 'Quels sont les principaux sites francophones sur [niche] ? Comment gagnent-ils de l'argent ?'\n\n3. Vérifiez dans Google la concurrence sur 3 recherches typiques de chaque niche.\n\n4. Demandez à ChatGPT : 'Pour un site sur [niche], liste 40 idées d'articles classées par intention (information, comparaison, achat).'\n\n5. Choisissez votre niche et votre modèle principal.",
        deliverable: "Votre niche, votre modèle de revenus et une liste de 40 idées d'articles.",
      },
      quiz: [
        {
          question: "Quel modèle demande le plus de trafic pour être significatif ?",
          options: ["La publicité", "La vente directe", "La génération de prospects", "La location de site"],
          correct: 0,
        },
        {
          question: "Quel type de page est le plus rentable en affiliation ?",
          options: ["Une page « À propos »", "Une page qui répond à une question d'achat précise", "Une page d'actualités générales", "Les mentions légales"],
          correct: 1,
        },
        {
          question: "Quelle règle faut-il respecter en collectant des contacts ?",
          options: ["Aucune", "Le RGPD, avec un consentement clair", "Uniquement les collecter le week-end", "Les publier en ligne"],
          correct: 1,
        },
      ],
    },
    {
      id: "seo",
      title: "Rédaction et référencement Google avec l'IA",
      summary: "Écrire des contenus utiles qui se positionnent durablement",
      duration: 40,
      intro:
        "Le référencement naturel (SEO) permet d'obtenir des visiteurs gratuitement, mois après mois. L'IA permet d'écrire beaucoup plus vite, mais Google pénalise les contenus produits en masse sans valeur. La clé : utiliser l'IA comme assistant, pas comme remplaçant.",
      toolUrl: "https://search.google.com/search-console",
      sections: [
        {
          title: "Ce que Google récompense",
          content:
            "Google cherche à afficher le contenu le plus utile pour chaque recherche. Ses consignes insistent sur ce qu'on appelle l'E-E-A-T : l'Expérience, l'Expertise, l'Autorité et la Fiabilité.\n\nCONCRÈTEMENT\n• Répondez vraiment à la question posée, dès le début de l'article.\n• Apportez quelque chose de nouveau : un test réel, une photo, un avis personnel, un tableau comparatif.\n• Montrez qui écrit (une page auteur, une expérience réelle).\n• Mettez à jour vos articles importants.\n\nGoogle n'interdit pas les contenus aidés par l'IA, mais il pénalise les contenus créés principalement pour manipuler le classement, sans valeur pour le lecteur.",
          tips: "Pour chaque article, demandez-vous : « Qu'est-ce que mon article apporte que les 3 premiers résultats n'ont pas ? »",
        },
        {
          title: "La méthode de rédaction assistée",
          content:
            "1. RECHERCHE : demandez à Perplexity les questions que se posent les gens sur le sujet, avec sources.\n2. PLAN : demandez à l'IA un plan détaillé (H2, H3) qui couvre toutes ces questions. Ajustez-le.\n3. RÉDACTION PAR SECTIONS : faites rédiger section par section, en donnant vos notes, vos exemples et votre avis.\n4. AJOUT DE VALEUR : insérez vos photos, vos tests, un tableau récapitulatif, un encadré « mon avis ».\n5. VÉRIFICATION : contrôlez chaque chiffre et chaque affirmation. L'IA peut inventer des informations.\n6. OPTIMISATION : titre accrocheur avec le mot-clé, méta-description, liens vers vos autres articles.",
          tips: "Ne publiez jamais un texte d'IA sans l'avoir relu en entier : une seule erreur grossière fait perdre la confiance du lecteur… et de Google.",
        },
        {
          title: "Les bases techniques",
          content:
            "• UN MOT-CLÉ PRINCIPAL PAR PAGE, présent dans le titre, l'URL, le premier paragraphe et un intertitre.\n• DES URL COURTES : monsite.fr/meilleur-robot-cuisine\n• DES IMAGES LÉGÈRES avec un texte alternatif descriptif.\n• UN SITE RAPIDE ET ADAPTÉ AU MOBILE.\n• DES LIENS INTERNES entre vos articles sur des sujets proches.\n• GOOGLE SEARCH CONSOLE : inscrivez-y votre site (gratuit) pour suivre vos positions et signaler vos nouvelles pages.\n\nLe SEO prend du temps : comptez généralement plusieurs mois avant d'obtenir un trafic significatif. La régularité (1 à 3 articles par semaine) est votre meilleure alliée.",
          tips: "Regroupez vos articles par thèmes (« cocons ») : un article principal relié à 5 à 10 articles détaillés. Google comprend mieux votre expertise.",
        },
      ],
      practicalCase: {
        objective: "Publier votre premier article optimisé",
        instructions:
          "1. Choisissez dans votre liste un article avec une intention claire.\n\n2. Faites la recherche des questions avec Perplexity.\n\n3. Créez le plan avec l'IA et ajoutez au moins 2 éléments personnels (avis, photo, test, tableau).\n\n4. Rédigez section par section, relisez et vérifiez les informations.\n\n5. Publiez l'article, inscrivez votre site sur Google Search Console et demandez l'indexation de la page.",
        deliverable: "Un article publié, relu, optimisé, et votre site déclaré sur Google Search Console.",
      },
      quiz: [
        {
          question: "Que signifie le « E » d'Expérience dans E-E-A-T ?",
          options: ["L'âge du site", "Une expérience réelle et personnelle du sujet", "Le nombre de mots", "Le prix du nom de domaine"],
          correct: 1,
        },
        {
          question: "Google interdit-il tout contenu aidé par l'IA ?",
          options: ["Oui, toujours", "Non, il pénalise surtout les contenus sans valeur faits pour manipuler le classement", "Oui, sauf le week-end", "Il ne fait aucune différence entre les contenus"],
          correct: 1,
        },
        {
          question: "Pourquoi vérifier chaque chiffre donné par l'IA ?",
          options: ["Parce que l'IA peut inventer des informations", "Pour allonger le temps de travail", "Ce n'est pas utile", "Pour Google uniquement"],
          correct: 0,
        },
        {
          question: "À quoi sert Google Search Console ?",
          options: ["À créer des publicités", "À suivre ses positions et signaler ses pages à Google", "À héberger le site", "À écrire les articles"],
          correct: 1,
        },
      ],
    },
    {
      id: "vendre-sites",
      title: "Vendre des sites aux entreprises locales",
      summary: "Construire une offre, fixer ses prix et trouver ses premiers clients",
      duration: 40,
      intro:
        "Beaucoup de commerces, artisans et indépendants n'ont pas de site ou ont un site daté. Avec l'IA, vous pouvez en créer un de qualité en quelques heures. C'est l'une des façons les plus directes de transformer vos nouvelles compétences en revenus.",
      toolUrl: "https://www.google.com/maps",
      sections: [
        {
          title: "Construire une offre simple",
          content:
            "Les clients n'achètent pas « un site » : ils achètent plus d'appels, plus de réservations, une meilleure image.\n\nEXEMPLE D'OFFRE CLAIRE\n« Site vitrine pour artisans : 5 pages, adapté au mobile, fiche Google optimisée, livré en 7 jours. »\n\nPROPOSEZ 3 FORMULES\n• Essentiel : site 1 à 3 pages\n• Pro : site 5 pages + fiche Google + formulaire de contact\n• Premium : Pro + rédaction des textes + suivi mensuel\n\nAJOUTEZ UN ABONNEMENT MENSUEL\nHébergement, mises à jour, petites modifications : c'est ce qui crée des revenus récurrents.",
          tips: "Spécialisez-vous sur un métier (« sites pour coiffeurs », « sites pour restaurants ») : vous deviendrez plus rapide et plus crédible.",
        },
        {
          title: "Fixer ses prix",
          content:
            "Les prix en France varient énormément. Pour un indépendant qui débute, on observe souvent :\n• Site vitrine simple : de quelques centaines à 1 000 €\n• Site plus complet : de 1 000 à 3 000 €\n• Maintenance : de 20 à 80 € par mois\n\nPOUR FIXER VOS TARIFS\n1. Estimez le temps réel (échanges, création, corrections, mise en ligne).\n2. Fixez votre taux horaire cible (pensez aux charges sociales et aux impôts).\n3. Regardez les prix pratiqués dans votre ville.\n\nN'ayez pas peur de vos prix : un prix trop bas fait douter de la qualité.",
          tips: "Pour vos 2 ou 3 premiers clients, proposez un tarif de lancement en échange d'un avis et du droit de montrer le site dans votre portfolio.",
        },
        {
          title: "Trouver ses premiers clients",
          content:
            "1. GOOGLE MAPS : cherchez « [métier] + [ville] ». Repérez les entreprises sans site, avec un site très ancien ou non adapté au mobile.\n\n2. LA MAQUETTE OFFERTE : créez en 1 heure une maquette de page d'accueil pour une entreprise ciblée et montrez-la-lui. Voir son futur site est très convaincant.\n\n3. LE CONTACT\n• En personne pour les commerces (en dehors des heures de pointe)\n• Par téléphone ou email pour les artisans\n\nMESSAGE TYPE\n« Bonjour [prénom], j'ai vu que [entreprise] avait d'excellents avis sur Google mais pas de site adapté au mobile. J'ai préparé une proposition de page d'accueil pour vous, je peux vous l'envoyer ? »\n\n4. LE BOUCHE-À-OREILLE : chaque client satisfait connaît d'autres entrepreneurs.",
          tips: "Visez 10 contacts par semaine. La prospection est un jeu de volume : un « non » ne vous coûte rien.",
        },
      ],
      practicalCase: {
        objective: "Lancer votre offre et contacter vos 10 premiers prospects",
        instructions:
          "1. Choisissez votre métier cible et rédigez votre offre en 3 formules avec l'IA.\n\n2. Sur Google Maps, listez 20 entreprises de ce métier dans votre région : nom, site (oui / non / ancien), téléphone.\n\n3. Créez une maquette de page d'accueil pour 2 d'entre elles.\n\n4. Personnalisez le message type et contactez 10 entreprises.\n\n5. Notez chaque réponse dans un tableau de suivi.",
        deliverable: "Votre offre en 3 formules, une liste de 20 prospects et 10 premiers contacts réalisés.",
      },
      quiz: [
        {
          question: "Qu'achète réellement un artisan quand il achète un site ?",
          options: ["Du code", "Plus de clients, d'appels ou une meilleure image", "Un nom de domaine", "Des couleurs"],
          correct: 1,
        },
        {
          question: "Qu'est-ce qui crée des revenus récurrents ?",
          options: ["Un prix très bas", "Un abonnement de maintenance mensuel", "Changer de client chaque mois", "Les remises"],
          correct: 1,
        },
        {
          question: "Pourquoi créer une maquette avant de contacter un prospect ?",
          options: ["Pour le forcer à payer", "Parce que voir son futur site est très convaincant", "C'est obligatoire", "Pour la vendre à un autre"],
          correct: 1,
        },
      ],
    },
    {
      id: "mesurer",
      title: "Mesurer et améliorer son site",
      summary: "Statistiques, conversion et optimisation continue",
      duration: 25,
      intro:
        "Un site n'est jamais terminé. En mesurant ce que font vos visiteurs, vous pouvez doubler vos résultats sans attirer un seul visiteur de plus : il suffit d'améliorer ce qui bloque.",
      toolUrl: "https://analytics.google.com",
      sections: [
        {
          title: "Les outils de mesure",
          content:
            "• GOOGLE SEARCH CONSOLE : les recherches qui vous amènent des visiteurs, vos positions, les erreurs techniques.\n• UN OUTIL DE STATISTIQUES : Google Analytics (gratuit) ou des alternatives plus simples et respectueuses de la vie privée comme Plausible ou Matomo.\n• LES OUTILS INTÉGRÉS de votre constructeur de site, souvent suffisants au début.\n\nRappel : en Europe, les outils qui déposent des cookies de mesure demandent en général un bandeau de consentement. Renseignez-vous sur les règles de la CNIL.",
          tips: "Regardez vos statistiques une fois par semaine, pas tous les jours : les variations quotidiennes ne veulent rien dire.",
        },
        {
          title: "Les indicateurs qui comptent",
          content:
            "1. LES VISITEURS ET LEUR PROVENANCE : Google, réseaux sociaux, accès direct ?\n2. LES PAGES LES PLUS VUES : ce qui intéresse vraiment votre public.\n3. LE TAUX DE CONVERSION : la part des visiteurs qui font l'action voulue (formulaire, clic affilié, achat). C'est LE chiffre le plus important.\n4. LES IMPRESSIONS SANS CLICS (Search Console) : des pages qui apparaissent dans Google mais que personne ne clique → titre à améliorer.\n\nUn site avec 1 000 visiteurs et 3 % de conversion fait mieux qu'un site avec 3 000 visiteurs et 0,5 %.",
          tips: "Les pages en position 5 à 15 dans Google sont vos meilleures opportunités : quelques améliorations peuvent les faire passer en première page.",
        },
        {
          title: "Améliorer en continu",
          content:
            "Chaque mois, faites une seule amélioration et mesurez son effet :\n• Réécrire le titre d'une page qui a des impressions sans clics.\n• Rendre le bouton d'action plus visible ou plus clair.\n• Ajouter des avis clients près du formulaire.\n• Compléter un article qui stagne (nouvelles questions, tableau, mise à jour).\n• Accélérer le site (images plus légères).\n\nL'IA peut vous aider : donnez-lui le texte d'une page et ses statistiques, et demandez 5 hypothèses d'amélioration.",
          tips: "Gardez un journal des modifications (date + changement + résultat). Vous saurez exactement ce qui fonctionne sur votre site.",
        },
      ],
      practicalCase: {
        objective: "Mettre en place votre tableau de bord et votre première optimisation",
        instructions:
          "1. Installez un outil de statistiques sur votre site.\n\n2. Vérifiez que votre site est bien dans Google Search Console.\n\n3. Créez un tableau mensuel : visiteurs, sources, conversions, taux de conversion.\n\n4. Repérez une page à améliorer (impressions sans clics ou faible conversion).\n\n5. Demandez 5 hypothèses à l'IA, appliquez-en une et notez-la dans votre journal.",
        deliverable: "Statistiques installées, tableau de suivi créé et une première amélioration appliquée.",
      },
      quiz: [
        {
          question: "Quel est l'indicateur le plus important d'un site ?",
          options: ["Le nombre de couleurs", "Le taux de conversion", "Le nombre de pages", "L'âge du site"],
          correct: 1,
        },
        {
          question: "Une page avec beaucoup d'impressions mais peu de clics dans Google doit…",
          options: ["Être supprimée", "Avoir un titre plus attractif", "Être cachée", "Être dupliquée"],
          correct: 1,
        },
        {
          question: "À quelle fréquence regarder ses statistiques ?",
          options: ["Toutes les heures", "Une fois par semaine environ", "Une fois par an", "Jamais"],
          correct: 1,
        },
      ],
    },
  ],
};
