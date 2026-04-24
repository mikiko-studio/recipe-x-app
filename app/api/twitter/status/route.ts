import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import type { ApiResponse } from "@/src/types";

export async function GET() {
  const cookieStore = await cookies();
  const authenticated = !!cookieStore.get("twitter_access_token");
  return NextResponse.json<ApiResponse<{ authenticated: boolean }>>({
    ok: true,
    data: { authenticated },
  });
}
