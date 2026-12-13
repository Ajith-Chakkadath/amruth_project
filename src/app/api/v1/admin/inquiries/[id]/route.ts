import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import ContactLead from "@/models/ContactLead";
import mongoose from "mongoose";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user) {
    return jsonError("unauthorized", "Sign in required", 401);
  }
  if (session.user.role !== "admin") {
    return jsonError("forbidden", "Administrator access required", 403);
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return jsonError("invalid_id", "Invalid inquiry id", 400);
  }

  await connectMongo();
  const deleted = await ContactLead.findByIdAndDelete(id);
  if (!deleted) {
    return jsonError("not_found", "Inquiry not found", 404);
  }

  return jsonData({ id });
}
