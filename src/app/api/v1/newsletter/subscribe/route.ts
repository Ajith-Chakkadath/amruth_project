import { jsonData, jsonError } from "@/lib/api-response";
import { newsletterSubscribeBodySchema } from "@/lib/newsletter-validation";
import { connectMongo } from "@/lib/mongoose";
import NewsletterSubscriber from "@/models/NewsletterSubscriber";
import { rateLimit, rateLimitKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimit(rateLimitKey(request, "newsletter"), {
    limit: 5,
    windowMs: 60 * 1000,
  });
  if (!limited.allowed) {
    return jsonError("rate_limited", "Too many requests", 429, {
      retryAfterSeconds: limited.retryAfterSeconds,
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("bad_request", "Invalid JSON", 400);
  }

  const parsed = newsletterSubscribeBodySchema.safeParse(body);
  if (!parsed.success) {
    const firstMessage = parsed.error.issues[0]?.message ?? "Invalid payload";
    return jsonError("validation_error", firstMessage, 422, parsed.error.flatten());
  }

  await connectMongo();

  const email = parsed.data.email.toLowerCase();
  const source = parsed.data.source?.trim() || "about";

  try {
    await NewsletterSubscriber.create({ email, source });
  } catch (error) {
    const isDuplicate =
      error instanceof Error &&
      "code" in error &&
      (error as { code?: number }).code === 11000;
    if (!isDuplicate) {
      throw error;
    }
  }

  return jsonData({ subscribed: true });
}
