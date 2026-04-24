import Link from "next/link";
import { getRecipes } from "@/src/lib/recipes";
import RecipeCard from "@/src/components/RecipeCard";

export default function Home() {
  const recipes = getRecipes();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">レシピ一覧</h1>
        <Link
          href="/recipes/new"
          className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800"
        >
          + 新規作成
        </Link>
      </div>

      {recipes.length === 0 ? (
        <p className="text-zinc-500 text-center py-16">
          レシピがまだありません。新しいレシピを追加してみましょう。
        </p>
      ) : (
        <div className="grid gap-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
