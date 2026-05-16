# Dégât Max — PWA de soirée

Application mobile-first pour animer des soirées entre amis et couples.

## Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase
- next-pwa

## Structure
- `app/` : pages et routage
- `components/` : composants UI
- `lib/` : types et client Supabase
- `public/` : assets statiques et manifeste PWA
- `scripts/seed.ts` : script de seed Supabase

## Démarrage
1. Installer les dépendances : `npm install`
2. Lancer en développement : `npm run dev`
3. Construire : `npm run build`

## Seed Supabase
Définir les variables :
- `SUPABASE_URL`
- `SUPABASE_SERVICE_KEY`

Puis exécuter : `npm run seed`

## Pages principales
- `/` : accueil
- `/jeu/[id]` : configuration du jeu
- `/jeu/[id]/partie` : partie en cours
- `/parametres` : paramètres globaux
- `/a-propos` : informations et règles
