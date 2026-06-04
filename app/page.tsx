"use client";

import { useEffect, useMemo, useState } from "react";
import IngredientInput from "@/components/IngredientInput";
import PreferencesForm from "@/components/PreferencesForm";
import RecipeCard from "@/components/RecipeCard";
import RecipeDetail from "@/components/RecipeDetail";
import MealPlanView from "@/components/MealPlanView";
import FavoritesPanel from "@/components/FavoritesPanel";
import { scoreRecipes } from "@/lib/generator";
import { generateWeeklyPlan } from "@/lib/mealPlan";
import { storage } from "@/lib/storage";
import { RECIPE_BY_ID } from "@/lib/recipes";
import type { Preferences, Recipe, WeeklyPlan } from "@/lib/types";

type Tab = "generator" | "plan" | "favorites";

const DEFAULT_PREFS: Preferences = {
  diet: "any",
  budgetPerMeal: 3,
  weeklyBudget: 25,
  maxTimeMins: 40,
};

const STARTER_INGREDIENTS = ["onion", "garlic", "pasta", "tomato_can", "egg"];

export default function HomePage() {
  const [hydrated, setHydrated] = useState(false);
  const [tab, setTab] = useState<Tab>("generator");

  const [ingredients, setIngredients] = useState<string[]>(STARTER_INGREDIENTS);
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFS);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [plans, setPlans] = useState<WeeklyPlan[]>([]);

  const [openRecipe, setOpenRecipe] = useState<Recipe | null>(null);
  const [currentPlan, setCurrentPlan] = useState<WeeklyPlan | null>(null);
  const [planSaved, setPlanSaved] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    setFavorites(storage.getFavorites());
    setPlans(storage.getPlans());
    const savedPrefs = storage.getPrefs<Preferences | null>(null);
    if (savedPrefs) setPrefs(savedPrefs);
    const savedPantry = storage.getPantry();
    if (savedPantry.length > 0) setIngredients(savedPantry);
    setHydrated(true);
  }, []);

  // Persist on change
  useEffect(() => {
    if (hydrated) storage.setPrefs(prefs);
  }, [prefs, hydrated]);

  useEffect(() => {
    if (hydrated) storage.setPantry(ingredients);
  }, [ingredients, hydrated]);

  const scored = useMemo(() => scoreRecipes(ingredients, prefs), [ingredients, prefs]);
  const topResults = scored.slice(0, 9);

  function toggleFavorite(id: string) {
    const next = storage.toggleFavorite(id);
    setFavorites(next);
  }

  function handleGeneratePlan() {
    const plan = generateWeeklyPlan(ingredients, prefs);
    setCurrentPlan(plan);
    setPlanSaved(false);
  }

  function handleSavePlan() {
    if (!currentPlan) return;
    const next = storage.savePlan(currentPlan);
    setPlans(next);
    setPlanSaved(true);
  }

  function handleDeletePlan(id: string) {
    const next = storage.deletePlan(id);
    setPlans(next);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
      <header className="mb-8">
        <div className="flex items-center gap-2 text-2xl font-bold text-slate-900">
          <span>🥬</span>
          <span>FridgeChef</span>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Turn what's in your fridge into recipes, a shopping list, and a weekly meal
          plan — built for student budgets.
        </p>
      </header>

      <nav className="mb-6 flex gap-1 rounded-xl bg-slate-100 p-1 text-sm font-medium">
        {([
          ["generator", "Recipes"],
          ["plan", "Weekly plan"],
          ["favorites", `Saved${favorites.length ? ` (${favorites.length})` : ""}`],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 rounded-lg px-3 py-2 transition ${
              tab === key
                ? "bg-white text-slate-900 shadow-card"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {(tab === "generator" || tab === "plan") && (
        <section className="mb-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
          <IngredientInput ingredients={ingredients} onChange={setIngredients} />
          <PreferencesForm prefs={prefs} onChange={setPrefs} />
        </section>
      )}

      {tab === "generator" && (
        <section>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              {ingredients.length === 0 ? "All recipes" : "Best matches"}
            </h2>
            <p className="text-xs text-slate-500">
              {topResults.length} of {scored.length} shown
            </p>
          </div>

          {topResults.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              No recipes match these preferences — try relaxing the diet or budget.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {topResults.map((s) => (
                <RecipeCard
                  key={s.recipe.id}
                  scored={s}
                  isFavorite={favorites.includes(s.recipe.id)}
                  onOpen={() => setOpenRecipe(s.recipe)}
                  onToggleFavorite={() => toggleFavorite(s.recipe.id)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {tab === "plan" && (
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Weekly meal plan</h2>
              <p className="text-sm text-slate-500">
                Generates 7 dinners that share ingredients to keep your shopping list small.
              </p>
            </div>
            <button
              type="button"
              onClick={handleGeneratePlan}
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              {currentPlan ? "Regenerate" : "Generate plan"}
            </button>
          </div>

          {currentPlan ? (
            <MealPlanView
              plan={currentPlan}
              onSave={handleSavePlan}
              saved={planSaved}
              onOpenRecipe={(id) => {
                const r = RECIPE_BY_ID[id];
                if (r) setOpenRecipe(r);
              }}
            />
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Tap "Generate plan" to build your week.
            </p>
          )}
        </section>
      )}

      {tab === "favorites" && (
        <section>
          <FavoritesPanel
            favoriteIds={favorites}
            savedPlans={plans}
            onOpenRecipe={(r) => setOpenRecipe(r)}
            onOpenPlan={(p) => {
              setCurrentPlan(p);
              setPlanSaved(true);
              setTab("plan");
            }}
            onUnfavorite={toggleFavorite}
            onDeletePlan={handleDeletePlan}
          />
        </section>
      )}

      {openRecipe && (
        <RecipeDetail
          recipe={openRecipe}
          ownedIngredients={ingredients}
          onClose={() => setOpenRecipe(null)}
          isFavorite={favorites.includes(openRecipe.id)}
          onToggleFavorite={() => toggleFavorite(openRecipe.id)}
        />
      )}

      <footer className="mt-16 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
        FridgeChef · Built by Shiyun Ni with Next.js, TypeScript & Tailwind ·{" "}
        <a
          href="https://github.com/Teresa-shiyun/fridge-chef"
          target="_blank"
          rel="noreferrer"
          className="text-slate-500 hover:text-slate-700"
        >
          View source
        </a>
      </footer>
    </div>
  );
}
