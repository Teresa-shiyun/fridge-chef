import type { WeeklyPlan } from "./types";

const FAVORITES_KEY = "fridgechef.favorites.v1";
const PLANS_KEY = "fridgechef.plans.v1";
const PREFS_KEY = "fridgechef.prefs.v1";
const PANTRY_KEY = "fridgechef.pantry.v1";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded — silently ignore for MVP
  }
}

export const storage = {
  getFavorites(): string[] {
    return read<string[]>(FAVORITES_KEY, []);
  },
  setFavorites(ids: string[]): void {
    write(FAVORITES_KEY, ids);
  },
  toggleFavorite(id: string): string[] {
    const current = read<string[]>(FAVORITES_KEY, []);
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    write(FAVORITES_KEY, next);
    return next;
  },

  getPlans(): WeeklyPlan[] {
    return read<WeeklyPlan[]>(PLANS_KEY, []);
  },
  savePlan(plan: WeeklyPlan): WeeklyPlan[] {
    const plans = read<WeeklyPlan[]>(PLANS_KEY, []);
    const next = [plan, ...plans].slice(0, 10);
    write(PLANS_KEY, next);
    return next;
  },
  deletePlan(id: string): WeeklyPlan[] {
    const plans = read<WeeklyPlan[]>(PLANS_KEY, []);
    const next = plans.filter((p) => p.id !== id);
    write(PLANS_KEY, next);
    return next;
  },

  getPrefs<T>(fallback: T): T {
    return read<T>(PREFS_KEY, fallback);
  },
  setPrefs<T>(prefs: T): void {
    write(PREFS_KEY, prefs);
  },

  getPantry(): string[] {
    return read<string[]>(PANTRY_KEY, []);
  },
  setPantry(items: string[]): void {
    write(PANTRY_KEY, items);
  },
};
