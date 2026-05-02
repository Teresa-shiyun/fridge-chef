export type Diet = "any" | "vegetarian" | "vegan" | "pescatarian";

export type Cuisine =
  | "british"
  | "italian"
  | "indian"
  | "chinese"
  | "mexican"
  | "middle-eastern"
  | "mediterranean"
  | "american"
  | "thai";

export type RecipeIngredient = {
  id: string;
  display: string;
  qty: number;
  pantry?: boolean;
};

export type Recipe = {
  id: string;
  name: string;
  emoji: string;
  cuisine: Cuisine;
  diet: Exclude<Diet, "any">[];
  servings: number;
  timeMins: number;
  ingredients: RecipeIngredient[];
  steps: string[];
};

export type PriceUnit = "each" | "g" | "ml" | "tsp" | "tbsp" | "can" | "pack";

export type PriceEntry = {
  id: string;
  label: string;
  unit: PriceUnit;
  pricePerUnit: number;
  category:
    | "produce"
    | "protein"
    | "dairy"
    | "pantry"
    | "grains"
    | "frozen"
    | "spice"
    | "bakery";
};

export type Preferences = {
  diet: Diet;
  budgetPerMeal: number;
  weeklyBudget: number;
  maxTimeMins: number;
};

export type ScoredRecipe = {
  recipe: Recipe;
  score: number;
  matchedCount: number;
  totalNonPantry: number;
  matchPct: number;
  missing: RecipeIngredient[];
  estimatedCostPerServing: number;
};

export type ShoppingListItem = {
  id: string;
  label: string;
  qty: number;
  unit: PriceUnit;
  cost: number;
};

export type WeeklyPlan = {
  id: string;
  createdAt: number;
  days: { day: string; recipeId: string }[];
  totalCost: number;
  shoppingList: ShoppingListItem[];
};
