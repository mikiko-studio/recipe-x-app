import { NextResponse } from "next/server";
import { getRecipes, createRecipe } from "@/src/lib/recipes";
import type { ApiResponse, Recipe } from "@/src/types";

export async function GET() {
  const recipes = getRecipes();
  return NextResponse.json<ApiResponse<Recipe[]>>({ ok: true, data: recipes });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description, ingredients, steps, tags, image } = body;

  if (!title || !description || !ingredients || !steps || !tags) {
    return NextResponse.json<ApiResponse<never>>(
      { ok: false, error: "必須フィールドが不足しています" },
      { status: 400 }
    );
  }

  const recipe = createRecipe({ title, description, ingredients, steps, tags, image });
  return NextResponse.json<ApiResponse<Recipe>>({ ok: true, data: recipe }, { status: 201 });
}
