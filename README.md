# 🥬 FridgeChef — Student Budget Meal Planner

> Turn the ingredients in your fridge into recipes, a shopping list, and a £25/week meal plan.

**Live demo:** _coming soon — deploy to Vercel and update this link_

A zero-config web app that helps students plan budget-friendly meals from whatever's already in the fridge. No sign-up, no API keys, no backend — runs entirely in the browser.

## Screenshots

![FridgeChef recipes view](docs/assets/fridge-chef-recipes.png)

![FridgeChef weekly meal plan](docs/assets/fridge-chef-weekly-plan.png)

## ✨ Features

- 🥕 **Ingredient-aware recipe matching** — enter what you have, get ranked recipes by ingredient overlap, dietary fit, budget and time
- 📅 **Weekly meal plan generator** — picks 7 dinners that share ingredients to keep your shopping list (and bill) small
- 🛒 **Auto shopping list** — aggregated, categorised, with estimated UK supermarket prices
- 💚 **Save favorites & meal plans** — persisted in `localStorage`
- 🥗 **Diet filters** — vegetarian, vegan, pescatarian
- ⚡ **No backend** — instant, free to host, works offline after first load

## 🛠️ Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + React 18
- TypeScript (strict mode)
- Tailwind CSS
- `localStorage` for persistence

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🏗️ How the matching works

Each recipe is scored against your fridge contents and preferences:

```
score =
    ingredient_overlap_pct * 0.6   // % of recipe ingredients you already have
  + budget_fit             * 0.2   // 1 if cost/serving ≤ budget, scaled if over
  + time_fit               * 0.2   // 1 if cook time ≤ max, scaled if over
```

The **weekly meal plan** uses a greedy ingredient-sharing algorithm:

1. Seed the plan with the highest-scoring recipe.
2. For each remaining slot, pick the recipe whose ingredients overlap most with what's already in the cart — this minimises the shopping list and total spend.
3. Bail early if the running shopping cost exceeds the weekly budget by 40%.

The recipe database (~25 student-friendly UK recipes) and ingredient price table live in [`lib/recipes.ts`](lib/recipes.ts) and [`lib/prices.ts`](lib/prices.ts) — easy to extend.

## 📁 Project structure

```
app/
  layout.tsx          # root shell
  page.tsx            # main UI (tabs, state)
  globals.css         # tailwind entry
components/           # presentational React components
  IngredientInput.tsx
  PreferencesForm.tsx
  RecipeCard.tsx
  RecipeDetail.tsx
  MealPlanView.tsx
  ShoppingList.tsx
  FavoritesPanel.tsx
lib/
  types.ts            # shared types
  recipes.ts          # recipe database
  prices.ts           # UK ingredient price database
  generator.ts        # scoring + shopping list logic
  mealPlan.ts         # greedy weekly-plan algorithm
  storage.ts          # localStorage wrapper
```

## ☁️ Deploy to Vercel

```bash
# Push to GitHub, then:
# 1. Go to https://vercel.com/new
# 2. Import the repository
# 3. Click Deploy — no env vars needed
```

## 🗺️ Roadmap

- [ ] Optional Claude / OpenAI integration to generate novel recipes for unusual fridge contents
- [ ] Image input — snap your fridge, identify ingredients
- [ ] Recipe ratings + per-user calibration
- [ ] Export shopping list to Tesco/Sainsbury's basket
- [ ] PWA / offline mode

## 📝 License

MIT
