"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import type { Recipe, ApiResponse, TweetThread } from "@/src/types";
import ThreadPreview from "@/src/components/ThreadPreview";
import { buildThread } from "@/src/lib/thread";

export default function PostPage() {
  const params = useParams();
  const id = params.id as string;
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [thread, setThread] = useState<TweetThread | null>(null);
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [posting, setPosting] = useState(false);
  const [posted, setPosted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch(`/api/recipes/${id}`).then((r) => r.json()) as Promise<ApiResponse<Recipe>>,
      fetch("/api/twitter/status").then((r) => r.json()) as Promise<ApiResponse<{ authenticated: boolean }>>,
    ]).then(([recipeJson, statusJson]) => {
      if (recipeJson.ok) {
        setRecipe(recipeJson.data);
        setThread(buildThread(recipeJson.data));
      }
      if (statusJson.ok) {
        setAuthenticated(statusJson.data.authenticated);
      }
      setLoading(false);
    });
  }, [id]);

  async function handleCopy() {
    if (!thread) return;
    const text = thread.tweets
      .map((t, i) => `[${i + 1}/${thread.tweets.length}]\n${t}`)
      .join("\n\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(thread.tweets[0])}`,
      "_blank"
    );
  }

  async function handlePost() {
    if (!thread) return;
    setPosting(true);
    setError(null);

    const res = await fetch("/api/twitter/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tweets: thread.tweets }),
    });
    const json = await res.json();

    if (json.ok) {
      setPosted(true);
    } else {
      setError(json.error);
      if (res.status === 401) setAuthenticated(false);
    }
    setPosting(false);
  }

  if (loading) {
    return <div className="max-w-2xl mx-auto px-4 py-8 text-zinc-500">読み込み中...</div>;
  }

  if (!recipe || !thread) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <p className="text-zinc-500">レシピが見つかりません。</p>
        <Link href="/" className="text-sm underline mt-2 block">一覧へ戻る</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href={`/recipes/${id}`} className="text-sm text-zinc-500 hover:text-black">
          ← レシピへ戻る
        </Link>
        <h1 className="text-2xl font-bold mt-2">X投稿プレビュー</h1>
        <p className="text-sm text-zinc-500 mt-1">{recipe.title}</p>
      </div>

      <ThreadPreview thread={thread} />

      {error && (
        <p className="mt-4 text-red-600 text-sm bg-red-50 border border-red-200 rounded p-3">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        {posted ? (
          <div className="w-full bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-700 font-medium">投稿しました！</p>
            <Link href="/" className="text-sm text-green-600 underline mt-1 block">
              一覧へ戻る
            </Link>
          </div>
        ) : (
          <>
            {authenticated ? (
              <button
                onClick={handlePost}
                disabled={posting}
                className="bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800 disabled:opacity-50"
              >
                {posting ? "投稿中..." : "投稿する"}
              </button>
            ) : (
              <a
                href={`/api/twitter/auth?recipeId=${id}`}
                className="inline-block bg-black text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800"
              >
                X でログインして投稿する
              </a>
            )}
            <button
              onClick={handleCopy}
              className="border border-zinc-300 px-5 py-2 rounded-lg text-sm font-medium hover:bg-zinc-50"
            >
              {copied ? "コピーしました！" : "コピーして X で開く"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
