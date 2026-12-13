import { z } from "zod";
import { Resend } from "resend";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import ContactLead from "@/models/ContactLead";
import { env } from "@/env";
import { structuredLog } from "@/lib/structured-log";
import { escapeHtml } from "@/lib/html-escape";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const contactRequestLog = new Map<string, { count: number; resetAt: number }>();

const bodySchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  phone: z.string().max(120).optional().default(""),
  company: z.string().max(200).optional().default(""),
  inquiryType: z.string().max(200).optional().default(""),
  message: z.string().min(1).max(8000),
  website: z.string().max(0).optional().default(""),
  turnstileToken: z.string().optional().default(""),
});

function requestKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const current = contactRequestLog.get(key);
  if (!current || current.resetAt <= now) {
    contactRequestLog.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > RATE_LIMIT_MAX_REQUESTS;
}

async function isTurnstileValid(token: string, remoteip: string) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip }),
  });
  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

export async function POST(request: Request) {
  const key = requestKey(request);
  if (isRateLimited(key)) {
    return jsonError("rate_limited", "Too many contact requests", 429);
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("bad_request", "Invalid JSON", 400);
  }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("validation_error", "Invalid payload", 422, parsed.error.flatten());
  }
  if (parsed.data.website) {
    return jsonError("validation_error", "Invalid payload", 422);
  }
  try {
    if (!(await isTurnstileValid(parsed.data.turnstileToken, key))) {
      return jsonError("bot_check_failed", "Bot verification failed", 403);
    }
  } catch {
    return jsonError("bot_check_failed", "Bot verification failed", 403);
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
      const from = env.CONTACT_FROM_EMAIL || "Adam Clinic Contact <onboarding@resend.dev>";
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
    } catch (error) {
      structuredLog.error("contact_email_failed", {
        error: error instanceof Error ? error.message : "unknown error",
      });
    }
  }

  return jsonData({ received: true });
}
