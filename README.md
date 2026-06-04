# FridgeChef / 学生预算食谱规划器

## Overview / 项目简介

FridgeChef is a browser-based meal planner for students. You enter ingredients you already have, set a budget and time limit, and the app suggests recipes, builds a weekly dinner plan, and creates a shopping list with approximate UK supermarket prices.

FridgeChef 是一个面向学生的预算食谱规划工具。用户输入冰箱里已有的食材，并设置每餐预算、每周预算和烹饪时间后，页面会推荐匹配食谱，生成一周晚餐计划，并汇总购物清单和预估价格。

## Why I Built This / 项目背景

I built this as a personal portfolio project after noticing that many meal-planning examples ignore budget and leftover ingredients. The project focuses on a small but realistic use case: planning cheap meals from what a student already has.

这个项目是我做的个人作品集项目。很多食谱推荐只关注菜谱本身，不太考虑学生预算和已有食材，所以我把重点放在“如何用现有食材和有限预算规划一周晚餐”。

## My Contributions / 我的工作

- Built the full Next.js frontend with recipe, weekly plan and saved-items tabs.
- Implemented recipe scoring based on ingredient overlap, budget fit and cooking time.
- Created a small recipe database and UK-style ingredient price table.
- Implemented a greedy weekly-plan generator that tries to reuse ingredients.
- Added shopping list aggregation and `localStorage` persistence for favourites and plans.
- Captured README screenshots from the running app.

- 使用 Next.js 完成完整前端，包括食谱推荐、一周计划和收藏页面。
- 实现基于食材重合度、预算和烹饪时间的食谱评分逻辑。
- 整理小型学生友好食谱库和英国超市风格食材价格表。
- 实现贪心式一周计划生成逻辑，尽量复用食材、减少购物清单。
- 实现购物清单汇总，以及收藏和计划的 `localStorage` 持久化。
- 从本地运行项目中截取 README 展示图。

## Tech Stack / 技术栈

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Browser `localStorage`

## Features / 主要功能

- Ingredient input with removable tags.
- Diet filters for any, vegetarian, vegan and pescatarian.
- Budget and maximum cooking-time controls.
- Ranked recipe cards with match percentage and estimated cost per serving.
- Weekly dinner plan generation.
- Aggregated shopping list with approximate prices.
- Favourite recipes and saved plans stored locally.

## Results / 项目成果

The app runs fully in the browser and does not need a backend or API key. It currently includes around 25 student-friendly recipes and a price table used for cost estimates.

项目可以完全在浏览器中运行，不需要后端或 API key。目前内置约 25 个学生友好食谱，并通过价格表估算每份成本和购物清单金额。

## Screenshots / Results Preview

![FridgeChef recipes view](docs/assets/fridge-chef-recipes.png)

![FridgeChef weekly meal plan](docs/assets/fridge-chef-weekly-plan.png)

## How to Run / 如何运行

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## How the Matching Works / 匹配逻辑

Each recipe receives a score from three parts:

```text
score =
  ingredient overlap * 0.6
  + budget fit       * 0.2
  + time fit         * 0.2
```

The weekly planner starts from a high-scoring recipe and then prefers recipes that share ingredients with the current shopping list.

每个食谱的评分由食材重合度、预算匹配和时间匹配组成。一周计划会先选择高分食谱，再优先加入能复用已有购物清单食材的菜谱。

## Future Improvements / 后续改进

- Add more recipes and improve ingredient synonyms.
- Add unit tests for recipe scoring and weekly-plan generation.
- Add image input as an optional experiment for detecting fridge ingredients.
- Add export options for shopping lists.
- Consider an optional AI recipe generator for unusual ingredient combinations.

## What I Learned / 我的收获

This project helped me practise turning a small everyday problem into clear product logic. The most useful part was designing scoring rules that are simple enough to explain but still produce sensible recommendations.

这个项目让我练习了如何把日常问题拆成清楚的产品逻辑。对我来说最有价值的是设计一套简单可解释、但推荐结果还算合理的评分规则。
