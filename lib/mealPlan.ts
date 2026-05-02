import { RECIPES } from "./recipes";
import { PANTRY_DEFAULTS } from "./prices";
import { scoreRecipes, buildShoppingList, totalShoppingCost } from "./generator";
import type { Preferences, Recipe, WeeklyPlan } from "./types";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function nonPantryIds(recipe: Recipe): string[] {
  return recipe.ingredients
    .filter((i) => !i.pantry && !PANTRY_DEFAULTS.has(i.id))
    .map((i) => i.id);
}

function overlapWith(recipe: Recipe, pool: Set<string>): number {
  const ids = nonPantryIds(recipe);
  if (ids.length === 0) return 0;
  let hits = 0;
  for (const id of ids) if (pool.has(id)) hits++;
  return hits / ids.length;
}

/**
 * Greedy weekly plan: pick the highest-scoring recipe first, then iteratively
 * pick recipes that maximise ingredient overlap with what's already in the cart
 * (so the shopping list shrinks). Respects diet, time, and weekly budget.
 */
export function generateWeeklyPlan(
  ownedIngredients: string[],
  prefs: Preferences
): WeeklyPlan {
  const scored = scoreRecipes(ownedIngredients, prefs);
  if (scored.length === 0) {
    return {
      id: `plan-${Date.now()}`,
      createdAt: Date.now(),
      days: [],
      totalCost: 0,
      shoppingList: [],
    };
  }

  const picked: Recipe[] = [];
  const cartIngredients = new Set<string>(
    ownedIngredients.map((s) => s.trim().toLowerCase().replace(/\s+/g, "_"))
  );

  const seenIds = new Set<string>();
  const candidates = scored.map((s) => s.recipe);

  // Seed with the best-scoring recipe
  picked.push(candidates[0]);
  seenIds.add(candidates[0].id);
  for (const id of nonPantryIds(candidates[0])) cartIngredients.add(id);

  while (picked.length < 7) {
    const remaining = candidates.filter((r) => !seenIds.has(r.id));
    if (remaining.length === 0) {
      // We've used every unique recipe; cycle back through best-scoring ones.
      const cycle = candidates[picked.length % candidates.length];
      picked.push(cycle);
      continue;
    }

    // Rank remaining by overlap with current cart (descending), tie-break by score.
    const ranked = remaining
      .map((r) => ({
        r,
        overlap: overlapWith(r, cartIngredients),
        score: scored.find((s) => s.recipe.id === r.id)?.score ?? 0,
      }))
      .sort((a, b) => (b.overlap - a.overlap) || (b.score - a.score));

    const next = ranked[0].r;
    picked.push(next);
    seenIds.add(next.id);
    for (const id of nonPantryIds(next)) cartIngredients.add(id);

    // Budget guardrail: bail early if we're way over weekly budget
    const interimList = buildShoppingList(picked.map((p) => p.id), ownedIngredients);
    if (prefs.weeklyBudget > 0 && totalShoppingCost(interimList) > prefs.weeklyBudget * 1.4) {
      break;
    }
  }

  const shoppingList = buildShoppingList(picked.map((p) => p.id), ownedIngredients);
  const totalCost = totalShoppingCost(shoppingList);

  return {
    id: `plan-${Date.now()}`,
    createdAt: Date.now(),
    days: picked.map((r, i) => ({ day: DAYS[i] ?? `Day ${i + 1}`, recipeId: r.id })),
    totalCost,
    shoppingList,
  };
}
