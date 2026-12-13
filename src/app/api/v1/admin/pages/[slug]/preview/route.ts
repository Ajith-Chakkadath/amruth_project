import { auth } from "@/auth";
import { jsonError } from "@/lib/api-response";
import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(request: NextRequest, context: RouteContext) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    return jsonError("forbidden", "Admin access required", 403);
  }

  const { slug } = await context.params;
  if (!/^[a-z0-9-]+$/i.test(slug)) {
    return jsonError("invalid_slug", "Invalid page slug", 400);
  }

  const draft = await draftMode();
  draft.enable();

  const redirectUrl = new URL(request.url);
  redirectUrl.pathname = slug === "home" ? "/preview" : `/preview/${slug}`;
  redirectUrl.search = "";

  return NextResponse.redirect(redirectUrl);
}


