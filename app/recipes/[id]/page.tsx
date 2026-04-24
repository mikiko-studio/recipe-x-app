"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import RecipeForm from "@/src/components/RecipeForm";
import type { Recipe, ApiResponse } from "@/src/types";

export default function RecipeDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [mode, setMode] = useState<"view" | "edit">("view");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/recipes/${id}`)
      .then((r) => r.json())
      .then((json: ApiResponse<Recipe>) => {
        if (json.ok) setRecipe(json.data);
        setLoading(false);
      });
  }, [id]);

  async function handleDelete() {
    if (!confirm("このレシピを削除しますか？")) return;
    await fetch(`/api/recipes/${id}`, { method: "DELETE" });
    router.push("/");
  }

  if (loading) {
    return <div className="max-w-2xl mx-auto px-4 py-8 text-zinc-500">読み込み中...</div>;
  }

  if (!recipe) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p className="text-zinc-500">レシピが見つかりません。</p>
        <Link href="/" className="text-sm text-black underline mt-2 block">
          一覧へ戻る
        </Link>
      </div>
    );
  }

  if (mode === "edit") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => setMode("view")}
            className="text-sm text-zinc-500 hover:text-black"
          >
            ← 詳細へ戻る
          </button>
          <h1 className="text-2xl font-bold mt-2">レシピを編集</h1>
        </div>
        <RecipeForm
          initialData={recipe}
          onSaved={(updated) => {
            setRecipe(updated);
            setMode("view");
          }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="text-sm text-zinc-500 hover:text-black">
          ← 一覧へ戻る
        </Link>
        <div className="flex gap-2">
          <button
            onClick={() => setMode("edit")}
            className="text-sm border border-zinc-300 px-3 py-1.5 rounded-lg hover:bg-zinc-50"
          >
            編集
          </button>
          <button
            onClick={handleDelete}
            className="text-sm border border-red-200 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-50"
          >
            削除
          </button>
          <Link
            href={`/post/${id}`}
            className="text-sm bg-black text-white px-3 py-1.5 rounded-lg hover:bg-zinc-800"
          >
            X投稿
          </Link>
        </div>
      </div>

      <h1 className="text-2xl font-bold">{recipe.title}</h1>
      <p className="text-zinc-600 mt-1">{recipe.description}</p>

      {recipe.tags.length > 0 && (
        <div className="flex gap-1 mt-3 flex-wrap">
          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <section className="mt-6">
        <h2 className="text-lg font-semibold mb-3">材料</h2>
        <ul className="space-y-1">
          {recipe.ingredients.map((item, i) => (
            <li key={i} className="text-sm flex items-start gap-2">
              <span className="text-zinc-400">•</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold mb-3">手順</h2>
        <ol className="space-y-2">
          {recipe.steps.map((step, i) => (
            <li key={i} className="text-sm flex items-start gap-3">
              <span className="text-zinc-400 font-medium shrink-0">{i + 1}.</span>
              {step}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
