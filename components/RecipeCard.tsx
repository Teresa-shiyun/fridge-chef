"use client";

import type { ScoredRecipe } from "@/lib/types";

type Props = {
  scored: ScoredRecipe;
  isFavorite: boolean;
  onOpen: () => void;
  onToggleFavorite: () => void;
};

export default function RecipeCard({ scored, isFavorite, onOpen, onToggleFavorite }: Props) {
  const { recipe, matchPct, matchedCount, totalNonPantry, estimatedCostPerServing, missing } = scored;
  const matchPctRounded = Math.round(matchPct * 100);

  return (
    <div className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-brand-300 hover:shadow-md">
      <button
        type="button"
        onClick={onToggleFavorite}
        className="absolute right-4 top-4 text-xl text-slate-300 hover:text-rose-500"
        aria-label={isFavorite ? "Remove from favorites" : "Save to favorites"}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <div className="flex items-start gap-3">
        <div className="text-3xl">{recipe.emoji}</div>
        <div className="min-w-0 flex-1 pr-6">
          <h3 className="text-base font-semibold text-slate-900 leading-tight">
            {recipe.name}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 capitalize">
            {recipe.cuisine} · {recipe.timeMins} min · serves {recipe.servings}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-brand-700">{matchPctRounded}%</span>
          <span className="text-slate-500">match ({matchedCount}/{totalNonPantry})</span>
        </div>
        <div className="text-slate-500">
          ≈ <span className="font-semibold text-slate-800">£{estimatedCostPerServing.toFixed(2)}</span>/serving
        </div>
      </div>

      {missing.length > 0 && (
        <div className="mt-3 text-xs text-slate-600">
          <span className="text-slate-400">Need: </span>
          {missing.slice(0, 4).map((m) => m.display).join(", ")}
          {missing.length > 4 && ` +${missing.length - 4} more`}
        </div>
      )}

      <button
        type="button"
        onClick={onOpen}
        className="mt-4 self-start text-sm font-medium text-brand-700 hover:text-brand-800"
      >
        View recipe →
      </button>
    </div>
  );
}
