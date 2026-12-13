import { z } from "zod";
import { Resend } from "resend";
import { jsonData, jsonError } from "@/lib/api-response";
import { connectMongo } from "@/lib/mongoose";
import AppointmentLead from "@/models/AppointmentLead";
import { env } from "@/env";
import {
  APPOINTMENT_REASON_MAX_LENGTH,
  validateAppointmentForm,
} from "@/lib/appointment-form-validation";
import { structuredLog } from "@/lib/structured-log";
import { escapeHtml } from "@/lib/html-escape";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const appointmentRequestLog = new Map<string, { count: number; resetAt: number }>();

const bodySchema = z.object({
  firstName: z.string().min(1).max(120),
  lastName: z.string().min(1).max(120),
  email: z.string().email().max(320),
  phone: z.string().min(1).max(120),
  service: z.string().min(1).max(200),
  duration: z.string().max(120).optional().default(""),
  price: z.string().max(120).optional().default(""),
  appointmentDate: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{3}, [A-Za-z]{3} d{1,2}$/, "Invalid appointment date"),
  appointmentTime: z
    .string()
    .trim()
    .regex(/^d{1,2}:d{2} (AM|PM)$/, "Invalid appointment time"),
  reason: z.string().max(APPOINTMENT_REASON_MAX_LENGTH).optional().default(""),
});

function getClientKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const current = appointmentRequestLog.get(key);
  if (!current || current.resetAt <= now) {
    appointmentRequestLog.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > RATE_LIMIT_MAX_REQUESTS;
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return jsonError("rate_limited", "Too many appointment requests", 429);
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

  const formErrors = validateAppointmentForm({
    firstName: parsed.data.firstName,
    lastName: parsed.data.lastName,
    email: parsed.data.email,
    phone: parsed.data.phone,
    reason: parsed.data.reason,
  });
  if (Object.keys(formErrors).length > 0) {
    return jsonError("validation_error", "Invalid appointment details", 422, formErrors);
  }

  const name = `${parsed.data.firstName} ${parsed.data.lastName}`.trim();

  await connectMongo();
  await AppointmentLead.create({
    ...parsed.data,
    name,
  });

  if (env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    try {
      const resend = new Resend(env.RESEND_API_KEY);
      const from = env.CONTACT_FROM_EMAIL || "Adam Clinic Contact <onboarding@resend.dev>";
      await resend.emails.send({
        from,
        to: env.CONTACT_TO_EMAIL,
        subject: `Website appointment from ${name}`,
        html: `
          <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(parsed.data.email)}&gt;</p>
          <p><strong>Phone:</strong> ${escapeHtml(parsed.data.phone)}</p>
          <p><strong>Service:</strong> ${escapeHtml(parsed.data.service)}</p>
          <p><strong>Date:</strong> ${escapeHtml(parsed.data.appointmentDate)}</p>
          <p><strong>Time:</strong> ${escapeHtml(parsed.data.appointmentTime)}</p>
          <p>${escapeHtml(parsed.data.reason || "-")}</p>
        `,
      });
    } catch (error) {
      structuredLog.error("appointment_email_failed", {
        error: error instanceof Error ? error.message : "unknown error",
      });
    }
  }

  return jsonData({ received: true });
}
