import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { generatePKCE, generateState, buildAuthUrl } from "@/src/lib/twitter";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const recipeId = searchParams.get("recipeId") ?? "";

  const { codeVerifier, codeChallenge } = await generatePKCE();
  const state = generateState();

  const cookieStore = await cookies();
  cookieStore.set("twitter_oauth", JSON.stringify({ codeVerifier, state, recipeId }), {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 10, // 10分
    path: "/",
  });

  return NextResponse.redirect(buildAuthUrl(codeChallenge, state));
}
