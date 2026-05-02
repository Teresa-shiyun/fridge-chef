import { RECIPES } from "./recipes";
import { PRICES, PANTRY_DEFAULTS } from "./prices";
import type {
  Recipe,
  RecipeIngredient,
  Preferences,
  ScoredRecipe,
  ShoppingListItem,
} from "./types";

function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, "_");
}

function ingredientCost(ing: RecipeIngredient): number {
  const price = PRICES[ing.id];
  if (!price) return 0;
  return price.pricePerUnit * ing.qty;
}

function recipeTotalCost(recipe: Recipe, opts?: { skipOwned?: Set<string> }): number {
  const owned = opts?.skipOwned ?? new Set<string>();
  return recipe.ingredients.reduce((sum, ing) => {
    if (ing.pantry || PANTRY_DEFAULTS.has(ing.id)) return sum;
    if (owned.has(ing.id)) return sum;
    return sum + ingredientCost(ing);
  }, 0);
}

function recipeCostPerServing(recipe: Recipe): number {
  return recipeTotalCost(recipe) / Math.max(1, recipe.servings);
}

function dietAllows(recipe: Recipe, diet: Preferences["diet"]): boolean {
  if (diet === "any") return true;
  if (diet === "vegetarian") return recipe.diet.includes("vegetarian");
  if (diet === "vegan") return recipe.diet.includes("vegan");
  if (diet === "pescatarian") {
    return (
      recipe.diet.includes("vegetarian") ||
      recipe.diet.includes("vegan") ||
      recipe.diet.includes("pescatarian")
    );
  }
  return true;
}

export function scoreRecipes(
  rawIngredients: string[],
  prefs: Preferences
): ScoredRecipe[] {
  const owned = new Set(rawIngredients.map(normalize).filter(Boolean));

  return RECIPES
    .filter((r) => dietAllows(r, prefs.diet))
    .map((recipe) => {
      const nonPantry = recipe.ingredients.filter(
        (i) => !i.pantry && !PANTRY_DEFAULTS.has(i.id)
      );
      const matched = nonPantry.filter((i) => owned.has(i.id));
      const missing = nonPantry.filter((i) => !owned.has(i.id));
      const matchPct = nonPantry.length === 0 ? 0 : matched.length / nonPantry.length;
      const cps = recipeCostPerServing(recipe);

      const overlapScore = matchPct;
      const budgetScore =
        prefs.budgetPerMeal <= 0
          ? 1
          : Math.max(0, Math.min(1, 1 - Math.max(0, cps - prefs.budgetPerMeal) / prefs.budgetPerMeal));
      const timeScore =
        prefs.maxTimeMins <= 0
          ? 1
          : Math.max(0, Math.min(1, 1 - Math.max(0, recipe.timeMins - prefs.maxTimeMins) / prefs.maxTimeMins));

      const score = overlapScore * 0.6 + budgetScore * 0.2 + timeScore * 0.2;

      return {
        recipe,
        score,
        matchedCount: matched.length,
        totalNonPantry: nonPantry.length,
        matchPct,
        missing,
        estimatedCostPerServing: cps,
      } satisfies ScoredRecipe;
    })
    .sort((a, b) => b.score - a.score);
}

export function buildShoppingList(
  recipeIds: string[],
  ownedIngredients: string[]
): ShoppingListItem[] {
  const owned = new Set(ownedIngredients.map(normalize).filter(Boolean));
  const totals = new Map<string, number>();

  for (const id of recipeIds) {
    const recipe = RECIPES.find((r) => r.id === id);
    if (!recipe) continue;
    for (const ing of recipe.ingredients) {
      if (ing.pantry || PANTRY_DEFAULTS.has(ing.id)) continue;
      if (owned.has(ing.id)) continue;
      totals.set(ing.id, (totals.get(ing.id) ?? 0) + ing.qty);
    }
  }

  const items: ShoppingListItem[] = [];
  for (const [id, qty] of totals) {
    const price = PRICES[id];
    if (!price) continue;
    const roundedQty = price.unit === "each" || price.unit === "can" || price.unit === "pack"
      ? Math.ceil(qty)
      : Math.round(qty * 10) / 10;
    items.push({
      id,
      label: price.label,
      qty: roundedQty,
      unit: price.unit,
      cost: Math.round(price.pricePerUnit * roundedQty * 100) / 100,
    });
  }

  return items.sort((a, b) => a.label.localeCompare(b.label));
}

export function totalShoppingCost(items: ShoppingListItem[]): number {
  return Math.round(items.reduce((sum, i) => sum + i.cost, 0) * 100) / 100;
}
