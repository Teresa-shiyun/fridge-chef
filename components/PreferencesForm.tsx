"use client";

import type { Preferences, Diet } from "@/lib/types";

type Props = {
  prefs: Preferences;
  onChange: (next: Preferences) => void;
};

const DIETS: { value: Diet; label: string }[] = [
  { value: "any", label: "Any" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "pescatarian", label: "Pescatarian" },
];

export default function PreferencesForm({ prefs, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Diet</label>
        <div className="flex flex-wrap gap-2">
          {DIETS.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => onChange({ ...prefs, diet: d.value })}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                prefs.diet === d.value
                  ? "bg-brand-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Budget per meal (£)
          </label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={prefs.budgetPerMeal}
            onChange={(e) =>
              onChange({ ...prefs, budgetPerMeal: Number(e.target.value) || 0 })
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Weekly budget (£)
          </label>
          <input
            type="number"
            min={0}
            step={1}
            value={prefs.weeklyBudget}
            onChange={(e) =>
              onChange({ ...prefs, weeklyBudget: Number(e.target.value) || 0 })
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Max time (mins)
          </label>
          <input
            type="number"
            min={0}
            step={5}
            value={prefs.maxTimeMins}
            onChange={(e) =>
              onChange({ ...prefs, maxTimeMins: Number(e.target.value) || 0 })
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
      </div>
    </div>
  );
}
