import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import NewsletterSubscriber from "@/models/NewsletterSubscriber";
import mongoose from "mongoose";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return jsonError("unauthorized", "Sign in required", 401);
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return jsonError("not_found", "Subscriber not found", 404);
  }

  await connectMongo();
  const deleted = await NewsletterSubscriber.findByIdAndDelete(id).lean();
  if (!deleted) {
    return jsonError("not_found", "Subscriber not found", 404);
  }

  return jsonData({ deleted: true, id });
}
