export default {
  id: "ecommerce",
  title: "Produits digitaux & e-commerce",
  tagline: "Ebooks, modèles, print on demand : vendre en ligne sans stock",
  description:
    "Trouver un produit qui se vend, créer un ebook ou un modèle avec l'IA, choisir sa plateforme de vente, lancer une boutique de print on demand et attirer ses premiers acheteurs, en respectant les règles en France.",
  icon: "ShoppingBag",
  color: "amber",
  level: "Débutant",
  lessons: [
    {
      id: "trouver-produit",
      title: "Trouver un produit digital qui se vend",
      summary: "Ebooks, modèles, guides, formations : identifier une vraie demande",
      duration: 30,
      intro:
        "Un produit digital se crée une fois et se vend à l'infini, sans stock ni expédition. Mais la plupart échouent pour une raison simple : ils répondent à une envie du créateur, pas à un besoin des acheteurs. Cette leçon vous apprend à partir de la demande.",
      toolUrl: "https://www.etsy.com",
      sections: [
        {
          title: "Les types de produits digitaux",
          content:
            "• GUIDES ET EBOOKS : un problème précis résolu étape par étape (« Préparer son déménagement en 30 jours »).\n• MODÈLES (templates) : tableaux de budget, plannings, modèles Notion ou Canva, CV, contrats types.\n• PRODUITS IMPRIMABLES : agendas, fiches pédagogiques, affiches, cahiers d'activités.\n• FORMATIONS ET ATELIERS : vidéos ou sessions en direct.\n• PACKS DE RESSOURCES : prompts IA, presets photo, éléments graphiques.\n\nLes produits qui se vendent le mieux font gagner du temps, de l'argent, ou évitent une erreur.",
          tips: "Un produit précis se vend mieux qu'un produit général : « Planning de repas pour diabétiques » plutôt que « Guide de cuisine ».",
        },
        {
          title: "Valider la demande avant de créer",
          content:
            "1. ETSY : recherchez votre idée. Les produits avec beaucoup d'avis et de ventes prouvent la demande. Lisez les avis négatifs : ce sont vos idées d'amélioration.\n\n2. AMAZON KINDLE : regardez le classement des ebooks sur le sujet.\n\n3. LES FORUMS ET GROUPES : Reddit, groupes Facebook, commentaires YouTube. Quelles questions reviennent sans cesse ?\n\n4. GOOGLE : le sujet est-il recherché ? (suggestions, Google Trends)\n\nLA RÈGLE\nSi personne ne vend rien sur le sujet, ce n'est souvent pas une opportunité, c'est l'absence de marché. Une concurrence existante est plutôt bon signe : il faut simplement faire mieux ou plus précis.",
          tips: "Notez 10 avis négatifs de produits concurrents. Votre produit doit corriger au moins 3 de ces défauts.",
        },
        {
          title: "Votre expertise comme point de départ",
          content:
            "Le meilleur produit est souvent à l'intersection de :\n• Ce que vous savez (métier, passion, expérience vécue)\n• Ce qu'un public précis cherche à résoudre\n• Ce que vous pouvez produire en quelques jours avec l'IA\n\nEXEMPLES\n• Une assistante maternelle → fiches d'activités par âge\n• Un ancien agent immobilier → guide « Vendre son bien sans agence »\n• Une passionnée d'organisation → modèles Notion de planification familiale\n\nL'IA vous aide à structurer et rédiger, votre expérience rend le produit unique et crédible.",
          tips: "Demandez à l'IA de vous interviewer : 'Pose-moi 15 questions pour découvrir quelles connaissances je possède qui pourraient intéresser d'autres personnes.'",
        },
      ],
      practicalCase: {
        objective: "Identifier et valider votre premier produit digital",
        instructions:
          "1. Faites-vous interviewer par l'IA pour lister vos connaissances valorisables.\n\n2. Pour 3 idées, analysez Etsy (ventes, avis, prix) et notez les avis négatifs.\n\n3. Demandez à ChatGPT : 'Voici 3 idées de produits digitaux et les données que j'ai trouvées : [données]. Classe-les selon la demande, la concurrence et ma capacité à les créer.'\n\n4. Choisissez un produit et définissez : pour qui, quel problème, quel format, quel prix.",
        deliverable: "Une fiche produit d'une page : cible, problème, format, prix, 3 améliorations par rapport aux concurrents.",
      },
      quiz: [
        {
          question: "Quels produits digitaux se vendent le mieux ?",
          options: ["Ceux qui font gagner du temps, de l'argent ou évitent une erreur", "Les plus longs", "Les plus chers", "Ceux sans sujet précis"],
          correct: 0,
        },
        {
          question: "Que signifie une absence totale de concurrence ?",
          options: ["Une opportunité garantie", "Souvent l'absence de marché", "Que le produit est illégal", "Rien du tout"],
          correct: 1,
        },
        {
          question: "Pourquoi lire les avis négatifs des concurrents ?",
          options: ["Pour se moquer", "Pour trouver comment faire un meilleur produit", "Pour les signaler", "Ce n'est pas utile"],
          correct: 1,
        },
      ],
    },
    {
      id: "creer-ebook",
      title: "Créer un ebook ou un modèle avec l'IA",
      summary: "Structure, rédaction, mise en page et couverture professionnelle",
      duration: 45,
      intro:
        "Avec l'IA, la création d'un guide de qualité ne prend plus des mois mais quelques jours. Le secret : un plan solide, une rédaction guidée par votre expertise, et une mise en page soignée qui inspire confiance.",
      toolUrl: "https://www.canva.com",
      sections: [
        {
          title: "Le plan : la moitié du travail",
          content:
            "Prompt pour le plan :\n\n'Tu es un auteur de guides pratiques à succès. Crée le plan détaillé d'un guide intitulé « [titre] » pour [cible] qui veut [résultat]. 6 à 10 chapitres, chacun avec 3 à 5 sous-parties, un exemple concret, et un exercice ou une checklist à la fin. Le lecteur doit pouvoir passer à l'action dès la fin du chapitre 1.'\n\nAméliorez le plan :\n• Supprimez ce qui est trop général.\n• Ajoutez vos anecdotes et méthodes personnelles.\n• Vérifiez la progression logique : du plus simple au plus avancé.\n\nUn bon guide pratique fait souvent entre 20 et 60 pages. Plus court et plus actionnable vaut mieux que long et dilué.",
          tips: "Donnez au lecteur une « victoire rapide » dès le premier chapitre : il continuera à lire et laissera un bon avis.",
        },
        {
          title: "La rédaction chapitre par chapitre",
          content:
            "Ne demandez jamais à l'IA d'écrire tout le livre d'un coup. Pour chaque chapitre :\n\n1. Donnez vos notes, idées et exemples personnels.\n2. Demandez la rédaction : 'Rédige le chapitre [X] à partir de mes notes. Style simple et chaleureux, tutoiement / vouvoiement, phrases courtes, exemples concrets, termine par une checklist.'\n3. Relisez, corrigez, ajoutez votre voix.\n4. Vérifiez chaque fait et chiffre.\n\nPour un MODÈLE (tableur, Notion, Canva), la logique est la même : demandez à l'IA la structure (onglets, colonnes, formules), construisez-la, puis testez-la vous-même en conditions réelles.",
          tips: "Ajoutez une page « Comment utiliser ce guide » au début : elle réduit les questions et les demandes de remboursement.",
        },
        {
          title: "Mise en page et couverture",
          content:
            "CANVA est l'outil le plus simple :\n• Choisissez un modèle d'ebook ou de rapport.\n• 2 polices maximum, 2 à 3 couleurs.\n• Aérez : titres clairs, encadrés pour les conseils, icônes, listes.\n• Exportez en PDF.\n\nLA COUVERTURE se voit en petit dans les résultats : titre très lisible, une image forte, un sous-titre qui annonce le bénéfice.\n\nDROITS D'AUTEUR\nVérifiez les conditions d'utilisation commerciale des images et polices utilisées. En France, la protection par le droit d'auteur des contenus générés uniquement par IA reste incertaine : votre apport personnel (texte retravaillé, structure, choix) renforce la valeur et l'originalité de votre produit.",
          tips: "Créez aussi 3 à 5 « images d'aperçu » (mockups) montrant l'intérieur du produit : elles augmentent fortement les ventes sur Etsy et Gumroad.",
        },
      ],
      practicalCase: {
        objective: "Créer la première version complète de votre produit",
        instructions:
          "1. Générez et améliorez le plan avec le prompt de la leçon.\n\n2. Rédigez au moins 3 chapitres (ou construisez votre modèle) en apportant vos notes personnelles.\n\n3. Mettez en page dans Canva et créez la couverture.\n\n4. Faites tester le produit par 2 personnes de la cible et corrigez selon leurs retours.\n\n5. Exportez la version finale en PDF.",
        deliverable: "Votre produit digital terminé en PDF (ou modèle prêt à partager) avec sa couverture.",
      },
      quiz: [
        {
          question: "Quelle est la bonne façon de rédiger un ebook avec l'IA ?",
          options: ["Tout générer en une seule demande", "Chapitre par chapitre, à partir de vos notes, puis relire", "Copier un livre existant", "Ne jamais relire"],
          correct: 1,
        },
        {
          question: "Qu'est-ce qu'une « victoire rapide » ?",
          options: ["Un concours", "Un résultat concret obtenu dès le premier chapitre", "Une remise de prix", "Un livre court"],
          correct: 1,
        },
        {
          question: "Combien de polices utiliser dans la mise en page ?",
          options: ["2 maximum", "10", "Une différente par page", "Aucune importance"],
          correct: 0,
        },
      ],
    },
    {
      id: "vendre-en-ligne",
      title: "Choisir où vendre et créer sa page de vente",
      summary: "Etsy, Gumroad, Payhip, Shopify : avantages, frais et page qui convertit",
      duration: 35,
      intro:
        "Où vendre ? Les marketplaces vous apportent des visiteurs mais prennent des commissions ; votre propre boutique vous laisse plus de marge mais vous devez attirer vous-même vos clients. Beaucoup combinent les deux.",
      toolUrl: "https://gumroad.com",
      sections: [
        {
          title: "Les plateformes",
          content:
            "MARKETPLACES (elles amènent des acheteurs)\n• Etsy : très efficace pour les imprimables et modèles. Frais de mise en vente et commission sur chaque vente.\n• Amazon KDP : pour les ebooks et livres imprimés à la demande.\n\nPLATEFORMES DE VENTE SIMPLES (vous amenez les acheteurs)\n• Gumroad, Payhip, Lemon Squeezy : page de vente et paiement en quelques minutes, livraison automatique du fichier.\n\nBOUTIQUE COMPLÈTE\n• Shopify, WooCommerce : plus de contrôle, plus de travail, abonnement mensuel.\n\nLes frais et conditions évoluent : consultez la grille tarifaire de chaque plateforme avant de vous lancer.",
          tips: "Débutez sur Etsy si votre produit est un imprimable ou un modèle, sur Gumroad ou Payhip si vous avez déjà une audience (réseaux, liste email).",
        },
        {
          title: "Une page de vente qui convertit",
          content:
            "1. TITRE ORIENTÉ RÉSULTAT : « Budget familial : le tableur qui vous fait économiser 200 € par mois » plutôt que « Tableur budget ».\n2. POUR QUI : décrivez précisément la personne qui va l'adorer.\n3. CE QUE CONTIENT LE PRODUIT : liste claire + images d'aperçu.\n4. LA TRANSFORMATION : avant / après.\n5. LES QUESTIONS FRÉQUENTES : format, compatibilité, accès.\n6. LA PREUVE : avis (dès que vous en avez), votre expérience.\n7. LA GARANTIE : elle rassure (si vous en proposez une).\n\nPRIX : regardez les prix des concurrents. Un guide pratique se vend souvent entre 9 et 49 €, un modèle entre 3 et 30 €.",
          tips: "Demandez à l'IA : 'Voici ma page de vente. Joue un client sceptique et liste toutes les raisons pour lesquelles tu n'achèterais pas.' Puis répondez à chaque objection dans la page.",
        },
        {
          title: "Le cadre légal en France",
          content:
            "Pour vendre régulièrement, vous devez avoir un statut. Le plus simple pour démarrer est la MICRO-ENTREPRISE (inscription gratuite en ligne sur le guichet officiel des formalités d'entreprises).\n\nÀ SAVOIR\n• Vous déclarez votre chiffre d'affaires et payez des cotisations proportionnelles à celui-ci.\n• Des plafonds de chiffre d'affaires et des seuils de TVA s'appliquent : ils évoluent, vérifiez-les sur autoentrepreneur.urssaf.fr et impots.gouv.fr.\n• Les ventes de produits numériques à des particuliers dans d'autres pays de l'UE ont des règles de TVA particulières : certaines plateformes (comme Gumroad ou Lemon Squeezy) les gèrent pour vous.\n• Prévoyez des conditions générales de vente et respectez le droit de rétractation (avec ses exceptions pour les contenus numériques livrés immédiatement, si le client y renonce expressément).",
          tips: "Prenez 30 minutes avec un expert-comptable ou la CCI de votre région pour valider votre situation. Beaucoup proposent un premier rendez-vous gratuit.",
        },
      ],
      practicalCase: {
        objective: "Mettre votre produit en vente",
        instructions:
          "1. Choisissez votre plateforme selon votre produit et votre audience.\n\n2. Rédigez votre page de vente avec l'IA en suivant les 7 éléments, puis faites l'exercice du « client sceptique ».\n\n3. Créez 3 à 5 images d'aperçu dans Canva.\n\n4. Fixez votre prix en vous basant sur 5 concurrents.\n\n5. Publiez la fiche et faites un achat test (ou demandez à un proche) pour vérifier la livraison.",
        deliverable: "Votre produit en vente en ligne, livraison testée.",
      },
      quiz: [
        {
          question: "Quel est l'avantage principal d'une marketplace comme Etsy ?",
          options: ["Pas de commission", "Elle amène des acheteurs", "Aucune règle", "Elle crée le produit pour vous"],
          correct: 1,
        },
        {
          question: "Quel titre de page de vente est le plus efficace ?",
          options: ["« Tableur budget »", "« Budget familial : le tableur qui vous fait économiser 200 € par mois »", "« Produit n°12 »", "« Mon fichier »"],
          correct: 1,
        },
        {
          question: "Où vérifier les seuils de TVA et plafonds de la micro-entreprise ?",
          options: ["Sur les sites officiels (Urssaf, impots.gouv.fr)", "Sur TikTok", "Ils ne changent jamais", "Ce n'est pas nécessaire"],
          correct: 0,
        },
      ],
    },
    {
      id: "print-on-demand",
      title: "Le print on demand",
      summary: "Vendre des produits physiques personnalisés sans stock",
      duration: 35,
      intro:
        "Le print on demand (impression à la demande) permet de vendre t-shirts, mugs, affiches ou coques de téléphone avec vos propres designs, sans acheter de stock : un partenaire imprime et expédie chaque commande. L'IA accélère la création des designs, mais la réussite dépend surtout du choix de la niche.",
      toolUrl: "https://www.printful.com",
      sections: [
        {
          title: "Comment ça fonctionne",
          content:
            "1. Vous créez un design.\n2. Vous l'associez à des produits chez un partenaire (Printful, Printify, Gelato…) relié à votre boutique (Etsy, Shopify…).\n3. Un client commande sur votre boutique.\n4. Le partenaire imprime et expédie automatiquement ; vous gardez la différence entre votre prix de vente et son prix de production.\n\nLES MARKETPLACES INTÉGRÉES\nDes sites comme Redbubble ou Spreadshirt gèrent tout (boutique incluse) : plus simple, mais marges plus faibles.\n\nLa marge est souvent de quelques euros par produit : ce modèle demande du volume ou des produits à forte valeur perçue.",
          tips: "Commandez toujours un échantillon de vos produits avant de les vendre : vous verrez la vraie qualité et pourrez faire vos propres photos.",
        },
        {
          title: "Trouver des designs qui se vendent",
          content:
            "Les designs génériques ne se vendent pas. Ceux qui fonctionnent parlent à une IDENTITÉ ou une PASSION précise :\n• Métiers (infirmières, enseignants, boulangers…)\n• Passions (randonnée, pêche, jeux de société…)\n• Événements de vie (future maman, retraite, mariage)\n• Humour de niche que seule une communauté comprend\n\nMÉTHODE\n1. Listez 10 communautés passionnées.\n2. Demandez à l'IA 20 phrases ou concepts humoristiques ou fiers pour chacune.\n3. Vérifiez sur Etsy ce qui se vend déjà dans ces niches.\n4. Créez vos designs (Canva, Kittl ou un générateur d'images IA, puis retouches).",
          tips: "Une même idée peut être déclinée sur plusieurs produits et couleurs : créez une « collection » plutôt que des designs isolés.",
        },
        {
          title: "Attention aux droits",
          content:
            "C'est le point le plus important du print on demand :\n\n• INTERDIT : utiliser des marques, logos, personnages, noms de films, séries, équipes sportives, célébrités ou citations protégées sans autorisation. Les comptes sont régulièrement suspendus pour cette raison.\n• IMAGES IA : vérifiez les conditions d'utilisation commerciale de l'outil utilisé. Évitez les prompts du type « dans le style de [artiste vivant] ».\n• POLICES ET ÉLÉMENTS GRAPHIQUES : utilisez ceux dont la licence autorise l'usage commercial.\n\nEn cas de doute, ne publiez pas le design.",
          tips: "Avant de publier, recherchez votre slogan sur la base des marques de l'INPI (et de l'EUIPO) : certaines expressions courantes sont déposées.",
        },
      ],
      practicalCase: {
        objective: "Lancer une mini-collection de 5 designs",
        instructions:
          "1. Choisissez une communauté passionnée et vérifiez la demande sur Etsy.\n\n2. Générez 20 idées de phrases ou concepts avec l'IA, gardez les 5 meilleures.\n\n3. Créez les 5 designs et vérifiez qu'ils ne contiennent aucun élément protégé.\n\n4. Créez un compte chez un partenaire (Printful, Printify ou Gelato) et reliez-le à votre boutique.\n\n5. Commandez un échantillon de votre design préféré.",
        deliverable: "5 designs publiés sur 1 à 3 types de produits et un échantillon commandé.",
      },
      quiz: [
        {
          question: "Qui imprime et expédie dans le print on demand ?",
          options: ["Vous, depuis chez vous", "Le partenaire d'impression", "Le client", "La Poste uniquement"],
          correct: 1,
        },
        {
          question: "Quels designs se vendent le mieux ?",
          options: ["Les designs génériques", "Ceux qui parlent à une identité ou une passion précise", "Les logos de marques connues", "Les designs sans texte ni image"],
          correct: 1,
        },
        {
          question: "Peut-on utiliser le logo d'une équipe sportive sur un t-shirt ?",
          options: ["Oui, toujours", "Non, pas sans autorisation", "Oui si on change une couleur", "Oui si c'est généré par IA"],
          correct: 1,
        },
      ],
    },
    {
      id: "marketing",
      title: "Attirer ses premiers acheteurs",
      summary: "Réseaux sociaux, liste email, SEO de marketplace et publicité",
      duration: 35,
      intro:
        "Un excellent produit sans visibilité ne se vend pas. Bonne nouvelle : vous n'avez pas besoin d'un gros budget publicitaire. Quelques canaux bien choisis, utilisés avec régularité, suffisent pour réaliser vos premières ventes.",
      toolUrl: "https://www.pinterest.fr",
      sections: [
        {
          title: "Le référencement sur les marketplaces",
          content:
            "Etsy et Amazon sont des moteurs de recherche. Pour y être visible :\n• TITRE : les mots que tapent les acheteurs, du plus important au moins important.\n• MOTS-CLÉS / TAGS : utilisez tous les emplacements disponibles avec des expressions précises.\n• PHOTOS : la première image doit être claire même en petit.\n• AVIS : les premiers avis font décoller une fiche. Demandez-les poliment après chaque achat.\n• RÉGULARITÉ : ajoutez régulièrement de nouveaux produits.\n\nL'IA peut vous aider : 'Voici mon produit [description]. Propose 13 tags Etsy en français de 20 caractères maximum, correspondant à ce que tapent les acheteurs.'",
          tips: "Regardez les titres des meilleures ventes de votre catégorie : ils révèlent les mots-clés qui fonctionnent.",
        },
        {
          title: "Réseaux sociaux et Pinterest",
          content:
            "PINTEREST est un moteur de recherche visuel très efficace pour les produits digitaux et imprimables : une épingle peut amener des visiteurs pendant des mois.\n\nTIKTOK ET INSTAGRAM : montrez le produit en action (« comment j'organise ma semaine avec ce planning »), les coulisses de la création, les résultats de vos clients.\n\nLA RÈGLE DU 80/20\n80 % de contenu utile ou divertissant, 20 % de promotion. Les gens suivent ceux qui les aident, et achètent ensuite.\n\nRéutilisez : un même contenu peut devenir une vidéo TikTok, un Reel, une épingle Pinterest et un post.",
          tips: "Créez 10 épingles Pinterest différentes pour chaque produit (visuels et titres variés) : vous multipliez vos chances d'être vu.",
        },
        {
          title: "La liste email : votre meilleur actif",
          content:
            "Une personne qui vous donne son email est 10 fois plus susceptible d'acheter qu'un visiteur anonyme.\n\n1. Créez un PRODUIT GRATUIT (lead magnet) : une checklist, un mini-guide, un modèle simple.\n2. Proposez-le en échange de l'email (outils : MailerLite, Brevo, Systeme.io, avec offres gratuites pour débuter).\n3. Envoyez une SÉQUENCE DE BIENVENUE de 3 à 5 emails : le cadeau, votre histoire, des conseils, puis votre produit payant.\n4. Écrivez ensuite régulièrement (1 fois par semaine ou toutes les 2 semaines).\n\nRGPD : le consentement doit être clair, et chaque email doit contenir un lien de désinscription.",
          tips: "Demandez à l'IA d'écrire votre séquence de bienvenue, puis réécrivez chaque email avec vos mots : c'est votre voix qui crée la relation.",
        },
      ],
      practicalCase: {
        objective: "Mettre en place 2 canaux d'acquisition",
        instructions:
          "1. Optimisez le titre, les tags et la première photo de votre fiche produit avec l'IA.\n\n2. Créez un compte Pinterest professionnel et publiez 10 épingles pour votre produit.\n\n3. Créez un produit gratuit simple et une page d'inscription (MailerLite, Brevo ou Systeme.io).\n\n4. Rédigez une séquence de bienvenue de 3 emails.\n\n5. Planifiez 2 semaines de publications sur un réseau social.",
        deliverable: "Fiche optimisée, 10 épingles publiées, page d'inscription et séquence email actives.",
      },
      quiz: [
        {
          question: "Que signifie la règle du 80/20 sur les réseaux ?",
          options: ["80 % de promotion", "80 % de contenu utile ou divertissant, 20 % de promotion", "Publier 80 fois par jour", "80 % de vidéos"],
          correct: 1,
        },
        {
          question: "Qu'est-ce qu'un « lead magnet » ?",
          options: ["Un aimant décoratif", "Un produit gratuit offert en échange de l'email", "Une publicité payante", "Un logiciel de comptabilité"],
          correct: 1,
        },
        {
          question: "Que doit contenir chaque email marketing ?",
          options: ["Un lien de désinscription", "Une pièce jointe lourde", "Le mot de passe du client", "Rien de particulier"],
          correct: 0,
        },
      ],
    },
  ],
};
