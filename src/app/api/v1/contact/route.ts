import { Resend } from "resend";
import { jsonData, jsonError } from "@/lib/api-response";
import { contactFormBodySchema } from "@/lib/contact-form-validation";
import { connectMongo } from "@/lib/mongoose";
import ContactLead from "@/models/ContactLead";
import { env } from "@/env";
import { rateLimit, rateLimitKey } from "@/lib/rate-limit";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  const limited = rateLimit(rateLimitKey(request, "contact"), {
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
  const parsed = contactFormBodySchema.safeParse(body);
  if (!parsed.success) {
    const firstMessage = parsed.error.issues[0]?.message ?? "Invalid payload";
    return jsonError("validation_error", firstMessage, 422, parsed.error.flatten());
  }

  await connectMongo();
  await ContactLead.create({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company: parsed.data.company,
    inquiryType: parsed.data.inquiryType,
    message: parsed.data.message,
  });

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    try {
      const resend = new Resend(env.RESEND_API_KEY);
      const from =
        process.env.CONTACT_FROM_EMAIL?.trim() || "Staynex Contact <onboarding@resend.dev>";
      await resend.emails.send({
        from,
        to: env.CONTACT_TO_EMAIL,
        subject: `Website contact from ${parsed.data.name}`,
        html: `
          <p><strong>From:</strong> ${escapeHtml(parsed.data.name)} &lt;${escapeHtml(parsed.data.email)}&gt;</p>
          <p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone || "-")}</p>
          <p><strong>Company:</strong> ${escapeHtml(parsed.data.company || "-")}</p>
          <p><strong>Inquiry Type:</strong> ${escapeHtml(parsed.data.inquiryType || "-")}</p>
          <p>${escapeHtml(parsed.data.message)}</p>
        `,
      });
    } catch (e) {
      console.error("Resend error", e);
    }
  }

  return jsonData({ received: true });
}
