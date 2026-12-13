import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { env } from "@/env";
import { auth } from "@/auth";

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const redirectPath = request.nextUrl.searchParams.get("redirect") ?? "/";
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json(
      { error: { code: "unauthorized", message: "Admin session required" } },
      { status: 401 },
    );
  }

  if (!env.PREVIEW_SECRET || secret !== env.PREVIEW_SECRET) {
    return NextResponse.json(
      { error: { code: "unauthorized", message: "Invalid preview secret" } },
      { status: 401 },
    );
  }

  // Preview redirects must stay on this application. URL() accepts absolute
  // external URLs, which would turn this endpoint into an open redirect.
  const isSafeRedirect =
    redirectPath.startsWith("/") &&
    !redirectPath.startsWith("//") &&
    !/^[a-z][a-z\d+.-]*:/i.test(redirectPath);
  const safeRedirectPath = isSafeRedirect ? redirectPath : "/";

  const draft = await draftMode();
  if (request.nextUrl.searchParams.get("disable") === "1") {
    draft.disable();
  } else {
    draft.enable();
  }
  return NextResponse.redirect(new URL(safeRedirectPath, request.url));
}
