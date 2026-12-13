import { type NextRequest, NextResponse } from "next/server";

export async function GET(_request: NextRequest) {
  return NextResponse.json(
    {
      error: {
        code: "preview_disabled",
        message: "Public preview links are disabled. Use authenticated /preview pages.",
      },
    },
    { status: 404 },
  );
}
