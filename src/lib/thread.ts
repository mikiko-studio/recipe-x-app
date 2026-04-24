import type { Recipe, TweetThread } from "@/src/types";

const LIMIT = 140;

// ヘッダー行 + 行リストを140字以内のツイート群に分割する
function splitLines(header: string, lines: string[], continueHeader: string): string[] {
  const tweets: string[] = [];
  let current = header + "\n";

  for (const line of lines) {
    const candidate = current + line + "\n";
    if (candidate.length > LIMIT) {
      tweets.push(current.trimEnd());
      current = continueHeader + "\n" + line + "\n";
    } else {
      current = candidate;
    }
  }
  if (current.trim()) tweets.push(current.trimEnd());
  return tweets;
}

export function buildThread(recipe: Recipe): TweetThread {
  const tweets: string[] = [];

  // ツイート1: タイトル + 説明 + タグ
  const hashtags = recipe.tags.map((t) => `#${t}`).join(" ");
  const header = `【${recipe.title}】\n${recipe.description}${hashtags ? "\n" + hashtags : ""}`;
  tweets.push(header.slice(0, LIMIT));

  // 材料
  const ingredientLines = recipe.ingredients.map((i) => `• ${i}`);
  tweets.push(...splitLines("📋 材料", ingredientLines, "📋 材料（続き）"));

  // 手順
  const stepLines = recipe.steps.map((s, i) => `${i + 1}. ${s}`);
  tweets.push(...splitLines("📝 作り方", stepLines, "📝 作り方（続き）"));

  return { tweets };
}
