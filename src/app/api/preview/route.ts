import { auth } from "@/auth";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: { code: "unauthorized", message: "Sign in required" } },
      { status: 401 },
    );
  }

  const redirectPath = request.nextUrl.searchParams.get("redirect") ?? "/";
  if (!redirectPath.startsWith("/") || redirectPath.startsWith("//") || redirectPath.includes(":")) {
    return NextResponse.json(
      { error: { code: "bad_request", message: "Invalid preview redirect" } },
      { status: 400 },
    );
  }

  const previewPath =
    redirectPath === "/"
      ? "/preview/home"
      : redirectPath.startsWith("/preview/")
        ? redirectPath
        : `/preview${redirectPath}`;
  return NextResponse.redirect(new URL(previewPath, request.url));
}
