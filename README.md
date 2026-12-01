# Carnet de recettes — projet d'entraînement React Native

Expo + Expo Router + TypeScript + SQLite (expo-sqlite) + Drizzle ORM.

## Lancer le projet

```bash
# 1. Installer les dépendances
npm install

# 2. Aligner les versions sur le SDK Expo le plus récent
#    (Expo Go, sur le téléphone, ne fait tourner que le dernier SDK)
npx expo install expo@latest
npx expo install --fix

# 3. Générer la première migration à partir du schéma
#    → crée le dossier drizzle/ (fichier SQL + migrations.js)
npm run db:generate

# 4. Démarrer, puis scanner le QR code avec l'application Expo Go
npx expo start
```

En cas de cache bizarre après la modification de babel.config.js : `npx expo start -c`.

## Structure

```
app/                      ← routes (Expo Router, routage par fichiers)
  _layout.tsx             ← Stack racine, thème clair/sombre, initialisation BDD
  (tabs)/_layout.tsx      ← barre d'onglets
  (tabs)/index.tsx        ← liste des recettes
  (tabs)/favoris.tsx      ← favoris
  (tabs)/courses.tsx      ← liste de courses (à construire)
  recipe/[id].tsx         ← détail d'une recette (route dynamique)
src/
  db/schema.ts            ← tables + relations Drizzle
  db/client.ts            ← ouverture de la base SQLite
  db/queries.ts           ← requêtes réutilisables
  db/seed.ts              ← 3 recettes d'exemple
  db/DatabaseGate.tsx     ← migrations + seed avant d'afficher l'app
  components/             ← RecipeCard, RecipeList, FavoriteButton, EmptyState
  lib/format.ts           ← formatage des durées et quantités
drizzle/                  ← généré par `npm run db:generate`
```

## À savoir

- **Modifier le schéma** : éditer `src/db/schema.ts`, puis relancer `npm run db:generate`.
  Drizzle crée une nouvelle migration, appliquée automatiquement au démarrage.
- **Repartir d'une base vide** : supprimer l'app Expo Go du téléphone (ou ses données),
  ou changer temporairement le nom du fichier dans `src/db/client.ts`.
- **useLiveQuery** : les écrans se mettent à jour tout seuls quand les données changent
  (essayez le cœur dans le détail, puis revenez à la liste).
- L'alias `@/` pointe vers `src/` (voir tsconfig.json).

## Prochaines étapes

3. Formulaire de création et d'édition (React Hook Form + Zod, `useFieldArray`)
4. Photos (expo-image-picker + expo-file-system)
5. Recherche plein texte (FTS5) et filtres par tags
6. Portions ajustables, mode cuisine, minuteurs, liste de courses
