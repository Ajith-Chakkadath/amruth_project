import { Resend } from "resend";
import { jsonData, jsonError } from "@/lib/api-response";
import { contactLeadApiBodySchema } from "@/lib/contact-lead-form";
import { connectMongo } from "@/lib/mongoose";
import ContactLead from "@/models/ContactLead";
import { env } from "@/env";
import { getClientIp, isRateLimited, recordRateLimitAttempt } from "@/lib/rate-limit";

const CONTACT_RATE_LIMIT = 5;
const CONTACT_RATE_WINDOW_MS = 10 * 60 * 1000;

function logResendFailure(error: unknown) {
  const details =
    error instanceof Error
      ? { name: error.name, message: error.message }
      : { value: String(error) };
  console.error(
    JSON.stringify({
      level: "error",
      event: "contact_email_delivery_failed",
      provider: "resend",
      ...details,
    }),
  );
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

export async function POST(request: Request) {
  const rateLimitKey = `contact:${getClientIp(request)}`;
  if (isRateLimited(rateLimitKey, CONTACT_RATE_LIMIT)) {
    return jsonError("rate_limited", "Too many inquiries. Please try again later.", 429);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("bad_request", "Invalid JSON", 400);
  }
  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.trim()
  ) {
    return jsonError("validation_error", "Invalid payload", 422);
  }
  const parsed = contactLeadApiBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("validation_error", "Invalid payload", 422, parsed.error.flatten());
  }
  recordRateLimitAttempt(rateLimitKey, CONTACT_RATE_WINDOW_MS);

  await connectMongo();
  await ContactLead.create({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company: parsed.data.company,
    inquiryType: parsed.data.inquiryType,
    message: parsed.data.message,
    source: parsed.data.source,
  });

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    try {
      const resend = new Resend(env.RESEND_API_KEY);
      const from = env.CONTACT_FROM_EMAIL || "Cryptonexis Contact <contact@cryptonexis.com>";
      const name = escapeHtml(parsed.data.name);
      const email = escapeHtml(parsed.data.email);
      const phone = escapeHtml(parsed.data.phone || "-");
      const company = escapeHtml(parsed.data.company || "-");
      const inquiryType = escapeHtml(parsed.data.inquiryType || "-");
      const message = escapeHtml(parsed.data.message);
      await resend.emails.send({
        from,
        to: env.CONTACT_TO_EMAIL,
        subject: `Website contact from ${parsed.data.name}`,
        html: `
          <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Company:</strong> ${company}</p>
          <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
          <p>${message}</p>
        `,
      });
    } catch (e) {
      logResendFailure(e);
    }
  }

  return jsonData({ received: true });
}
