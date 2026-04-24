"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Recipe } from "@/src/types";

type Props = {
  initialData?: Recipe;
  // 編集モード時に呼ばれる。未指定の場合はレシピ詳細ページへ遷移する。
  onSaved?: (recipe: Recipe) => void;
};

export default function RecipeForm({ initialData, onSaved }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [ingredients, setIngredients] = useState(
    initialData?.ingredients.join("\n") ?? ""
  );
  const [steps, setSteps] = useState(initialData?.steps.join("\n") ?? "");
  const [tags, setTags] = useState(initialData?.tags.join(", ") ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEdit = !!initialData;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const body = {
      title,
      description,
      ingredients: ingredients
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      steps: steps
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      tags: tags
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const url = isEdit ? `/api/recipes/${initialData.id}` : "/api/recipes";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json();

    if (!json.ok) {
      setError(json.error);
      setSubmitting(false);
      return;
    }

    if (onSaved) {
      onSaved(json.data);
    } else {
      router.push(`/recipes/${json.data.id}`);
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded p-3">
          {error}
        </p>
      )}

      <div>
        <label className="block text-sm font-medium mb-1">タイトル</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border border-zinc-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="例: 自家製ベーコン"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">一言メモ</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="w-full border border-zinc-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="例: 桜チップで燻した深みのある仕上がり"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          材料（1行に1つ）
        </label>
        <textarea
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
          rows={5}
          className="w-full border border-zinc-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
          placeholder={"豚バラ 500g\n塩 10g\n黒胡椒 少々"}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          手順（1行に1ステップ）
        </label>
        <textarea
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          required
          rows={6}
          className="w-full border border-zinc-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
          placeholder={"塩と黒胡椒を全体に塗り込む\n冷蔵庫で24時間寝かせる\n60℃で2時間低温調理"}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          タグ（カンマ区切り）
        </label>
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full border border-zinc-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          placeholder="例: 燻製, 豚肉, 自家製"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800 disabled:opacity-50"
        >
          {submitting ? "保存中..." : isEdit ? "更新する" : "作成する"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="border border-zinc-300 px-5 py-2 rounded-lg text-sm font-medium hover:bg-zinc-50"
        >
          キャンセル
        </button>
      </div>
    </form>
  );
}
