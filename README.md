# FridgeChef / 学生预算食谱规划工具

## Overview / 项目简介

FridgeChef is a browser-based meal planner for students. Users enter the ingredients they already have, set a budget and cooking-time limit, then the app suggests recipes, builds a weekly dinner plan and creates a shopping list with approximate UK supermarket prices.

FridgeChef 是一个面向学生的预算食谱规划工具。用户输入冰箱里已有的食材，设置预算和烹饪时间后，应用会推荐食谱、生成一周晚餐计划，并汇总购物清单和大致英国超市价格。

## Why I Built It / 项目背景

I built this after noticing that many recipe examples ignore budget and leftover ingredients. The project focuses on a small but realistic student problem: planning cheap meals from what is already in the fridge.

我做这个项目是因为很多食谱示例只关注菜本身，不太考虑学生预算和已经买过的食材。这个项目把重点放在一个很具体的场景：如何用现有食材和有限预算规划便宜晚餐。

## Features / 功能

- Add fridge ingredients as removable tags.
- Filter recipes by diet type, budget and cooking time.
- Score recipes by ingredient overlap, budget fit and time fit.
- Generate a weekly dinner plan.
- Aggregate a shopping list with estimated prices.
- Save favourite recipes and meal plans in `localStorage`.

- 以标签形式输入和删除已有食材。
- 按饮食类型、预算和烹饪时间筛选食谱。
- 根据食材匹配度、预算和时间给食谱评分。
- 生成一周晚餐计划。
- 汇总购物清单并估算价格。
- 使用 `localStorage` 保存收藏食谱和计划。

## Tech Stack / 技术栈

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Browser `localStorage`

## Current Status / 当前状态

Working frontend project. It runs fully in the browser and does not need a backend or API key. The current recipe and price data are manually defined in the app.

当前是可运行的前端项目，完全在浏览器中运行，不需要后端或 API key。食谱和价格数据目前是手动整理在项目里的。

## How to Run / 本地运行

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

运行后打开 <http://localhost:3000>，即可在本地体验食谱推荐和一周计划功能。

## Screenshots / 项目截图

![FridgeChef recipes view](docs/assets/fridge-chef-recipes.png)

![FridgeChef weekly meal plan](docs/assets/fridge-chef-weekly-plan.png)

## Matching Logic / 匹配逻辑

Each recipe receives a score from three parts:

```text
score =
  ingredient overlap * 0.6
  + budget fit       * 0.2
  + time fit         * 0.2
```

The weekly planner starts from high-scoring recipes and then prefers recipes that reuse ingredients already in the shopping list.

每个食谱的评分由食材重合度、预算匹配和时间匹配组成。一周计划会优先选择高分食谱，并尽量复用已经出现在购物清单里的食材。

## Limitations / 当前限制

- Recipe data is fixed and still small.
- Ingredient synonyms are basic.
- Price estimates are approximate and not connected to live supermarket data.
- Weekly planning uses a simple greedy approach, not a full optimisation algorithm.

- 食谱数据目前是固定的小型数据集。
- 食材同义词处理还比较基础。
- 价格只是估算，没有连接实时超市数据。
- 一周计划使用简单贪心逻辑，不是完整优化算法。

## Roadmap / 后续计划

- Add more recipes and ingredient synonyms.
- Add unit tests for recipe scoring and weekly-plan generation.
- Add export options for shopping lists.
- Add an optional experiment for image-based fridge ingredient input.
- Consider an AI recipe generator only for unusual ingredient combinations.

- 增加更多食谱和食材同义词。
- 为食谱评分和一周计划生成补充单元测试。
- 增加购物清单导出功能。
- 尝试加入冰箱食材图片识别实验。
- 只在处理少见食材组合时考虑可选 AI 生成食谱。

## What I Learned / 我的收获

This project helped me practise turning a daily problem into clear product logic. The useful part was designing scoring rules that are simple enough to explain but still produce sensible recommendations.

这个项目让我练习了如何把日常问题拆成清楚的产品逻辑。最有价值的部分是设计一套简单可解释、但推荐结果还算合理的评分规则。

## License / 许可证

MIT. See [LICENSE](LICENSE).
