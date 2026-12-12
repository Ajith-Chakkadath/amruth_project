import { auth } from "@/auth";
import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: { code: "unauthorized", message: "Sign in to enable preview mode" } },
      { status: 401 },
    );
  }

  const redirectPath = request.nextUrl.searchParams.get("redirect") ?? "/";

  if (
    !redirectPath.startsWith("/") ||
    redirectPath.startsWith("//") ||
    redirectPath.includes(":")
  ) {
    return NextResponse.json(
      { error: { code: "bad_request", message: "Redirect must be a same-origin path" } },
      { status: 400 },
    );
  }

  (await draftMode()).enable();
  return NextResponse.redirect(new URL(redirectPath, request.nextUrl.origin));
}
