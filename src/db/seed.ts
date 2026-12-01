import { db } from './client';
import {
  ingredients,
  recipes,
  recipeTags,
  steps,
  tags,
  type NewIngredient,
  type NewRecipe,
  type NewStep,
} from './schema';

type SeedRecipe = {
  recipe: NewRecipe;
  ingredients: Omit<NewIngredient, 'recipeId' | 'position'>[];
  steps: Omit<NewStep, 'recipeId' | 'position'>[];
  tags: string[];
};

const SEED: SeedRecipe[] = [
  {
    recipe: {
      title: 'Velouté de potimarron',
      description: 'Un velouté doux et réconfortant, parfait pour les soirs d’automne.',
      prepMinutes: 15,
      cookMinutes: 25,
      servings: 4,
      difficulty: 'facile',
    },
    ingredients: [
      { name: 'potimarron', quantity: 1, unit: null },
      { name: 'oignon', quantity: 1, unit: null },
      { name: 'bouillon de légumes', quantity: 750, unit: 'ml' },
      { name: 'crème fraîche', quantity: 10, unit: 'cl' },
      { name: 'huile d’olive', quantity: 1, unit: 'c. à s.' },
      { name: 'sel et poivre', quantity: null, unit: null },
    ],
    steps: [
      { text: 'Laver le potimarron, retirer les graines et le couper en cubes (inutile de l’éplucher).' },
      { text: 'Émincer l’oignon et le faire revenir dans l’huile d’olive.', timerMinutes: 5 },
      { text: 'Ajouter le potimarron et le bouillon, puis laisser cuire à feu moyen.', timerMinutes: 20 },
      { text: 'Mixer, ajouter la crème, saler et poivrer.' },
    ],
    tags: ['végétarien', 'de saison'],
  },
  {
    recipe: {
      title: 'Crêpes',
      description: 'La recette de base, inratable.',
      prepMinutes: 10,
      cookMinutes: 20,
      servings: 6,
      difficulty: 'facile',
      isFavorite: true,
    },
    ingredients: [
      { name: 'farine', quantity: 250, unit: 'g' },
      { name: 'œufs', quantity: 4, unit: null },
      { name: 'lait', quantity: 50, unit: 'cl' },
      { name: 'beurre fondu', quantity: 50, unit: 'g' },
      { name: 'sucre', quantity: 1, unit: 'c. à s.' },
      { name: 'sel', quantity: 1, unit: 'pincée' },
    ],
    steps: [
      { text: 'Mélanger la farine, le sucre et le sel, puis creuser un puits.' },
      { text: 'Ajouter les œufs puis le lait petit à petit en fouettant pour éviter les grumeaux.' },
      { text: 'Incorporer le beurre fondu et laisser reposer la pâte.', timerMinutes: 60 },
      { text: 'Cuire les crêpes dans une poêle chaude légèrement beurrée, environ 1 minute par face.' },
    ],
    tags: ['dessert', 'végétarien'],
  },
  {
    recipe: {
      title: 'Gratin dauphinois',
      description: 'Le classique fondant, sans fromage.',
      prepMinutes: 20,
      cookMinutes: 60,
      servings: 6,
      difficulty: 'moyen',
    },
    ingredients: [
      { name: 'pommes de terre', quantity: 1.5, unit: 'kg' },
      { name: 'lait entier', quantity: 50, unit: 'cl' },
      { name: 'crème liquide', quantity: 25, unit: 'cl' },
      { name: 'gousse d’ail', quantity: 1, unit: null },
      { name: 'noix de muscade', quantity: null, unit: null },
      { name: 'beurre', quantity: 20, unit: 'g' },
    ],
    steps: [
      { text: 'Préchauffer le four à 160 °C. Frotter le plat avec l’ail puis le beurrer.' },
      { text: 'Éplucher les pommes de terre et les couper en fines rondelles, sans les laver.' },
      { text: 'Les faire frémir dans le lait et la crème avec sel, poivre et muscade.', timerMinutes: 10 },
      { text: 'Verser dans le plat et enfourner.', timerMinutes: 60 },
    ],
    tags: ['végétarien', 'plat'],
  },
];

/** Insère des recettes d'exemple si la base est vide. */
export async function seedIfEmpty() {
  const existing = await db.select({ id: recipes.id }).from(recipes).limit(1);
  if (existing.length > 0) return;

  const tagIds = new Map<string, number>();
  const allTagNames = [...new Set(SEED.flatMap((s) => s.tags))];
  for (const name of allTagNames) {
    const [tag] = await db.insert(tags).values({ name }).returning({ id: tags.id });
    tagIds.set(name, tag.id);
  }

  for (const s of SEED) {
    const [recipe] = await db.insert(recipes).values(s.recipe).returning({ id: recipes.id });

    await db
      .insert(ingredients)
      .values(s.ingredients.map((i, position) => ({ ...i, recipeId: recipe.id, position })));

    await db
      .insert(steps)
      .values(s.steps.map((st, position) => ({ ...st, recipeId: recipe.id, position })));

    await db
      .insert(recipeTags)
      .values(s.tags.map((name) => ({ recipeId: recipe.id, tagId: tagIds.get(name)! })));
  }
}
