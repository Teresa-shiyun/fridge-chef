"use client";

import type { WeeklyPlan } from "@/lib/types";
import { RECIPE_BY_ID } from "@/lib/recipes";
import ShoppingList from "./ShoppingList";

type Props = {
  plan: WeeklyPlan;
  onSave?: () => void;
  onDelete?: () => void;
  onOpenRecipe?: (recipeId: string) => void;
  saved?: boolean;
};

export default function MealPlanView({ plan, onSave, onDelete, onOpenRecipe, saved }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">This week's plan</h3>
          <p className="text-sm text-slate-500">
            {plan.days.length} dinners · estimated cost{" "}
            <span className="font-semibold text-slate-800">£{plan.totalCost.toFixed(2)}</span>
          </p>
        </div>
        <div className="flex gap-2">
          {onSave && !saved && (
            <button
              type="button"
              onClick={onSave}
              className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-700"
            >
              Save plan
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2">
        {plan.days.map(({ day, recipeId }) => {
          const r = RECIPE_BY_ID[recipeId];
          if (!r) return null;
          return (
            <button
              key={`${day}-${recipeId}`}
              type="button"
              onClick={() => onOpenRecipe?.(recipeId)}
              className="rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-brand-300 hover:shadow-card"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {day}
              </p>
              <div className="mt-1 text-2xl">{r.emoji}</div>
              <p className="mt-1 text-sm font-medium text-slate-900 leading-tight">
                {r.name}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{r.timeMins} min</p>
            </button>
          );
        })}
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Shopping list
        </h4>
        <ShoppingList items={plan.shoppingList} total={plan.totalCost} />
      </div>
    </div>
  );
}
