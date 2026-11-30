export default {
  id: "freelance",
  title: "Services IA & automatisation",
  tagline: "Vendre vos compétences IA aux entreprises",
  description:
    "Choisir un service à forte demande, automatiser des tâches avec Make, Zapier ou n8n, construire une offre et des tarifs, trouver vos premiers clients et vous structurer comme indépendant.",
  icon: "Briefcase",
  color: "violet",
  level: "Débutant à intermédiaire",
  lessons: [
    {
      id: "choisir-service",
      title: "Choisir son service",
      summary: "Les services IA que les entreprises achètent aujourd'hui",
      duration: 30,
      intro:
        "Les entreprises savent que l'IA peut leur faire gagner du temps, mais la plupart n'ont ni le temps ni les compétences pour l'utiliser. C'est votre opportunité : proposer un service clair, qui produit un résultat concret, en vous appuyant sur l'IA pour être rapide.",
      toolUrl: "https://chat.openai.com",
      sections: [
        {
          title: "Les services les plus demandés",
          content:
            "CRÉATION DE CONTENU\n• Rédaction d'articles de blog, newsletters, fiches produits\n• Gestion des réseaux sociaux (calendrier, posts, visuels)\n• Montage de vidéos courtes pour les entreprises\n\nVISUELS ET DESIGN\n• Visuels pour réseaux sociaux, présentations, supports commerciaux\n\nAUTOMATISATION ET OUTILS\n• Automatiser des tâches répétitives (devis, relances, saisie)\n• Créer un assistant IA (chatbot) qui répond aux questions fréquentes des clients\n• Mettre en place des outils (CRM, prise de rendez-vous)\n\nFORMATION ET ACCOMPAGNEMENT\n• Former les équipes d'une entreprise à l'utilisation de l'IA",
          tips: "Choisissez un service lié à votre expérience passée : un ancien commercial vendra mieux de l'automatisation de prospection, une ancienne assistante de direction de l'organisation administrative.",
        },
        {
          title: "Se spécialiser pour se démarquer",
          content:
            "« Je fais de la rédaction avec l'IA » : vous êtes un parmi des milliers.\n« J'écris les newsletters des agences immobilières pour qu'elles restent en contact avec leurs anciens clients » : vous êtes LE spécialiste.\n\nLA FORMULE\nJ'aide [cible précise] à [résultat concret] grâce à [votre service].\n\nAVANTAGES DE LA SPÉCIALISATION\n• Vos messages de prospection sont plus percutants.\n• Vous devenez plus rapide (mêmes problèmes, mêmes solutions).\n• Vous pouvez facturer plus cher.\n• Le bouche-à-oreille fonctionne mieux dans un même secteur.",
          tips: "Vous pouvez changer de spécialisation plus tard. L'important est d'en choisir une maintenant pour démarrer.",
        },
        {
          title: "Le test des 3 questions",
          content:
            "Avant de vous lancer, validez votre service :\n\n1. LES ENTREPRISES PAIENT-ELLES DÉJÀ POUR ÇA ?\nCherchez sur Malt, Codeur.com ou LinkedIn des freelances qui le proposent. S'il y en a, il y a un marché.\n\n2. LE RÉSULTAT EST-IL MESURABLE ?\nTemps gagné, clients obtenus, publications réalisées… Un résultat mesurable se vend plus facilement.\n\n3. POUVEZ-VOUS LE LIVRER BIEN, MAINTENANT ?\nFaites un test : réalisez le service pour vous-même ou pour un proche. Si le résultat est bon, vous êtes prêt.",
          tips: "Réalisez 2 projets « exemples » avant de prospecter : ils serviront de preuves dans votre portfolio.",
        },
      ],
      practicalCase: {
        objective: "Définir votre service et votre positionnement",
        instructions:
          "1. Listez vos expériences professionnelles et compétences.\n\n2. Demandez à ChatGPT : 'Voici mon parcours : [parcours]. Propose 5 services basés sur l'IA que je pourrais vendre à des entreprises, avec pour chacun la cible idéale et le résultat promis.'\n\n3. Vérifiez sur Malt et LinkedIn que ces services sont achetés.\n\n4. Choisissez un service et écrivez votre phrase : 'J'aide [cible] à [résultat] grâce à [service].'\n\n5. Réalisez un premier projet exemple.",
        deliverable: "Votre phrase de positionnement et un premier projet exemple pour votre portfolio.",
      },
      quiz: [
        {
          question: "Quel positionnement est le plus efficace ?",
          options: [
            "« Je fais de la rédaction avec l'IA »",
            "« J'écris les newsletters des agences immobilières pour garder le lien avec leurs anciens clients »",
            "« Je fais un peu de tout »",
            "« Je suis expert en tout »",
          ],
          correct: 1,
        },
        {
          question: "Comment vérifier qu'un service a un marché ?",
          options: ["Regarder si des freelances le proposent déjà sur Malt ou LinkedIn", "Demander à sa famille", "Deviner", "Attendre"],
          correct: 0,
        },
        {
          question: "Pourquoi réaliser des projets exemples avant de prospecter ?",
          options: ["Pour perdre du temps", "Pour avoir des preuves à montrer", "C'est obligatoire légalement", "Pour les vendre aux enchères"],
          correct: 1,
        },
      ],
    },
    {
      id: "automatisation",
      title: "Automatiser avec Make, Zapier ou n8n",
      summary: "Relier les outils entre eux et faire travailler l'IA à votre place",
      duration: 45,
      intro:
        "L'automatisation consiste à relier des applications pour qu'une action en déclenche d'autres, sans intervention humaine. Ajoutez-y l'IA et vous pouvez créer des systèmes qui trient des emails, rédigent des réponses ou préparent des devis. C'est l'un des services les plus recherchés par les entreprises.",
      toolUrl: "https://www.make.com",
      sections: [
        {
          title: "Le principe : déclencheur → actions",
          content:
            "Toute automatisation suit la même logique :\n\nDÉCLENCHEUR (quand…) → ACTIONS (alors…)\n\nEXEMPLES\n• Quand un formulaire est rempli sur le site → ajouter le contact dans un tableau → envoyer un email de bienvenue → prévenir le commercial sur son téléphone.\n• Quand un email arrive avec une facture → enregistrer la pièce jointe dans un dossier → ajouter une ligne dans le tableau de comptabilité.\n• Quand un avis Google est publié → l'IA rédige une proposition de réponse → elle est envoyée pour validation.\n\nLES OUTILS\n• Zapier : le plus simple, très nombreuses intégrations.\n• Make : visuel, plus puissant, souvent moins cher à volume égal.\n• n8n : très flexible, peut être auto-hébergé, plus technique.",
          tips: "Commencez par automatiser une tâche que vous faites vous-même chaque semaine : c'est le meilleur moyen d'apprendre.",
        },
        {
          title: "Ajouter l'IA dans une automatisation",
          content:
            "Les trois outils permettent d'ajouter une étape « IA » (OpenAI, Anthropic Claude, etc.) au milieu d'un scénario :\n\n• CLASSER : « Ce message est-il une demande de devis, une réclamation ou autre ? »\n• RÉSUMER : « Résume cet email en 3 lignes. »\n• EXTRAIRE : « Extrais le nom, le téléphone et le budget de ce message. »\n• RÉDIGER : « Rédige une réponse polie à cet avis client. »\n\nBONNES PRATIQUES\n• Gardez une validation humaine pour tout ce qui part chez un client, au moins au début.\n• Donnez des consignes très précises et des exemples à l'IA.\n• Prévoyez un cas « je ne sais pas » pour que l'IA n'invente pas.",
          tips: "L'utilisation des API d'IA est facturée à l'usage (souvent quelques centimes pour des centaines de messages courts). Surveillez la consommation au début.",
        },
        {
          title: "Construire son premier scénario",
          content:
            "EXEMPLE : TRAITER LES DEMANDES DE CONTACT\n1. Déclencheur : nouvelle réponse dans un formulaire (Google Forms, Tally, Typeform).\n2. IA : classer la demande et extraire les informations clés.\n3. Ajouter une ligne dans Google Sheets (ou un CRM).\n4. Selon la catégorie : envoyer un email de réponse adapté.\n5. Notifier le responsable (email, Slack, Telegram).\n\nTESTEZ chaque étape avec des données réelles, puis activez le scénario. Documentez-le (une capture et 5 lignes d'explication) : votre client devra pouvoir comprendre ce qui se passe.",
          tips: "Créez une petite bibliothèque de scénarios réutilisables : vous pourrez les adapter en quelques heures pour chaque nouveau client.",
        },
      ],
      practicalCase: {
        objective: "Créer votre première automatisation avec IA",
        instructions:
          "1. Créez un compte gratuit sur Make ou Zapier.\n\n2. Créez un formulaire simple (Tally ou Google Forms) : nom, email, message.\n\n3. Construisez le scénario : formulaire → IA (classer + résumer) → Google Sheets → email de notification.\n\n4. Testez avec 5 messages différents et vérifiez les résultats.\n\n5. Faites une capture du scénario et rédigez sa documentation pour votre portfolio.",
        deliverable: "Une automatisation fonctionnelle avec étape IA, documentée et testée.",
      },
      quiz: [
        {
          question: "Quelle est la logique de base de toute automatisation ?",
          options: ["Déclencheur → actions", "Actions → pause", "Email → impression", "Aucune logique"],
          correct: 0,
        },
        {
          question: "Que faut-il garder au début pour les messages envoyés aux clients ?",
          options: ["Une validation humaine", "Rien, tout automatiser", "Un délai de 3 mois", "Une signature manuscrite"],
          correct: 0,
        },
        {
          question: "Quel outil peut être auto-hébergé ?",
          options: ["n8n", "Google Sheets", "Gmail", "Canva"],
          correct: 0,
        },
      ],
    },
    {
      id: "offre-prix",
      title: "Construire son offre et fixer ses prix",
      summary: "Des offres packagées, claires, et des tarifs qui vous font vivre",
      duration: 30,
      intro:
        "Facturer à l'heure limite vos revenus et vous pénalise quand l'IA vous rend plus rapide. Les freelances qui réussissent vendent des offres « packagées » : un résultat défini, un délai, un prix fixe.",
      toolUrl: "https://chat.openai.com",
      sections: [
        {
          title: "L'offre packagée",
          content:
            "Une bonne offre répond à 5 questions :\n1. POUR QUI ? (« agences immobilières indépendantes »)\n2. QUEL RÉSULTAT ? (« une newsletter mensuelle qui génère des demandes d'estimation »)\n3. QU'EST-CE QUI EST INCLUS ? (« rédaction, mise en page, envoi, rapport mensuel »)\n4. EN COMBIEN DE TEMPS ? (« première newsletter envoyée sous 10 jours »)\n5. À QUEL PRIX ? (« 390 € par mois »)\n\nAJOUTEZ\n• Une offre d'entrée (audit, diagnostic, mini-projet) pour lever le risque.\n• Une offre récurrente (abonnement mensuel) pour la stabilité de vos revenus.",
          tips: "Donnez un nom à votre offre (« Pack Visibilité Locale ») : elle devient un produit concret, plus facile à vendre et à recommander.",
        },
        {
          title: "Calculer ses tarifs",
          content:
            "PARTEZ DE VOS BESOINS\n1. Revenu net souhaité par mois (ex. 2 000 €).\n2. Ajoutez les cotisations et impôts (en micro-entreprise, les cotisations sur les prestations de services représentent environ un quart du chiffre d'affaires ; vérifiez le taux en vigueur).\n3. Ajoutez vos frais (outils, matériel, assurance).\n4. Divisez par le nombre de jours réellement facturables (souvent 10 à 15 par mois au début : la prospection et l'administratif prennent du temps).\n\n→ Vous obtenez votre prix minimum par jour. Transformez-le ensuite en prix d'offres.\n\nCOMPAREZ avec les tarifs affichés sur Malt pour des profils similaires.",
          tips: "Annoncez vos prix avec assurance et sans vous excuser. Augmentez-les de 10 à 20 % à chaque fois que votre agenda est plein.",
        },
        {
          title: "Devis, contrat et conditions",
          content:
            "Pour chaque client :\n• UN DEVIS détaillé (ce qui est inclus, ce qui ne l'est pas, délais, prix, conditions de paiement).\n• UN ACOMPTE au démarrage (30 à 50 % est courant) : il protège votre travail.\n• UN NOMBRE DE RETOURS / CORRECTIONS défini (ex. 2 séries de corrections incluses).\n• DES CONDITIONS GÉNÉRALES : pénalités de retard, propriété des livrables, confidentialité.\n\nDes outils de facturation (souvent gratuits pour débuter) génèrent devis et factures conformes. Depuis les réformes récentes, la facturation électronique devient progressivement obligatoire entre entreprises en France : renseignez-vous sur le calendrier qui vous concerne.",
          tips: "Faites relire votre modèle de conditions générales par l'IA, puis idéalement par un professionnel. Un cadre clair évite 90 % des conflits.",
        },
      ],
      practicalCase: {
        objective: "Créer votre grille d'offres",
        instructions:
          "1. Calculez votre prix journalier minimum avec la méthode de la leçon.\n\n2. Demandez à ChatGPT : 'Pour mon service [service] destiné à [cible], crée 3 offres packagées : une offre d'entrée, une offre principale et une offre mensuelle récurrente. Pour chacune : nom, résultat, contenu, délai, prix conseillé.'\n\n3. Ajustez les prix selon votre calcul et le marché.\n\n4. Créez votre modèle de devis dans un outil de facturation.",
        deliverable: "3 offres nommées et chiffrées, et votre modèle de devis prêt.",
      },
      quiz: [
        {
          question: "Pourquoi éviter de facturer uniquement à l'heure avec l'IA ?",
          options: ["Parce que plus vous êtes rapide, moins vous gagnez", "C'est interdit", "Les clients préfèrent payer plus", "Ça n'a aucun impact"],
          correct: 0,
        },
        {
          question: "À quoi sert un acompte ?",
          options: ["À protéger votre travail en début de projet", "À offrir une réduction", "À payer les impôts du client", "À rien"],
          correct: 0,
        },
        {
          question: "Combien de jours facturables prévoir par mois au début ?",
          options: ["30", "Environ 10 à 15", "1", "25 minimum"],
          correct: 1,
        },
      ],
    },
    {
      id: "premiers-clients",
      title: "Trouver ses premiers clients",
      summary: "Plateformes, LinkedIn, prospection directe et réseau",
      duration: 40,
      intro:
        "Le talent ne suffit pas : il faut que les clients sachent que vous existez. Les premiers clients sont les plus difficiles à obtenir. Avec une méthode régulière, ils arrivent généralement en quelques semaines.",
      toolUrl: "https://www.linkedin.com",
      sections: [
        {
          title: "Les plateformes freelance",
          content:
            "Malt (très utilisé en France), Codeur.com, Fiverr, Upwork, ComeUp…\n\nPOUR UN PROFIL QUI CONVERTIT\n• Une photo professionnelle et souriante.\n• Un titre orienté résultat : « Automatisation & IA pour PME — gagnez 10 h par semaine ».\n• Une description centrée sur les problèmes du client, pas sur vous.\n• Un portfolio avec vos projets exemples.\n• Des tarifs cohérents avec vos offres.\n\nRÉPONDRE AUX MISSIONS\nPersonnalisez chaque réponse : reformulez le besoin, proposez une approche concrète, citez un exemple similaire. Les réponses génériques sont ignorées.",
          tips: "Répondez vite aux nouvelles missions : les premiers freelances à répondre avec une proposition personnalisée ont beaucoup plus de chances.",
        },
        {
          title: "LinkedIn et la prospection directe",
          content:
            "LINKEDIN\n• Optimisez votre profil : titre = votre phrase de positionnement.\n• Publiez 2 à 3 fois par semaine : conseils concrets, études de cas, coulisses.\n• Connectez-vous chaque semaine à 20 à 30 personnes de votre cible.\n\nLE MESSAGE DE PROSPECTION\nCourt, personnalisé, tourné vers le prospect :\n« Bonjour [prénom], j'ai vu que [observation précise sur leur entreprise]. J'aide [cible] à [résultat] — par exemple [cas concret]. Seriez-vous ouvert à un échange de 15 minutes pour voir si c'est pertinent pour vous ? »\n\nSuivez vos échanges dans un tableau et relancez une fois après une semaine.",
          tips: "Utilisez l'IA pour préparer chaque message (résumé de l'entreprise, idées de personnalisation), mais envoyez-les vous-même : l'automatisation massive de messages nuit à votre image et peut enfreindre les règles de LinkedIn.",
        },
        {
          title: "Votre réseau et le bouche-à-oreille",
          content:
            "Vos premiers clients sont souvent plus proches que vous ne le pensez :\n• Anciens employeurs et collègues\n• Commerçants et entreprises que vous fréquentez\n• Amis entrepreneurs, associations, clubs\n\nMESSAGE À VOTRE RÉSEAU\n« Je lance mon activité : j'aide [cible] à [résultat]. Si vous connaissez quelqu'un que ça pourrait intéresser, je serais ravi(e) que vous me le présentiez. »\n\nAPRÈS CHAQUE PROJET RÉUSSI\n• Demandez un avis écrit (et l'autorisation de le publier).\n• Demandez : « Connaissez-vous 1 ou 2 personnes qui pourraient avoir besoin du même service ? »",
          tips: "Fixez-vous un objectif d'activité, pas de résultat : « 10 nouvelles personnes contactées par semaine ». Les clients en sont la conséquence.",
        },
      ],
      practicalCase: {
        objective: "Lancer votre système de prospection",
        instructions:
          "1. Créez ou optimisez votre profil Malt (ou une autre plateforme) avec vos offres et votre portfolio.\n\n2. Optimisez votre profil LinkedIn avec votre phrase de positionnement.\n\n3. Envoyez le message d'annonce à au moins 20 personnes de votre réseau.\n\n4. Identifiez 20 prospects et envoyez 10 messages personnalisés cette semaine.\n\n5. Créez votre tableau de suivi (nom, date, réponse, relance).",
        deliverable: "Profils en ligne, 30 personnes contactées et votre tableau de suivi actif.",
      },
      quiz: [
        {
          question: "Qu'est-ce qu'un bon message de prospection ?",
          options: ["Un long texte sur vous", "Un message court, personnalisé et tourné vers le prospect", "Un message identique envoyé à 1 000 personnes", "Une pièce jointe sans texte"],
          correct: 1,
        },
        {
          question: "Que demander après un projet réussi ?",
          options: ["Rien", "Un avis et des recommandations", "Une remise", "Un nouveau devis immédiat"],
          correct: 1,
        },
        {
          question: "Quel objectif hebdomadaire est recommandé ?",
          options: ["Un objectif d'activité (personnes contactées)", "Devenir riche", "Aucun objectif", "Un objectif de likes"],
          correct: 0,
        },
      ],
    },
    {
      id: "structurer",
      title: "Livrer, fidéliser et se structurer",
      summary: "Satisfaire ses clients, créer des revenus récurrents et gérer son activité",
      duration: 30,
      intro:
        "Un client satisfait revient, recommande, et coûte bien moins cher qu'un nouveau client. Cette dernière leçon vous aide à livrer un travail irréprochable, à transformer vos missions en revenus récurrents et à gérer sereinement votre activité d'indépendant.",
      toolUrl: "https://www.autoentrepreneur.urssaf.fr",
      sections: [
        {
          title: "Une livraison professionnelle",
          content:
            "1. RÉUNION DE LANCEMENT : reformulez les objectifs, validez le planning et ce qui est attendu du client.\n2. POINTS D'ÉTAPE : un court message à chaque étape, même s'il n'y a rien de spécial. Le silence inquiète.\n3. CONTRÔLE QUALITÉ : relisez tout ce que l'IA a produit. Une erreur factuelle ou une faute visible coûte cher en confiance.\n4. LIVRAISON : présentez le résultat, expliquez comment l'utiliser, fournissez la documentation.\n5. BILAN : demandez un retour et proposez la suite.",
          tips: "Livrez légèrement avant la date promise : c'est l'un des moyens les plus simples de dépasser les attentes.",
        },
        {
          title: "Des revenus récurrents",
          content:
            "Les missions ponctuelles créent des revenus irréguliers. Proposez systématiquement une suite :\n\n• MAINTENANCE des automatisations ou outils créés\n• CONTENU MENSUEL (articles, newsletters, réseaux sociaux)\n• ACCOMPAGNEMENT : un appel par mois et des améliorations continues\n• RAPPORT MENSUEL de résultats\n\nAvec 5 clients en abonnement à 300 € par mois, vous disposez d'une base de 1 500 € de revenus mensuels réguliers, avant même de chercher de nouvelles missions.",
          tips: "Présentez l'abonnement dès le devis initial (« et pour la suite, 2 options ») plutôt qu'à la fin du projet.",
        },
        {
          title: "Le statut et la gestion",
          content:
            "LA MICRO-ENTREPRISE est le statut le plus simple pour démarrer en France :\n• Inscription gratuite en ligne sur le guichet officiel des formalités d'entreprises.\n• Déclaration du chiffre d'affaires mensuelle ou trimestrielle sur autoentrepreneur.urssaf.fr.\n• Comptabilité allégée : un livre des recettes et la conservation des factures.\n• Plafonds de chiffre d'affaires et seuils de TVA à surveiller (ils évoluent, vérifiez-les sur les sites officiels).\n\nÀ PRÉVOIR AUSSI\n• Un compte bancaire dédié à l'activité.\n• Une assurance responsabilité civile professionnelle (recommandée, voire obligatoire selon l'activité).\n• Une épargne de précaution pour les mois plus calmes.",
          tips: "Mettez de côté chaque mois le montant des cotisations sur un compte séparé, dès l'encaissement : vous ne serez jamais surpris.",
        },
      ],
      practicalCase: {
        objective: "Mettre en place votre cadre professionnel",
        instructions:
          "1. Créez votre checklist de livraison en 5 étapes (modèle réutilisable).\n\n2. Demandez à l'IA de vous aider à concevoir une offre d'abonnement mensuel pour votre service.\n\n3. Si ce n'est pas fait, renseignez-vous sur la création de votre micro-entreprise et listez les démarches.\n\n4. Ouvrez un tableau de suivi financier : factures émises, encaissements, cotisations à mettre de côté.",
        deliverable: "Checklist de livraison, offre d'abonnement et tableau de suivi financier.",
      },
      quiz: [
        {
          question: "Pourquoi faire des points d'étape réguliers avec le client ?",
          options: ["Parce que le silence inquiète", "Pour facturer plus", "C'est obligatoire légalement", "Pour retarder le projet"],
          correct: 0,
        },
        {
          question: "Quel est l'intérêt des abonnements mensuels ?",
          options: ["Des revenus plus réguliers", "Moins de clients satisfaits", "Plus d'administratif inutile", "Aucun"],
          correct: 0,
        },
        {
          question: "Où déclarer son chiffre d'affaires de micro-entrepreneur ?",
          options: ["Sur autoentrepreneur.urssaf.fr", "Sur Facebook", "À la mairie", "Nulle part"],
          correct: 0,
        },
      ],
    },
  ],
};
