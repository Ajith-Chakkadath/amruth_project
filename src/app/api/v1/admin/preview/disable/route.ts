import { auth } from "@/auth";
import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (session?.user?.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const draft = await draftMode();
  draft.disable();

  return NextResponse.redirect(new URL("/admin", request.url));
}
