import { draftMode } from "next/headers";
import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return jsonError("unauthorized", "Sign in required", 401);
  (await draftMode()).disable();
  return jsonData({ disabled: true });
}
