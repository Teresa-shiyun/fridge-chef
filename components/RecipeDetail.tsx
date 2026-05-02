"use client";

import { useEffect } from "react";
import type { Recipe } from "@/lib/types";

type Props = {
  recipe: Recipe;
  ownedIngredients: string[];
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export default function RecipeDetail({
  recipe,
  ownedIngredients,
  onClose,
  isFavorite,
  onToggleFavorite,
}: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const owned = new Set(ownedIngredients);

  return (
    <div
      className="fixed inset-0 z-30 flex items-end sm:items-center justify-center bg-slate-900/50 p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{recipe.emoji}</span>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{recipe.name}</h2>
              <p className="text-xs text-slate-500 capitalize">
                {recipe.cuisine} · {recipe.timeMins} min · serves {recipe.servings}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleFavorite}
              className="text-2xl text-slate-300 hover:text-rose-500"
              aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
            >
              {isFavorite ? "♥" : "♡"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-5">
          <div className="sm:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Ingredients
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm">
              {recipe.ingredients.map((ing, i) => {
                const have = owned.has(ing.id);
                return (
                  <li key={`${ing.id}-${i}`} className="flex items-start gap-2">
                    <span
                      className={`mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full ${
                        have ? "bg-brand-500" : ing.pantry ? "bg-slate-300" : "bg-amber-400"
                      }`}
                      title={have ? "You have this" : ing.pantry ? "Pantry staple" : "Need to buy"}
                    />
                    <span className={have ? "text-slate-900" : "text-slate-700"}>
                      {ing.display}
                      {ing.pantry && (
                        <span className="ml-1 text-xs text-slate-400">(pantry)</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-brand-500" /> Have
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-amber-400" /> Buy
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-slate-300" /> Pantry
              </span>
            </div>
          </div>

          <div className="sm:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Method
            </h3>
            <ol className="mt-3 space-y-3 text-sm text-slate-700">
              {recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
