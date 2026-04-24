import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { postThread } from "@/src/lib/twitter";
import type { ApiResponse } from "@/src/types";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("twitter_access_token")?.value;

  if (!accessToken) {
    return NextResponse.json<ApiResponse<never>>(
      { ok: false, error: "未認証です。X でログインしてください。" },
      { status: 401 }
    );
  }

  const { tweets } = (await request.json()) as { tweets: string[] };
  if (!tweets || tweets.length === 0) {
    return NextResponse.json<ApiResponse<never>>(
      { ok: false, error: "ツイート内容がありません" },
      { status: 400 }
    );
  }

  try {
    const tweetIds = await postThread(tweets, accessToken);
    return NextResponse.json<ApiResponse<{ tweetIds: string[] }>>({
      ok: true,
      data: { tweetIds },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "投稿に失敗しました";
    return NextResponse.json<ApiResponse<never>>({ ok: false, error: message }, { status: 500 });
  }
}
