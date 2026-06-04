# FridgeChef

FridgeChef is a browser-based meal planner for students. Users enter the ingredients they already have, set a budget and cooking-time limit, then the app suggests recipes, builds a weekly dinner plan and creates a shopping list with approximate UK supermarket prices.

## Why I Built It

I built this after noticing that many recipe examples ignore budget and leftover ingredients. The project focuses on a small but realistic student problem: planning cheap meals from what is already in the fridge.

## What It Does

- Accepts fridge ingredients as removable tags.
- Filters recipes by diet type, budget and cooking time.
- Scores recipes by ingredient overlap, budget fit and time fit.
- Generates a weekly dinner plan.
- Aggregates a shopping list and estimated prices.
- Saves favourite recipes and meal plans in `localStorage`.

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Browser `localStorage`

## Current Status

Working frontend project. It runs fully in the browser and does not need a backend or API key. The current recipe and price data are manually defined in the app.

## How to Run

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Screenshots

![FridgeChef recipes view](docs/assets/fridge-chef-recipes.png)

![FridgeChef weekly meal plan](docs/assets/fridge-chef-weekly-plan.png)

## How the Matching Works

Each recipe receives a score from three parts:

```text
score =
  ingredient overlap * 0.6
  + budget fit       * 0.2
  + time fit         * 0.2
```

The weekly planner starts from high-scoring recipes and then prefers recipes that reuse ingredients already in the shopping list.

## Limitations

- Recipe data is fixed and still small.
- Ingredient synonyms are basic.
- Price estimates are approximate and not connected to live supermarket data.
- Weekly planning uses a simple greedy approach, not a full optimisation algorithm.

## Future Improvements

- Add more recipes and ingredient synonyms.
- Add unit tests for recipe scoring and weekly-plan generation.
- Add export options for shopping lists.
- Add an optional experiment for image-based fridge ingredient input.
- Consider an AI recipe generator only for unusual ingredient combinations.

## What I Learned

This project helped me practise turning a daily problem into clear product logic. The useful part was designing scoring rules that are simple enough to explain but still produce sensible recommendations.

## 中文简介

FridgeChef 是一个面向学生的预算食谱规划工具。用户输入冰箱里已有的食材后，可以查看推荐食谱、生成一周晚餐计划，并得到购物清单和大致价格。当前版本是完整前端项目，数据来自内置食谱库和价格表。

作者：Shiyun Ni

## License

MIT. See [LICENSE](LICENSE).
