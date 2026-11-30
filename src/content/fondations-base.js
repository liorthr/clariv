// Leçons reprises de l'ancienne plateforme Base44 (jours 1 à 3)
export default [
  {
    "id": "chatgpt",
    "title": "ChatGPT : bien formuler ses demandes",
    "summary": "Maîtriser l’art du ’Prompt Engineering’ pour brainstormer son idée",
    "duration": 35,
    "intro": "ChatGPT est l'outil d'IA conversationnelle le plus puissant au monde. Avec plus de 100 millions d'utilisateurs, c'est devenu un assistant indispensable pour l'entrepreneuriat moderne. Aujourd'hui, vous allez apprendre à l'utiliser comme un véritable expert pour générer des idées de business rentables et structurer votre projet.",
    "toolUrl": "https://chat.openai.com",
    "sections": [
      {
        "title": "Comprendre ChatGPT et son potentiel",
        "content": "ChatGPT n'est pas qu'un simple chatbot. C'est un modèle de langage entraîné sur des milliards de données qui peut :\n\n• Analyser des problématiques complexes\n• Générer des idées créatives et innovantes\n• Structurer votre pensée et vos projets\n• Rédiger du contenu professionnel\n• Faire des recherches et synthèses\n• Programmer et résoudre des problèmes techniques\n\nLa clé pour débloquer tout ce potentiel ? Le Prompt Engineering - l'art de communiquer efficacement avec l'IA.",
        "tips": "Pensez à ChatGPT comme à un consultant expert que vous briefez. Plus votre brief est clair et détaillé, meilleure sera sa réponse."
      },
      {
        "title": "Les 7 règles d'or du Prompt Engineering",
        "content": "1. SOYEZ SPÉCIFIQUE ET DÉTAILLÉ\nAu lieu de : 'Donne-moi une idée de business'\nDites : 'Je suis développeur web avec 5 ans d'expérience, un budget de 2000€, et je veux créer un business B2B dans la tech. Propose-moi 5 idées avec leurs avantages/inconvénients'\n\n2. DONNEZ DU CONTEXTE\nPartagez votre situation, vos compétences, vos contraintes, votre marché cible. Plus ChatGPT vous connaît, mieux il vous aide.\n\n3. DÉFINISSEZ LE FORMAT DE SORTIE\n'Présente-moi ça sous forme de tableau avec colonnes : Idée, Investissement, Temps de mise en œuvre, Rentabilité estimée'\n\n4. ASSIGNEZ UN RÔLE À L'IA\n'Tu es un expert en entrepreneuriat avec 20 ans d'expérience dans le e-commerce. Aide-moi à...'\n\n5. UTILISEZ DES EXEMPLES\n'Comme Airbnb l'a fait pour l'hébergement, je veux...'\n\n6. ITÉREZ ET AFFINEZ\nNe vous contentez pas de la première réponse. Demandez des précisions, des alternatives, des approfondissements.\n\n7. DÉCOMPOSEZ LES TÂCHES COMPLEXES\nPlutôt qu'une grosse demande, faites plusieurs petites requêtes ciblées.",
        "tips": "Sauvegardez vos meilleurs prompts dans un document. Vous pourrez les réutiliser et les adapter."
      },
      {
        "title": "Techniques avancées de prompting",
        "content": "TECHNIQUE DU CHAIN-OF-THOUGHT (Chaîne de pensée)\nAjoutez : 'Explique ton raisonnement étape par étape'\nCela force ChatGPT à réfléchir de manière structurée.\n\nTECHNIQUE DU FEW-SHOT LEARNING\nDonnez 2-3 exemples de ce que vous voulez :\n'Exemple 1: [...]'\n'Exemple 2: [...]'\n'Maintenant fais la même chose pour mon cas'\n\nTECHNIQUE DE LA PERSONA\n'Tu es [rôle précis]. Ton style est [description]. Tu dois m'aider à [objectif] en utilisant ton expertise en [domaine]'\n\nTECHNIQUE DE LA CONTRAINTE CRÉATIVE\n'Donne-moi 10 idées mais SANS utiliser les mots business model, app, ou marketplace'\nLes contraintes stimulent la créativité !",
        "tips": "Combinez plusieurs techniques dans un même prompt pour des résultats exceptionnels."
      },
      {
        "title": "Brainstormer son idée de business avec ChatGPT",
        "content": "ÉTAPE 1 : AUDIT PERSONNEL\nPrompt : 'Je vais te décrire mon profil. Pose-moi 10 questions pour mieux comprendre mes compétences, passions, ressources et contraintes. Ensuite, identifie mes atouts pour l'entrepreneuriat.'\n\nÉTAPE 2 : IDENTIFICATION DES OPPORTUNITÉS\nPrompt : 'Sur la base de mon profil, identifie 5 niches de marché mal servies où je pourrais apporter de la valeur grâce à mes compétences et à l'IA.'\n\nÉTAPE 3 : GÉNÉRATION D'IDÉES\nPrompt : 'Pour chaque niche, propose-moi 3 idées de business concrètes. Pour chaque idée, indique : le problème résolu, la solution proposée, le modèle économique, l'investissement nécessaire, et le temps pour générer les premiers revenus.'\n\nÉTAPE 4 : VALIDATION\nPrompt : 'Analysons l'idée X. Quels sont les 5 risques principaux et comment les mitiger ? Qui sont les 3 principaux concurrents et comment me différencier ?'",
        "tips": "Prenez des notes dans un document séparé à chaque étape. Vous construisez progressivement votre business plan."
      },
      {
        "title": "Erreurs courantes à éviter",
        "content": "❌ Prompts trop vagues : 'Aide-moi'\nLe résultat sera générique et inutilisable.\n\n❌ Ne pas itérer : Se contenter de la première réponse\nLes meilleures idées viennent après 3-4 échanges.\n\n❌ Oublier le contexte : Chaque message est indépendant\nRappeler le contexte important dans vos messages.\n\n❌ Croire aveuglément l'IA : ChatGPT peut se tromper\nVérifiez toujours les informations critiques.\n\n❌ Ne pas sauvegarder : Perdre vos conversations\nUtilisez des noms de conversation explicites, exportez régulièrement.",
        "tips": "ChatGPT est un outil d'aide à la décision, pas un oracle. Votre jugement reste essentiel."
      }
    ],
    "practicalCase": {
      "objective": "Utiliser ChatGPT pour générer et valider 3 idées de business adaptées à votre profil",
      "instructions": "1. Ouvrez ChatGPT (https://chat.openai.com) et créez un compte si nécessaire\n\n2. Utilisez ce prompt de démarrage :\n'Tu es un expert en entrepreneuriat et business development. Je veux créer un business en ligne pour générer des revenus avec l'IA. Voici mon profil :\n- Compétences : [listez vos compétences]\n- Budget disponible : [montant]\n- Temps disponible : [heures/semaine]\n- Secteur d'intérêt : [domaine]\n\nPose-moi 5 questions pertinentes pour mieux comprendre mon profil et mes objectifs.'\n\n3. Répondez aux questions de ChatGPT de manière détaillée\n\n4. Demandez ensuite : 'Sur la base de mes réponses, propose-moi 5 idées de business. Pour chacune, indique : le problème résolu, la solution, le modèle économique, l'investissement initial, et le potentiel de revenus à 6 mois.'\n\n5. Sélectionnez les 3 idées les plus intéressantes\n\n6. Pour chaque idée, demandez : 'Analysons l'idée [X]. Donne-moi : les 5 premiers clients potentiels à cibler, les 3 risques majeurs, et un plan d'action en 5 étapes pour lancer en 30 jours.'",
      "deliverable": "Un document contenant vos 3 meilleures idées de business avec leur analyse complète. Gardez cette conversation ChatGPT, vous la réutiliserez dans les prochains jours."
    },
    "quiz": [
      {
        "question": "Qu'est-ce que le Prompt Engineering ?",
        "options": [
          "Un langage de programmation",
          "L'art de formuler des instructions claires pour obtenir les meilleures réponses de l'IA",
          "Un logiciel de design",
          "Une technique de marketing"
        ],
        "correct": 1
      },
      {
        "question": "Quelle est la première règle d'or du prompting ?",
        "options": [
          "Être vague pour laisser l'IA créative",
          "Être spécifique et détaillé dans sa demande",
          "Utiliser des emojis",
          "Écrire en majuscules"
        ],
        "correct": 1
      },
      {
        "question": "Pourquoi donner du contexte est important dans un prompt ?",
        "options": [
          "Pour impressionner l'IA",
          "Pour que l'IA comprenne mieux votre situation et donne des réponses adaptées",
          "Ce n'est pas important",
          "Pour ralentir l'IA"
        ],
        "correct": 1
      },
      {
        "question": "Que signifie 'itérer' avec ChatGPT ?",
        "options": [
          "Arrêter après la première réponse",
          "Poser plusieurs questions pour affiner et approfondir",
          "Supprimer la conversation",
          "Changer de sujet"
        ],
        "correct": 1
      },
      {
        "question": "ChatGPT est développé par quelle entreprise ?",
        "options": [
          "Google",
          "Microsoft",
          "OpenAI",
          "Meta"
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": "claude",
    "title": "Claude.ai : analyser des documents",
    "summary": "Analyser des documents complexes ou des contrats pour sécuriser son projet",
    "duration": 35,
    "intro": "Claude, développé par Anthropic, est l'IA conversationnelle la plus puissante pour l'analyse de documents longs et complexes. Capable de traiter jusqu'à 200 000 tokens (environ 150 000 mots), Claude est votre allié pour sécuriser juridiquement votre projet, analyser la concurrence et digérer des rapports volumineux en quelques secondes.",
    "toolUrl": "https://claude.ai",
    "sections": [
      {
        "title": "Pourquoi Claude pour l'analyse documentaire ?",
        "content": "Claude se distingue par plusieurs capacités uniques :\n\n• FENÊTRE CONTEXTUELLE MASSIVE : 200 000 tokens = 500 pages A4\nVous pouvez uploader des contrats entiers, des études de marché complètes, ou plusieurs documents simultanément.\n\n• PRÉCISION EXCEPTIONNELLE : Moins d'hallucinations\nClaude est réputé pour sa fiabilité dans l'analyse factuelle.\n\n• RAISONNEMENT APPROFONDI : Analyse multi-niveaux\nIl ne se contente pas de résumer, il analyse, critique et propose.\n\n• RESPECT DE LA CONFIDENTIALITÉ : Anthropic ne forme pas ses modèles sur vos données\nIdéal pour des documents sensibles.\n\nPour un entrepreneur, cela signifie : économiser des milliers d'euros en frais d'avocat pour l'analyse préliminaire de contrats, gagner des semaines d'analyse concurrentielle, et sécuriser son business avant même de lancer.",
        "tips": "Claude Pro (20$/mois) permet 5x plus de messages et l'accès au modèle le plus avancé. Investissement rentable pour un entrepreneur."
      },
      {
        "title": "Les types de documents que Claude peut analyser",
        "content": "DOCUMENTS JURIDIQUES\n• Contrats de prestation de services\n• Conditions générales de vente (CGV)\n• Conditions générales d'utilisation (CGU)\n• Accords de confidentialité (NDA)\n• Contrats de partenariat\n• Baux commerciaux\n\nDOCUMENTS BUSINESS\n• Business plans de concurrents\n• Études de marché sectorielles\n• Rapports financiers\n• Pitch decks\n• Livres blancs\n• Rapports annuels d'entreprises\n\nDOCUMENTS TECHNIQUES\n• Documentations API\n• Spécifications produits\n• Manuels techniques\n• Recherches académiques\n\nFormats supportés : PDF, DOCX, TXT, CSV, et plus encore.",
        "tips": "Vous pouvez uploader plusieurs documents en même temps. Claude les analysera de manière croisée."
      },
      {
        "title": "Méthodologie d'analyse de contrats avec Claude",
        "content": "PHASE 1 : UPLOAD ET CONTEXTE\nUploadez votre contrat et donnez ce prompt :\n\n'Tu es un avocat spécialisé en droit commercial avec 15 ans d'expérience. Je suis entrepreneur et je vais signer ce contrat. Lis-le attentivement.'\n\nPHASE 2 : ANALYSE GLOBALE\n'Fais-moi un résumé structuré de ce contrat en identifiant :\n1. Les parties contractantes et leurs obligations respectives\n2. Les éléments financiers (tarifs, pénalités, conditions de paiement)\n3. Les clauses de résiliation et leurs conditions\n4. Les clauses potentiellement dangereuses ou déséquilibrées\n5. Ce qui manque dans ce contrat'\n\nPHASE 3 : ANALYSE DES RISQUES\n'Identifie les 5 risques majeurs de ce contrat pour moi en tant qu'entrepreneur. Pour chaque risque, indique : le niveau de gravité, l'impact potentiel, et comment négocier une meilleure protection.'\n\nPHASE 4 : POINTS DE NÉGOCIATION\n'Quels sont les 3 points que je devrais absolument renégocier avant de signer ? Propose-moi des formulations alternatives pour chaque point.'\n\nPHASE 5 : CHECKLIST DE VALIDATION\n'Crée-moi une checklist de vérification avant signature avec tous les points à valider.'",
        "tips": "Demandez toujours à Claude de citer les clauses spécifiques (numéros d'article) dans ses analyses."
      },
      {
        "title": "Analyse concurrentielle avec Claude",
        "content": "Claude excelle dans l'analyse comparative de la concurrence.\n\nPROMPT PUISSANT POUR L'ANALYSE CONCURRENTIELLE :\n\n'Tu es un analyste de marché expert. J'ai collecté des informations sur mes 3 principaux concurrents [uploadez des captures de sites, pitch decks, rapports...].\n\nAnalyse et compare-les sur :\n1. Leur proposition de valeur unique\n2. Leur modèle de pricing et stratégie tarifaire\n3. Leurs forces et faiblesses apparentes\n4. Les gaps (manques) dans leur offre que je pourrais exploiter\n5. Leur positionnement marketing et communication\n\nEnsuite, propose-moi une stratégie de différenciation basée sur cette analyse.'\n\nClaude va croiser les informations, identifier les patterns, et vous donner des insights actionnables que vous n'auriez jamais vus seul.",
        "tips": "Collectez le maximum d'informations publiques sur vos concurrents : sites web, réseaux sociaux, études de cas, articles de presse."
      },
      {
        "title": "Techniques avancées avec Claude",
        "content": "TECHNIQUE DE L'ANALYSE MULTI-DOCUMENTS\nUploadez 5-10 contrats similaires et demandez :\n'Compare ces contrats et identifie les clauses standards du secteur vs les clauses inhabituelles. Quelles sont les meilleures pratiques ?'\n\nTECHNIQUE DE L'EXTRACTION STRUCTURÉE\n'Extrais toutes les données de ce document et présente-les sous forme de tableau JSON avec les champs : [listez les champs]'\nParfait pour digitaliser des informations.\n\nTECHNIQUE DU REVERSE ENGINEERING\n'Analyse ce pitch deck concurrent et crée-moi un document listant leur stack technologique probable, leur structure de coûts estimée, et leur stratégie de go-to-market.'\n\nTECHNIQUE DE SYNTHÈSE CRÉATIVE\n'J'ai uploadé 10 études de marché sur [secteur]. Synthétise les tendances communes, les prédictions convergentes, et les opportunités émergentes mentionnées par au moins 3 sources.'",
        "tips": "Plus vous êtes précis dans ce que vous voulez extraire, meilleurs seront les résultats."
      },
      {
        "title": "Limites et précautions",
        "content": "⚠️ ATTENTION :\n\nClaude est brillant mais n'est PAS un avocat. Ses analyses sont excellentes pour :\n• Une première lecture et compréhension\n• Identifier les points d'attention\n• Préparer vos questions pour un vrai avocat\n\nMais vous DEVEZ faire relire les contrats importants par un professionnel du droit.\n\nAUTRES LIMITES :\n• Ne peut pas accéder à Internet (contrairement à ChatGPT avec plugins)\n• Peut parfois manquer des nuances juridiques spécifiques à votre pays\n• Les informations ne sont pas mises à jour en temps réel\n\nBONNES PRATIQUES :\n✅ Utilisez Claude pour la phase d'analyse préliminaire\n✅ Vérifiez les points critiques avec un expert\n✅ Ne partagez pas de données ultra-confidentielles\n✅ Croisez toujours avec d'autres sources",
        "tips": "Considérez Claude comme votre assistant analyste junior brillant, pas comme votre avocat."
      }
    ],
    "practicalCase": {
      "objective": "Analyser un contrat type de votre future activité et identifier les risques",
      "instructions": "1. Rendez-vous sur https://claude.ai et créez un compte\n\n2. Trouvez un contrat type dans votre domaine :\n   - Soit sur internet (cherchez 'modèle contrat [votre domaine] PDF')\n   - Soit demandez à ChatGPT de générer un contrat type pour votre activité\n   - Soit téléchargez un CGV/CGU d'un concurrent\n\n3. Uploadez le document dans Claude\n\n4. Utilisez ce prompt :\n'Tu es un avocat en droit commercial. Analyse ce contrat du point de vue d'un entrepreneur qui va l'utiliser. Identifie :\n\n1. Les obligations principales de chaque partie\n2. Les clauses financières et conditions de paiement\n3. Les clauses de résiliation\n4. Les 5 points de risque majeurs\n5. Les clauses manquantes qui devraient être ajoutées\n6. Les formulations ambiguës ou dangereuses\n\nPrésente ton analyse de manière structurée avec des recommandations concrètes.'\n\n5. Posez des questions de suivi sur les points qui vous semblent flous\n\n6. Demandez : 'Sur la base de cette analyse, crée-moi une version améliorée de ce contrat, plus protectrice pour l'entrepreneur.'",
      "deliverable": "Un document Word contenant : le contrat analysé annoté, la liste des risques identifiés, et votre version améliorée du contrat. Ce document vous servira de base pour vos futurs contrats clients."
    },
    "quiz": [
      {
        "question": "Quelle est la particularité principale de Claude ?",
        "options": [
          "Il est gratuit",
          "Il peut traiter de très longs documents (200 000 tokens)",
          "Il parle 50 langues",
          "Il génère des images"
        ],
        "correct": 1
      },
      {
        "question": "Claude est développé par quelle entreprise ?",
        "options": [
          "OpenAI",
          "Google",
          "Anthropic",
          "Microsoft"
        ],
        "correct": 2
      },
      {
        "question": "Combien de tokens Claude peut-il traiter approximativement ?",
        "options": [
          "1 000",
          "10 000",
          "200 000",
          "1 million"
        ],
        "correct": 2
      },
      {
        "question": "Claude peut-il remplacer un avocat pour la signature d'un contrat ?",
        "options": [
          "Oui totalement",
          "Non, il aide à l'analyse préliminaire mais un avocat reste nécessaire",
          "Oui mais seulement pour les petits contrats",
          "Non il ne sait pas analyser les contrats"
        ],
        "correct": 1
      },
      {
        "question": "Quel type de document Claude peut-il analyser ?",
        "options": [
          "Uniquement du texte brut",
          "PDF, contrats, études de marché, rapports",
          "Seulement des images",
          "Uniquement du code informatique"
        ],
        "correct": 1
      }
    ]
  },
  {
    "id": "perplexity",
    "title": "Perplexity : étudier son marché",
    "summary": "Faire une étude de marché en temps réel avec des sources fiables",
    "duration": 30,
    "intro": "Perplexity AI révolutionne la recherche d'information. Contrairement aux moteurs de recherche traditionnels qui vous donnent des liens, Perplexity analyse le web en temps réel, synthétise les informations, et cite systématiquement ses sources. C'est l'outil parfait pour faire une étude de marché professionnelle en quelques heures au lieu de plusieurs semaines.",
    "toolUrl": "https://perplexity.ai",
    "sections": [
      {
        "title": "Perplexity vs Google vs ChatGPT : comprendre la différence",
        "content": "GOOGLE : Moteur de recherche classique\n• Vous donne des liens vers des pages web\n• Vous devez lire 10-20 articles vous-même\n• Souvent pollué par le SEO et la publicité\n• Pas de synthèse ni d'analyse\n✅ Bon pour : Trouver des sites spécifiques\n\nCHATGPT : IA conversationnelle\n• Base de connaissances figée (données jusqu'à 2023)\n• Ne cite pas de sources vérifiables\n• Peut inventer des informations (hallucinations)\n• Pas d'accès aux données en temps réel\n✅ Bon pour : Brainstorming, rédaction, code\n\nPERPLEXITY : IA de recherche augmentée\n• Accès au web en temps réel\n• Synthèse intelligente des informations\n• Citation systématique des sources\n• Mises à jour constantes\n• Peut chercher sur des bases académiques, actualités, YouTube\n✅ Bon pour : Études de marché, veille, recherche factuelle\n\nPour un entrepreneur, Perplexity est l'outil de veille stratégique par excellence.",
        "tips": "Perplexity Pro (20$/mois) vous donne accès à Claude, GPT-4, et des recherches illimitées. ROI immédiat pour un entrepreneur."
      },
      {
        "title": "Anatomie d'une bonne requête Perplexity",
        "content": "Les requêtes Perplexity suivent une structure optimale :\n\n[CONTEXTE] + [QUESTION PRÉCISE] + [FORMAT SOUHAITÉ] + [SOURCES SPÉCIFIQUES si nécessaire]\n\nEXEMPLES DE MAUVAISES REQUÊTES :\n❌ 'marché du coaching'\n❌ 'idées business'\n❌ 'concurrence'\n\nEXEMPLES DE BONNES REQUÊTES :\n✅ 'Quelle est la taille du marché du coaching en développement personnel en France en 2024 ? Donne-moi le chiffre en millions d'euros, le taux de croissance annuel, et les 3 segments principaux avec sources récentes.'\n\n✅ 'Identifie les 5 startups françaises les plus financées dans l'IA en 2023-2024. Pour chacune : montant levé, date, investisseurs principaux, et leur proposition de valeur unique. Sources : actualités tech et communiqués officiels.'\n\n✅ 'Analyse les tendances émergentes dans le secteur [X] mentionnées dans les rapports professionnels de 2024. Quelles sont les 3 opportunités business identifiées par plusieurs sources ? Présente sous forme de tableau.'\n\nLa précision de votre question détermine la qualité de la réponse.",
        "tips": "Ajoutez 'avec sources datant de moins de 6 mois' pour obtenir les infos les plus récentes."
      },
      {
        "title": "Méthodologie complète d'étude de marché avec Perplexity",
        "content": "PHASE 1 : TAILLE ET DYNAMIQUE DU MARCHÉ (15 min)\n\nRequête 1 : 'Quelle est la taille du marché de [votre secteur] en France en 2024 ? Donne le chiffre en millions d'euros, la croissance annuelle prévue, et les prévisions pour 2025-2027.'\n\nRequête 2 : 'Quels sont les principaux segments du marché [secteur] ? Pour chaque segment, donne la part de marché et le potentiel de croissance.'\n\nRequête 3 : 'Quels événements économiques, technologiques ou réglementaires impactent actuellement le marché [secteur] ?'\n\nPHASE 2 : ANALYSE CONCURRENTIELLE (20 min)\n\nRequête 4 : 'Liste les 10 principaux acteurs du marché [secteur] en France. Pour chacun : chiffre d'affaires estimé, nombre d'employés, positionnement prix (low-cost/premium), et leur différenciation principale.'\n\nRequête 5 : 'Analyse la stratégie marketing et communication de [concurrent principal]. Quels canaux utilisent-ils ? Quels messages clés ? Quelle est leur audience cible ?'\n\nRequête 6 : 'Quelles sont les critiques et points faibles récurrents mentionnés par les clients des principaux acteurs de [secteur] ? Cherche dans les avis clients et forums.'\n\nPHASE 3 : ANALYSE CLIENT (15 min)\n\nRequête 7 : 'Qui sont les clients types du marché [secteur] ? Segmente-les par : budget moyen, motivations d'achat, canaux d'acquisition préférés, et critères de décision.'\n\nRequête 8 : 'Quels sont les 5 besoins non satisfaits ou frustrations principales des clients dans [secteur] mentionnés dans les études récentes ?'\n\nPHASE 4 : TENDANCES ET OPPORTUNITÉS (15 min)\n\nRequête 9 : 'Quelles innovations technologiques ou tendances émergentes transforment actuellement le marché [secteur] ? Cite des exemples concrets de startups ou entreprises qui les exploitent.'\n\nRequête 10 : 'Sur la base des données récentes, quelles opportunités business dans [secteur] sont sous-exploitées ou émergentes ?'\n\nRÉSULTAT : Une étude de marché complète en 1h au lieu de 3 semaines !",
        "tips": "Copiez toutes les réponses dans un Google Doc au fur et à mesure. Vous aurez un document de 15-20 pages utilisable pour votre business plan."
      },
      {
        "title": "Fonctionnalités avancées de Perplexity",
        "content": "MODE FOCUS : Cibler des types de sources spécifiques\n\n🎓 ACADEMIC : Pour des sources scientifiques et universitaires\nUtile pour : Valider des hypothèses avec des études sérieuses\n\n📰 NEWS : Pour les actualités récentes uniquement\nUtile pour : Tendances émergentes, événements récents\n\n📺 YOUTUBE : Recherche dans les vidéos YouTube\nUtile pour : Tutoriels, avis d'experts, démonstrations\n\n🔍 ALL : Recherche web générale (par défaut)\n\n💰 REDDIT : Spécifique au contenu Reddit\nUtile pour : Avis authentiques, problèmes réels des utilisateurs\n\nCOLLECTIONS : Organiser vos recherches\n• Créez des collections thématiques (ex: 'Étude marché 2024', 'Analyse concurrence')\n• Toutes vos recherches sur un sujet au même endroit\n• Partageable avec votre équipe\n\nCOPILOT MODE (Pro) : Recherches ultra-approfondies\n• Pose des questions de clarification avant de chercher\n• Fait plusieurs recherches en parallèle\n• Synthèse plus complète et nuancée",
        "tips": "Utilisez Academic + YouTube combinés pour avoir à la fois la théorie scientifique et les applications pratiques."
      },
      {
        "title": "Vérifier et exploiter les sources",
        "content": "Chaque réponse de Perplexity inclut des citations numérotées [1], [2], [3]...\n\nBONNES PRATIQUES :\n\n1. VÉRIFIEZ LA CRÉDIBILITÉ DES SOURCES\nCliquez sur chaque source. Privilégiez :\n✅ Sites officiels (INSEE, gouvernement, organismes professionnels)\n✅ Études de cabinets reconnus (McKinsey, BCG, Gartner)\n✅ Médias établis (Les Échos, Le Figaro, TechCrunch)\n✅ Publications académiques\n\n⚠️ Méfiez-vous de :\n❌ Blogs personnels sans autorité\n❌ Sites sans auteur identifié\n❌ Informations non datées\n❌ Sources uniques non corroborées\n\n2. RECOUPEZ LES INFORMATIONS\nSi Perplexity cite un chiffre important, faites une nouvelle recherche ciblée :\n'Confirme le chiffre de [X]M€ pour le marché [Y] en France. Trouve-moi 2-3 sources additionnelles avec ce chiffre ou un chiffre proche.'\n\n3. EXPLOITEZ LES SOURCES PRIMAIRES\nLes sources citées contiennent souvent plus d'infos. Visitez-les pour :\n• Télécharger les rapports complets\n• Trouver des graphiques et visuels\n• Découvrir des données connexes\n\n4. CITEZ VOS SOURCES\nDans votre business plan, ajoutez : 'Selon [source], le marché est estimé à [X].' Ça renforce votre crédibilité.",
        "tips": "Exportez vos recherches Perplexity en PDF pour archiver vos sources avec les liens actifs."
      },
      {
        "title": "Cas d'usage avancés pour entrepreneurs",
        "content": "VEILLE CONCURRENTIELLE AUTOMATISÉE\nRequête hebdomadaire : 'Quelles actualités importantes concernant [concurrent1], [concurrent2], [concurrent3] ont été publiées cette semaine ? Levées de fonds, lancements produits, recrutements clés, partenariats.'\n\nANALYSE DES PRIX MARCHÉ\n'Compare les grilles tarifaires de [concurrent1], [concurrent2], [concurrent3] dans [secteur]. Crée un tableau comparatif avec : offre, prix, fonctionnalités incluses, engagement. Identifie le positionnement prix optimal pour un nouvel entrant.'\n\nDÉTECTION DE SIGNAUX FAIBLES\n'Analyse les discussions sur Reddit et les forums spécialisés [secteur] des 3 derniers mois. Quels problèmes récurrents sont mentionnés ? Quels produits/services sont demandés mais n'existent pas encore ?'\n\nRECHERCHE DE PARTENAIRES\n'Identifie 10 entreprises françaises dans [secteur complémentaire] qui pourraient être intéressées par un partenariat avec [votre proposition]. Pour chacune : contact LinkedIn du CEO/responsable partenariats, et angle d'approche pertinent.'\n\nANALYSE RÉGLEMENTAIRE\n'Quelles sont les réglementations légales et obligations pour créer et opérer [votre type de business] en France en 2024 ? Statut juridique recommandé, assurances obligatoires, normes spécifiques, et ressources officielles.'",
        "tips": "Créez un document 'Veille hebdomadaire' et passez 30 min chaque lundi à mettre à jour vos recherches Perplexity."
      }
    ],
    "practicalCase": {
      "objective": "Réaliser une étude de marché complète de votre secteur cible en 90 minutes",
      "instructions": "1. Allez sur https://perplexity.ai (création de compte gratuite)\n\n2. Créez une nouvelle Collection appelée 'Étude Marché [Votre Secteur] 2024'\n\n3. ANALYSE MARCHÉ (30 min)\nExécutez ces 3 requêtes et sauvegardez les réponses :\n\na) 'Quelle est la taille exacte du marché [votre secteur] en France en 2024 ? Chiffre d'affaires total, nombre d'acteurs, et taux de croissance annuel avec sources datant de moins de 1 an.'\n\nb) 'Quels sont les 3 segments principaux du marché [secteur] ? Pour chacun : taille du segment, profil client type, et acteurs dominants.'\n\nc) 'Quelles tendances majeures transforment le marché [secteur] en 2024 ? Innovations technologiques, changements réglementaires, évolutions des attentes clients.'\n\n4. ANALYSE CONCURRENCE (30 min)\nExécutez ces 3 requêtes :\n\nd) 'Liste les 8 principaux concurrents dans [secteur] en France. Tableau avec : nom, CA estimé, positionnement (low-cost/milieu/premium), différenciation principale, points forts.'\n\ne) 'Analyse les avis clients négatifs récurrents concernant les principaux acteurs de [secteur]. Quelles frustrations reviennent le plus souvent ? Sources : Trustpilot, Google Reviews, forums.'\n\nf) 'Quelle est la stratégie marketing dominante dans [secteur] ? Canaux d'acquisition principaux, messages clés, exemples de campagnes récentes réussies.'\n\n5. OPPORTUNITÉS (30 min)\nExécutez ces 3 requêtes :\n\ng) 'Quels besoins non satisfaits ou mal servis existent dans le marché [secteur] selon les études et discussions récentes ?'\n\nh) 'Quelles startups ou nouveaux entrants perturbent actuellement [secteur] avec des approches innovantes ? Leur modèle et leur différenciation.'\n\ni) 'Sur la base des tendances et gaps identifiés, quelles sont les 3 opportunités business les plus prometteuses dans [secteur] pour 2024-2025 ?'\n\n6. COMPILATION\nCopiez toutes les réponses dans un Google Doc structuré avec :\n- Page de titre\n- Table des matières\n- Chaque section (Marché / Concurrence / Opportunités)\n- Sources citées en bibliographie",
      "deliverable": "Un document 'Étude de Marché' de 15-20 pages minimum, avec toutes les réponses Perplexity, les sources citées, et vos annotations personnelles sur les insights clés. Ce document devient la base de votre business plan."
    },
    "quiz": [
      {
        "question": "Qu'est-ce qui différencie Perplexity de Google ?",
        "options": [
          "Il est plus rapide",
          "Il synthétise les infos et cite systématiquement ses sources",
          "Il est gratuit",
          "Il a plus de résultats"
        ],
        "correct": 1
      },
      {
        "question": "Perplexity est utile principalement pour ?",
        "options": [
          "Créer des logos",
          "Faire des études de marché et recherches factuelles",
          "Monter des vidéos",
          "Envoyer des emails"
        ],
        "correct": 1
      },
      {
        "question": "Les sources de Perplexity sont ?",
        "options": [
          "Inventées",
          "Vérifiables avec liens cliquables",
          "Cachées",
          "Payantes"
        ],
        "correct": 1
      },
      {
        "question": "Quel est l'avantage principal de Perplexity pour un entrepreneur ?",
        "options": [
          "C'est amusant",
          "Faire en 1h une étude qui prendrait 3 semaines manuellement",
          "C'est coloré",
          "Ça remplace tout"
        ],
        "correct": 1
      },
      {
        "question": "Perplexity peut chercher dans ?",
        "options": [
          "Uniquement Google",
          "Web, actualités, YouTube, Reddit, publications académiques",
          "Seulement Wikipedia",
          "Rien du tout"
        ],
        "correct": 1
      }
    ]
  }
];
