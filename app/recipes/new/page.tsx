import Link from "next/link";
import RecipeForm from "@/src/components/RecipeForm";

export default function NewRecipePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/" className="text-sm text-zinc-500 hover:text-black">
          ← 一覧へ戻る
        </Link>
        <h1 className="text-2xl font-bold mt-2">新しいレシピ</h1>
      </div>
      <RecipeForm />
    </div>
  );
}
