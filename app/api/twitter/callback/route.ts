import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { exchangeToken } from "@/src/lib/twitter";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const returnedState = searchParams.get("state");
  const error = searchParams.get("error");

  if (error) {
    return NextResponse.redirect(`${origin}/?twitter_error=denied`);
  }
  if (!code || !returnedState) {
    return NextResponse.redirect(`${origin}/?twitter_error=missing_params`);
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get("twitter_oauth")?.value;
  if (!raw) {
    return NextResponse.redirect(`${origin}/?twitter_error=no_session`);
  }

  const { codeVerifier, state, recipeId } = JSON.parse(raw) as {
    codeVerifier: string;
    state: string;
    recipeId: string;
  };

  if (state !== returnedState) {
    return NextResponse.redirect(`${origin}/?twitter_error=state_mismatch`);
  }

  try {
    const { accessToken, refreshToken } = await exchangeToken(code, codeVerifier);

    cookieStore.delete("twitter_oauth");
    cookieStore.set("twitter_access_token", accessToken, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 2, // 2時間
      path: "/",
    });
    if (refreshToken) {
      cookieStore.set("twitter_refresh_token", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30, // 30日
        path: "/",
      });
    }

    const redirectTo = recipeId ? `/post/${recipeId}` : "/";
    return NextResponse.redirect(`${origin}${redirectTo}`);
  } catch (err) {
    console.error(err);
    return NextResponse.redirect(`${origin}/?twitter_error=token_failed`);
  }
}
