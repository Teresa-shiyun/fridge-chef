"use client";

import { useMemo, useState } from "react";
import { ALL_INGREDIENT_IDS } from "@/lib/recipes";
import { PRICES } from "@/lib/prices";

type Props = {
  ingredients: string[];
  onChange: (next: string[]) => void;
};

export default function IngredientInput({ ingredients, onChange }: Props) {
  const [draft, setDraft] = useState("");

  const suggestions = useMemo(() => {
    const q = draft.trim().toLowerCase();
    if (!q) return [];
    return ALL_INGREDIENT_IDS.filter((id) => {
      if (ingredients.includes(id)) return false;
      const label = PRICES[id]?.label.toLowerCase() ?? id;
      return id.includes(q.replace(/\s+/g, "_")) || label.includes(q);
    }).slice(0, 6);
  }, [draft, ingredients]);

  function addIngredient(raw: string) {
    const id = raw.trim().toLowerCase().replace(/\s+/g, "_");
    if (!id) return;
    if (ingredients.includes(id)) return;
    onChange([...ingredients, id]);
    setDraft("");
  }

  function removeIngredient(id: string) {
    onChange(ingredients.filter((x) => x !== id));
  }

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-2">
        What's in your fridge?
      </label>

      <div className="relative">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (suggestions[0]) addIngredient(suggestions[0]);
              else addIngredient(draft);
            }
          }}
          placeholder="e.g. onion, pasta, eggs…"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
        />

        {suggestions.length > 0 && (
          <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
            {suggestions.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => addIngredient(id)}
                  className="block w-full px-3 py-2 text-left text-sm hover:bg-brand-50"
                >
                  {PRICES[id]?.label ?? id}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {ingredients.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {ingredients.map((id) => (
            <span
              key={id}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-800"
            >
              {PRICES[id]?.label ?? id}
              <button
                type="button"
                onClick={() => removeIngredient(id)}
                className="text-brand-700 hover:text-brand-900"
                aria-label={`Remove ${id}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p className="mt-3 text-xs text-slate-500">
          Tip: add at least 3-4 ingredients for better matches. Salt, pepper and oil are assumed.
        </p>
      )}
    </div>
  );
}
