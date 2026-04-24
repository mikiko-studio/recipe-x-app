import { NextResponse } from "next/server";
import { getRecipe, updateRecipe, deleteRecipe } from "@/src/lib/recipes";
import type { ApiResponse, Recipe } from "@/src/types";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const recipe = getRecipe(id);
  if (!recipe) {
    return NextResponse.json<ApiResponse<never>>(
      { ok: false, error: "レシピが見つかりません" },
      { status: 404 }
    );
  }
  return NextResponse.json<ApiResponse<Recipe>>({ ok: true, data: recipe });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const recipe = updateRecipe(id, body);
  if (!recipe) {
    return NextResponse.json<ApiResponse<never>>(
      { ok: false, error: "レシピが見つかりません" },
      { status: 404 }
    );
  }
  return NextResponse.json<ApiResponse<Recipe>>({ ok: true, data: recipe });
}

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = deleteRecipe(id);
  if (!deleted) {
    return NextResponse.json<ApiResponse<never>>(
      { ok: false, error: "レシピが見つかりません" },
      { status: 404 }
    );
  }
  return NextResponse.json<ApiResponse<null>>({ ok: true, data: null });
}
