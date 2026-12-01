import { desc, eq } from 'drizzle-orm';

import { db } from './client';
import { recipes } from './schema';

/** Liste des recettes, les plus récentes d'abord. */
export function recipeListQuery(onlyFavorites = false) {
  return db
    .select()
    .from(recipes)
    .where(onlyFavorites ? eq(recipes.isFavorite, true) : undefined)
    .orderBy(desc(recipes.createdAt));
}

/** Une recette avec ses ingrédients, étapes et tags, dans l'ordre. */
export function recipeDetailQuery(id: number) {
  return db.query.recipes.findFirst({
    where: eq(recipes.id, id),
    with: {
      ingredients: { orderBy: (i, { asc }) => [asc(i.position)] },
      steps: { orderBy: (s, { asc }) => [asc(s.position)] },
      recipeTags: { with: { tag: true } },
    },
  });
}

export async function setFavorite(id: number, isFavorite: boolean) {
  await db.update(recipes).set({ isFavorite }).where(eq(recipes.id, id));
}
