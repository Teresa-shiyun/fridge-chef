"use client";

import type { Recipe, WeeklyPlan } from "@/lib/types";
import { RECIPE_BY_ID } from "@/lib/recipes";

type Props = {
  favoriteIds: string[];
  savedPlans: WeeklyPlan[];
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenPlan: (plan: WeeklyPlan) => void;
  onUnfavorite: (id: string) => void;
  onDeletePlan: (id: string) => void;
};

export default function FavoritesPanel({
  favoriteIds,
  savedPlans,
  onOpenRecipe,
  onOpenPlan,
  onUnfavorite,
  onDeletePlan,
}: Props) {
  const favoriteRecipes = favoriteIds
    .map((id) => RECIPE_BY_ID[id])
    .filter((r): r is Recipe => Boolean(r));

  return (
    <div className="space-y-8">
      <section>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Saved recipes ({favoriteRecipes.length})
        </h3>
        {favoriteRecipes.length === 0 ? (
          <p className="text-sm text-slate-500">
            Tap the heart on any recipe to save it here.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {favoriteRecipes.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-card"
              >
                <button
                  type="button"
                  onClick={() => onOpenRecipe(r)}
                  className="flex flex-1 items-center gap-3 text-left"
                >
                  <span className="text-2xl">{r.emoji}</span>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{r.name}</p>
                    <p className="text-xs text-slate-500 capitalize">
                      {r.cuisine} · {r.timeMins} min
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onUnfavorite(r.id)}
                  className="text-xl text-rose-500"
                  aria-label="Remove from favorites"
                >
                  ♥
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Saved meal plans ({savedPlans.length})
        </h3>
        {savedPlans.length === 0 ? (
          <p className="text-sm text-slate-500">
            Generate a weekly plan and tap "Save plan" to keep it here.
          </p>
        ) : (
          <ul className="space-y-2">
            {savedPlans.map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-card"
              >
                <button
                  type="button"
                  onClick={() => onOpenPlan(p)}
                  className="flex-1 text-left"
                >
                  <p className="text-sm font-medium text-slate-900">
                    {new Date(p.createdAt).toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-xs text-slate-500">
                    {p.days.length} dinners · £{p.totalCost.toFixed(2)} total
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onDeletePlan(p.id)}
                  className="text-xs font-medium text-rose-600 hover:text-rose-700"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
