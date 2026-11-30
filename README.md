# Clariv — plateforme de formation IA

Plateforme de formation « Apprendre à générer des revenus avec l'IA », migrée depuis Base44 et entièrement refondue.

| Adresse | Contenu | Accès |
|---|---|---|
| `/form` | Test d'orientation (9 questions) → programme personnalisé → création du compte | Public |
| `/connexion` | Connexion, inscription, mot de passe oublié | Public |
| `/` | Tableau de bord : reprise de la leçon en cours, statistiques, parcours recommandés | Connecté |
| `/parcours`, `/parcours/:id` | Les 6 parcours et leurs leçons | Connecté |
| `/lecon/:parcours/:leçon` | Cours, conseils, exercice pratique, notes personnelles, quiz de validation | Connecté |
| `/aide` | FAQ + formulaire de contact | Connecté |
| `/profil` | Nom, téléphone, objectifs, mot de passe | Connecté |
| `/admin` | Membres, progression, prospects (export CSV), messages | Admin |
| `/merci` | Page de retour après paiement (Stripe, plus tard) | Public |

**Contenu** : 6 parcours, 29 leçons, 98 questions de quiz — dans `src/content/` (un fichier par parcours, facile à modifier).
Une leçon se débloque quand le quiz de la précédente est réussi à 60 %.

## Technique

React + Vite + Tailwind CSS · base de données et comptes : **Supabase** (offre gratuite).

Sans configuration Supabase, l'application tourne en **mode démo** : tout est enregistré dans le navigateur
(le premier compte créé devient administrateur). Pratique pour tester, à ne pas utiliser en production.

## Brancher la base de données (Supabase, gratuit)

1. Créer un projet sur https://supabase.com (région Europe).
2. **SQL Editor** → coller le contenu de `supabase/schema.sql` → **Run**.
3. **Authentication → Sign In / Providers → Email** : désactiver « Confirm email » si vous voulez que les nouveaux inscrits accèdent directement à la plateforme (sinon ils doivent cliquer sur un lien reçu par email).
4. **Authentication → URL Configuration** : mettre l'adresse du site en ligne dans « Site URL ».
5. Récupérer l'URL du projet et la clé publique (**Project Settings → API**) et les mettre dans les variables d'environnement :
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=xxxx
   ```
6. Créer votre compte sur le site, puis dans le SQL Editor :
   ```sql
   update public.profiles set is_admin = true where email = 'votre@email.com';
   ```

## Lancer en local

```bash
npm install
cp .env.example .env   # facultatif : sans clés = mode démo
npm run dev
```

## Mise en ligne (Vercel, gratuit)

vercel.com → Add New → Project → importer `liorthr/clariv` → ajouter les 2 variables d'environnement → Deploy.
Le fichier `vercel.json` gère les adresses de la plateforme. Chaque modification poussée sur GitHub est mise en ligne automatiquement.

## Stripe (plus tard)

Le point de branchement est indiqué dans `src/pages/form/Funnel.jsx` (étape de création du compte) ; le champ `plan`
de la table `profiles` est prévu pour distinguer les accès gratuits et payants.
