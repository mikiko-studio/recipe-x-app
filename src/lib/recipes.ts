import fs from "fs";
import path from "path";
import type { Recipe } from "@/src/types";

const DATA_PATH = path.join(process.cwd(), "data", "recipes.json");

function readRecipes(): Recipe[] {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw) as Recipe[];
}

function writeRecipes(recipes: Recipe[]): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(recipes, null, 2), "utf-8");
}

export function getRecipes(): Recipe[] {
  return readRecipes();
}

export function getRecipe(id: string): Recipe | null {
  const recipes = readRecipes();
  return recipes.find((r) => r.id === id) ?? null;
}

export function createRecipe(
  data: Omit<Recipe, "id" | "createdAt" | "updatedAt">
): Recipe {
  const recipes = readRecipes();
  const now = new Date().toISOString();
  const recipe: Recipe = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  recipes.push(recipe);
  writeRecipes(recipes);
  return recipe;
}

export function updateRecipe(
  id: string,
  data: Partial<Omit<Recipe, "id" | "createdAt">>
): Recipe | null {
  const recipes = readRecipes();
  const idx = recipes.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const updated: Recipe = {
    ...recipes[idx],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  recipes[idx] = updated;
  writeRecipes(recipes);
  return updated;
}

export function deleteRecipe(id: string): boolean {
  const recipes = readRecipes();
  const filtered = recipes.filter((r) => r.id !== id);
  if (filtered.length === recipes.length) return false;
  writeRecipes(filtered);
  return true;
}
