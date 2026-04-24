import Link from "next/link";
import type { Recipe } from "@/src/types";

type Props = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: Props) {
  return (
    <Link href={`/recipes/${recipe.id}`}>
      <div className="border border-zinc-200 rounded-lg p-4 hover:border-zinc-400 transition-colors">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold text-lg">{recipe.title}</h2>
          <span className="text-xs text-zinc-400 shrink-0">
            {new Date(recipe.updatedAt).toLocaleDateString("ja-JP")}
          </span>
        </div>
        <p className="text-zinc-600 text-sm mt-1">{recipe.description}</p>
        {recipe.tags.length > 0 && (
          <div className="flex gap-1 mt-2 flex-wrap">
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
      </div>
    </Link>
  );
}
