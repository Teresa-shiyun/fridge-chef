import type { PriceEntry } from "./types";

export const PRICES: Record<string, PriceEntry> = {
  // Produce
  onion: { id: "onion", label: "Onion", unit: "each", pricePerUnit: 0.2, category: "produce" },
  garlic: { id: "garlic", label: "Garlic clove", unit: "each", pricePerUnit: 0.05, category: "produce" },
  carrot: { id: "carrot", label: "Carrot", unit: "each", pricePerUnit: 0.1, category: "produce" },
  potato: { id: "potato", label: "Potato", unit: "each", pricePerUnit: 0.25, category: "produce" },
  sweet_potato: { id: "sweet_potato", label: "Sweet potato", unit: "each", pricePerUnit: 0.6, category: "produce" },
  tomato: { id: "tomato", label: "Tomato", unit: "each", pricePerUnit: 0.3, category: "produce" },
  bell_pepper: { id: "bell_pepper", label: "Bell pepper", unit: "each", pricePerUnit: 0.55, category: "produce" },
  spinach: { id: "spinach", label: "Spinach (200g bag)", unit: "pack", pricePerUnit: 1.0, category: "produce" },
  mushroom: { id: "mushroom", label: "Mushrooms (250g)", unit: "pack", pricePerUnit: 1.2, category: "produce" },
  courgette: { id: "courgette", label: "Courgette", unit: "each", pricePerUnit: 0.5, category: "produce" },
  aubergine: { id: "aubergine", label: "Aubergine", unit: "each", pricePerUnit: 0.8, category: "produce" },
  broccoli: { id: "broccoli", label: "Broccoli head", unit: "each", pricePerUnit: 0.7, category: "produce" },
  lemon: { id: "lemon", label: "Lemon", unit: "each", pricePerUnit: 0.3, category: "produce" },
  lime: { id: "lime", label: "Lime", unit: "each", pricePerUnit: 0.3, category: "produce" },
  ginger: { id: "ginger", label: "Ginger (small piece)", unit: "each", pricePerUnit: 0.4, category: "produce" },
  spring_onion: { id: "spring_onion", label: "Spring onions (bunch)", unit: "pack", pricePerUnit: 0.6, category: "produce" },
  coriander: { id: "coriander", label: "Coriander (bunch)", unit: "pack", pricePerUnit: 0.7, category: "produce" },
  basil: { id: "basil", label: "Basil (pot)", unit: "pack", pricePerUnit: 1.0, category: "produce" },
  avocado: { id: "avocado", label: "Avocado", unit: "each", pricePerUnit: 0.85, category: "produce" },
  cabbage: { id: "cabbage", label: "Cabbage (small)", unit: "each", pricePerUnit: 0.9, category: "produce" },
  leek: { id: "leek", label: "Leek", unit: "each", pricePerUnit: 0.5, category: "produce" },
  cucumber: { id: "cucumber", label: "Cucumber", unit: "each", pricePerUnit: 0.7, category: "produce" },
  apple: { id: "apple", label: "Apple", unit: "each", pricePerUnit: 0.3, category: "produce" },
  banana: { id: "banana", label: "Banana", unit: "each", pricePerUnit: 0.15, category: "produce" },

  // Protein
  chicken_breast: { id: "chicken_breast", label: "Chicken breast (per 100g)", unit: "g", pricePerUnit: 0.7, category: "protein" },
  beef_mince: { id: "beef_mince", label: "Beef mince (per 100g)", unit: "g", pricePerUnit: 0.65, category: "protein" },
  egg: { id: "egg", label: "Egg", unit: "each", pricePerUnit: 0.25, category: "protein" },
  tofu: { id: "tofu", label: "Tofu (300g block)", unit: "pack", pricePerUnit: 1.85, category: "protein" },
  tuna_can: { id: "tuna_can", label: "Tuna (can)", unit: "can", pricePerUnit: 0.9, category: "protein" },
  chickpea_can: { id: "chickpea_can", label: "Chickpeas (400g can)", unit: "can", pricePerUnit: 0.55, category: "protein" },
  black_bean_can: { id: "black_bean_can", label: "Black beans (400g can)", unit: "can", pricePerUnit: 0.65, category: "protein" },
  kidney_bean_can: { id: "kidney_bean_can", label: "Kidney beans (400g can)", unit: "can", pricePerUnit: 0.55, category: "protein" },
  lentils: { id: "lentils", label: "Red lentils (per 100g)", unit: "g", pricePerUnit: 0.25, category: "protein" },
  bacon: { id: "bacon", label: "Bacon (per 100g)", unit: "g", pricePerUnit: 0.5, category: "protein" },
  sausage: { id: "sausage", label: "Sausage", unit: "each", pricePerUnit: 0.5, category: "protein" },

  // Dairy
  milk: { id: "milk", label: "Milk (per 100ml)", unit: "ml", pricePerUnit: 0.12, category: "dairy" },
  cheddar: { id: "cheddar", label: "Cheddar (per 100g)", unit: "g", pricePerUnit: 0.85, category: "dairy" },
  mozzarella: { id: "mozzarella", label: "Mozzarella (125g ball)", unit: "pack", pricePerUnit: 0.95, category: "dairy" },
  parmesan: { id: "parmesan", label: "Parmesan (per 100g)", unit: "g", pricePerUnit: 1.5, category: "dairy" },
  butter: { id: "butter", label: "Butter (per 100g)", unit: "g", pricePerUnit: 0.75, category: "dairy" },
  yogurt: { id: "yogurt", label: "Greek yogurt (per 100g)", unit: "g", pricePerUnit: 0.3, category: "dairy" },
  cream: { id: "cream", label: "Double cream (per 100ml)", unit: "ml", pricePerUnit: 0.3, category: "dairy" },

  // Pantry / canned
  pasta: { id: "pasta", label: "Pasta (per 100g)", unit: "g", pricePerUnit: 0.15, category: "grains" },
  rice: { id: "rice", label: "Rice (per 100g)", unit: "g", pricePerUnit: 0.17, category: "grains" },
  noodles: { id: "noodles", label: "Egg noodles (per 100g)", unit: "g", pricePerUnit: 0.3, category: "grains" },
  couscous: { id: "couscous", label: "Couscous (per 100g)", unit: "g", pricePerUnit: 0.35, category: "grains" },
  bread: { id: "bread", label: "Bread (loaf)", unit: "pack", pricePerUnit: 1.1, category: "bakery" },
  tortilla: { id: "tortilla", label: "Tortilla wraps (pack of 8)", unit: "pack", pricePerUnit: 1.5, category: "bakery" },
  oats: { id: "oats", label: "Porridge oats (per 100g)", unit: "g", pricePerUnit: 0.1, category: "grains" },
  tomato_can: { id: "tomato_can", label: "Chopped tomatoes (400g can)", unit: "can", pricePerUnit: 0.5, category: "pantry" },
  passata: { id: "passata", label: "Passata (500g jar)", unit: "pack", pricePerUnit: 0.95, category: "pantry" },
  coconut_milk: { id: "coconut_milk", label: "Coconut milk (400ml can)", unit: "can", pricePerUnit: 1.1, category: "pantry" },
  pesto: { id: "pesto", label: "Pesto (190g jar)", unit: "pack", pricePerUnit: 1.6, category: "pantry" },
  stock_cube: { id: "stock_cube", label: "Stock cube", unit: "each", pricePerUnit: 0.1, category: "pantry" },
  soy_sauce: { id: "soy_sauce", label: "Soy sauce (per tbsp)", unit: "tbsp", pricePerUnit: 0.05, category: "pantry" },
  honey: { id: "honey", label: "Honey (per tbsp)", unit: "tbsp", pricePerUnit: 0.15, category: "pantry" },
  peanut_butter: { id: "peanut_butter", label: "Peanut butter (per tbsp)", unit: "tbsp", pricePerUnit: 0.18, category: "pantry" },
  olive_oil: { id: "olive_oil", label: "Olive oil (per tbsp)", unit: "tbsp", pricePerUnit: 0.1, category: "pantry" },
  curry_paste: { id: "curry_paste", label: "Curry paste (per tbsp)", unit: "tbsp", pricePerUnit: 0.2, category: "pantry" },
  flour: { id: "flour", label: "Flour (per 100g)", unit: "g", pricePerUnit: 0.08, category: "pantry" },
  sugar: { id: "sugar", label: "Sugar (per 100g)", unit: "g", pricePerUnit: 0.1, category: "pantry" },

  // Spices (these usually count as pantry — included so cost calc has a fallback)
  cumin: { id: "cumin", label: "Cumin (per tsp)", unit: "tsp", pricePerUnit: 0.05, category: "spice" },
  paprika: { id: "paprika", label: "Paprika (per tsp)", unit: "tsp", pricePerUnit: 0.05, category: "spice" },
  curry_powder: { id: "curry_powder", label: "Curry powder (per tsp)", unit: "tsp", pricePerUnit: 0.05, category: "spice" },
  chilli_flakes: { id: "chilli_flakes", label: "Chilli flakes (per tsp)", unit: "tsp", pricePerUnit: 0.05, category: "spice" },
  oregano: { id: "oregano", label: "Oregano (per tsp)", unit: "tsp", pricePerUnit: 0.05, category: "spice" },
  cinnamon: { id: "cinnamon", label: "Cinnamon (per tsp)", unit: "tsp", pricePerUnit: 0.05, category: "spice" },
  turmeric: { id: "turmeric", label: "Turmeric (per tsp)", unit: "tsp", pricePerUnit: 0.05, category: "spice" },
  garam_masala: { id: "garam_masala", label: "Garam masala (per tsp)", unit: "tsp", pricePerUnit: 0.06, category: "spice" },
};

export const PANTRY_DEFAULTS = new Set([
  "olive_oil",
  "salt",
  "pepper",
  "cumin",
  "paprika",
  "curry_powder",
  "chilli_flakes",
  "oregano",
  "cinnamon",
  "turmeric",
  "garam_masala",
  "soy_sauce",
  "stock_cube",
  "sugar",
  "flour",
]);

export function getIngredientLabel(id: string): string {
  return PRICES[id]?.label ?? id;
}
