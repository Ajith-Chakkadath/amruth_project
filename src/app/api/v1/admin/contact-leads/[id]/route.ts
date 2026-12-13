import { auth } from "@/auth";
import mongoose from "mongoose";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import ContactLead from "@/models/ContactLead";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) return jsonError("unauthorized", "Unauthorized", 401);

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return jsonError("bad_request", "Invalid contact lead id", 400);
  }

  await connectMongo();
  const deleted = await ContactLead.findByIdAndDelete(id).lean();
  if (!deleted) return jsonError("not_found", "Contact lead not found", 404);
  return jsonData({ deleted: true, id });
}

