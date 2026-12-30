import { INGREDIENTS_BY_ID } from "../data/ingredients";
import { SOUTH_INDIAN_BY_ID } from "../data/southIndianFoods";

const round = (v, places) => Math.round(v * 10 ** places) / 10 ** places;

// Calories and macros for a list of { id, g } ingredient rows.
export function recipeTotals(rows) {
  const sum = rows.reduce(
    (acc, row) => {
      const ing = INGREDIENTS_BY_ID[row.id];
      if (!ing) return acc;
      const factor = (row.g || 0) / 100;
      return { kcal: acc.kcal + ing.kcal * factor, p: acc.p + ing.p * factor, c: acc.c + ing.c * factor, f: acc.f + ing.f * factor };
    },
    { kcal: 0, p: 0, c: 0, f: 0 }
  );
  return { kcal: Math.round(sum.kcal), p: round(sum.p, 1), c: round(sum.c, 1), f: round(sum.f, 1) };
}

// The ingredients in `count` portions of a recipe. A recipe lists ingredients for
// a whole batch (`yield` grams cooked), so each portion takes its share.
export function recipeRows(recipe, portionIndex, count = 1) {
  const factor = (recipe.portions[portionIndex].grams * count) / recipe.yield;
  return recipe.ingredients.map(([id, g]) => ({ id, g: g * factor }));
}

// A saved "My Foods" recipe: its ingredients already describe one serving.
export function recipeFromSaved(name, rows, portionLabel = "1 serving") {
  return { name, yield: 1, defaultPortion: 0, portions: [{ label: portionLabel, grams: 1 }], ingredients: rows.map((r) => [r.id, r.g]) };
}

// What the detail popup needs to re-open an already logged entry.
export function recipeFromEntry(entry) {
  return SOUTH_INDIAN_BY_ID[entry.recipeId] ?? recipeFromSaved(entry.baseName, entry.ingredients, entry.portion);
}

// "Plain dosa (medium × 2)"
export function entryName(name, portionLabel, count) {
  const times = count === 1 ? "" : ` × ${count}`;
  return `${name} (${portionLabel.toLowerCase()}${times})`;
}
