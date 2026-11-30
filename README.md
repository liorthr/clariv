# Clariv — plateforme de formation IA

Plateforme « Apprendre à générer des revenus avec l'IA », migrée depuis Base44 et entièrement refondue.
**100 % gratuite à héberger** : site, serveur et base de données sur l'offre gratuite de Cloudflare (sans carte bancaire).

| Adresse | Contenu | Accès |
|---|---|---|
| `/form` | Test d'orientation (9 questions) → programme personnalisé → création du compte | Public |
| `/connexion` | Connexion, inscription, mot de passe oublié | Public |
| `/` | Tableau de bord : reprise de la leçon en cours, statistiques, parcours recommandés | Connecté |
| `/parcours`, `/parcours/:id` | Les 6 parcours et leurs leçons | Connecté |
| `/lecon/:parcours/:leçon` | Cours, conseils, exercice pratique, notes personnelles, quiz de validation | Connecté |
| `/aide` | FAQ + formulaire de contact | Connecté |
| `/profil` | Nom, téléphone, objectifs, mot de passe | Connecté |
| `/admin` | Membres (+ réinitialisation de mot de passe), progression, prospects (export CSV), messages | Admin |
| `/merci` | Page de retour après paiement (Stripe, plus tard) | Public |

**Contenu** : 6 parcours, 29 leçons, 98 questions de quiz, dans `src/content/` (un fichier par parcours).
Une leçon se débloque quand le quiz de la précédente est réussi à 60 %.

## Architecture

- `src/` : le site (React + Vite + Tailwind CSS)
- `functions/api/[[path]].js` : le serveur (Cloudflare Pages Functions) : comptes, sessions, progression, prospects, messages, admin
- Base de données : **Cloudflare D1** (SQLite). Les tables sont créées automatiquement au premier lancement.
- Sécurité : mots de passe hachés (PBKDF2 + sel), session en cookie `HttpOnly`, blocage après 8 essais ratés, protection CSRF, accès admin contrôlé côté serveur.

Si la base n'est pas branchée, le site passe automatiquement en **mode démo** (données dans le navigateur, bandeau jaune).

## Mise en ligne sur Cloudflare (gratuit)

1. Créer un compte sur https://dash.cloudflare.com/sign-up (gratuit, sans carte bancaire).
2. **Storage & Databases → D1 → Create** : nommer la base `clariv`.
3. **Workers & Pages → Create → Pages → Connect to Git** : choisir le dépôt `liorthr/clariv`.
   - Framework preset : **Vite** (ou commande `npm run build`, dossier `dist`).
   - Cliquer sur **Save and Deploy**.
4. Dans le projet Pages → **Settings → Bindings → Add → D1 database** : nom de variable **`DB`**, base `clariv` (en Production).
5. **Settings → Variables and Secrets → Add** : `ADMIN_EMAIL` = votre email (ce compte sera administrateur).
6. **Deployments → … → Retry deployment** pour prendre en compte la base et la variable.
7. Le site est en ligne sur `https://clariv.pages.dev` (ou un nom proche). Créez votre compte avec l'email admin.

Chaque modification envoyée sur GitHub est remise en ligne automatiquement. Un nom de domaine se branche dans **Custom domains**.

## Mot de passe oublié

Pas de service d'email payant : la demande apparaît dans **Admin → Messages**. L'admin clique sur
**Membres → Réinitialiser le mot de passe**, transmet le mot de passe provisoire au membre, qui le change dans son profil.

## Lancer en local

```bash
npm install
npm run dev               # site seul, en mode démo
npm run dev:cloudflare    # site + serveur + base D1 locale (http://localhost:8788)
```

## Limites de l'offre gratuite Cloudflare

Environ 100 000 requêtes par jour et 500 Mo de base de données : largement suffisant pour des milliers de membres.
Au-delà, l'offre payante démarre à 5 $/mois.

## Stripe (plus tard)

Le point de branchement est indiqué dans `src/pages/form/Funnel.jsx` (étape de création du compte) ; le champ `plan`
de la table `users` est prévu pour distinguer les accès gratuits et payants.
